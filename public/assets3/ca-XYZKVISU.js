var cu=0,_c=1,hu=2;var ss=1,uu=2,Ys=3,Qn=0,je=1,Ae=2,rs=0,Zs=1,as=2,vc=3,yc=4,fu=5;var os=100,du=101,pu=102,mu=103,gu=104,xu=200,_u=201,vu=202,yu=203,Mc=204,Sc=205,Mu=206,Su=207,bu=208,wu=209,Tu=210,Au=211,Eu=212,Cu=213,Ru=214,Wa=0,Xa=1,qa=2,Us=3,Ya=4,Za=5,Ja=6,Ka=7,bc=0,Pu=1,Iu=2,ti=0,wc=1,Tc=2,Ac=3,Xr=4,Ec=5,Cc=6,Rc=7;var Pc=300,ls=301,Js=302,Po=303,Io=304,Jn=1e3,Tn=1001,mi=1002,Xe=1003,Lu=1004;var qr=1005;var hn=1006,Lo=1007;var _i=1008;var an=1009,Ic=1010,Lc=1011,Ks=1012,Do=1013,yn=1014,Wn=1015,Mn=1016,No=1017,Uo=1018,cs=1020,Dc=35902,Nc=35899,Uc=1021,Fc=1022,Xn=1023,gi=1026,vi=1027,Oc=1028,Fo=1029,ki=1030,Oo=1031;var Bo=1033,Yr=33776,Zr=33777,Jr=33778,Kr=33779,zo=35840,ko=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,$r=37490,Zo=37491,Jo=37808,Ko=37809,$o=37810,jo=37811,Qo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,cl=36492,hl=36494,ul=36495,fl=36283,dl=36284,jr=36285,pl=36286;var _r=2300,$a=2301,Va=2302,oc=2303,lc=2400,cc=2401,hc=2402;var Du=3200;var ml=0,Nu=1,Sn="",Je="srgb",vr="srgb-linear",yr="linear",Se="srgb";var Ga=7680;var Uu=519,Fu=512,Ou=513,Bu=514,Bc=515,zu=516,ku=517,zc=518,kc=519,Vc=35044,Gc=35048;var Hc="300 es",An=2e3,Fs=2001;function fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){let i=Os("canvas");return i.style.display="block",i}var wh={},Bs=null;function Mr(...i){let t="THREE."+i.shift();Bs?Bs("log",t,...i):console.log(t,...i)}function Gu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Gu(i);let t="THREE."+i.shift();if(Bs)Bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Gu(i);let t="THREE."+i.shift();if(Bs)Bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dr(...i){let t=i.join(" ");t in wh||(wh[t]=!0,$t(...i))}function Hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wu={[Wa]:Wa,[qa]:Ja,[Ya]:Ya,[Us]:Za,[Xa]:Xa,[Ja]:qa,[Ka]:Ka,[Za]:Us},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,pr=Math.PI/180,$i=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Wc(i,t){return(i%t+t)%t}function pd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function md(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function gd(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function xd(i,t=1){return t-Math.abs(Wc(i,t*2)-t)}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Md(i,t){return i+Math.random()*(t-i)}function Sd(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(Th=i);let t=Th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wd(i){return i*pr}function Td(i){return i*$i}function Ad(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qc(i,t){if(t.constructor===Float32Array)return i;let e=gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yc(i,t){if(t.constructor===Float32Array)return i;let e=gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ei={DEG2RAD:pr,RAD2DEG:$i,generateUUID:Vi,clamp:fe,euclideanModulo:Wc,mapLinear:pd,inverseLerp:md,lerp:mr,damp:gd,pingpong:xd,smoothstep:_d,smootherstep:vd,randInt:yd,randFloat:Md,randFloatSpread:Sd,seededRandom:bd,degToRad:wd,radToDeg:Td,isPowerOfTwo:Ad,ceilPowerOfTwo:Ed,floorPowerOfTwo:Xc,setQuaternionFromProperEuler:Cd,normalize:Yc,denormalize:qc},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*v;g<0&&(d=-d,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),N=Math.sin(y);p=Math.sin(p*y)/N,o=Math.sin(o*y)/N,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new K,Ah=new $n,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],N=s[4],A=s[7],C=s[2],M=s[5],x=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*g+o*N+l*M,r[6]=a*p+o*A+l*x,r[1]=c*v+h*y+u*C,r[4]=c*g+h*N+u*M,r[7]=c*p+h*A+u*x,r[2]=d*v+f*y+m*C,r[5]=d*g+f*N+m*M,r[8]=d*p+f*A+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new ae,Eh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var xe=Rd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=Os("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Id=0,zl=new K,rn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=hn,a=_i,o=Xn,l=an,c=i.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Vi(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case mi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case mi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Pc;rn.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,A=(f+1)/2,C=(p+1)/2,M=(h+d)/4,x=(u+v)/4,b=(m+g)/4;return N>A&&N>C?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=M/n,r=x/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Pi.crossVectors(n,gn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Pi.crossVectors(n,gn)),Pi.normalize(),pa.crossVectors(gn,Pi),s[0]=Pi.x,s[4]=pa.x,s[8]=gn.x,s[1]=Pi.y,s[5]=pa.y,s[9]=gn.y,s[2]=Pi.z,s[6]=pa.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],N=n[7],A=n[11],C=n[15],M=s[0],x=s[4],b=s[8],Q=s[12],F=s[1],G=s[5],z=s[9],k=s[13],R=s[2],X=s[6],Z=s[10],q=s[14],H=s[3],S=s[7],L=s[11],V=s[15];return r[0]=a*M+o*F+l*R+c*H,r[4]=a*x+o*G+l*X+c*S,r[8]=a*b+o*z+l*Z+c*L,r[12]=a*Q+o*k+l*q+c*V,r[1]=h*M+u*F+d*R+f*H,r[5]=h*x+u*G+d*X+f*S,r[9]=h*b+u*z+d*Z+f*L,r[13]=h*Q+u*k+d*q+f*V,r[2]=m*M+v*F+g*R+p*H,r[6]=m*x+v*G+g*X+p*S,r[10]=m*b+v*z+g*Z+p*L,r[14]=m*Q+v*k+g*q+p*V,r[3]=y*M+N*F+A*R+C*H,r[7]=y*x+N*G+A*X+C*S,r[11]=y*b+N*z+A*Z+C*L,r[15]=y*Q+N*k+A*q+C*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15],y=l*f-c*d,N=o*f-c*u,A=o*d-l*u,C=a*f-c*h,M=a*d-l*h,x=a*u-o*h;return e*(v*y-g*N+p*A)-n*(m*y-g*C+p*M)+s*(m*N-v*C+p*x)-r*(m*A-v*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=e*o-n*a,N=e*l-s*a,A=e*c-r*a,C=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=h*v-u*m,Q=h*g-d*m,F=h*p-f*m,G=u*g-d*v,z=u*p-f*v,k=d*p-f*g,R=y*k-N*z+A*G+C*F-M*Q+x*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/R;return t[0]=(o*k-l*z+c*G)*X,t[1]=(s*z-n*k-r*G)*X,t[2]=(v*x-g*M+p*C)*X,t[3]=(d*M-u*x-f*C)*X,t[4]=(l*F-a*k-c*Q)*X,t[5]=(e*k-s*F+r*Q)*X,t[6]=(g*A-m*x-p*N)*X,t[7]=(h*x-d*A+f*N)*X,t[8]=(a*z-o*F+c*b)*X,t[9]=(n*F-e*z-r*b)*X,t[10]=(m*M-v*A+p*y)*X,t[11]=(u*A-h*M-f*y)*X,t[12]=(o*Q-a*G-l*b)*X,t[13]=(e*G-n*Q+s*b)*X,t[14]=(v*N-m*C-g*y)*X,t[15]=(h*C-u*N+d*y)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,g=a*u,p=o*u,y=l*c,N=l*h,A=l*u,C=n.x,M=n.y,x=n.z;return s[0]=(1-(v+p))*C,s[1]=(f+A)*C,s[2]=(m-N)*C,s[3]=0,s[4]=(f-A)*M,s[5]=(1-(d+p))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(m+N)*x,s[9]=(g-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===An)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===An)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xs=new K,On=new ye,Ld=new K(0,0,0),Dd=new K(1,1,1),Pi=new K,pa=new K,gn=new K,Rh=new ye,Ph=new $n,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,Ih=new K,_s=new $n,li=new ye,ma=new K,rr=new K,Ud=new K,Fd=new $n,Lh=new K(1,0,0),Dh=new K(0,1,0),Nh=new K(0,0,1),Uh={type:"added"},Od={type:"removed"},vs={type:"childadded",child:null},kl={type:"childremoved",child:null},Le=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new _n,n=new $n,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ae}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(rr,ma,this.up):li.lookAt(ma,rr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(li),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),vs.child=t,this.dispatchEvent(vs),vs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new K(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bd={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Wc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vl(a,r,t+1/3),this.g=Vl(a,r,t),this.b=Vl(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return xe.workingToColorSpace(sn.copy(this),t),Math.round(fe(sn.r*255,0,255))*65536+Math.round(fe(sn.g*255,0,255))*256+Math.round(fe(sn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Je){xe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(ga);let n=mr(Ii.h,ga.h,e),s=mr(Ii.s,ga.s,e),r=mr(Ii.l,ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new jt;jt.NAMES=Xu;var ji=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new K,ci=new K,Gl=new K,hi=new K,ys=new K,Ms=new K,Fh=new K,Hl=new K,Wl=new K,Xl=new K,ql=new Re,Yl=new Re,Zl=new Re,di=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ci.subVectors(n,e),Gl.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ci),l=Bn.dot(Gl),c=ci.dot(ci),h=ci.dot(Gl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Zl,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ci.subVectors(t,e),Bn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Bn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),Ms.subVectors(r,n),Hl.subVectors(t,n);let l=ys.dot(Hl),c=Ms.dot(Hl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let h=ys.dot(Wl),u=Ms.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ys,a);Xl.subVectors(t,r);let f=ys.dot(Xl),m=Ms.dot(Xl);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ms,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Fh.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Fh,o);let p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),_a.subVectors(this.max,ar),Ss.subVectors(t.a,ar),bs.subVectors(t.b,ar),ws.subVectors(t.c,ar),Li.subVectors(bs,Ss),Di.subVectors(ws,bs),Yi.subVectors(Ss,ws);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Yi.z,Yi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Yi.z,0,-Yi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Yi.y,Yi.x,0];return!Jl(e,Ss,bs,ws,_a)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,Ss,bs,ws,_a))?!1:(va.crossVectors(Li,Di),e=[va.x,va.y,va.z],Jl(e,Ss,bs,ws,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new K,new K,new K,new K,new K,new K,new K,new K],zn=new K,xa=new Ui,Ss=new K,bs=new K,ws=new K,Li=new K,Di=new K,Yi=new K,ar=new K,_a=new K,va=new K,Zi=new K;function Jl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ue=new K,ya=new Ft,zd=0,We=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yc(t,this.array)}};var br=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=new Ui,or=new K,Kl=new K,Vn=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Kl)),this.expandByPoint(or.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vd=0,wn=new ye,$l=new Le,Ts=new K,xn=new Ui,lr=new Ui,He=new K,de=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?wr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(xn.min,lr.min),xn.expandByPoint(He),He.addVectors(xn.max,lr.max),xn.expandByPoint(He)):(xn.expandByPoint(lr.min),xn.expandByPoint(lr.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),He.add(Ts)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)o[Q]=new K,l[Q]=new K;let h=new K,u=new K,d=new K,f=new Ft,m=new Ft,v=new Ft,g=new K,p=new K;function y(Q,F,G){c[Q]=c[F]=c[G]=1,h.fromBufferAttribute(n,Q),u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,G),f.fromBufferAttribute(r,Q),m.fromBufferAttribute(r,F),v.fromBufferAttribute(r,G),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(z),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(z),o[Q].add(g),o[F].add(g),o[G].add(g),l[Q].add(p),l[F].add(p),l[G].add(p))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let Q=0,F=N.length;Q<F;++Q){let G=N[Q],z=G.start,k=G.count;for(let R=z,X=z+k;R<X;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let A=new K,C=new K,M=new K,x=new K;function b(Q){M.fromBufferAttribute(s,Q),x.copy(M);let F=o[Q];A.copy(F),A.sub(M.multiplyScalar(M.dot(F))).normalize(),C.crossVectors(x,F);let z=C.dot(l[Q])<0?-1:1;a.setXYZW(Q,A.x,A.y,A.z,z)}for(let Q=0,F=n.count;Q<F;++Q)c[Q]&&b(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,u=new K;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new We(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new K,Tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yc(t,this.data.array)}},jl=new K,Gd=new K,Hd=new ae,kn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wd=0,Gn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Zs,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gs=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,cr=new K,Es=new K,Cs=new K,Rs=new Ft,hr=new Ft,qu=new ye,Ma=new K,ur=new K,Sa=new K,Bh=new Ft,Ql=new Ft,zh=new Ft,Ar=class extends Le{constructor(t=new Gs){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eo(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Tr(n,3,0,!1)),As.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ba(Ma.set(-.5,-.5,0),Cs,a,Es,s,r),ba(ur.set(.5,-.5,0),Cs,a,Es,s,r),ba(Sa.set(.5,.5,0),Cs,a,Es,s,r),Bh.set(0,0),Ql.set(1,0),zh.set(1,1);let o=t.ray.intersectTriangle(Ma,ur,Sa,!1,cr);if(o===null&&(ba(ur.set(-.5,.5,0),Cs,a,Es,s,r),Ql.set(0,1),o=t.ray.intersectTriangle(Ma,Sa,ur,!1,cr),o===null))return;let l=t.ray.origin.distanceTo(cr);l<t.near||l>t.far||e.push({distance:l,point:cr.clone(),uv:di.getInterpolation(cr,Ma,ur,Sa,Bh,Ql,zh,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ba(i,t,e,n,s,r){Rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*Rs.x-s*Rs.y,hr.y=s*Rs.x+r*Rs.y):hr.copy(Rs),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(qu)}var fi=new K,tc=new K,wa=new K,Ta=new K,Qi=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wa),o=Ta.dot(this.direction),l=-Ta.dot(wa),c=Ta.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(wa,d),f}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,N=n.z-a.z,A=Math.abs(l),C=Math.abs(c),M=Math.abs(h),x,b,Q,F,G,z,k,R,X,Z,q,H;if(A>=C&&A>=M?(Q=l,z=u,X=m,H=p,l>=0?(x=c,b=h,F=d,G=f,k=v,R=g,Z=y,q=N):(x=h,b=c,F=f,G=d,k=g,R=v,Z=N,q=y)):C>=M?(Q=c,z=d,X=v,H=y,c>=0?(x=h,b=l,F=f,G=u,k=g,R=m,Z=N,q=p):(x=l,b=h,F=u,G=f,k=m,R=g,Z=p,q=N)):(Q=h,z=f,X=g,H=N,h>=0?(x=l,b=c,F=u,G=d,k=m,R=v,Z=p,q=y):(x=c,b=l,F=d,G=u,k=v,R=m,Z=y,q=p)),Q===0)return null;let S=x/Q,L=b/Q,V=1/Q,tt=F-S*z,it=G-L*z,B=k-S*X,st=R-L*X,j=Z-S*H,dt=q-L*H,lt=j*st-dt*B,yt=tt*dt-it*j,Tt=B*it-st*tt;if(s){if(lt<0||yt<0||Tt<0)return null}else if((lt<0||yt<0||Tt<0)&&(lt>0||yt>0||Tt>0))return null;let Ct=lt+yt+Tt;if(Ct===0)return null;let Dt=V*(lt*z+yt*X+Tt*H);return(Ct>0?Dt<0:Dt>0)?null:this.at(Dt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new ye,Ji=new Qi,Aa=new Vn,Vh=new K,Ea=new K,Ca=new K,Ra=new K,ec=new K,Pa=new K,Gh=new K,Ia=new K,De=class extends Le{constructor(t=new de,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ec.fromBufferAttribute(u,t),a?Pa.addScaledVector(ec,h):Pa.addScaledVector(ec.sub(e),h))}e.add(Pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Aa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Aa,Vh)===null||Ji.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),N=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let A=y,C=N;A<C;A+=3){let M=o.getX(A),x=o.getX(A+1),b=o.getX(A+2);s=La(this,p,t,n,c,h,u,M,x,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=o.getX(g),N=o.getX(g+1),A=o.getX(g+2);s=La(this,a,t,n,c,h,u,y,N,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),N=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let A=y,C=N;A<C;A+=3){let M=A,x=A+1,b=A+2;s=La(this,p,t,n,c,h,u,M,x,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=g,N=g+1,A=g+2;s=La(this,a,t,n,c,h,u,y,N,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Xd(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:i}}function La(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ea),i.getVertexPosition(l,Ca),i.getVertexPosition(c,Ra);let h=Xd(i,t,e,n,Ea,Ca,Ra,Gh);if(h){let u=new K;di.getBarycoord(Gh,Ea,Ca,Ra,u),s&&(h.uv=di.getInterpolatedAttribute(s,o,l,c,u,new Ft)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,l,c,u,new Ft)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,u,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new K,materialIndex:0};di.getNormal(Ea,Ca,Ra,d.normal),h.face=d,h.barycoord=u}return h}var no=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,h=Xe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new Vn,qd=new Ft(.5,.5),Da=new K,Fi=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],N=r[13],A=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,p-m,C-y).normalize(),s[1].setComponents(c+a,f+h,p+m,C+y).normalize(),s[2].setComponents(c+o,f+u,p+v,C+N).normalize(),s[3].setComponents(c-o,f-u,p-v,C-N).normalize(),n)s[4].setComponents(l,d,g,A).normalize(),s[5].setComponents(c-l,f-d,p-g,C-A).normalize();else if(s[4].setComponents(c-l,f-d,p-g,C-A).normalize(),e===An)s[5].setComponents(c+l,f+d,p+g,C+A).normalize();else if(e===Fs)s[5].setComponents(l,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=qd.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hh=new ye,io=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(Hh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hs=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},so=new K,ro=new K,Wh=new ye,fr=new Qi,Na=new Vn,nc=new K,Xh=new K,ao=class extends Le{constructor(t=new de,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)so.fromBufferAttribute(e,s-1),ro.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=so.distanceTo(ro);t.setAttribute("lineDistance",new Kt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Wh.copy(s).invert(),fr.copy(t.ray).applyMatrix4(Wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){let p=h.getX(v),y=h.getX(v+1),N=Ua(this,t,fr,l,p,y,v);N&&e.push(N)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=Ua(this,t,fr,l,v,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){let p=Ua(this,t,fr,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=Ua(this,t,fr,l,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ua(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(so.fromBufferAttribute(o,s),ro.fromBufferAttribute(o,r),e.distanceSqToSegment(so,ro,nc,Xh)>n)return;nc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nc);if(!(c<t.near||c>t.far))return{distance:c,point:Xh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qh=new K,Yh=new K,Er=class extends ao{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qh.fromBufferAttribute(e,s),Yh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qh.distanceTo(Yh);t.setAttribute("lineDistance",new Kt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zh=new ye,uc=new Qi,Fa=new Vn,Oa=new K,Cr=class extends Le{constructor(t=new de,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Zh.copy(s).invert(),uc.copy(t.ray).applyMatrix4(Zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);Oa.fromBufferAttribute(u,g),Jh(Oa,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Oa.fromBufferAttribute(u,m),Jh(Oa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jh(i,t,e,n,s,r,a){let o=uc.distanceSqToPoint(i);if(o<e){let l=new K;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Rr=class extends rn{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends rn{constructor(t,e,n=yn,s,r,a,o=Xe,l=Xe,c,h=gi,u=1){if(h!==gi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends Hn{constructor(t,e=yn,n=ls,s,r,a=Xe,o=Xe,l,c=gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ir=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dn=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function m(v,g,p,y,N,A,C,M,x,b,Q){let F=A/x,G=C/b,z=A/2,k=C/2,R=M/2,X=x+1,Z=b+1,q=0,H=0,S=new K;for(let L=0;L<Z;L++){let V=L*G-k;for(let tt=0;tt<X;tt++){let it=tt*F-z;S[v]=it*y,S[g]=V*N,S[p]=R,c.push(S.x,S.y,S.z),S[v]=0,S[g]=0,S[p]=M>0?1:-1,h.push(S.x,S.y,S.z),u.push(tt/x),u.push(1-L/b),q+=1}}for(let L=0;L<b;L++)for(let V=0;V<x;V++){let tt=d+V+X*L,it=d+V+X*(L+1),B=d+(V+1)+X*(L+1),st=d+(V+1)+X*L;l.push(tt,it,st),l.push(it,B,st),H+=6}o.addGroup(f,H,Q),f+=H,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lr=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=n/2,p=0;y(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function y(){let A=new K,C=new K,M=0,x=(e-t)/n;for(let b=0;b<=r;b++){let Q=[],F=b/r,G=F*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,R=k*l+o,X=Math.sin(R),Z=Math.cos(R);C.x=G*X,C.y=-F*n+g,C.z=G*Z,u.push(C.x,C.y,C.z),A.set(X,x,Z).normalize(),d.push(A.x,A.y,A.z),f.push(k,1-F),Q.push(m++)}v.push(Q)}for(let b=0;b<s;b++)for(let Q=0;Q<r;Q++){let F=v[Q][b],G=v[Q+1][b],z=v[Q+1][b+1],k=v[Q][b+1];(t>0||Q!==0)&&(h.push(F,G,k),M+=3),(e>0||Q!==r-1)&&(h.push(G,z,k),M+=3)}c.addGroup(p,M,0),p+=M}function N(A){let C=m,M=new Ft,x=new K,b=0,Q=A===!0?t:e,F=A===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*F,0),d.push(0,F,0),f.push(.5,.5),m++;let G=m;for(let z=0;z<=s;z++){let R=z/s*l+o,X=Math.cos(R),Z=Math.sin(R);x.x=Q*Z,x.y=g*F,x.z=Q*X,u.push(x.x,x.y,x.z),d.push(0,F,0),M.x=X*.5+.5,M.y=Z*.5*F+.5,f.push(M.x,M.y),m++}for(let z=0;z<s;z++){let k=C+z,R=G+z;A===!0?h.push(R,R+1,k):h.push(R+1,R,k),b+=3}c.addGroup(p,b,A===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],a=[],o=new K,l=new ye;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new K)}r[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lo=class extends Dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Kh=new K,$h=new K,ic=new Zc,sc=new Zc,rc=new Zc,un=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($h.subVectors(s[0],s[1]).add(s[0]),c=$h);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Yd(i,t){let e=1-i;return e*e*t}function Zd(i,t){return 2*(1-i)*i*t}function Jd(i,t){return i*i*t}function gr(i,t,e,n){return Yd(i,t)+Zd(i,e)+Jd(i,n)}function Kd(i,t){let e=1-i;return e*e*e*t}function $d(i,t){let e=1-i;return 3*e*e*i*t}function jd(i,t){return 3*(1-i)*i*i*t}function Qd(i,t){return i*i*i*t}function xr(i,t,e,n,s){return Kd(i,t)+$d(i,e)+jd(i,n)+Qd(i,s)}var co=class extends Cn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Cn{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y),xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Cn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Cn{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Cn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends Cn{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y),gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jh(o,l.x,c.x,h.x,u.x),jh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},tp=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:un,CubicBezierCurve:co,CubicBezierCurve3:ho,EllipseCurve:Dr,LineCurve:uo,LineCurve3:fo,QuadraticBezierCurve:po,QuadraticBezierCurve3:Nr,SplineCurve:mo});var Ur=class i extends de{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new K,d=new Ft,f=new K,m=new K,v=new K,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){let N=n+y*h*s,A=Math.sin(N),C=Math.cos(N);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*A,u.y=t[M].y,u.z=t[M].x*C,a.push(u.x,u.y,u.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let x=l[3*M+0]*A,b=l[3*M+1],Q=l[3*M+0]*C;c.push(x,b,Q)}}for(let y=0;y<e;y++)for(let N=0;N<t.length-1;N++){let A=N+y*t.length,C=A,M=A+t.length,x=A+t.length+1,b=A+1;r.push(C,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qe=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*d-a;for(let N=0;N<c;N++){let A=N*u-r;m.push(A,-y,0),v.push(0,0,1),g.push(N/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let N=y+c*p,A=y+c*(p+1),C=y+1+c*(p+1),M=y+1+c*p;f.push(N,A,M),f.push(A,C,M)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fr=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new K,d=new K,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],N=p/n,A=a+N*o,C=t*Math.cos(A),M=Math.sqrt(t*t-C*C),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let Q=b/e,F=s+Q*r;u.x=-M*Math.cos(F),u.y=C,u.z=M*Math.sin(F),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(Q+x,1-N),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let N=h[p][y+1],A=h[p][y],C=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&f.push(N,A,M),(p!==n-1||l<Math.PI)&&f.push(A,C,M)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Or=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new K,f=new K,m=new K;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let p=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,N=(s+1)*(v-1)+g,A=(s+1)*v+g;l.push(p,y,A),l.push(y,N,A)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var es=class i extends de{constructor(t=new Nr(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,l=new K,c=new Ft,h=new K,u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function v(){for(let N=0;N<e;N++)g(N);g(r===!1?e:0),y(),p()}function g(N){h=t.getPointAt(N/e,h);let A=a.normals[N],C=a.binormals[N];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,b=Math.sin(x),Q=-Math.cos(x);l.x=Q*A.x+b*C.x,l.y=Q*A.y+b*C.y,l.z=Q*A.z+b*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let N=1;N<=e;N++)for(let A=1;A<=s;A++){let C=(s+1)*(N-1)+(A-1),M=(s+1)*N+(A-1),x=(s+1)*N+A,b=(s+1)*(N-1)+A;m.push(C,M,b),m.push(M,x,b)}}function y(){for(let N=0;N<=e;N++)for(let A=0;A<=s;A++)c.x=N/e,c.y=A/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ep(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Yu={clone:hs,merge:on},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},go=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xi=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xo=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=t,o=2*e-n;break;case hc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=t,l=2*n-e;break;case hc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,N=(-1-f)*g+(1.5+f)*v+.5*m,A=f*g-f*v;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+y*a[c+C]+N*a[l+C]+A*a[u+C];return r}},yo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Mo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},So=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],p=f*d+m*2,y=u[p],N=u[p+1],A=t*d+m*2,C=h[A],M=h[A+1],x=rp(n,e,y,C,s);r[m]=Zu(x,v,N,M,g)}return r}};function Zu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Zu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=sp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new So(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=$a;var Bi=class extends vn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=_r;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="color";var wo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="number";var To=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends vn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=_r;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new Eo,Ws=class{constructor(t){this.manager=t!==void 0?t:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=new WeakMap,Co=class extends Ws{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ha.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Is.get(a);u===void 0&&(u=[],Is.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Os("img");function l(){h(),e&&e(this);let u=Is.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ha.remove(`image:${t}`);let d=Is.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ha.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var zr=class extends Ws{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new Co(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ns=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kr=class extends ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ac=new ye,iu=new K,su=new K,Xs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(iu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new K,ka=new $n,Zn=new K,Vr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,ka,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,ka,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new K,ru=new Ft,au=new Ft,Ke=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,ru,au),e.subVectors(au,ru)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fc=class extends Xs{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$i*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Gr=class extends ns{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},dc=class extends Xs{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},jn=class extends ns{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},is=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pc=class extends Xs{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ls=-90,Ds=1,qs=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ro=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",ap=new RegExp("["+Kc+"]","g"),$c="[^"+Kc+"]",op="[^"+Kc.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",$c),cp=/(WCOD+)?/.source.replace("WCOD",op),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),fp=new RegExp("^"+lp+cp+hp+up+"$"),dp=["material","materials","bones","map"],mc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ap,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=mc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var ou=new ye,Wr=class{constructor(t,e,n=0,s=1/0){this.ray=new Qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,n=[]){return gc(t,this,n,e),n.sort(lu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gc(t[s],this,n,e);return n.sort(lu),n}};function lu(i,t){return i.distance-t.distance}function gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gc(r[a],t,e,!0)}}var xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function jc(i,t,e,n){let s=pp(n);switch(e){case Uc:return i*t;case Oc:return i*t/s.components*s.byteLength;case Fo:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case Oo:return i*t*2/s.components*s.byteLength;case Fc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case Bo:return i*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(t,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Wo:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case $r:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jr:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(i){switch(i){case an:case Ic:return{byteLength:1,components:1};case Ks:case Lc:case Mn:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case yn:case Do:case Wn:return{byteLength:4,components:1};case Dc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _f(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,H0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:xp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Ep,beginnormal_vertex:Cp,bsdfs:Rp,iridescence_fragment:Pp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Up,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:zp,common:kp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Hp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Kp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:lm,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:Sm,map_fragment:bm,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Hm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:f0,uv_pars_vertex:d0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:_0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:b0,distance_vert:w0,distance_frag:T0,equirect_vert:A0,equirect_frag:E0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:k0,meshphysical_frag:V0,meshtoon_vert:G0,meshtoon_frag:H0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:J0},Bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ii={basic:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:on([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:on([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:on([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:on([Bt.points,Bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:on([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:on([Bt.common,Bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:on([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:on([Bt.sprite,Bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:on([Bt.common,Bt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:on([Bt.lights,Bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ii.physical={uniforms:on([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var xl={r:0,b:0,g:0},K0=new ye,vf=new ae;vf.set(-1,0,0,0,1,0,0,0,1);function $0(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let N=y.isScene===!0?y.background:null;if(N&&N.isTexture){let A=y.backgroundBlurriness>0;N=t.get(N,A)}return N}function m(y){let N=!1,A=f(y);A===null?g(a,o):A&&A.isColor&&(g(A,1),N=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,N){let A=f(N);A&&A.isCubeTexture?(c===void 0&&(c=new De(new dn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:hs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(N.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vf),c.material.toneMapped=xe.getTransfer(A.colorSpace)!==Se,(h!==A||u!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new De(new qe(2,2),new Ye({name:"BackgroundMaterial",uniforms:hs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,l.material.toneMapped=xe.getTransfer(A.colorSpace)!==Se,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,N){y.getRGB(xl,Jc(i)),e.buffers.color.setClear(xl.r,xl.g,xl.b,N,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,N=1){a.set(y),o=N,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:v,dispose:p}}function j0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(G,z,k,R,X){let Z=!1,q=u(G,R,k,z);r!==q&&(r=q,c(r.object)),Z=f(G,R,k,X),Z&&m(G,R,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(G,z,k,R),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function u(G,z,k,R){let X=R.wireframe===!0,Z=n[z.id];Z===void 0&&(Z={},n[z.id]=Z);let q=G.isInstancedMesh===!0?G.id:0,H=Z[q];H===void 0&&(H={},Z[q]=H);let S=H[k.id];S===void 0&&(S={},H[k.id]=S);let L=S[X];return L===void 0&&(L=d(l()),S[X]=L),L}function d(G){let z=[],k=[],R=[];for(let X=0;X<e;X++)z[X]=0,k[X]=0,R[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:R,object:G,attributes:{},index:null}}function f(G,z,k,R){let X=r.attributes,Z=z.attributes,q=0,H=k.getAttributes();for(let S in H)if(H[S].location>=0){let V=X[S],tt=Z[S];if(tt===void 0&&(S==="instanceMatrix"&&G.instanceMatrix&&(tt=G.instanceMatrix),S==="instanceColor"&&G.instanceColor&&(tt=G.instanceColor)),V===void 0||V.attribute!==tt||tt&&V.data!==tt.data)return!0;q++}return r.attributesNum!==q||r.index!==R}function m(G,z,k,R){let X={},Z=z.attributes,q=0,H=k.getAttributes();for(let S in H)if(H[S].location>=0){let V=Z[S];V===void 0&&(S==="instanceMatrix"&&G.instanceMatrix&&(V=G.instanceMatrix),S==="instanceColor"&&G.instanceColor&&(V=G.instanceColor));let tt={};tt.attribute=V,V&&V.data&&(tt.data=V.data),X[S]=tt,q++}r.attributes=X,r.attributesNum=q,r.index=R}function v(){let G=r.newAttributes;for(let z=0,k=G.length;z<k;z++)G[z]=0}function g(G){p(G,0)}function p(G,z){let k=r.newAttributes,R=r.enabledAttributes,X=r.attributeDivisors;k[G]=1,R[G]===0&&(i.enableVertexAttribArray(G),R[G]=1),X[G]!==z&&(i.vertexAttribDivisor(G,z),X[G]=z)}function y(){let G=r.newAttributes,z=r.enabledAttributes;for(let k=0,R=z.length;k<R;k++)z[k]!==G[k]&&(i.disableVertexAttribArray(k),z[k]=0)}function N(G,z,k,R,X,Z,q){q===!0?i.vertexAttribIPointer(G,z,k,X,Z):i.vertexAttribPointer(G,z,k,R,X,Z)}function A(G,z,k,R){v();let X=R.attributes,Z=k.getAttributes(),q=z.defaultAttributeValues;for(let H in Z){let S=Z[H];if(S.location>=0){let L=X[H];if(L===void 0&&(H==="instanceMatrix"&&G.instanceMatrix&&(L=G.instanceMatrix),H==="instanceColor"&&G.instanceColor&&(L=G.instanceColor)),L!==void 0){let V=L.normalized,tt=L.itemSize,it=t.get(L);if(it===void 0)continue;let B=it.buffer,st=it.type,j=it.bytesPerElement,dt=st===i.INT||st===i.UNSIGNED_INT||L.gpuType===Do;if(L.isInterleavedBufferAttribute){let lt=L.data,yt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Tt=L.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ct=0;Ct<S.locationSize;Ct++)p(S.location+Ct,lt.meshPerAttribute);G.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<S.locationSize;Ct++)g(S.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ct=0;Ct<S.locationSize;Ct++)N(S.location+Ct,tt/S.locationSize,st,V,yt*j,(Tt+tt/S.locationSize*Ct)*j,dt)}else{if(L.isInstancedBufferAttribute){for(let lt=0;lt<S.locationSize;lt++)p(S.location+lt,L.meshPerAttribute);G.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let lt=0;lt<S.locationSize;lt++)g(S.location+lt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let lt=0;lt<S.locationSize;lt++)N(S.location+lt,tt/S.locationSize,st,V,tt*j,tt/S.locationSize*lt*j,dt)}}else if(q!==void 0){let V=q[H];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(S.location,V);break;case 3:i.vertexAttrib3fv(S.location,V);break;case 4:i.vertexAttrib4fv(S.location,V);break;default:i.vertexAttrib1fv(S.location,V)}}}}y()}function C(){Q();for(let G in n){let z=n[G];for(let k in z){let R=z[k];for(let X in R){let Z=R[X];for(let q in Z)h(Z[q].object),delete Z[q];delete R[X]}}delete n[G]}}function M(G){if(n[G.id]===void 0)return;let z=n[G.id];for(let k in z){let R=z[k];for(let X in R){let Z=R[X];for(let q in Z)h(Z[q].object),delete Z[q];delete R[X]}}delete n[G.id]}function x(G){for(let z in n){let k=n[z];for(let R in k){let X=k[R];if(X[G.id]===void 0)continue;let Z=X[G.id];for(let q in Z)h(Z[q].object),delete Z[q];delete X[G.id]}}}function b(G){for(let z in n){let k=n[z],R=G.isInstancedMesh===!0?G.id:0,X=k[R];if(X!==void 0){for(let Z in X){let q=X[Z];for(let H in q)h(q[H].object),delete q[H];delete X[Z]}delete k[R],Object.keys(k).length===0&&delete n[z]}}}function Q(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Q,resetDefaultState:F,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Q0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==an&&x!==Wn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:N,maxFragmentUniforms:A,maxSamples:C,samples:M}}function eg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,N=y*4,A=p.clippingState||null;l.value=A,A=h(m,d,N,f);for(let C=0;C!==N;++C)A[C]=e[C];p.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let N=0,A=f;N!==v;++N,A+=4)a.copy(u[N]).applyMatrix4(y,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ea=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:rs});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=hn),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ku=256,ng=3,ig=20,yf=256,Mf=16,sg=3,rg=new K,ag=new jt,vl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new De(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=rg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ag));let g=new qs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,Xc(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Js?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$u(t,!1,!1),n=Math.log2(t)-ng;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$u(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=og(),this._integrationMaterial=lg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-sg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function $u(i,t,e){return new ea(i,{minFilter:_i,generateMipmaps:t,type:Mn,colorSpace:vr,depthBuffer:e})}function na(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:je,blending:rs,depthTest:!1,depthWrite:!1})}function og(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function lg(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mf}},`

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
	`)}function cg(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ig}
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
	`)}function ju(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qu(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Po||f===Io)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new ea(m.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Po||f===Io,v=f===ls||f===Js;if(m||v){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new vl(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new vl(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Po?d.mapping=ls:f===Io&&(d.mapping=Js),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,N=g.count>=65535?wr:br,A=new N(Math.ceil(y/3)*6,1),C=A.array;if(v!==null){let x=v.array;p=v.version;for(let b=0,Q=0;b<y;b+=3){let F=x[b+0],G=x[b+1],z=x[b+2];C[Q++]=F,C[Q++]=G,C[Q++]=G,C[Q++]=z,C[Q++]=z,C[Q++]=F}}else{p=g.version;for(let x=0,b=0;x<y;x+=3){let Q=x+0,F=x+1,G=x+2;C[b++]=Q,C[b++]=F,C[b++]=F,C[b++]=G,C[b++]=G,C[b++]=Q}}A.version=p;let M=r.get(m);M&&t.remove(M),r.set(m,A)}function d(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function dg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let Q=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",Q)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],N=0;f===!0&&(N=1),m===!0&&(N=2),v===!0&&(N=3);let A=o.attributes.position.count*N,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let M=new Float32Array(A*C*4*u),x=new Sr(M,A,C,u);x.type=Wn,x.needsUpdate=!0;let b=N*4;for(let F=0;F<u;F++){let G=g[F],z=p[F],k=y[F],R=A*C*4*F;for(let X=0;X<G.count;X++){let Z=X*b;f===!0&&(s.fromBufferAttribute(G,X),M[R+Z+0]=s.x,M[R+Z+1]=s.y,M[R+Z+2]=s.z,M[R+Z+3]=0),m===!0&&(s.fromBufferAttribute(z,X),M[R+Z+4]=s.x,M[R+Z+5]=s.y,M[R+Z+6]=s.z,M[R+Z+7]=0),v===!0&&(s.fromBufferAttribute(k,X),M[R+Z+8]=s.x,M[R+Z+9]=s.y,M[R+Z+10]=s.z,M[R+Z+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ft(A,C)},n.set(o,d),o.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var xg={[wc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function _g(i,t,e,n,s,r){let a=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new de;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new De(h,u),f=new is(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,y=null,N=[],A=!1;this.setSize=function(C,M){a.setSize(C,M),o!==null&&o.setSize(C,M),l!==null&&l.setSize(C,M);for(let x=0;x<N.length;x++){let b=N[x];b.setSize&&b.setSize(C,M)}},this.setEffects=function(C){N=C,A=N.length>0&&N[0].isRenderPass===!0;let M=a.width,x=a.height;N.length>0&&o===null&&(o=new $e(M,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(M,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&N.some(Q=>Q.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Hn(M,x),r===!0&&(c.format=vi,c.type=cs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let Q=0;Q<N.length;Q++){let F=N[Q];F.setSize&&F.setSize(M,x),b&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(C,M){if(g||C.toneMapping===ti&&N.length===0)return!1;if(y=M,M!==null){let x=M.width,b=M.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return A===!1&&C.setRenderTarget(a),p=C.toneMapping,C.toneMapping=ti,!0},this.hasRenderPass=function(){return A},this.end=function(C,M){C.toneMapping=p,g=!0;let x=a,b=o;for(let Q=0;Q<N.length;Q++){let F=N[Q];F.enabled!==!1&&(F.render(C,b,x,M),F.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(m!==C.outputColorSpace||v!==C.toneMapping){m=C.outputColorSpace,v=C.toneMapping,u.defines={},xe.getTransfer(m)===Se&&(u.defines.SRGB_TRANSFER="");let Q=xg[v];Q&&(u.defines[Q]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(y),C.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Sf=new rn,bf=new Hn(1,1),wf=new Pr(1),Tf=new Sr,Af=new to,Ef=new Rr,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),ze(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),ze(e,n)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),ze(e,n)}}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=kc,i.needsUpdate=!0),i}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(bf):r=Sf,e.setTexture2D(t||r,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Af,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(wf):r=Ef,e.setTextureCube(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tf,s)}function Bg(i){switch(i){case 5126:return vg;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}function zg(i,t){i.uniform1fv(this.addr,t)}function kg(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function Vg(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function Gg(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function Hg(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wg(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xg(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qg(i,t){i.uniform1iv(this.addr,t)}function Yg(i,t){i.uniform2iv(this.addr,t)}function Zg(i,t){i.uniform3iv(this.addr,t)}function Jg(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function $g(i,t){i.uniform2uiv(this.addr,t)}function jg(i,t){i.uniform3uiv(this.addr,t)}function Qg(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(bf):a=Sf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Af,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(wf):a=Ef;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tf,r[a])}function sx(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return $g;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function af(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){af(e,c===void 0?new eh(o,i,t):new nh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ih(o),af(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,ox=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var lf=new ae;function cx(i){xe._getMatrix(lf,xe.workingColorSpace,i);let t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),o)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[wc]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Xr]:"ACESFilmic",[Cc]:"AgX",[Rc]:"Neutral",[Ec]:"Custom"};function fx(i,t){let e=ux[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new K;function dx(){xe.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ta(i){return i!==""}function hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(xx,_x)}function _x(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sh(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(vx,yx)}function yx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[ss]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Js]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),u=Ax(e),d=px(e),f=mx(r),m=s.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),g.length>0&&(g+=`
`)):(v=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),g=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?oe.tonemapping_pars_fragment:"",e.toneMapping!==ti?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),a=sh(a),a=hf(a,e),a=uf(a,e),o=sh(o),o=hf(o,e),o=uf(o,e),a=ff(a),o=ff(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+v+a,N=p+g+o,A=of(s,s.VERTEX_SHADER,y),C=of(s,s.FRAGMENT_SHADER,N);s.attachShader(m,A),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(F){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(C)||"",R=G.trim(),X=z.trim(),Z=k.trim(),q=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,C);else{let S=cf(s,A,"vertex"),L=cf(s,C,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+R+`
`+S+`
`+L)}else R!==""?$t("WebGLProgram: Program Info Log:",R):(X===""||Z==="")&&(H=!1);H&&(F.diagnostics={runnable:q,programLog:R,vertexShader:{log:X,prefix:v},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(A),s.deleteShader(C),x=new $s(s,m),b=gx(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(m,ax)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}var Cx=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Rx(i){return i===ki||i===$r||i===jr}function Px(i,t,e,n,s,r){let a=new ks,o=new rh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,Q,F,G,z){let k=F.fog,R=G.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||X,Z),H=d[x.type],S=n.precision;x.precision!==null&&(S=n.getMaxPrecision(x.precision),S!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",S,"instead."));let L=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,V=L!==void 0?L.length:0,tt=0;R.morphAttributes.position!==void 0&&(tt=1),R.morphAttributes.normal!==void 0&&(tt=2),R.morphAttributes.color!==void 0&&(tt=3);let it,B,st,j;if(H){let _t=ii[H];it=_t.vertexShader,B=_t.fragmentShader}else{it=x.vertexShader,B=x.fragmentShader;let _t=o.getVertexShaderStage(x),It=o.getFragmentShaderStage(x);o.update(x,_t,It),st=_t.id,j=It.id}let dt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),yt=G.isInstancedMesh===!0,Tt=G.isBatchedMesh===!0,Ct=!!x.map,Dt=!!x.matcap,Pt=!!q,Rt=Pt&&q.isPMREMTexture===!0,Wt=!!x.aoMap,Ot=!!x.lightMap,Vt=!!x.bumpMap&&x.wireframe===!1,Jt=!!x.normalMap,ne=!!x.displacementMap,te=!!x.emissiveMap,re=!!x.metalnessMap,ie=!!x.roughnessMap,pe=x.anisotropy>0,I=x.clearcoat>0,bt=x.diffuseRoughness>0,Mt=x.dispersion>0,wt=x.retroreflectivity>0,ct=x.iridescence>0,Lt=x.sheen>0,Et=x.transmission>0,At=pe&&!!x.anisotropyMap,E=I&&!!x.clearcoatMap,_=I&&!!x.clearcoatNormalMap,W=I&&!!x.clearcoatRoughnessMap,ot=bt&&!!x.diffuseRoughnessMap,at=ct&&!!x.iridescenceMap,P=ct&&!!x.iridescenceThicknessMap,U=Lt&&!!x.sheenColorMap,D=Lt&&!!x.sheenRoughnessMap,O=!!x.specularMap,rt=!!x.specularColorMap,T=!!x.specularIntensityMap,$=Et&&!!x.transmissionMap,J=Et&&!!x.thicknessMap,pt=!!x.gradientMap,ht=!!x.alphaMap,ft=x.alphaTest>0,St=!!x.alphaHash,Y=!!x.extensions,et=ti;x.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(et=i.toneMapping);let ut=Rt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,xt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:B,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:S,batching:Tt,batchingColor:Tt&&G._colorsTexture!==null,instancing:yt,instancingColor:yt&&G.instanceColor!==null,instancingMorph:yt&&G.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Dt,envMap:Pt,envMapMode:Pt&&q.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?ut.length-1:null,envMapSize:Rt?ut[0].width:null,aoMap:Wt,lightMap:Ot,bumpMap:Vt,normalMap:Jt,displacementMap:ne,emissiveMap:te,normalMapObjectSpace:Jt&&x.normalMapType===Nu,normalMapTangentSpace:Jt&&x.normalMapType===ml,packedNormalMap:Jt&&x.normalMapType===ml&&Rx(x.normalMap.format),metalnessMap:re,roughnessMap:ie,anisotropy:pe,anisotropyMap:At,clearcoat:I,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:bt,diffuseRoughnessMap:ot,dispersion:Mt,retroreflection:wt,iridescence:ct,iridescenceMap:at,iridescenceThicknessMap:P,sheen:Lt,sheenColorMap:U,sheenRoughnessMap:D,specularMap:O,specularColorMap:rt,specularIntensityMap:T,transmission:Et,transmissionMap:$,thicknessMap:J,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:St,combine:x.combine,mapUv:Ct&&f(x.map.channel),aoMapUv:Wt&&f(x.aoMap.channel),lightMapUv:Ot&&f(x.lightMap.channel),bumpMapUv:Vt&&f(x.bumpMap.channel),normalMapUv:Jt&&f(x.normalMap.channel),displacementMapUv:ne&&f(x.displacementMap.channel),emissiveMapUv:te&&f(x.emissiveMap.channel),metalnessMapUv:re&&f(x.metalnessMap.channel),roughnessMapUv:ie&&f(x.roughnessMap.channel),anisotropyMapUv:At&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:P&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:U&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:D&&f(x.sheenRoughnessMap.channel),specularMapUv:O&&f(x.specularMap.channel),specularColorMapUv:rt&&f(x.specularColorMap.channel),specularIntensityMapUv:T&&f(x.specularIntensityMap.channel),transmissionMapUv:$&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ht&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Jt||pe),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!R.attributes.uv&&(Ct||ht),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:te&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Y&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&x.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Q in x.defines)b.push(Q),b.push(x.defines[Q]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=d[x.type],Q;if(b){let F=ii[b];Q=Yu.clone(F.uniforms)}else Q=x.uniforms;return Q}function N(x,b){let Q=h.get(b);return Q!==void 0?++Q.usedTimes:(Q=new Ex(i,b,x,s),c.push(Q),h.set(b,Q)),Q}function A(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:N,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:M}}function Ix(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,g,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=g,y.group=p),t++,y}function l(d,f,m,v,g,p,y){y.reversedDepth===!0&&(g=-g);let N=o(d,f,m,v,g,p);m.transmission>0?n.push(N):m.transparent===!0?s.push(N):e.push(N)}function c(d,f,m,v,g,p){let y=o(d,f,m,v,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Lx),n.length>1&&n.sort(f||pf),s.length>1&&s.sort(f||pf)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mf,i.set(n,[a])):s>=r.length?(a=new mf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new jt};break;case"SpotLight":e={position:new K,direction:new K,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new ye,a=new ye;function o(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,N=0,A=0,C=0,M=0,x=0,b=0,Q=0,F=0;c.sort(Ox);for(let z=0,k=c.length;z<k;z++){let R=c[z],X=R.color,Z=R.intensity,q=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ki?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=X.r*Z,u+=X.g*Z,d+=X.b*Z;else if(R.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(R.sh.coefficients[S],Z);F++}else if(R.isSunLight){let S=t.get(R);if(S.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let L=R.shadow,V=e.get(R);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[m]=V,n.sunShadowMap[m]=H;let tt=L.getViewportCount();for(let it=0;it<tt;it++)n.sunShadowMatrix[v+it]=L.getMatrix(it),n.sunShadowCascade[v+it]=L._cascadeData[it];v+=tt,m++}n.sun[f]=S,f++}else if(R.isDirectionalLight){let S=t.get(R);if(S.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let L=R.shadow,V=e.get(R);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=R.shadow.matrix,C++}n.directional[g]=S,g++}else if(R.isSpotLight){let S=t.get(R);S.position.setFromMatrixPosition(R.matrixWorld),S.color.copy(X).multiplyScalar(Z),S.distance=q,S.coneCos=Math.cos(R.angle),S.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),S.decay=R.decay,n.spot[y]=S;let L=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,L.updateMatrices(R),R.castShadow&&Q++),n.spotLightMatrix[y]=L.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=H,x++}y++}else if(R.isRectAreaLight){let S=t.get(R);S.color.copy(X).multiplyScalar(Z),S.halfWidth.set(R.width*.5,0,0),S.halfHeight.set(0,R.height*.5,0),n.rectArea[N]=S,N++}else if(R.isPointLight){let S=t.get(R);if(S.color.copy(R.color).multiplyScalar(R.intensity),S.distance=R.distance,S.decay=R.decay,R.castShadow){let L=R.shadow,V=e.get(R);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,V.shadowCameraNear=L.camera.near,V.shadowCameraFar=L.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=S,p++}else if(R.isHemisphereLight){let S=t.get(R);S.skyColor.copy(R.color).multiplyScalar(Z),S.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[A]=S,A++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let G=n.hash;(G.sunLength!==f||G.directionalLength!==g||G.pointLength!==p||G.spotLength!==y||G.rectAreaLength!==N||G.hemiLength!==A||G.numSunShadows!==m||G.numDirectionalShadows!==C||G.numPointShadows!==M||G.numSpotShadows!==x||G.numSpotMaps!==b||G.numLightProbes!==F)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=N,n.point.length=p,n.hemi.length=A,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-Q,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=F,G.sunLength=f,G.directionalLength=g,G.pointLength=p,G.spotLength=y,G.rectAreaLength=N,G.hemiLength=A,G.numSunShadows=m,G.numDirectionalShadows=C,G.numPointShadows=M,G.numSpotShadows=x,G.numSpotMaps=b,G.numLightProbes=F,n.version=Fx++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let y=0,N=c.length;y<N;y++){let A=c[y];if(A.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(p),u++}else if(A.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),d++}else if(A.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),m++}else if(A.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(p),f++}else if(A.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function gf(i){let t=new Bx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gf(i),t.set(s,[o])):r>=a.length?(o=new gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Hx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],xf=new ye,Qr=new K,th=new K;function Wx(i,t,e){let n=new Fi,s=new Ft,r=new Ft,a=new Re,o=new xo,l=new _o,c={},h=e.maxTextureSize,u={[Qn]:je,[je]:Qn,[Ae]:Ae},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:kx,fragmentShader:Vx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new De(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let p=this.type;this.render=function(M,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===uu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);let Q=i.getRenderTarget(),F=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),z=i.state;z.setBlending(rs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==this.type;k&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(X=>X.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,X=M.length;R<X;R++){let Z=M[R],q=Z.shadow;if(q===void 0){$t("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let H=q.getFrameExtents();s.multiply(H),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,q.mapSize.y=r.y));let S=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=S,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ys){if(Z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new $e(s.x,s.y,{format:ki,type:Mn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Hn(s.x,s.y,Wn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=gi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xe,q.map.depthTexture.magFilter=Xe}else Z.isPointLight?(q.map=new ea(s.x),q.map.depthTexture=new Pr(s.x,yn)):(q.map=new $e(s.x,s.y),q.map.depthTexture=new Hn(s.x,s.y,yn)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=gi,this.type===ss?(q.map.depthTexture.compareFunction=S?zc:Bc,q.map.depthTexture.minFilter=hn,q.map.depthTexture.magFilter=hn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xe,q.map.depthTexture.magFilter=Xe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let L=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,b);let V=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let tt=0;tt<L;tt++){let it=q.getCamera(tt);if(Z.isPointLight){let B=q.camera,st=q.matrix,j=Z.distance||B.far;j!==B.far&&(B.far=j,B.updateProjectionMatrix()),Qr.setFromMatrixPosition(Z.matrixWorld),B.position.copy(Qr),th.copy(B.position),th.add(Gx[tt]),B.up.copy(Hx[tt]),B.lookAt(th),B.updateMatrixWorld(),st.makeTranslation(-Qr.x,-Qr.y,-Qr.z),xf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q._frustum.setFromProjectionMatrix(xf,B.coordinateSystem,B.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(q.map),i.clear());let B=q.getViewport(tt);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),z.viewport(a)}n=q.getFrustum(tt),A(x,b,it,Z,V,this.type)}q.isPointLightShadow!==!0&&this.type===Ys&&y(q,b),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(Q,F,G)};function y(M,x){let b=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $e(s.x,s.y,{format:ki,type:Mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,f,v,null)}function N(M,x,b,Q){let F=null,G=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)F=G;else if(F=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=F.uuid,k=x.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let X=R[k];X===void 0&&(X=F.clone(),R[k]=X,x.addEventListener("dispose",C)),F=X}if(F.visible=x.visible,F.wireframe=x.wireframe,Q===Ys?F.side=x.shadowSide!==null?x.shadowSide:x.side:F.side=x.shadowSide!==null?x.shadowSide:u[x.side],F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,b.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let z=i.properties.get(F);z.light=b}return F}function A(M,x,b,Q,F,G){if(M.visible===!1)return;if(M.layers.test(F)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===Ys)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let R=t.update(M),X=M.material;if(Array.isArray(X)){let Z=R.groups;for(let q=0,H=Z.length;q<H;q++){let S=Z[q],L=X[S.materialIndex];if(L&&L.visible){let V=N(M,L,Q,G);M.onBeforeShadow(i,M,x,b,R,V,S),i.renderBufferDirect(b,null,R,V,M,S),M.onAfterShadow(i,M,x,b,R,V,S)}}}else if(X.visible){let Z=N(M,X,Q,G);M.onBeforeShadow(i,M,x,b,R,Z,null),i.renderBufferDirect(b,null,R,Z,M,null),M.onAfterShadow(i,M,x,b,R,Z,null)}}let k=M.children;for(let R=0,X=k.length;R<X;R++)A(k[R],x,b,Q,F,G)}function C(M){M.target.removeEventListener("dispose",C);for(let b in c){let Q=c[b],F=M.target.uuid;F in Q&&(Q[F].dispose(),delete Q[F])}}}function Xx(i,t){function e(){let T=!1,$=new Re,J=null,pt=new Re(0,0,0,0);return{setMask:function(ht){J!==ht&&!T&&(i.colorMask(ht,ht,ht,ht),J=ht)},setLocked:function(ht){T=ht},setClear:function(ht,ft,St,Y,et){et===!0&&(ht*=Y,ft*=Y,St*=Y),$.set(ht,ft,St,Y),pt.equals($)===!1&&(i.clearColor(ht,ft,St,Y),pt.copy($))},reset:function(){T=!1,J=null,pt.set(-1,0,0,0)}}}function n(){let T=!1,$=!1,J=null,pt=null,ht=null;return{setReversed:function(ft){if($!==ft){let St=t.get("EXT_clip_control");ft?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),$=ft;let Y=ht;ht=null,this.setClear(Y)}},getReversed:function(){return $},setTest:function(ft){ft?lt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(ft){J!==ft&&!T&&(i.depthMask(ft),J=ft)},setFunc:function(ft){if($&&(ft=Wu[ft]),pt!==ft){switch(ft){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ft}},setLocked:function(ft){T=ft},setClear:function(ft){ht!==ft&&(ht=ft,$&&(ft=1-ft),i.clearDepth(ft))},reset:function(){T=!1,J=null,pt=null,ht=null,$=!1}}}function s(){let T=!1,$=null,J=null,pt=null,ht=null,ft=null,St=null,Y=null,et=null;return{setTest:function(ut){T||(ut?lt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(ut){$!==ut&&!T&&(i.stencilMask(ut),$=ut)},setFunc:function(ut,xt,_t){(J!==ut||pt!==xt||ht!==_t)&&(i.stencilFunc(ut,xt,_t),J=ut,pt=xt,ht=_t)},setOp:function(ut,xt,_t){(ft!==ut||St!==xt||Y!==_t)&&(i.stencilOp(ut,xt,_t),ft=ut,St=xt,Y=_t)},setLocked:function(ut){T=ut},setClear:function(ut){et!==ut&&(i.clearStencil(ut),et=ut)},reset:function(){T=!1,$=null,J=null,pt=null,ht=null,ft=null,St=null,Y=null,et=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,N=null,A=null,C=null,M=null,x=null,b=new jt(0,0,0),Q=0,F=!1,G=null,z=null,k=null,R=null,X=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,S=i.getParameter(i.VERSION);S.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(S)[1]),q=H>=1):S.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),q=H>=2);let L=null,V={},tt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),B=new Re().fromArray(tt),st=new Re().fromArray(it);function j(T,$,J,pt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(T,ft),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<J;St++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D($+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let dt={};dt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Us),Vt(!1),Jt(_c),lt(i.CULL_FACE),Wt(rs);function lt(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function yt(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function Tt(T,$){return d[T]!==$?(i.bindFramebuffer(T,$),d[T]=$,T===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),T===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ct(T,$){let J=m,pt=!1;if(T){J=f.get($),J===void 0&&(J=[],f.set($,J));let ht=T.textures;if(J.length!==ht.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,St=ht.length;ft<St;ft++)J[ft]=i.COLOR_ATTACHMENT0+ft;J.length=ht.length,pt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,pt=!0);pt&&i.drawBuffers(J)}function Dt(T){return v!==T?(i.useProgram(T),v=T,!0):!1}let Pt={[os]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};Pt[mu]=i.MIN,Pt[gu]=i.MAX;let Rt={[xu]:i.ZERO,[_u]:i.ONE,[vu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(T,$,J,pt,ht,ft,St,Y,et,ut){if(T===rs){g===!0&&(yt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),T!==fu){if(T!==p||ut!==F){if((y!==os||C!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,C=os),ut)switch(T){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",T);break}else switch(T){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",T);break}N=null,A=null,M=null,x=null,b.set(0,0,0),Q=0,p=T,F=ut}return}ht=ht||$,ft=ft||J,St=St||pt,($!==y||ht!==C)&&(i.blendEquationSeparate(Pt[$],Pt[ht]),y=$,C=ht),(J!==N||pt!==A||ft!==M||St!==x)&&(i.blendFuncSeparate(Rt[J],Rt[pt],Rt[ft],Rt[St]),N=J,A=pt,M=ft,x=St),(Y.equals(b)===!1||et!==Q)&&(i.blendColor(Y.r,Y.g,Y.b,et),b.copy(Y),Q=et),p=T,F=!1}function Ot(T,$){T.side===Ae?yt(i.CULL_FACE):lt(i.CULL_FACE);let J=T.side===je;$&&(J=!J),Vt(J),T.blending===Zs&&T.transparent===!1?Wt(rs):Wt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let pt=T.stencilWrite;o.setTest(pt),pt&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),te(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(T){G!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),G=T)}function Jt(T){T!==cu?(lt(i.CULL_FACE),T!==z&&(T===_c?i.cullFace(i.BACK):T===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),z=T}function ne(T){T!==k&&(q&&i.lineWidth(T),k=T)}function te(T,$,J){T?(lt(i.POLYGON_OFFSET_FILL),(R!==$||X!==J)&&(R=$,X=J,a.getReversed()&&($=-$,J=-J),i.polygonOffset($,J))):yt(i.POLYGON_OFFSET_FILL)}function re(T){T?lt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function ie(T){T===void 0&&(T=i.TEXTURE0+Z-1),L!==T&&(i.activeTexture(T),L=T)}function pe(T,$,J){J===void 0&&(L===null?J=i.TEXTURE0+Z-1:J=L);let pt=V[J];pt===void 0&&(pt={type:void 0,texture:void 0},V[J]=pt),(pt.type!==T||pt.texture!==$)&&(L!==J&&(i.activeTexture(J),L=J),i.bindTexture(T,$||dt[T]),pt.type=T,pt.texture=$)}function I(){let T=V[L];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(T){Qt("WebGLState:",T)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(T){Qt("WebGLState:",T)}}function wt(){try{i.texSubImage2D(...arguments)}catch(T){Qt("WebGLState:",T)}}function ct(){try{i.texSubImage3D(...arguments)}catch(T){Qt("WebGLState:",T)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Qt("WebGLState:",T)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Qt("WebGLState:",T)}}function At(){try{i.texStorage2D(...arguments)}catch(T){Qt("WebGLState:",T)}}function E(){try{i.texStorage3D(...arguments)}catch(T){Qt("WebGLState:",T)}}function _(){try{i.texImage2D(...arguments)}catch(T){Qt("WebGLState:",T)}}function W(){try{i.texImage3D(...arguments)}catch(T){Qt("WebGLState:",T)}}function ot(T){return u[T]!==void 0?u[T]:i.getParameter(T)}function at(T,$){u[T]!==$&&(i.pixelStorei(T,$),u[T]=$)}function P(T){B.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),B.copy(T))}function U(T){st.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),st.copy(T))}function D(T,$){let J=c.get($);J===void 0&&(J=new WeakMap,c.set($,J));let pt=J.get(T);pt===void 0&&(pt=i.getUniformBlockIndex($,T.name),i.uniformBlockBinding($,pt,pt),J.set(T,pt))}function O(T,$,J){let ht=c.get($).get(T);l[ht]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,J),l[ht]=J)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},L=null,V={},d={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,N=null,A=null,C=null,M=null,x=null,b=new jt(0,0,0),Q=0,F=!1,G=null,z=null,k=null,R=null,X=null,B.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:yt,bindFramebuffer:Tt,drawBuffers:Ct,useProgram:Dt,setBlending:Wt,setMaterial:Ot,setFlipSided:Vt,setCullFace:Jt,setLineWidth:ne,setPolygonOffset:te,setScissorTest:re,activeTexture:ie,bindTexture:pe,unbindTexture:I,compressedTexImage2D:bt,compressedTexImage3D:Mt,texImage2D:_,texImage3D:W,pixelStorei:at,getParameter:ot,updateUBOMapping:D,uniformBlockBinding:O,texStorage2D:At,texStorage3D:E,texSubImage2D:wt,texSubImage3D:ct,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Et,scissor:P,viewport:U,reset:rt}}function qx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,_){return g?new OffscreenCanvas(E,_):Os("canvas")}function y(E,_,W){let ot=1,at=At(E);if((at.width>W||at.height>W)&&(ot=W/Math.max(at.width,at.height)),ot<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(ot*at.width),U=Math.floor(ot*at.height);d===void 0&&(d=p(P,U));let D=_?p(P,U):d;return D.width=P,D.height=U,D.getContext("2d").drawImage(E,0,0,P,U),$t("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+P+"x"+U+")."),D}else return"data"in E&&$t("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),E;return E}function N(E){return E.generateMipmaps}function A(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,_,W,ot,at,P=!1){if(E!==null){if(i[E]!==void 0)return i[E];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let U;ot&&(U=t.get("EXT_texture_norm16"),U||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=_;if(_===i.RED&&(W===i.FLOAT&&(D=i.R32F),W===i.HALF_FLOAT&&(D=i.R16F),W===i.UNSIGNED_BYTE&&(D=i.R8),W===i.UNSIGNED_SHORT&&U&&(D=U.R16_EXT),W===i.SHORT&&U&&(D=U.R16_SNORM_EXT)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(D=i.R8UI),W===i.UNSIGNED_SHORT&&(D=i.R16UI),W===i.UNSIGNED_INT&&(D=i.R32UI),W===i.BYTE&&(D=i.R8I),W===i.SHORT&&(D=i.R16I),W===i.INT&&(D=i.R32I)),_===i.RG&&(W===i.FLOAT&&(D=i.RG32F),W===i.HALF_FLOAT&&(D=i.RG16F),W===i.UNSIGNED_BYTE&&(D=i.RG8),W===i.UNSIGNED_SHORT&&U&&(D=U.RG16_EXT),W===i.SHORT&&U&&(D=U.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(D=i.RG8UI),W===i.UNSIGNED_SHORT&&(D=i.RG16UI),W===i.UNSIGNED_INT&&(D=i.RG32UI),W===i.BYTE&&(D=i.RG8I),W===i.SHORT&&(D=i.RG16I),W===i.INT&&(D=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(D=i.RGB8UI),W===i.UNSIGNED_SHORT&&(D=i.RGB16UI),W===i.UNSIGNED_INT&&(D=i.RGB32UI),W===i.BYTE&&(D=i.RGB8I),W===i.SHORT&&(D=i.RGB16I),W===i.INT&&(D=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),W===i.UNSIGNED_INT&&(D=i.RGBA32UI),W===i.BYTE&&(D=i.RGBA8I),W===i.SHORT&&(D=i.RGBA16I),W===i.INT&&(D=i.RGBA32I)),_===i.RGB&&(W===i.UNSIGNED_SHORT&&U&&(D=U.RGB16_EXT),W===i.SHORT&&U&&(D=U.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),_===i.RGBA){let O=P?yr:xe.getTransfer(at);W===i.FLOAT&&(D=i.RGBA32F),W===i.HALF_FLOAT&&(D=i.RGBA16F),W===i.UNSIGNED_BYTE&&(D=O===Se?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&U&&(D=U.RGBA16_EXT),W===i.SHORT&&U&&(D=U.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function x(E,_){let W;return E?_===null||_===yn||_===cs?W=i.DEPTH24_STENCIL8:_===Wn?W=i.DEPTH32F_STENCIL8:_===Ks&&(W=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===yn||_===cs?W=i.DEPTH_COMPONENT24:_===Wn?W=i.DEPTH_COMPONENT32F:_===Ks&&(W=i.DEPTH_COMPONENT16),W}function b(E,_){return N(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xe&&E.minFilter!==hn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function Q(E){let _=new WeakRef(E);n.get(E).__ref=_,m.add(_),v.register(E,_,_)}function F(E){let _=n.get(E).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function G(E){k(E.target)}function z(E){R(E.target)}function k(E){E.removeEventListener("dispose",G),F(E),Z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function R(E){E.removeEventListener("dispose",z),F(E),H(E)}function X(){for(let E of m){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?R(_):k(_))}m.clear(),u.clear()}function Z(E){let _=n.get(E);if(_.__webglInit===void 0)return;let W=E.source,ot=f.get(W);if(ot){let at=ot[_.__cacheKey];at.usedTimes--,at.usedTimes===0&&q(E),Object.keys(ot).length===0&&f.delete(W)}n.remove(E)}function q(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let W=E.source,ot=f.get(W);delete ot[_.__cacheKey],a.memory.textures--}function H(E){let _=n.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&k(W),E.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(_.__webglFramebuffer[at]))for(let P=0;P<_.__webglFramebuffer[at].length;P++)i.deleteFramebuffer(_.__webglFramebuffer[at][P]);else i.deleteFramebuffer(_.__webglFramebuffer[at]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[at])}else{if(Array.isArray(_.__webglFramebuffer))for(let at=0;at<_.__webglFramebuffer.length;at++)i.deleteFramebuffer(_.__webglFramebuffer[at]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let at=0;at<_.__webglColorRenderbuffer.length;at++)_.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[at]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ot=E.textures;for(let at=0,P=ot.length;at<P;at++){let U=n.get(ot[at]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(ot[at])}n.remove(E)}let S=0;function L(){S=0}function V(){return S}function tt(E){S=E}function it(){let E=S;return E>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),S+=1,E}function B(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function st(E,_){let W=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let ot=E.image;if(ot===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(W,E,_);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function j(E,_){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Ot(W,E,_);return}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function dt(E,_){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Ot(W,E,_);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function lt(E,_){let W=n.get(E);if(E.version>0&&W.__version!==E.version){Vt(W,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let yt={[Jn]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[mi]:i.MIRRORED_REPEAT},Tt={[Xe]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Ct={[Fu]:i.NEVER,[kc]:i.ALWAYS,[Ou]:i.LESS,[Bc]:i.LEQUAL,[Bu]:i.EQUAL,[zc]:i.GEQUAL,[zu]:i.GREATER,[ku]:i.NOTEQUAL};function Dt(E,_){if(_.type===Wn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===hn||_.magFilter===Lo||_.magFilter===qr||_.magFilter===_i||_.minFilter===hn||_.minFilter===Lo||_.minFilter===qr||_.minFilter===_i)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,yt[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,yt[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,yt[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Tt[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Tt[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ct[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xe||_.minFilter!==qr&&_.minFilter!==_i||_.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Pt(E,_){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",G),Q(_));let ot=_.source,at=f.get(ot);at===void 0&&(at={},f.set(ot,at));let P=B(_);if(P!==E.__cacheKey){at[P]===void 0&&(at[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[P].usedTimes++;let U=at[E.__cacheKey];U!==void 0&&(at[E.__cacheKey].usedTimes--,U.usedTimes===0&&q(_)),E.__cacheKey=P,E.__webglTexture=at[P].texture}return W}function Rt(E,_,W){return Math.floor(Math.floor(E/W)/_)}function Wt(E,_,W,ot){let P=E.updateRanges;if(P.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,W,ot,_.data);else{P.sort((T,$)=>T.start-$.start);let U=0;for(let T=1;T<P.length;T++){let $=P[U],J=P[T],pt=$.start+$.count,ht=Rt(J.start,_.width,4),ft=Rt($.start,_.width,4);J.start<=pt+1&&ht===ft&&Rt(J.start+J.count-1,_.width,4)===ht?$.count=Math.max($.count,J.start+J.count-$.start):(++U,P[U]=J)}P.length=U+1;let D=e.getParameter(i.UNPACK_ROW_LENGTH),O=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let T=0,$=P.length;T<$;T++){let J=P[T],pt=Math.floor(J.start/4),ht=Math.ceil(J.count/4),ft=pt%_.width,St=Math.floor(pt/_.width),Y=ht,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,ft,St,Y,et,W,ot,_.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,D),e.pixelStorei(i.UNPACK_SKIP_PIXELS,O),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Ot(E,_,W){let ot=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ot=i.TEXTURE_3D);let at=Pt(E,_),P=_.source;e.bindTexture(ot,E.__webglTexture,i.TEXTURE0+W);let U=n.get(P);if(P.version!==U.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let et=xe.getPrimaries(xe.workingColorSpace),ut=_.colorSpace===Sn?null:xe.getPrimaries(_.colorSpace),xt=_.colorSpace===Sn||et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let O=y(_.image,!1,s.maxTextureSize);O=Et(_,O);let rt=r.convert(_.format,_.colorSpace),T=r.convert(_.type),$=M(_.internalFormat,rt,T,_.normalized,_.colorSpace,_.isVideoTexture);Dt(ot,_);let J,pt=_.mipmaps,ht=_.isVideoTexture!==!0,ft=U.__version===void 0||at===!0,St=P.dataReady,Y=b(_,O);if(_.isDepthTexture)$=x(_.format===vi,_.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,$,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,$,O.width,O.height,0,rt,T,null));else if(_.isDataTexture)if(pt.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Y,$,pt[0].width,pt[0].height);for(let et=0,ut=pt.length;et<ut;et++)J=pt[et],ht?St&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,rt,T,J.data):e.texImage2D(i.TEXTURE_2D,et,$,J.width,J.height,0,rt,T,J.data);_.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,Y,$,O.width,O.height),St&&Wt(_,O,rt,T)):e.texImage2D(i.TEXTURE_2D,0,$,O.width,O.height,0,rt,T,O.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,$,pt[0].width,pt[0].height,O.depth);for(let et=0,ut=pt.length;et<ut;et++)if(J=pt[et],_.format!==Xn)if(rt!==null)if(ht){if(St)if(_.layerUpdates.size>0){let xt=jc(J.width,J.height,_.format,_.type);for(let _t of _.layerUpdates){let It=J.data.subarray(_t*xt/J.data.BYTES_PER_ELEMENT,(_t+1)*xt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,_t,J.width,J.height,1,rt,It)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,J.width,J.height,O.depth,rt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,$,J.width,J.height,O.depth,0,J.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,J.width,J.height,O.depth,rt,T,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,$,J.width,J.height,O.depth,0,rt,T,J.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Y,$,pt[0].width,pt[0].height);for(let et=0,ut=pt.length;et<ut;et++)J=pt[et],_.format!==Xn?rt!==null?ht?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,rt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,et,$,J.width,J.height,0,J.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?St&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,rt,T,J.data):e.texImage2D(i.TEXTURE_2D,et,$,J.width,J.height,0,rt,T,J.data)}else if(_.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,$,O.width,O.height,O.depth),St)if(_.layerUpdates.size>0){let et=jc(O.width,O.height,_.format,_.type);for(let ut of _.layerUpdates){let xt=O.data.subarray(ut*et/O.data.BYTES_PER_ELEMENT,(ut+1)*et/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,O.width,O.height,1,rt,T,xt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,rt,T,O.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,O.width,O.height,O.depth,0,rt,T,O.data);else if(_.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,Y,$,O.width,O.height,O.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,rt,T,O.data)):e.texImage3D(i.TEXTURE_3D,0,$,O.width,O.height,O.depth,0,rt,T,O.data);else if(_.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,Y,$,O.width,O.height);else{let et=O.width,ut=O.height;for(let xt=0;xt<Y;xt++)e.texImage2D(i.TEXTURE_2D,xt,$,et,ut,0,rt,T,null),et>>=1,ut>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let et=i.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),O.parentNode!==et){et.appendChild(O),u.add(_),et.onpaint=ut=>{let xt=ut.changedElements;for(let _t of u)xt.includes(_t.image)&&(_t.needsUpdate=!0)},et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,O);else{let xt=i.RGBA,_t=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xt,_t,It,O)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&ft){let et=At(pt[0]);e.texStorage2D(i.TEXTURE_2D,Y,$,et.width,et.height)}for(let et=0,ut=pt.length;et<ut;et++)J=pt[et],ht?St&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,rt,T,J):e.texImage2D(i.TEXTURE_2D,et,$,rt,T,J);_.generateMipmaps=!1}else if(ht){if(ft){let et=At(O);e.texStorage2D(i.TEXTURE_2D,Y,$,et.width,et.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,T,O)}else e.texImage2D(i.TEXTURE_2D,0,$,rt,T,O);N(_)&&_.mipmapsAutoUpdate===!0&&A(ot),U.__version=P.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Vt(E,_,W){if(_.image.length!==6)return;let ot=Pt(E,_),at=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let P=n.get(at);if(at.version!==P.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let U=xe.getPrimaries(xe.workingColorSpace),D=_.colorSpace===Sn?null:xe.getPrimaries(_.colorSpace),O=_.colorSpace===Sn||U===D?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let rt=_.isCompressedTexture||_.image[0].isCompressedTexture,T=_.image[0]&&_.image[0].isDataTexture,$=[];for(let _t=0;_t<6;_t++)!rt&&!T?$[_t]=y(_.image[_t],!0,s.maxCubemapSize):$[_t]=T?_.image[_t].image:_.image[_t],$[_t]=Et(_,$[_t]);let J=$[0],pt=r.convert(_.format,_.colorSpace),ht=r.convert(_.type),ft=M(_.internalFormat,pt,ht,_.normalized,_.colorSpace),St=_.isVideoTexture!==!0,Y=P.__version===void 0||ot===!0,et=at.dataReady,ut=b(_,J);Dt(i.TEXTURE_CUBE_MAP,_);let xt;if(_.isDepthTexture){if(ft=x(_.format===vi,_.type),Y)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,J.width,J.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,J.width,J.height,0,pt,ht,null)}else if(rt){St&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ft,J.width,J.height);for(let _t=0;_t<6;_t++){xt=$[_t].mipmaps;for(let It=0;It<xt.length;It++){let zt=xt[It];_.format!==Xn?pt!==null?St?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It,0,0,zt.width,zt.height,pt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It,ft,zt.width,zt.height,0,zt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It,0,0,zt.width,zt.height,pt,ht,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It,ft,zt.width,zt.height,0,pt,ht,zt.data)}}}else{if(xt=_.mipmaps,St&&Y){xt.length>0&&ut++;let _t=At($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ft,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(T){St?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,$[_t].width,$[_t].height,pt,ht,$[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,$[_t].width,$[_t].height,0,pt,ht,$[_t].data);for(let It=0;It<xt.length;It++){let ce=xt[It].image[_t].image;St?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It+1,0,0,ce.width,ce.height,pt,ht,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It+1,ft,ce.width,ce.height,0,pt,ht,ce.data)}}else{St?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,pt,ht,$[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,pt,ht,$[_t]);for(let It=0;It<xt.length;It++){let zt=xt[It];St?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It+1,0,0,pt,ht,zt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It+1,ft,pt,ht,zt.image[_t])}}}N(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),P.__version=at.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Jt(E,_,W,ot,at,P){let U=r.convert(W.format,W.colorSpace),D=r.convert(W.type),O=M(W.internalFormat,U,D,W.normalized,W.colorSpace),rt=n.get(_),T=n.get(W);if(T.__renderTarget=_,!rt.__hasExternalTextures){let $=Math.max(1,_.width>>P),J=Math.max(1,_.height>>P);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,P,O,$,J,_.depth,0,U,D,null):e.texImage2D(at,P,O,$,J,0,U,D,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ct(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,at,T.__webglTexture,0,wt(_)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,at,T.__webglTexture,P),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(E,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let ot=_.depthTexture,at=ot&&ot.isDepthTexture?ot.type:null,P=x(_.stencilBuffer,at),U=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(_),P,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(_),P,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,P,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,E)}else{let ot=_.textures;for(let at=0;at<ot.length;at++){let P=ot[at],U=r.convert(P.format,P.colorSpace),D=r.convert(P.type),O=M(P.internalFormat,U,D,P.normalized,P.colorSpace);ct(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(_),O,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(_),O,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,O,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(E,_,W){let ot=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(_.depthTexture);at.__renderTarget=_;let P=ot?_.depthTexture.image[0]:_.depthTexture.image;(!at.__webglTexture||P.width!==_.width||P.height!==_.height)&&(P.width=_.width,P.height=_.height,_.depthTexture.needsUpdate=!0),ot?lt(_.depthTexture,0):st(_.depthTexture,0);let U=at.__webglTexture,D=wt(_),O=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,rt=_.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===gi)ct(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,O,U,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,rt,O,U,0);else if(_.depthTexture.format===vi)ct(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,O,U,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,rt,O,U,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(E){let _=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let ot=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ot){let at=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ot.removeEventListener("dispose",at)};ot.addEventListener("dispose",at),_.__depthDisposeCallback=at}_.__boundDepthTexture=ot}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)te(_.__webglFramebuffer[ot],E,ot);else E.texture.mipmaps.length>0?te(_.__webglFramebuffer[0],E,0):te(_.__webglFramebuffer,E,0);else if(W){_.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ot]),_.__webglDepthbuffer[ot]===void 0)_.__webglDepthbuffer[ot]=i.createRenderbuffer(),ne(_.__webglDepthbuffer[ot],E,!1);else{let at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=_.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,P)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ne(_.__webglDepthbuffer,E,!1);else{let at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,P)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,_,W){let ot=n.get(E);_!==void 0&&Jt(ot.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&re(E)}function pe(E){let _=E.texture,W=n.get(E),ot=n.get(_);E.addEventListener("dispose",z),Q(E);let at=E.textures,P=E.isWebGLCubeRenderTarget===!0,U=at.length>1;if(U||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=_.version,a.memory.textures++),P){W.__webglFramebuffer=[];for(let D=0;D<6;D++)if(_.mipmaps.length>0){W.__webglFramebuffer[D]=[];for(let O=0;O<_.mipmaps.length;O++)W.__webglFramebuffer[D][O]=i.createFramebuffer()}else W.__webglFramebuffer[D]=i.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let D=0;D<_.mipmaps.length;D++)W.__webglFramebuffer[D]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(U)for(let D=0,O=at.length;D<O;D++){let rt=n.get(at[D]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let D=0;D<at.length;D++){let O=at[D];W.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[D]);let rt=r.convert(O.format,O.colorSpace),T=r.convert(O.type),$=M(O.internalFormat,rt,T,O.normalized,O.colorSpace,E.isXRRenderTarget===!0),J=wt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,$,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,W.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(W.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,_);for(let D=0;D<6;D++)if(_.mipmaps.length>0)for(let O=0;O<_.mipmaps.length;O++)Jt(W.__webglFramebuffer[D][O],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,O);else Jt(W.__webglFramebuffer[D],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);N(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(U){for(let D=0,O=at.length;D<O;D++){let rt=at[D],T=n.get(rt),$=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,T.__webglTexture),Dt($,rt),Jt(W.__webglFramebuffer,E,rt,i.COLOR_ATTACHMENT0+D,$,0),N(rt)&&A($)}e.unbindTexture()}else{let D=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,ot.__webglTexture),Dt(D,_),_.mipmaps.length>0)for(let O=0;O<_.mipmaps.length;O++)Jt(W.__webglFramebuffer[O],E,_,i.COLOR_ATTACHMENT0,D,O);else Jt(W.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,D,0);N(_)?A(D):_.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&re(E)}function I(E){let _=E.textures;for(let W=0,ot=_.length;W<ot;W++){let at=_[W];if(N(at)&&at.mipmapsAutoUpdate===!0){let P=C(E),U=n.get(at).__webglTexture;e.bindTexture(P,U),A(P),e.unbindTexture()}}}let bt=[];function Mt(E){if(E.samples>0){if(ct(E)===!1){let _=E.textures,W=E.width,ot=E.height,at=i.COLOR_BUFFER_BIT,P=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(E),D=_.length>1;if(D)for(let rt=0;rt<_.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let rt=0;rt<_.length;rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[rt]);let T=n.get(_[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,at,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+rt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&bt.push(P),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let rt=0;rt<_.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,U.__webglColorRenderbuffer[rt]);let T=n.get(_[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,T,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function wt(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Lt(E){let _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Et(E,_){let W=E.colorSpace,ot=E.format,at=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==vr&&W!==Sn&&(xe.getTransfer(W)===Se?(ot!==Xn||at!==an)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",W)),_}function At(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=L,this.getTextureUnits=V,this.setTextureUnits=tt,this.setTexture2D=st,this.setTexture2DArray=j,this.setTexture3D=dt,this.setTextureCube=lt,this.rebindTextures=ie,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=ct,this.dispose=X}function Yx(i,t){function e(n,s=Sn){let r,a=xe.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Lc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===Xn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===Kr)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Vo||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$r||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===jr||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new oh,p={},y=e.getContextAttributes(),N=null,A=null,C=[],M=[],x=new Ft,b=null,Q=null,F=new Ke;F.viewport=new Re;let G=new Ke;G.viewport=new Re;let z=[F,G],k=new Ro,R=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let st=C[B];return st===void 0&&(st=new Vs,C[B]=st),st.getTargetRaySpace()},this.getControllerGrip=function(B){let st=C[B];return st===void 0&&(st=new Vs,C[B]=st),st.getGripSpace()},this.getHand=function(B){let st=C[B];return st===void 0&&(st=new Vs,C[B]=st),st.getHandSpace()};function Z(B){let st=M.indexOf(B.inputSource);if(st===-1)return;let j=C[st];j!==void 0&&(j.update(B.inputSource,B.frame,c||a),j.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",H);for(let B=0;B<C.length;B++){let st=M[B];st!==null&&(M[B]=null,C[B].disconnect(st))}R=null,X=null,g.reset();for(let B in p)delete p[B];if(t.setRenderTarget(N),f=null,d=null,u=null,s=null,A=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),Q!==null){let B=Q.camera;B.fov=Q.fov,B.zoom=Q.zoom,B.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,dt=null,lt=null;y.depth&&(lt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=y.stencil?vi:gi,dt=y.stencil?cs:yn);let yt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new $e(d.textureWidth,d.textureHeight,{format:Xn,type:an,depthTexture:new Hn(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new $e(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(B){for(let st=0;st<B.removed.length;st++){let j=B.removed[st],dt=M.indexOf(j);dt>=0&&(M[dt]=null,C[dt].disconnect(j))}for(let st=0;st<B.added.length;st++){let j=B.added[st],dt=M.indexOf(j);if(dt===-1){for(let yt=0;yt<C.length;yt++)if(yt>=M.length){M.push(j),dt=yt;break}else if(M[yt]===null){M[yt]=j,dt=yt;break}if(dt===-1)break}let lt=C[dt];lt&&lt.connect(j)}}function S(B,st){st===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(st.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let st=B.near,j=B.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(j=g.depthFar)),k.near=G.near=F.near=st,k.far=G.far=F.far=j,(R!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),R=k.near,X=k.far),k.layers.mask=B.layers.mask|6,F.layers.mask=k.layers.mask&-5,G.layers.mask=k.layers.mask&-3;let dt=B.parent,lt=k.cameras;S(k,dt);for(let yt=0;yt<lt.length;yt++)S(lt[yt],dt);k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse),Q===null&&B.isPerspectiveCamera&&(Q={camera:B,fov:B.fov,zoom:B.zoom}),L(B,k,dt)};function L(B,st,j){j===null?B.matrix.copy(st.matrixWorld):(B.matrix.copy(j.matrixWorld),B.matrix.invert(),B.matrix.multiply(st.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(st.projectionMatrix),B.projectionMatrixInverse.copy(st.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=$i*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(B){return p[B]};let V=null;function tt(B,st){if(h=st.getViewerPose(c||a),m=st,h!==null){let j=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let dt=!1;j.length!==k.cameras.length&&(k.cameras.length=0,dt=!0);for(let Ct=0;Ct<j.length;Ct++){let Dt=j[Ct],Pt=null;if(f!==null)Pt=f.getViewport(Dt);else{let Wt=u.getViewSubImage(d,Dt);Pt=Wt.viewport,Ct===0&&(t.setRenderTargetTextures(A,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(A))}let Rt=z[Ct];Rt===void 0&&(Rt=new Ke,Rt.layers.enable(Ct),Rt.viewport=new Re,z[Ct]=Rt),Rt.matrix.fromArray(Dt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Dt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Ct===0&&(k.matrix.copy(Rt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),dt===!0&&k.cameras.push(Rt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ct=u.getDepthInformation(j[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ct=0;Ct<j.length;Ct++){let Dt=j[Ct].camera;if(Dt){let Pt=p[Dt];Pt||(Pt=new Ir,p[Dt]=Pt);let Rt=u.getCameraImage(Dt);Pt.sourceTexture=Rt}}}}for(let j=0;j<C.length;j++){let dt=M[j],lt=C[j];dt!==null&&lt!==void 0&&lt.update(dt,st,c||a)}V&&V(B,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let it=new _f;it.setAnimationLoop(tt),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}},Kx=new ye,Cf=new ae;Cf.set(-1,0,0,0,1,0,0,0,1);function $x(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Jc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,N,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,A)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,N):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),N=y.envMap,A=y.envMapRotation;N&&(g.envMap.value=N,g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(A)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,N){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=N*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={};function a(y,N){let A=N.program;n.uniformBlockBinding(y,A,s[y.id])}function o(y,N){let A=s[y.id];A===void 0&&(m(y),A=l(y),s[y.id]=A,y.addEventListener("dispose",g));let C=N.program;n.updateUBOMapping(y,C);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let N=i.createBuffer(),A=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function c(y){let N=s[y.id],A=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let M=0,x=A.length;M<x;M++){let b=A[M];if(Array.isArray(b))for(let Q=0,F=b.length;Q<F;Q++)h(b[Q],M,Q,C);else h(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,N,A,C){if(d(y,N,A,C)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let Q=0;Q<x.length;Q++){let F=x[Q],G=v(F,!0);u(F,y.__data,b),b+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function u(y,N,A){typeof y=="number"||typeof y=="boolean"?N[A]=y:y.isMatrix3?(N[A]=y.elements[0],N[A+1]=y.elements[1],N[A+2]=y.elements[2],N[A+3]=0,N[A+4]=y.elements[3],N[A+5]=y.elements[4],N[A+6]=y.elements[5],N[A+7]=0,N[A+8]=y.elements[6],N[A+9]=y.elements[7],N[A+10]=y.elements[8],N[A+11]=0):ArrayBuffer.isView(y)?N.set(y.subarray(0,N.length-A),A):y.toArray(N,A)}function d(y,N,A,C){let M=y.value,x=N+"_"+A;if(Array.isArray(M)){C[x]===void 0&&(C[x]=[]);let b=C[x],Q=!1;for(let F=0;F<M.length;F++)f(M[F],b,F)===!0&&(Q=!0);return Q}return f(M,C,x)}function f(y,N,A){if(N[A]===void 0)return typeof y=="number"||typeof y=="boolean"?N[A]=y:ArrayBuffer.isView(y)?N[A]=y.slice():N[A]=y.clone(),!0;{let C=N[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return N[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(y){let N=y.uniforms,A=0,C=16;for(let x=0,b=N.length;x<b;x++){let Q=Array.isArray(N[x])?N[x]:[N[x]];for(let F=0,G=Q.length;F<G;F++){let z=Q[F],k=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(N[x])||Array.isArray(z.value),X=A;for(let q=0,H=k.length;q<H;q++){let S=k[q],L=v(S,R),V=A%C,tt=V%L.boundary,it=V+tt;A+=tt,it!==0&&C-it<L.storage&&(A+=C-it),q===0&&(X=A),A+=L.storage}let Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((A-X)/Float32Array.BYTES_PER_ELEMENT),z.__offset=X}}let M=A%C;return M>0&&(A+=C-M),y.__size=A,y.__cache={},this}function v(y,N){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),N===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(y){let N=y.target;N.removeEventListener("dispose",g),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function t_(){return ni===null&&(ni=new no(Qx,16,16,ki,Mn),ni.name="DFG_LUT",ni.minFilter=hn,ni.magFilter=hn,ni.wrapS=Tn,ni.wrapT=Tn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var yl=class{constructor(t={}){let{canvas:e=Vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,g=new Set([Bo,Oo,Fo]),p=new Set([an,yn,Ks,cs,No,Uo]),y=new Uint32Array(4),N=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},C=null,M=null,x=[],b=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,G=!1,z=null,k=null,R=null,X=null;this._outputColorSpace=Je;let Z=0,q=0,H=null,S=-1,L=null,V=new Re,tt=new Re,it=null,B=new jt(0),st=0,j=e.width,dt=e.height,lt=1,yt=null,Tt=null,Ct=new Re(0,0,j,dt),Dt=new Re(0,0,j,dt),Pt=!1,Rt=new Fi,Wt=new io,Ot=!1,Vt=!1,Jt=new ye,ne=new K,te=new Re,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function pe(){return H===null?lt:1}let I=n;function bt(w,nt){return e.getContext(w,nt)}let Mt,wt,ct,Lt,Et,At,E,_,W,ot,at,P,U,D,O,rt,T,$,J,pt,ht,ft,St;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),I===null){let nt="webgl2";if(I=bt(nt,w),I===null)throw bt(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(w){throw e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Qt("WebGLRenderer: "+w.message),w}function Y(){Mt=new ug(I),Mt.init(),ht=new Yx(I,Mt),wt=new tg(I,Mt,t,ht),ct=new Xx(I,Mt),wt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),k=I.createFramebuffer(),R=I.createFramebuffer(),X=I.createFramebuffer(),Lt=new pg(I),Et=new Ix,At=new qx(I,Mt,ct,Et,wt,ht,Lt),E=new hg(F),_=new gp(I),ft=new j0(I,_),W=new fg(I,_,Lt,ft),ot=new gg(I,W,_,ft,Lt),$=new mg(I,wt,At),O=new eg(Et),at=new Px(F,E,Mt,wt,ft,O),P=new $x(F,Et),U=new Dx,D=new zx(Mt),T=new $0(F,E,ct,ot,m,l),rt=new Wx(F,ot,wt),St=new jx(I,Lt,wt,ct),J=new Q0(I,Mt,Lt),pt=new dg(I,Mt,Lt),Lt.programs=at.programs,F.capabilities=wt,F.extensions=Mt,F.properties=Et,F.renderLists=U,F.shadowMap=rt,F.state=ct,F.info=Lt}v!==an&&(Q=new _g(v,e.width,e.height,o,s,r));let et=new lh(F,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(w){w!==void 0&&(lt=w,this.setSize(j,dt,!1))},this.getSize=function(w){return w.set(j,dt)},this.setSize=function(w,nt,vt=!0){if(et.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,dt=nt,e.width=Math.floor(w*lt),e.height=Math.floor(nt*lt),vt===!0&&(e.style.width=w+"px",e.style.height=nt+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,w,nt)},this.getDrawingBufferSize=function(w){return w.set(j*lt,dt*lt).floor()},this.setDrawingBufferSize=function(w,nt,vt){j=w,dt=nt,lt=vt,e.width=Math.floor(w*vt),e.height=Math.floor(nt*vt),this.setViewport(0,0,w,nt)},this.setEffects=function(w){if(v===an){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let nt=0;nt<w.length;nt++)if(w[nt].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(Ct)},this.setViewport=function(w,nt,vt,mt){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,nt,vt,mt),ct.viewport(V.copy(Ct).multiplyScalar(pe()).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,nt,vt,mt){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,nt,vt,mt),ct.scissor(tt.copy(Dt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(w){ct.setScissorTest(Pt=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){Tt=w},this.getClearColor=function(w){return w.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(w=!0,nt=!0,vt=!0){let mt=0;if(w){let gt=!1;if(H!==null){let Ut=H.texture.format;gt=g.has(Ut)}if(gt){let Ut=H.texture.type,Xt=p.has(Ut),Nt=T.getClearColor(),kt=T.getClearAlpha(),Zt=Nt.r,le=Nt.g,me=Nt.b;Xt?(y[0]=Zt,y[1]=le,y[2]=me,y[3]=kt,I.clearBufferuiv(I.COLOR,0,y)):(N[0]=Zt,N[1]=le,N[2]=me,N[3]=kt,I.clearBufferiv(I.COLOR,0,N))}else mt|=I.COLOR_BUFFER_BIT}nt&&(mt|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(mt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),mt!==0&&I.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),T.dispose(),U.dispose(),D.dispose(),At.dispose(),Et.dispose(),E.dispose(),ot.dispose(),W.dispose(),ft.dispose(),St.dispose(),at.dispose(),et.dispose(),et.removeEventListener("sessionstart",se),et.removeEventListener("sessionend",ve),be.stop()};function ut(w){w.preventDefault(),Mr("WebGLRenderer: Context Lost."),G=!0}function xt(){Mr("WebGLRenderer: Context Restored."),G=!1;let w=Lt.autoReset,nt=rt.enabled,vt=rt.autoUpdate,mt=rt.needsUpdate,gt=rt.type;Y(),Lt.autoReset=w,rt.enabled=nt,rt.autoUpdate=vt,rt.needsUpdate=mt,rt.type=gt}function _t(w){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let nt=w.target;nt.removeEventListener("dispose",It),zt(nt)}function zt(w){ce(w),Et.remove(w)}function ce(w){let nt=Et.get(w).programs;nt!==void 0&&(nt.forEach(function(vt){at.releaseProgram(vt)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,nt,vt,mt,gt,Ut){nt===null&&(nt=re);let Xt=gt.isMesh&&gt.matrixWorld.determinantAffine()<0,Nt=Ve(w,nt,vt,mt,gt);ct.setMaterial(mt,Xt);let kt=vt.index,Zt=1;if(mt.wireframe===!0){if(kt=W.getWireframeAttribute(vt),kt===void 0)return;Zt=2}let le=vt.drawRange,me=vt.attributes.position,qt=le.start*Zt,ge=(le.start+le.count)*Zt;Ut!==null&&(qt=Math.max(qt,Ut.start*Zt),ge=Math.min(ge,(Ut.start+Ut.count)*Zt)),kt!==null?(qt=Math.max(qt,0),ge=Math.min(ge,kt.count)):me!=null&&(qt=Math.max(qt,0),ge=Math.min(ge,me.count));let Ne=ge-qt;if(Ne<0||Ne===1/0)return;ft.setup(gt,mt,Nt,vt,kt);let Ee,Te=J;if(kt!==null&&(Ee=_.get(kt),Te=pt,Te.setIndex(Ee)),gt.isMesh)mt.wireframe===!0?(ct.setLineWidth(mt.wireframeLinewidth*pe()),Te.setMode(I.LINES)):Te.setMode(I.TRIANGLES);else if(gt.isLine){let tn=mt.linewidth;tn===void 0&&(tn=1),ct.setLineWidth(tn*pe()),gt.isLineSegments?Te.setMode(I.LINES):gt.isLineLoop?Te.setMode(I.LINE_LOOP):Te.setMode(I.LINE_STRIP)}else gt.isPoints?Te.setMode(I.POINTS):gt.isSprite&&Te.setMode(I.TRIANGLES);if(gt.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Te.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let tn=gt._multiDrawStarts,Yt=gt._multiDrawCounts,ln=gt._multiDrawCount,Me=kt?_.get(kt).bytesPerElement:1,Xi=Et.get(mt).currentProgram.getUniforms();for(let en=0;en<ln;en++)Xi.setValue(I,"_gl_DrawID",en),Te.render(tn[en]/Me,Yt[en])}else if(gt.isInstancedMesh)Te.renderInstances(qt,Ne,gt.count);else if(vt.isInstancedBufferGeometry){let tn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Yt=Math.min(vt.instanceCount,tn);Te.renderInstances(qt,Ne,Yt)}else Te.render(qt,Ne)};function he(w,nt,vt,mt){z!==null&&w.isNodeMaterial&&z.setObject(mt,w),Ot===!0&&O.setState(w,vt,!1),w.transparent===!0&&w.side===Ae&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,fn(w,nt,mt),w.side=Qn,w.needsUpdate=!0,fn(w,nt,mt),w.side=Ae):fn(w,nt,mt)}this.compile=function(w,nt,vt=null){vt===null&&(vt=w),z!==null&&z.renderStart(w,nt,vt),M=D.get(vt),M.init(nt),b.push(M),vt.traverseVisible(function(gt){gt.isLight&&gt.layers.test(nt.layers)&&(M.pushLight(gt),gt.castShadow&&M.pushShadow(gt))}),w!==vt&&w.traverseVisible(function(gt){gt.isLight&&gt.layers.test(nt.layers)&&(M.pushLight(gt),gt.castShadow&&M.pushShadow(gt))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,Ot=O.init(this.clippingPlanes,Vt),Ot===!0&&O.setGlobalState(this.clippingPlanes,nt),z!==null&&rt.render(M.state.shadowsArray,vt,nt);let mt=new Set;return w.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let Ut=gt.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){let Nt=Ut[Xt];he(Nt,vt,nt,gt),mt.add(Nt)}else he(Ut,vt,nt,gt),mt.add(Ut)}),M=b.pop(),z!==null&&z.renderEnd(),mt},this.compileAsync=function(w,nt,vt=null){let mt=this.compile(w,nt,vt);return new Promise(gt=>{function Ut(){if(mt.forEach(function(Xt){let kt=Et.get(Xt).currentProgram;(kt===void 0||kt.isReady())&&mt.delete(Xt)}),mt.size===0){gt(w);return}setTimeout(Ut,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ue=null;function ee(w){ue&&ue(w)}function se(){be.stop()}function ve(){be.start()}let be=new _f;be.setAnimationLoop(ee),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(w){ue=w,et.setAnimationLoop(w),w===null?be.stop():be.start()},et.addEventListener("sessionstart",se),et.addEventListener("sessionend",ve),this.render=function(w,nt){if(nt!==void 0&&nt.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;z!==null&&z.renderStart(w,nt);let vt=et.enabled===!0&&et.isPresenting===!0,mt=Q!==null&&(H===null||vt)&&Q.begin(F,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(nt),nt=et.getCamera()),w.isScene===!0&&w.onBeforeRender(F,w,nt,H),M=D.get(w,b.length),M.init(nt),M.state.textureUnits=At.getTextureUnits(),b.push(M),Jt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?Wt.setFromArrayCamera(nt):Rt.setFromProjectionMatrix(Jt,An,nt.reversedDepth),Vt=this.localClippingEnabled,Ot=O.init(this.clippingPlanes,Vt),C=U.get(w,x.length),C.init(),x.push(C),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Xt=F.xr.getDepthSensingMesh();Xt!==null&&we(Xt,nt,-1/0,F.sortObjects)}we(w,nt,0,F.sortObjects),C.finish(),z!==null&&z.updateLights(M.state.lightsArray),F.sortObjects===!0&&C.sort(yt,Tt),ie=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ie&&T.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&O.beginShadows();let gt=M.state.shadowsArray;if(rt.render(gt,w,nt),Ot===!0&&O.endShadows(),(mt&&Q.hasRenderPass())===!1){let Xt=C.opaque,Nt=C.transmissive;if(M.setupLights(),nt.isArrayCamera){let kt=nt.cameras;if(Nt.length>0)for(let Zt=0,le=kt.length;Zt<le;Zt++){let me=kt[Zt];ke(Xt,Nt,w,me)}ie&&T.render(w);for(let Zt=0,le=kt.length;Zt<le;Zt++){let me=kt[Zt];Pe(C,w,me,me.viewport)}}else Nt.length>0&&ke(Xt,Nt,w,nt),ie&&T.render(w),Pe(C,w,nt)}H!==null&&q===0&&(At.updateMultisampleRenderTarget(H),At.updateRenderTargetMipmap(H)),mt&&Q.end(F),w.isScene===!0&&w.onAfterRender(F,w,nt),ft.resetDefaultState(),S=-1,L=null,b.pop(),b.length>0?(M=b[b.length-1],At.setTextureUnits(M.state.textureUnits),Ot===!0&&O.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,z!==null&&z.renderEnd()};function we(w,nt,vt,mt){if(w.visible===!1)return;if(w.layers.test(nt.layers)){if(w.isGroup)vt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(nt);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Xt=nt.isArrayCamera?Wt:Rt;if(!w.frustumCulled||w.intersectsFrustum(Xt)){mt&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Jt);let Nt=ot.update(w),kt=w.material;kt.visible&&C.push(w,Nt,kt,vt,te.z,null,nt)}}else if(w.isMesh||w.isLine||w.isPoints){let Xt=nt.isArrayCamera?Wt:Rt;if(!w.frustumCulled||w.intersectsFrustum(Xt)){let Nt=ot.update(w),kt=w.material;if(mt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),te.copy(w.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),te.copy(Nt.boundingSphere.center)),te.applyMatrix4(w.matrixWorld).applyMatrix4(Jt)),Array.isArray(kt)){let Zt=Nt.groups;for(let le=0,me=Zt.length;le<me;le++){let qt=Zt[le],ge=kt[qt.materialIndex];ge&&ge.visible&&C.push(w,Nt,ge,vt,te.z,qt,nt)}}else kt.visible&&C.push(w,Nt,kt,vt,te.z,null,nt)}}}let Ut=w.children;for(let Xt=0,Nt=Ut.length;Xt<Nt;Xt++)we(Ut[Xt],nt,vt,mt)}function Pe(w,nt,vt,mt){let{opaque:gt,transmissive:Ut,transparent:Xt}=w;M.setupLightsView(vt),Ot===!0&&O.setGlobalState(F.clippingPlanes,vt),mt&&ct.viewport(V.copy(mt)),gt.length>0&&Qe(gt,nt,vt),Ut.length>0&&Qe(Ut,nt,vt),Xt.length>0&&Qe(Xt,nt,vt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ke(w,nt,vt,mt){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[mt.id]===void 0){let qt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[mt.id]=new $e(1,1,{generateMipmaps:!0,type:qt?Mn:an,minFilter:_i,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ut=M.state.transmissionRenderTarget[mt.id],Xt=mt.viewport||V;Ut.setSize(Xt.z*F.transmissionResolutionScale,Xt.w*F.transmissionResolutionScale);let Nt=F.getRenderTarget(),kt=F.getActiveCubeFace(),Zt=F.getActiveMipmapLevel();F.setRenderTarget(Ut),F.getClearColor(B),st=F.getClearAlpha(),st<1&&F.setClearColor(16777215,.5),F.clear(),ie&&T.render(vt);let le=F.toneMapping;F.toneMapping=ti;let me=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),M.setupLightsView(mt),Ot===!0&&O.setGlobalState(F.clippingPlanes,mt),Qe(w,vt,mt),At.updateMultisampleRenderTarget(Ut),At.updateRenderTargetMipmap(Ut),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ge=0,Ne=nt.length;ge<Ne;ge++){let Ee=nt[ge],{object:Te,geometry:tn,material:Yt,group:ln}=Ee;if(Yt.side===Ae&&Te.layers.test(mt.layers)){let Me=Yt.side;Yt.side=je,Yt.needsUpdate=!0,Fe(Te,vt,mt,tn,Yt,ln),Yt.side=Me,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(At.updateMultisampleRenderTarget(Ut),At.updateRenderTargetMipmap(Ut))}F.setRenderTarget(Nt,kt,Zt),F.setClearColor(B,st),me!==void 0&&(mt.viewport=me),F.toneMapping=le}function Qe(w,nt,vt){let mt=nt.isScene===!0?nt.overrideMaterial:null;for(let gt=0,Ut=w.length;gt<Ut;gt++){let Xt=w[gt],{object:Nt,geometry:kt,group:Zt}=Xt,le=Xt.material;le.allowOverride===!0&&mt!==null&&(le=mt),Nt.layers.test(vt.layers)&&Fe(Nt,nt,vt,kt,le,Zt)}}function Fe(w,nt,vt,mt,gt,Ut){z!==null&&gt.isNodeMaterial&&z.setObject(w,gt),w.onBeforeRender(F,nt,vt,mt,gt,Ut),w.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),gt.onBeforeRender(F,nt,vt,mt,w,Ut),gt.transparent===!0&&gt.side===Ae&&gt.forceSinglePass===!1?(gt.side=je,gt.needsUpdate=!0,F.renderBufferDirect(vt,nt,mt,gt,w,Ut),gt.side=Qn,gt.needsUpdate=!0,F.renderBufferDirect(vt,nt,mt,gt,w,Ut),gt.side=Ae):F.renderBufferDirect(vt,nt,mt,gt,w,Ut),w.onAfterRender(F,nt,vt,mt,gt,Ut)}function Nn(w){let nt=0;for(let vt of w)vt.texture!==null&&nt++;return nt}function fn(w,nt,vt){nt.isScene!==!0&&(nt=re);let mt=Et.get(w),gt=M.state.lights,Ut=M.state.shadowsArray,Xt=gt.state.version,Nt=at.getParameters(w,gt.state,Ut,nt,vt,M.state.lightProbeGridArray),kt=at.getProgramCacheKey(Nt),Zt=mt.programs;mt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?nt.environment:null,mt.fog=nt.fog;let le=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;mt.envMap=E.get(w.envMap||mt.environment,le),mt.envMapRotation=mt.environment!==null&&w.envMap===null?nt.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",It),Zt=new Map,mt.programs=Zt,mt.programVariants=new Map);let me=Zt.get(kt);if(me!==void 0){if(mt.currentProgram===me&&mt.lightsStateVersion===Xt)return Yn(w,Nt),me}else Nt.uniforms=at.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,vt,Nt),w.onBeforeCompile(Nt,F),me=at.acquireProgram(Nt,kt),Zt.set(kt,me),mt.uniforms=Nt.uniforms;let qt=mt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qt.clippingPlanes=O.uniform),Yn(w,Nt),mt.needsLights=ps(w),mt.lightsStateVersion=Xt,mt.needsLights&&(qt.ambientLightColor.value=gt.state.ambient,qt.lightProbe.value=gt.state.probe,qt.sunLights.value=gt.state.sun,qt.sunLightShadows.value=gt.state.sunShadow,qt.directionalLights.value=gt.state.directional,qt.directionalLightShadows.value=gt.state.directionalShadow,qt.spotLights.value=gt.state.spot,qt.spotLightShadows.value=gt.state.spotShadow,qt.rectAreaLights.value=gt.state.rectArea,qt.ltc_1.value=gt.state.rectAreaLTC1,qt.ltc_2.value=gt.state.rectAreaLTC2,qt.pointLights.value=gt.state.point,qt.pointLightShadows.value=gt.state.pointShadow,qt.hemisphereLights.value=gt.state.hemi,qt.sunShadowMatrix.value=gt.state.sunShadowMatrix,qt.sunShadowCascade.value=gt.state.sunShadowCascade,qt.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,qt.spotLightMatrix.value=gt.state.spotLightMatrix,qt.spotLightMap.value=gt.state.spotLightMap,qt.pointShadowMatrix.value=gt.state.pointShadowMatrix),mt.numLightProbeGrids=Nn(M.state.lightProbeGridArray),mt.currentProgram=me,mt.uniformsList=null,me}function Ci(w,nt,vt,mt,gt){let Ut=Et.get(w),Xt=Ut.currentProgram.id+","+mt+","+gt,Nt=Ut.programVariants.get(Xt);return Nt===void 0?(Nt=fn(w,nt,vt),Ut.programVariants.set(Xt,Nt)):(Ut.currentProgram=Nt,Ut.uniformsList=null,Ut.outputColorSpace=mt,Ut.toneMapping=gt),Nt}function Un(w){if(w.uniformsList===null){let nt=w.currentProgram.getUniforms();w.uniformsList=$s.seqWithValue(nt.seq,w.uniforms)}return w.uniformsList}function Yn(w,nt){let vt=Et.get(w);vt.outputColorSpace=nt.outputColorSpace,vt.batching=nt.batching,vt.batchingColor=nt.batchingColor,vt.instancing=nt.instancing,vt.instancingColor=nt.instancingColor,vt.instancingMorph=nt.instancingMorph,vt.skinning=nt.skinning,vt.morphTargets=nt.morphTargets,vt.morphNormals=nt.morphNormals,vt.morphColors=nt.morphColors,vt.morphTargetsCount=nt.morphTargetsCount,vt.numClippingPlanes=nt.numClippingPlanes,vt.numIntersection=nt.numClipIntersection,vt.vertexAlphas=nt.vertexAlphas,vt.vertexTangents=nt.vertexTangents,vt.toneMapping=nt.toneMapping}function Ve(w,nt,vt,mt,gt){nt.isScene!==!0&&(nt=re),At.resetTextureUnits();let Ut=nt.fog,Xt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial?nt.environment:null,Nt=H===null?F.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xe.workingColorSpace,kt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial&&!mt.envMap||mt.isMeshPhongMaterial&&!mt.envMap,Zt=E.get(mt.envMap||Xt,kt),le=mt.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,me=!!vt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),qt=!!vt.morphAttributes.position,ge=!!vt.morphAttributes.normal,Ne=!!vt.morphAttributes.color,Ee=ti;mt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ee=F.toneMapping);let Te=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,tn=Te!==void 0?Te.length:0,Yt=Et.get(mt),ln=M.state.lights;if(Ot===!0&&(Vt===!0||w!==L)){let Ie=w===L&&mt.id===S;O.setState(mt,w,Ie)}let Me=!1,Xi=!1;mt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==ln.state.version||gt.isBatchedMesh&&Yt.batching===!1||!gt.isBatchedMesh&&Yt.batching===!0||gt.isBatchedMesh&&Yt.batchingColor===!0&&gt._colorsTexture===null||gt.isBatchedMesh&&Yt.batchingColor===!1&&gt._colorsTexture!==null||gt.isInstancedMesh&&Yt.instancing===!1||!gt.isInstancedMesh&&Yt.instancing===!0||gt.isSkinnedMesh&&Yt.skinning===!1||!gt.isSkinnedMesh&&Yt.skinning===!0||gt.isInstancedMesh&&Yt.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&Yt.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&Yt.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&Yt.instancingMorph===!1&&gt.morphTexture!==null||Yt.envMap!==Zt||mt.fog===!0&&Yt.fog!==Ut||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==O.numPlanes||Yt.numIntersection!==O.numIntersection)||Yt.vertexAlphas!==le||Yt.vertexTangents!==me||Yt.morphTargets!==qt||Yt.morphNormals!==ge||Yt.morphColors!==Ne||Yt.morphTargetsCount!==tn||Yt.numLightProbeGrids!==Nn(M.state.lightProbeGridArray)?Me=!0:(Yt.outputColorSpace!==Nt||Yt.toneMapping!==Ee)&&(Xi=!0):(Me=!0,Yt.__version=mt.version);let en=Yt.currentProgram;(Me===!0||Xi===!0)&&(en=Xi===!0?Ci(mt,nt,gt,Nt,Ee):fn(mt,nt,gt),z&&mt.isNodeMaterial&&z.onUpdateProgram(mt,en,Yt));let da=!1,Ri=!1,qi=!1,_e=en.getUniforms(),Ze=Yt.uniforms;if(ct.useProgram(en.program)&&(da=!0,Ri=!0,qi=!0),mt.id!==S&&(S=mt.id,Ri=!0),da||L!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(I,"projectionMatrix",w.projectionMatrix),_e.setValue(I,"viewMatrix",w.matrixWorldInverse);let Ge=_e.map.cameraPosition;Ge!==void 0&&Ge.setValue(I,ne.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&_e.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&_e.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),L!==w&&(L=w,Ri=!0,qi=!0)}if(Yt.needsLights&&(ln.state.sunShadowMap.length>0&&_e.setValue(I,"sunShadowMap",ln.state.sunShadowMap,At),ln.state.directionalShadowMap.length>0&&_e.setValue(I,"directionalShadowMap",ln.state.directionalShadowMap,At),ln.state.spotShadowMap.length>0&&_e.setValue(I,"spotShadowMap",ln.state.spotShadowMap,At),ln.state.pointShadowMap.length>0&&_e.setValue(I,"pointShadowMap",ln.state.pointShadowMap,At)),gt.isSkinnedMesh){_e.setOptional(I,gt,"bindMatrix"),_e.setOptional(I,gt,"bindMatrixInverse");let Ie=gt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),_e.setValue(I,"boneTexture",Ie.boneTexture,At))}gt.isBatchedMesh&&(_e.setOptional(I,gt,"batchingTexture"),_e.setValue(I,"batchingTexture",gt._matricesTexture,At),_e.setOptional(I,gt,"batchingIdTexture"),_e.setValue(I,"batchingIdTexture",gt._indirectTexture,At),_e.setOptional(I,gt,"batchingColorTexture"),gt._colorsTexture!==null&&_e.setValue(I,"batchingColorTexture",gt._colorsTexture,At));let Fn=vt.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&$.update(gt,vt,en),(Ri||Yt.receiveShadow!==gt.receiveShadow)&&(Yt.receiveShadow=gt.receiveShadow,_e.setValue(I,"receiveShadow",gt.receiveShadow)),(mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial)&&mt.envMap===null&&nt.environment!==null&&(Ze.envMapIntensity.value=nt.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=t_()),Ri){if(_e.setValue(I,"toneMappingExposure",F.toneMappingExposure),Yt.needsLights&&ds(Ze,qi),Ut&&mt.fog===!0&&P.refreshFogUniforms(Ze,Ut),P.refreshMaterialUniforms(Ze,mt,lt,dt,M.state.transmissionRenderTarget[w.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Ie=A,Ge=0;for(let oi of M.state.lightProbeGridArray)oi.texture!==null&&(Ie.textures[Ge]=oi.texture,Ie.min[Ge]=oi.boundingBox.min,Ie.max[Ge]=oi.boundingBox.max,Ie.resolution[Ge]=oi.resolution,Ge++);for(let oi in Ie)Ie[oi].length=Ge;Ze.probesSH.value=Ie.textures,Ze.probesMin.value=Ie.min,Ze.probesMax.value=Ie.max,Ze.probesResolution.value=Ie.resolution}$s.upload(I,Un(Yt),Ze,At)}if(mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&($s.upload(I,Un(Yt),Ze,At),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&_e.setValue(I,"center",gt.center),_e.setValue(I,"modelViewMatrix",gt.modelViewMatrix),_e.setValue(I,"normalMatrix",gt.normalMatrix),_e.setValue(I,"modelMatrix",gt.matrixWorld),mt.uniformsGroups!==void 0){let Ie=mt.uniformsGroups;for(let Ge=0,oi=Ie.length;Ge<oi;Ge++){let bh=Ie[Ge];St.update(bh,en),St.bind(bh,en)}}return en}function ds(w,nt){w.ambientLightColor.needsUpdate=nt,w.lightProbe.needsUpdate=nt,w.sunLights.needsUpdate=nt,w.sunLightShadows.needsUpdate=nt,w.directionalLights.needsUpdate=nt,w.directionalLightShadows.needsUpdate=nt,w.pointLights.needsUpdate=nt,w.pointLightShadows.needsUpdate=nt,w.spotLights.needsUpdate=nt,w.spotLightShadows.needsUpdate=nt,w.rectAreaLights.needsUpdate=nt,w.hemisphereLights.needsUpdate=nt}function ps(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,nt,vt){let mt=Et.get(w);mt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),Et.get(w.texture).__webglTexture=nt,Et.get(w.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:vt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,nt){let vt=Et.get(w);vt.__webglFramebuffer=nt,vt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(w,nt=0,vt=0){H=w,Z=nt,q=vt;let mt=null,gt=!1,Ut=!1;if(w){let Nt=Et.get(w);if(Nt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(I.FRAMEBUFFER,Nt.__webglFramebuffer),V.copy(w.viewport),tt.copy(w.scissor),it=w.scissorTest,ct.viewport(V),ct.scissor(tt),ct.setScissorTest(it),S=-1;return}else if(Nt.__webglFramebuffer===void 0)At.setupRenderTarget(w);else if(Nt.__hasExternalTextures)At.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let le=w.depthTexture;if(Nt.__boundDepthTexture!==le){if(le!==null&&Et.has(le)&&(w.width!==le.image.width||w.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(w)}}let kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);let Zt=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Zt[nt])?mt=Zt[nt][vt]:mt=Zt[nt],gt=!0):w.samples>0&&At.useMultisampledRTT(w)===!1?mt=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(Zt)?mt=Zt[vt]:mt=Zt,V.copy(w.viewport),tt.copy(w.scissor),it=w.scissorTest}else V.copy(Ct).multiplyScalar(lt).floor(),tt.copy(Dt).multiplyScalar(lt).floor(),it=Pt;if(vt!==0&&(mt=k),ct.bindFramebuffer(I.FRAMEBUFFER,mt)&&ct.drawBuffers(w,mt),ct.viewport(V),ct.scissor(tt),ct.setScissorTest(it),gt){let Nt=Et.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Nt.__webglTexture,vt)}else if(Ut){let Nt=nt;for(let kt=0;kt<w.textures.length;kt++){let Zt=Et.get(w.textures[kt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+kt,Zt.__webglTexture,vt,Nt)}}else if(w!==null&&vt!==0){let Nt=Et.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,vt)}S=-1};function ms(w){let nt=Et.get(w);return(nt.__readFormat!==w.format||nt.__readType!==w.type)&&(nt.__readFormat=w.format,nt.__readType=w.type,nt.__formatReadable=wt.textureFormatReadable(w.format),nt.__typeReadable=wt.textureTypeReadable(w.type)),nt}this.readRenderTargetPixels=function(w,nt,vt,mt,gt,Ut,Xt,Nt=0){if(!(w&&w.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt],Array.isArray(kt)&&(kt=kt[0])),kt){ct.bindFramebuffer(I.FRAMEBUFFER,kt);try{let Zt=w.textures[Nt],le=Zt.format,me=Zt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt);let qt=ms(Zt);if(qt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=w.width-mt&&vt>=0&&vt<=w.height-gt&&I.readPixels(nt,vt,mt,gt,ht.convert(le),ht.convert(me),Ut)}finally{let Zt=H!==null?Et.get(H).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(w,nt,vt,mt,gt,Ut,Xt,Nt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt],Array.isArray(kt)&&(kt=kt[0])),kt)if(nt>=0&&nt<=w.width-mt&&vt>=0&&vt<=w.height-gt){ct.bindFramebuffer(I.FRAMEBUFFER,kt);let Zt=w.textures[Nt],le=Zt.format,me=Zt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt);let qt=ms(Zt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ge),I.bufferData(I.PIXEL_PACK_BUFFER,Ut.byteLength,I.STREAM_READ),I.readPixels(nt,vt,mt,gt,ht.convert(le),ht.convert(me),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ne=H!==null?Et.get(H).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,Ne);let Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hu(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ut),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ge),I.deleteSync(Ee),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,nt=null,vt=0){let mt=Math.pow(2,-vt),gt=Math.floor(w.image.width*mt),Ut=Math.floor(w.image.height*mt),Xt=nt!==null?nt.x:0,Nt=nt!==null?nt.y:0;At.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,vt,0,0,Xt,Nt,gt,Ut),ct.unbindTexture()},this.copyTextureToTexture=function(w,nt,vt=null,mt=null,gt=0,Ut=0){let Xt,Nt,kt,Zt,le,me,qt,ge,Ne,Ee=w.isCompressedTexture?w.mipmaps[Ut]:w.image;if(vt!==null)Xt=vt.max.x-vt.min.x,Nt=vt.max.y-vt.min.y,kt=vt.isBox3?vt.max.z-vt.min.z:1,Zt=vt.min.x,le=vt.min.y,me=vt.isBox3?vt.min.z:0;else{let _e=Math.pow(2,-gt);Xt=Math.floor(Ee.width*_e),Nt=Math.floor(Ee.height*_e),w.isDataArrayTexture?kt=Ee.depth:w.isData3DTexture?kt=Math.floor(Ee.depth*_e):kt=1,Zt=0,le=0,me=0}mt!==null?(qt=mt.x,ge=mt.y,Ne=mt.z):(qt=0,ge=0,Ne=0);let Te=ht.convert(nt.format),tn=ht.convert(nt.type),Yt;nt.isData3DTexture?(At.setTexture3D(nt,0),Yt=I.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(At.setTexture2DArray(nt,0),Yt=I.TEXTURE_2D_ARRAY):(At.setTexture2D(nt,0),Yt=I.TEXTURE_2D),ct.activeTexture(I.TEXTURE0),ct.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,nt.flipY),ct.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),ct.pixelStorei(I.UNPACK_ALIGNMENT,nt.unpackAlignment);let ln=ct.getParameter(I.UNPACK_ROW_LENGTH),Me=ct.getParameter(I.UNPACK_IMAGE_HEIGHT),Xi=ct.getParameter(I.UNPACK_SKIP_PIXELS),en=ct.getParameter(I.UNPACK_SKIP_ROWS),da=ct.getParameter(I.UNPACK_SKIP_IMAGES);ct.pixelStorei(I.UNPACK_ROW_LENGTH,Ee.width),ct.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ee.height),ct.pixelStorei(I.UNPACK_SKIP_PIXELS,Zt),ct.pixelStorei(I.UNPACK_SKIP_ROWS,le),ct.pixelStorei(I.UNPACK_SKIP_IMAGES,me);let Ri=w.isDataArrayTexture||w.isData3DTexture,qi=nt.isDataArrayTexture||nt.isData3DTexture;if(w.isDepthTexture){let _e=Et.get(w),Ze=Et.get(nt),Fn=Et.get(_e.__renderTarget),Ie=Et.get(Ze.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ge=0;Ge<kt;Ge++)Ri&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,gt,me+Ge),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(nt).__webglTexture,Ut,Ne+Ge)),I.blitFramebuffer(Zt,le,Zt+Xt,le+Nt,qt,ge,qt+Xt,ge+Nt,I.DEPTH_BUFFER_BIT,I.NEAREST);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(gt!==0||w.isRenderTargetTexture||Et.has(w)){let _e=Et.get(w),Ze=Et.get(nt);ct.bindFramebuffer(I.READ_FRAMEBUFFER,R),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,X);for(let Fn=0;Fn<kt;Fn++)Ri?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.__webglTexture,gt,me+Fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,gt),qi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.__webglTexture,Ut,Ne+Fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ze.__webglTexture,Ut),gt!==0?I.blitFramebuffer(Zt,le,Zt+Xt,le+Nt,qt,ge,qt+Xt,ge+Nt,I.COLOR_BUFFER_BIT,I.NEAREST):qi?I.copyTexSubImage3D(Yt,Ut,qt,ge,Ne+Fn,Zt,le,Xt,Nt):I.copyTexSubImage2D(Yt,Ut,qt,ge,Zt,le,Xt,Nt);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else qi?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Yt,Ut,qt,ge,Ne,Xt,Nt,kt,Te,tn,Ee.data):nt.isCompressedArrayTexture?I.compressedTexSubImage3D(Yt,Ut,qt,ge,Ne,Xt,Nt,kt,Te,Ee.data):I.texSubImage3D(Yt,Ut,qt,ge,Ne,Xt,Nt,kt,Te,tn,Ee):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ut,qt,ge,Xt,Nt,Te,tn,Ee.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ut,qt,ge,Ee.width,Ee.height,Te,Ee.data):I.texSubImage2D(I.TEXTURE_2D,Ut,qt,ge,Xt,Nt,Te,tn,Ee);ct.pixelStorei(I.UNPACK_ROW_LENGTH,ln),ct.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me),ct.pixelStorei(I.UNPACK_SKIP_PIXELS,Xi),ct.pixelStorei(I.UNPACK_SKIP_ROWS,en),ct.pixelStorei(I.UNPACK_SKIP_IMAGES,da),Ut===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&I.generateMipmap(Yt),ct.unbindTexture()},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&At.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?At.setTextureCube(w,0):w.isData3DTexture?At.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?At.setTexture2DArray(w,0):At.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){Z=0,q=0,H=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};function si(i,[t,e,n],[s,r,a],o){return[i,t,e,n,Math.atan2(t-s,n-a),Math.atan2(r-e,Math.hypot(s-t,a-n)),o]}var us=[si("\u0414\u0432\u043E\u0440 \u0441 \u0442\u043E\u043F\u0447\u0430\u043D\u043E\u043C",[.06,1.26,4.29],[-.016,1.021,0],47),si("\u0427\u0430\u0439 \u0432 \u043F\u0438\u0430\u043B\u0430\u0445",[-.41,.907,2.85],[-1.013,.511,1.72],33),si("\u0421\u044E\u0437\u0430\u043D\u0435",[-.41,1.18,2.48],[-1.576,.92,.62],50),si("\u041F\u043E\u0434 \u043B\u043E\u0437\u043E\u0439",[.82,1.33,1.64],[1.16,1.13,-2.33],53),si("\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0442",[1.08,.67,2.21],[.74,.34,.81],39),si("\u0410\u0431\u0430\u0436\u0443\u0440",[-.054,1.55,2.57],[-.76,1.73,1.22],37),si("\u0423 \u0430\u0440\u044B\u043A\u0430",[1.6,.81,.32],[.56,.69,-3.68],48),si("\u0421\u0438\u043D\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",[1.74,1.23,-1.28],[4.57,1.3,-8.5],36),si("\u041D\u0430 \u0442\u043E\u043F\u0447\u0430\u043D\u0435",[-1.71,.97,2.47],[.74,1.08,.27],52),si("\u041B\u0443\u043D\u043D\u0430\u044F \u043D\u043E\u0447\u044C",[.29,1.1,3.04],[1.18,1.53,-1.3],43)],ch=us.map(i=>[...i.slice(1,6),Math.min(89,i[6]*1.65)]);ch[0]=[-.15,1.29,4.42,-.082,-.071,83];function Rf(i,t){let e=833,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,{sin:s,cos:r,PI:a}=Math,o=i.paint(768,768,(h,u,d)=>{h.fillStyle="#888",h.fillRect(0,0,u,d);for(let f=0;f<2200;f++){h.save(),h.translate(n()*u,n()*d),h.rotate((n()-.5)*2.65);let m=12+94*n(),v=5+n()*32,g=n()>.5?235:27,p=h.createLinearGradient(0,-v,0,v);p.addColorStop(0,"rgba("+[g,g,g,.01]+")"),p.addColorStop(.83,"rgba("+[g,g,g,.11]+")"),p.addColorStop(1,"rgba("+[g,g,g,.017]+")"),h.fillStyle=p,h.beginPath(),h.moveTo(-m,-v*.7),h.quadraticCurveTo(0,-v*1.1,m,-v*.6),h.lineTo(.9*m,v*.56),h.quadraticCurveTo(-.12*m,v*1.24,-m,v*.6),h.fill(),f%3===0&&(h.strokeStyle="rgba(245,245,245,.13)",h.lineWidth=.85,h.stroke()),h.restore()}for(let f=0;f<14e3;f++){let m=u*n(),v=d*n(),g=.35+2.6*n()**6;h.fillStyle="rgba(30,30,30,.27)",h.fillRect(m,v,g,g*.75),h.fillStyle="rgba(250,250,250,.26)",h.fillRect(m,v+g*.76,g,.65)}});o.colorSpace=Sn;let l=i.mat(14537403,{roughness:.94,map:o,bumpMap:o,bumpScale:.018});l.customProgramCacheKey=()=>"whitewash-4",l.onBeforeCompile=h=>{h.uniforms.phaseLight={value:i.illumination},h.fragmentShader=`uniform vec2 phaseLight;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 pW=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 vec3 nW=inverseTransformDirection(normal,viewMatrix);
 float mineral=texture2D(map,vMapUv).r;
 float chalk=.61+.73*mineral+.24*texture2D(map,vMapUv*2.39).r;
 float lift=smoothstep(.04,1.58,pW.y);
 float west=smoothstep(2.99,3.19,pW.x)*smoothstep(-6.,-2.,pW.z);
 float pool=exp(-.49*pow(abs(pW.z+1.09),2.)-.63*pow(abs(pW.y-1.51),2.));
 float sideLit=west*pool*(.16+.84*lift)*max(.12,dot(nW,normalize(vec3(-.78,.53,-.42))));
 float crest=pow(max(0.,dot(nW,normalize(vec3(-.17,.82,.55)))),6.);
 float glow=exp(-abs(pW.x-3.85)*.41)*smoothstep(1.86,2.1,pW.y);
 vec3 blueWash=vec3(.029,.044,.094)*(.21+.79*lift)*(.74+.26*sin(pW.x*2.31+pW.y*1.9));
 outgoingLight=outgoingLight*.37+phaseLight.y*chalk*(blueWash+vec3(.29,.475,.5)*sideLit+vec3(.23,.58,.91)*(.59+.34*sin(pW.x*8.3)+.07*sin(33.*pW.x))*glow*crest);
 #include <opaque_fragment>`)};function c(h,u,d,f,m,v=!1,g=.34){let p=d-h,y=f-u,N=Math.hypot(p,y),A=-y/N,C=p/N,M=new de,x=[],b=[],Q=[],F=Math.ceil(N*19),G=[[0,-.17],[0,.16],[0,.51],[0,.95],[0,1.48],[0,m-.12],[.006,m-.067],[.027,m-.028],[.062,m-.006],[g*.49,m],[g-.045,m-.016],[g,m-.087],[g,-.17]],z=G.length;for(let k=0;k<=F;k++){let R=k/F,X=N*R,Z=(.022*s(X*3.1+h)+.009*r(X*8.6+u)+.005*s(21*X)+.052*s(X*1.32+u))*(v?.33:1);for(let q=0;q<z;q++){let[H,S]=G[q];S+=Z*Math.min(1,Math.max(0,S-.8)),H+=v?0:.013*s(X*4.4+S*7.4)+.007*r(X*11.9-S*3.2),x.push(h+p*R-A*H,S,u+y*R-C*H),b.push(X/2.1,(S+H)/2.1);let L=k*z+q;k&&q&&Q.push(L-z-1,L-1,L,L-z-1,L,L-z)}}M.setAttribute("position",new Kt(x,3)),M.setAttribute("uv",new Kt(b,2)),M.setIndex(Q),M.computeVertexNormals(),i.mesh(M,l,0,0,0,t)}c(-2.74,-8.34,3.81,-8.34,2.087),c(5.79,-8.34,8.2,-8.34,2.09),c(8.15,-8.37,3.2,-1.84,2.12),c(3.2,-1.85,3.2,3.39,2.15,!0),c(-2.56,1,-2.56,-8.46,2.08),t.userData.lintel||(t.userData.lintel=!0,i.box(4.8,2.039,-8.443,2.14,.161,.365,l,.056,t));for(let h of[3.79,5.81]){let u=i.box(h,1.04,-8.448,.314,2.341,.49,l,.112,t),d=u.geometry.attributes.position;for(let f=0;f<d.count;f++)d.setX(f,d.getX(f)+.016*s(d.getY(f)*3.1+h));u.geometry.computeVertexNormals()}}function Pf(i,t=3.2){let{sin:e,cos:n,PI:s}=Math,r=812,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Oe;i.scene.add(o);let l=i.mat(5784362,{roughness:.92}),c=[],h=[],u=[],d=[[0,-.24],[.24,-.54],[.28,-.48],[.54,-.54],[.55,-.41],[.76,-.35],[.66,-.28],[.72,-.15],[.41,-.078],[.72,-.04],[.69,.06],[.91,.23],[.81,.26],[.84,.39],[.68,.37],[.61,.53],[.37,.37],[.29,.34],[.39,.58],[.28,.6],[.26,.78],[.18,.74],[0,1.08]],f=[...d,...d.slice(1,-1).reverse().map(([z,k])=>[-z,k])],m=-1.75,v=2.9,g=2.143,p=document.createElement("canvas");p.width=1536,p.height=720;let y=p.getContext("2d");function N(z,k=0){y.beginPath();for(let[R,X,Z]of z){let q=t-R;y.lineTo((Z+.78*q-m)*p.width/(v-m),(1-(X-.84*q)/g)*p.height)}k?(y.lineWidth=k*680,y.stroke()):y.fill()}function A(z,k){let R=new un(z.map(Z=>new K(...Z))),X=new es(R,z.length===3?3:z.length,k,k<.003?3:5,!1);i.mesh(X,l,0,0,0,o).castShadow=!1,N(z,k)}function C(z,k,R){let[X,Z,q]=z,H=k*(.29+a()*.84),S=(a()-.5)*1.6,L=new _n(H,S,.25+a()*.66,"XZY"),V=new K(X-.045,Z-.059,q+k*R*.57),tt=new jt([5011757,3432754,2644027,5798451,5799490][Math.floor(a()*5)]),it=c.length/3;function B(j,dt){c.push(j.x,j.y,j.z),h.push(tt.r*dt,tt.g*dt,tt.b*dt)}A([z,[X-.019,Z-.017,q+k*R*.37],V.toArray()],.0023),B(V,1.43);let st=[];for(let j=0;j<f.length;j++){let[dt,lt]=f[j],yt=a()*.13-.065,Tt=.26*Math.abs(dt)+.31*lt*lt+.077*e(9*dt+3*lt),Ct=new K(Tt,-lt,dt).multiplyScalar(R*(1+yt)).applyEuler(L).add(V);Ct.x=Math.min(t-.035,Ct.x),B(Ct,.8+.21*n(5*Math.atan2(dt,lt))+.1*a()),st.push(Ct.toArray()),u.push(it,it+j+1,it+1+(j+1)%f.length)}N(st)}function M(z,k,R,X,Z,q){let H=S=>[t-Z-.054*e(5*S+q),2.29-k*S+.028*e(10*S),z+R*S+.079*e(8*S+q)];A(Array.from({length:18},(S,L)=>H(L/17)),.0068);for(let S=0;S<X;S++){let L=(S+a()*.48)/X,V=S%2?1:-1;if(C(H(L),V,(.081+.068*a())*(1-.39*L*L)),S%4===2){let[tt,it,B]=H(L);A(Array.from({length:22},(st,j)=>{let dt=j/21;return[tt+.042*dt,it-.09*dt+.03*e(dt*12),B-V*(.13*Math.min(dt*2.35,1)+.022*(1-n(dt*12)))]}),.00155)}}}M(1.69,1.56,-.49,13,.29,1.3),M(1.24,1.11,.48,10,.21,2.1),M(1.29,.72,-.69,9,.35,1.9),M(2.4,.95,-.37,8,.23,.7),M(-1.36,.97,.36,9,.29,.45),M(-1.28,.58,.66,7,.21,2.4),M(-.29,.43,.72,8,.24,.8),M(.58,1.31,-.44,12,.31,.12),M(-.07,.86,.27,9,.24,2.4);let x=new de;x.setAttribute("position",new Kt(c,3)),x.setAttribute("color",new Kt(h,3)),x.setIndex(u),x.computeVertexNormals();let b=i.mat(16777215,{vertexColors:!0,side:Ae,roughness:.84,emissive:398857});i.mesh(x,b,0,0,0,o).castShadow=!1,i.combine(o);let Q=i.paint(1536,720,(z,k,R)=>{for(let[Z,q]of[[12,.61],[3,.83]])z.filter="blur("+Z+"px)",z.globalAlpha=q,z.drawImage(p,0,0);z.filter="none",z.globalAlpha=1,z.globalCompositeOperation="destination-in";let X=z.createLinearGradient(0,0,k,0);for(let[Z,q]of[[0,"transparent"],[.04,"black"],[.92,"black"],[1,"transparent"]])X.addColorStop(Z,q);z.fillStyle=X,z.fillRect(0,0,k,R)});Q.wrapS=Q.wrapT=Tn;let F=new En({map:Q,opacity:.84,transparent:!0,depthWrite:!1}),G=i.mesh(new qe(v-m,g),F,t-.007,g/2,(m+v)/2,o);G.rotation.y=-s/2,G.castShadow=G.receiveShadow=!1,o.name="\u0412\u0438\u043D\u043E\u0433\u0440\u0430\u0434 \u043D\u0430 \u0441\u0430\u0434\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u0435"}function If(i,t,e,n,s,r,a,o,l){let{mat:c,paint:h,rand:u,box:d,ball:f,cyl:m,thread:v,smudge:g,add:p,turned:y,ring:N,scene:A}=i,C=h(512,512,(k,R,X)=>{k.fillStyle="#b8af97",k.fillRect(0,0,R,X);for(let Z=0;Z<3200;Z++){let q=u()*R,H=u()*X,S=u()**3*44+1;k.fillStyle=u()<.52?"rgba(152,94,58,.028)":"rgba(105,135,156,.032)",k.beginPath(),k.ellipse(q,H,S,.71*S,u()*3,0,Math.PI*2),k.fill()}for(let Z=0;Z<11e3;Z++)k.fillStyle=u()<.4?"rgba(92,54,23,.18)":"rgba(245,231,201,.24)",k.fillRect(u()*R,u()*X,u()*2.2+.45,u()*1.14+.52)});for(let k of[n,s,l,...r]){let R=k.onBeforeCompile,X=k.customProgramCacheKey();k.customProgramCacheKey=()=>X+"-supa-clay",k.onBeforeCompile=function(Z,q){R.call(this,Z,q),Z.uniforms.clayField={value:C},Z.fragmentShader=`uniform sampler2D clayField;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 cc=texture2D(clayField,vMapUv*1.35).rgb;diffuseColor.rgb*=clamp(vec3(1.)+1.35*(cc-vec3(.39,.34,.25)),.68,1.22);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.34*(cc.g-.355),.2,1.);`)}}let M=c(5520687),x=c(6440759),b=(k,R,X)=>f(k,R,X,.006,.006,.008,o,t);for(let k of[.22,2.1])for(let R of[.139,2.26])b(R,k,.143);for(let k of[.139,2.26]){for(let R of[-1,1]){let X=d(k+.169*R,2.19,.079,.063,.436,.089,a,.008,t);X.rotation.z=-R*.84}for(let R=0;R<6;R++)N(k,.92+R*.016,.062,.105,.006,x,t)}let Q=c(6834745,{transparent:!0,opacity:.32,depthWrite:!1});for(let[k,R,X,Z]of[[-.19,.677,.028,.24],[-.65,.674,.031,.13],[-.88,.521,.032,.124]]){let q=[];for(let H=0;H<13;H++)q.push([k-.078*H/12+u()*.025,R-H/12*Z,X+u()*.001]);v(q,.0017,Q,e)}for(let k=0;k<28;k++){let R=1.5+u()*7.8,X=-10.7-u()*1.8,Z=.3+u()*.7;f(R,.19+u()*.53,X,Z,.61*Z,.73*Z,k%3?M:a,t)}for(let k of[3.7,5.9])g(t,k,.001,-8.22,.84,1.05,.74);let F=c(2697776);d(5.83,1.05,-15,6,2.24,1.7,F,0,t);let G=c(16764056,{emissive:16755280,emissiveIntensity:1.04});for(let k of[4.67,6.42]){d(k,1.43,-14.13,.73,1.11,.07,a,.01,t);for(let R of[-.15,.15])for(let X of[-.21,.21])d(k+R,1.43+X,-14.076,.259,.387,.01,G,0,t)}let z=c(8411965);d(-1.682,1.018,.341,.046,.105,.126,z,.008,e),m(-1.645,1.029,.34,.027,.027,.039,i.ivory,e).rotation.z=Math.PI/2,v([[-1.679,1.065,.34],[-1.689,1.36,.34],[-1.686,1.86,.34],[-1.69,2.22,.34],[-1.67,2.447,.34]],.004,M,e)}var e_=`
 vec2 ruv=vNormalMapUv;
 float row=(1.-ruv.y)*9.-.736;
 float stem=ruv.x*128.+.056*sin(ruv.y*31.416+sin(ruv.x*37.699));
 float reedAA=1.-smoothstep(.15,.48,fwidth(stem));
 float rowAA=1.-smoothstep(.09,.37,fwidth(row));
 float fold=cos(6.283185*row);
 float strand=cos(6.283185*stem);
 float crossing=cos(3.141593*stem)*sin(3.141593*row);
 float binding=pow(max(0.,fold),5.)*rowAA;
 float crown=reedAA*(.79*strand+.36*crossing);
 diffuseColor.rgb*=1.+.096*crown-.073*binding;
 roughnessFactor=clamp(roughnessFactor-.052*crown+.025*binding,.48,.96);
 vec2 slope=vec2(.115*sin(6.283185*stem)*reedAA*(1.-.65*binding),
                .067*sin(6.283185*row)*rowAA);
 normal=normalize(normal+tbn*vec3(slope,0.));
`,n_=`
 vec2 guv=vNormalMapUv;
 // Straight boards with short, broken pores aligned along the grain.
 float band=guv.y*156.+.29*sin(guv.x*12.566+sin(guv.y*50.265));
 float thread=guv.y*352.+.3*sin(guv.x*37.699+guv.y*62.832);
 float fadeA=1.-smoothstep(.11,.46,fwidth(band));
 float fadeB=1.-smoothstep(.10,.43,fwidth(thread));
 float grainA=6.283185*band;
 float grainB=6.283185*thread;
 float pore=.49+.24*sin(guv.x*81.681+guv.y*257.611)+.25*sin(guv.x*144.513-guv.y*370.708);
 float fibre=.5*band+.27*sin(guv.x*31.416+guv.y*56.549);
 float nearAA=1.-smoothstep(.085,.405,fwidth(fibre));
 float variation=nearAA*pore*cos(fibre*6.283185);
 float streak=.72*variation+fadeA*cos(grainA)*pore+fadeB*cos(grainB)*(.8-.43*pore);
 diffuseColor.rgb*=1.+.059*streak;
 roughnessFactor=clamp(roughnessFactor-.032*streak,.21,1.);
 float slope=.021*nearAA*pore*sin(fibre*6.283185)+.034*fadeA*sin(grainA)*pore+.027*fadeB*sin(grainB)*(.8-.43*pore);
 normal=normalize(normal+tbn[1]*slope);
`,i_=`
 vec3 eyeRay=normalize(vViewPosition);
 vec3 R=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
 vec3 P=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 float fres=.039+.34*pow(1.-clamp(dot(eyeRay,normal),0.,1.),4.);
 float blur=.055+roughnessFactor*.31;
 float d=P.z/max(.001,-R.z);
 vec2 pane=P.xy+d*R.xy;
 float width=blur*max(.52,d);
 vec2 trans=1.-smoothstep(vec2(1.77,1.2)-width,vec2(1.77,1.2)+width,abs(pane-vec2(.79,1.19)));
 float opening=trans.x*trans.y*smoothstep(.02,.24,-R.z);
 float skyTint=smoothstep(.18,1.79,pane.y);
 vec3 cool=mix(vec3(.066,.22,.28),vec3(.24,.67,1.02),skyTint)*opening;
 vec3 L=vec3(-.743,1.765,1.262)-P;
 float reach=length(L);
 vec3 dist=R-L/reach;
 float lampReflection=exp(-dot(dist,dist)/(.008+blur*blur+.016/(.08+reach*reach)));
 vec3 warm=vec3(6.7,3.21,1.16)*lampReflection/(.55+.28*reach*reach);
 float exposed=smoothstep(-.05,-.01,P.y);
 outgoingLight+=exposed*fres*(cool*roomLight.y+warm*roomLight.x);
`;function Lf(i,t){let e=i.normalMap?.name,n=e==="celadon_n"||e==="enamel_n",s=e==="tatami_n"?e_:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(e)?n_:null;if(!n&&!s)return;let r=i.onBeforeCompile,a=i.customProgramCacheKey()+"-detail-"+e;i.customProgramCacheKey=()=>a,i.userData.glaze=n,i.onBeforeCompile=function(o,l){r.call(this,o,l),n?(o.uniforms.roomLight={value:t},o.fragmentShader=`uniform vec2 roomLight;
`+o.fragmentShader.replace("#include <opaque_fragment>",i_+`
#include <opaque_fragment>`)):o.fragmentShader=o.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",s+`
#include <clearcoat_normal_fragment_begin>`)}}var ia=new K;function Pn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ia.copy(t),ia[n]=0,ia.normalize();let c=.5*a/(a+o),h=1-ia.angleTo(i)/l;return Math.sign(ia[e])===1?h*c:o/(a+o)+c+c*(1-h)}var bl=class i extends dn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new K,c=new K,h=new K(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new K,g=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),f[y+0]=Pn(v,c,"z","y",r,n),f[y+1]=1-Pn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[y+0]=1-Pn(v,c,"z","y",r,n),f[y+1]=1-Pn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[y+0]=1-Pn(v,c,"x","z",r,t),f[y+1]=Pn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[y+0]=1-Pn(v,c,"x","z",r,t),f[y+1]=1-Pn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[y+0]=1-Pn(v,c,"x","y",r,t),f[y+1]=1-Pn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[y+0]=Pn(v,c,"x","y",r,t),f[y+1]=1-Pn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Df=["urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function Nf(i,t){let e={},s=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(a=>[a+"_n",a+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",...Df.flatMap(a=>[a,a+"_n",a+"_r"])],r=0;return await Promise.all(s.map(async(a,o,l)=>{let c=await i.loadAsync(t("room/"+a+".webp")),h=a.split("_")[0];c.name=a,c.anisotropy=6,c.wrapS=c.wrapT=Df.includes(h)||a==="weft"?Jn:mi,c.colorSpace=/_([nr])$/.test(a)||a==="weft"?Sn:Je,a==="weft"&&c.repeat.set(.5,.5),e[a]=c,window.roomProgress(Math.round(19+57*++r/l.length))})),e}function Gi(i,t,e,n){return{map:i[t],normalMap:i[t+"_n"],normalScale:new Ft(e,e),roughnessMap:i[t+"_r"],roughness:n}}function hh(i,t,e,n,s,r,a=!1,o=0,l=0){let c=i.geometry.attributes.uv,h=["sugi","hinoki","kuri"].includes(i.material.map?.name);for(let u=0;u<c.count;u++){let d=Math.floor(3*u/c.count),f=c.getX(u)*(d===0?n:t),m=c.getY(u)*(d===1?n:e),v=a&&d!==1||h&&d===1&&n>t;c.setXY(u,o+(v?m:f)/s,l+(v?f:m)/r)}return i}async function Uf(i,t,e,n){let s=Math.PI,r=ei.clamp,a={value:0};i.shadowMap.enabled=!0,i.shadowMap.type=ss,i.toneMapping=Xr,i.toneMappingExposure=.96,t.background=new jt(1057602);let o=213,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=new Ft(1,1);function h(q,H={}){let S=new xi({color:q,roughness:.73,...H});return H.normalMap?.wrapS===mi&&(S.onBeforeCompile=L=>{let V=oe.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_maps>",V)}),Lf(S,c),S}let u="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",d=0;function f(q,H,S,L,V=t){return q.position.set(H,S,L),q.name=u+"_"+ ++d,V.add(q),q}function m(q,H,S,L,V,tt){let it=f(new De(q,H),S,L,V,tt);return it.castShadow=it.receiveShadow=!0,it}let v=(q,H,S,L,V,tt,it,B=0,st)=>m(B?new bl(L,V,tt,2,B):new dn(L,V,tt),it,q,H,S,st),g=(q,H,S,L,V,tt,it,B)=>m(new Lr(L,V,tt,24),it,q,H,S,B),p=(q,H,S,L,V,tt,it,B)=>{let st=m(new Fr(1,16,10),it,q,H,S,B);return st.scale.set(L,V,tt),st},y=(q,H,S,L,V,tt,it)=>{let B=m(new Or(L,V,8,56),tt,q,H,S,it);return B.rotation.x=s/2,B};function N(q,H,S,L,V){let tt=new K(...q),it=new K(...H),B=it.clone().sub(tt),st=g(...tt.lerp(it,.5).toArray(),S,S,B.length(),L,V);return st.quaternion.setFromUnitVectors(new K(0,1,0),B.normalize()),st}function A(q,H,S){let L=document.createElement("canvas");L.width=q,L.height=H,S(L.getContext("2d"),q,H);let V=new ts(L);return V.colorSpace=Je,V.anisotropy=8,V.wrapS=V.wrapT=mi,V}let C=new zr,M=await Nf(C,n),x=h(16775406,Gi(M,"enamel",.084,.58)),b=h(16774365,{...Gi(M,"brass",.11,.436),metalness:.54}),Q=h(11974847,Gi(M,"bakelite",.091,.57)),F=h(16776436,Gi(M,"enamel",.079,.49)),G=h(16775666,Gi(M,"plafond",.049,1.15));function z(q,H,S,L,V,tt,it=48){if(H.userData.glaze){it=96;for(let st=0;st<2;st++){let j=[q[0]];for(let dt=1;dt<q.length;dt++){let[lt,yt]=q[dt-1],[Tt,Ct]=q[dt];for(let Dt of[.18,.82])j.push([lt+(Tt-lt)*Dt,yt+(Ct-yt)*Dt])}j.push(q.at(-1)),q=j}}let B=new Ur(q.map(([st,j])=>new Ft(st,j)),it);return m(B,H,S,L,V,tt)}function k(q,H,S,L,V=!1){let tt=new un(q.map(it=>new K(...it)),V);return m(new es(tt,Math.max(28,q.length*2),H,6,V),S,0,0,0,L)}let R=A(256,256,q=>{let H=q.createRadialGradient(128,128,0,128,128,128);H.addColorStop(0,"#000e"),H.addColorStop(1,"#0000"),q.fillStyle=H,q.fillRect(0,0,256,256)});function X(q,H,S,L,V,tt,it=.78,B=0){let st=m(new qe(V,tt),new En({map:R,transparent:!0,opacity:it,depthWrite:!1}),H,S,L,q);return st.rotation.set(-s/2,B,0,"YXZ"),st.castShadow=st.receiveShadow=!1,st.renderOrder=1,st}function Z(q){let H=new Map;for(let S of q.children){if(!S.isMesh||!S.geometry.attributes.uv||S.material.transparent||S.material.vertexColors)continue;let L=S.material.uuid+"_"+S.castShadow+"_"+S.receiveShadow;H.has(L)||H.set(L,[]),H.get(L).push(S)}for(let S of H.values()){if(S.length<3)continue;let L=S.reduce((j,dt)=>j+dt.geometry.attributes.position.count,0),V=new de,tt=[];for(let[j,dt]of[["position",3],["normal",3],["uv",2]])V.setAttribute(j,new We(new Float32Array(L*dt),dt));let it=0;for(let j of S){j.updateMatrix();let dt=j.geometry;dt.applyMatrix4(j.matrix);for(let Tt in V.attributes)V.attributes[Tt].array.set(dt.attributes[Tt].array,it*V.attributes[Tt].itemSize);let lt=dt.attributes.position.count,yt=dt.index?.array;for(let Tt=0;Tt<(yt?.length||lt);Tt++)tt.push(it+(yt?yt[Tt]:Tt));it+=lt,j.removeFromParent(),dt.dispose()}V.setIndex(tt);let B=S[0],st=new De(V,B.material);st.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+B.name,st.castShadow=B.castShadow,st.receiveShadow=B.receiveShadow,q.add(st)}}return{illumination:c,scene:t,maps:M,rand:l,paint:A,mat:h,add:f,box:v,mesh:m,cyl:g,ring:y,ball:p,rod:N,thread:k,turned:z,ambient:R,smudge:X,combine:Z,ivory:x,brass:b,black:Q,porcelain:F,ceiling:G}}function Ff(i={},t){let e=new Oe;e.name="\u041A\u043E\u0442 \u043D\u0430 \u043F\u043E\u0440\u043E\u0433\u0435";let n=new Oe;n.scale.setScalar(.001),e.add(n);let s=K,r=Math.PI,a=2*r,o=!!globalThis.matchMedia?.("(max-width: 700px), (pointer: coarse)").matches,l=12783,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,h=P=>Math.min(1,Math.max(0,P)),u=P=>h(P)**2*(3-2*h(P)),d=(P,U,D)=>P+(U-P)*D,f=P=>P*P,m=(P,U,D,O=D)=>Math.exp(-f(P/D)-f(U/O)),v=P=>new jt(P),g=v(16380907),p=v(14671851),y=v(15907501),N=v(13006448),A=(P=1,U=.58)=>p.clone().lerp(g,U).multiplyScalar(P),C=v(16773596),M=v(15002362),x=v(16250093);function b(P,U,D){let O=.52+.17*Math.sin(.036*P+.017*U)+.12*Math.cos(.07*D+.04*U);return M.clone().lerp(C,O).lerp(x,.33)}function Q(P,U,D,O){let rt=m(P+58,U-155,22,82)*u((D-35)/38),T=u((-P-46)/55)*u((125-U)/45)*u((55-D)/24),$=m(P+118,U-270,72,48)*u((D-10)/51);return b(P,U,D).multiplyScalar(O*(1-.26*rt-.24*T-.23*$))}function F(P,U,D,O,rt){let T=Math.abs(P),$=u((O-.04)/.52),J=b(P,U,D),pt=m(T-36,U-4,17,9),ht=m(T-22,U-1,4,5),ft=m(T-16,U+47,27,19),St=m(P,U+47,6,12),Y=m(T-10,U+60+T*.21,24,3.8);return J.lerp(y,.37*$*m(P,U+33,17,14)),J.lerp(v(10383717),$*(.56*ht+.31*St+.55*Y)),J.multiplyScalar(.94+$*(.084*ft-.22*pt-.2*St-.18*Y-.057*m(T-50,U+30,9,10)))}function G(P,U="body",D=0){let O=U==="face",rt=U==="ear",$=O||rt?i.muzzle:U==="body"?i.flank:i.tabby;if(!$)return;let J=P.material,pt=J.clone(),ht=P.geometry,ft=ht.attributes.position,St=new We(new Float32Array(ft.count*3),3);for(let Y=0;Y<ft.count;Y++){let et=ft.getX(Y),ut=ft.getY(Y),xt=ft.getZ(Y),_t=Math.abs(et);if(O){let It=u((xt-10)/40)*u((79-ut)/12)*u((98-_t)/12)*u((ut+88)/20);St.setXYZ(Y,.5+et/256,.46875+ut/256,It)}else if(rt){let It=D*60+et*.895,zt=45+ut;St.setXYZ(Y,.5+It/256,.46875+zt/256,u((xt+1)/6)*u((ut+7)/20)*u((80-ut)/14)*u((98-Math.abs(It))/10))}else if(U==="tail")St.setXYZ(Y,(et+.37*xt)/158,(ut-xt)/194,.74);else{let It=787-1.54*ut,zt=Math.abs(xt-8),ce=u((159-ut)/97)*u((-et-20)/32),he=440+1.42*et+.29*(zt-51)+12*u((196-ut)/91),ue=d(he,350+(et+86)*1.23+.36*(zt-38),ce),ee=211+81*u((It-413)/175),se=473+201*u((It-282)/217),ve=u((It-316)/53)*u((779-It)/83)*u((ue-ee)/34)*u((se-ue)/57),be=u((zt-13)/47);St.setXYZ(Y,(ue-192)/512,(784-It)/480,ve*(.51+.43*be))}}ht.setAttribute("coatUV",St),pt.onBeforeCompile=Y=>{J.onBeforeCompile(Y),Y.uniforms.pigment={value:$},Y.vertexShader=`attribute vec3 coatUV;varying vec3 vCoat;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoat=coatUV;`),Y.fragmentShader=`uniform sampler2D pigment;varying vec3 vCoat;
`+Y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 furTone=texture2D(pigment,vCoat.xy).rgb;
diffuseColor.rgb*=mix(vec3(1.),clamp(furTone*1.988,vec3(.48),vec3(1.45)),vCoat.z);`),O&&(Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vec3(.088,.063,.046)*diffuseColor.rgb*(1.-smoothstep(.15,.239,vCoat.y));
 #include <opaque_fragment>`))},pt.customProgramCacheKey=()=>U+(P.name.includes("\u043F\u0443\u0445")?"-strand":"-base"),P.material=pt}function z(P,U,D=0,O=0,rt=0){let T=new Oe;return T.name=U,T.position.set(D,O,rt),P.add(T),T}let k=new xi({vertexColors:!0,roughness:.92,side:Ae});k.shadowSide=Qn,k.onBeforeCompile=P=>{P.uniforms.verandaLight={value:t},P.fragmentShader=`uniform vec2 verandaLight;
`+P.fragmentShader,P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
      // Soft backlight on pale guard hairs, warm undercoat and cool skylight.
      vec3 n=normal;
      vec3 nw=inverseTransformDirection(n,viewMatrix);
      float honey=pow(max(0.,dot(nw,normalize(vec3(-1.21,1.25,1.19)))),2.2);
      float rim=pow(clamp(1.-abs(dot(n,normalize(vViewPosition))),0.,1.),2.3);
      float top=.4+.6*smoothstep(-.4,.75,n.y);
      outgoingLight=verandaLight.x*honey*vec3(.265,.145,.064)*diffuseColor.rgb+(outgoingLight*.57+diffuseColor.rgb*vec3(.084,.072,.062))+
        rim*sqrt(max(vec3(0.),diffuseColor.rgb))*top*1.58*mix(vec3(.57,.33,.15),vec3(.24,.68,.96),smoothstep(-.86,-.16,n.x));
      #include <opaque_fragment>
    `)};let R=k.clone();R.transparent=!0,R.depthWrite=!1,R.forceSinglePass=!0,R.onBeforeCompile=P=>{k.onBeforeCompile(P);for(let U of["vertex","fragment"]){let D="color_pars_"+U;P[U+"Shader"]=P[U+"Shader"].replace("#include <"+D+">",oe[D].replace("varying vec4 vColor","centroid varying vec4 vColor"))}P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace("normal *= faceDirection;",""))};function X(){let P=[],U=[],D=[],O=[];function rt(pt,ht,ft,St=.52){let Y=P.length/3;return P.push(pt.x,pt.y,pt.z),U.push(ht.r,ht.g,ht.b),ft&&(D.push(ft.x,ft.y,ft.z),U.push(St)),Y}function T(pt,ht,ft,St=!1,Y=!0){let et=P.length/3,ut=Y?pt:pt+1;for(let xt=0;xt<=ht;xt++)for(let _t=0;_t<ut;_t++){let[It,zt]=ft(_t/pt,xt/ht);rt(It,zt)}for(let xt=0;xt<ht;xt++)for(let _t=0;_t<pt;_t++){let It=et+_t+xt*ut,zt=et+(_t+1)%ut+xt*ut;St?O.push(It,It+ut,zt,zt,It+ut,zt+ut):O.push(It,zt,It+ut,zt,zt+ut,It+ut)}}function $(pt,ht,ft=10,St=16,Y=()=>A(),et=1){let ut=new un(pt.map(he=>new s(...he))),xt=ut.getSpacedPoints(St),_t=xt.map((he,ue)=>xt[Math.min(St,ue+1)].clone().sub(xt[Math.max(0,ue-1)]).normalize()),It=Math.abs(_t[0].z)<.86?new s(0,0,1):new s(1,0,0),zt=[],ce=[];_t.forEach((he,ue)=>{let ee=ue?zt[ue-1].clone():It.clone();zt.push(ee.addScaledVector(he,-ee.dot(he)).normalize()),ce.push(new s().crossVectors(he,zt[ue]))}),T(ft,St,(he,ue)=>{let ee=Math.round(ue*St),se=ue*(ht.length-1),ve=Math.min(ht.length-2,Math.floor(se)),be=d(ht[ve],ht[ve+1],se-ve);return[xt[ee].clone().addScaledVector(zt[ee],be*Math.cos(a*he)).addScaledVector(ce[ee],et*be*Math.sin(a*he)),Y(ue,he)]})}function J(pt,ht,ft=k){let St=new de;St.setAttribute("position",new Kt(P,3)),St.setAttribute("color",new Kt(U,D.length?4:3)),St.setIndex(O),D.length?St.setAttribute("normal",new Kt(D,3)):St.computeVertexNormals();let Y=new De(St,ft);return ft===R&&(Y.raycast=()=>{}),Y.name=ht,Y.castShadow=ft===k,Y.receiveShadow=!1,pt.add(Y),Y}return{point:rt,surface:T,sweep:$,mesh:J,I:O}}function Z(P,U,D){o&&(U=Math.round(U*.46));let O=X(),rt=P.geometry,T=rt.index.array,{position:$,normal:J,color:pt}=rt.attributes,ht=new s,ft=new s,St=new s,Y=[],et=0;for(let ee=0;ee<T.length;ee+=3)ht.fromBufferAttribute($,T[ee]),ft.fromBufferAttribute($,T[ee+1]).sub(ht),St.fromBufferAttribute($,T[ee+2]).sub(ht),et+=ft.cross(St).length(),Y.push(et);let ut=new s,xt=new s,_t=new s,It=new s,zt=new s,ce=new jt,he=new s,ue=0;for(let ee=0;ee<U;ee++){let Qe=function(ps,ms){ps.fromBufferAttribute(ms,ve).multiplyScalar(1-Pe),ps.addScaledVector(ht.fromBufferAttribute(ms,be),Pe-ke).addScaledVector(ht.fromBufferAttribute(ms,we),ke)},se=et*(ee+c())/U;for(;ue<Y.length-1&&Y[ue]<se;)ue++;let ve=T[ue*3],be=T[ue*3+1],we=T[ue*3+2],Pe=Math.sqrt(c()),ke=Pe*c();Qe(ut,$),Qe(xt,J),Qe(he,pt),xt.normalize();let Fe=D(ut,xt,_t)*(.52+.56*c()+.42*Math.pow(c(),5));if(Fe<.6||xt.lengthSq()<.5)continue;_t.normalize().addScaledVector(xt,-_t.dot(xt)),_t.x+=.12*Math.sin(ut.y*.35+ut.x*.15)+c()*.19-.095,_t.y+=c()*.21-.1,_t.z+=.14*Math.sin(ut.x*.2+ut.z*.23)+c()*.16-.08,_t.normalize();let Nn=Math.sin(ut.x*.095+ut.y*.067+Math.sin(ut.z*.077)),fn=.5+.5*Math.sin(.102*ut.y+.078*ut.z+1.6*Nn),Ci=Fe>17&&!o&&c()<.47,Un=(.5+c()*.71)*Math.min(1.99,.61+Fe*.043);It.crossVectors(xt,_t).normalize().multiplyScalar(Un),zt.copy(ut).addScaledVector(xt,-.57).addScaledVector(_t,-Fe*.1);let Yn=.17+.15*c()+.2*fn;ce.setRGB(he.x,he.y,he.z).multiplyScalar(.82+c()*.21+.08*fn);let Ve=O.point(ft.copy(zt).sub(It),ce,xt,.89);O.point(ft.copy(zt).add(It),ce,xt,.89);let ds=Fe*Fe*.002;Ci&&(zt.copy(ut).addScaledVector(_t,.49*Fe).addScaledVector(xt,Fe*Yn*.85),zt.y-=ds*.17,It.multiplyScalar(.63),O.point(ft.copy(zt).sub(It),ce.multiplyScalar(1.06),xt),O.point(ft.copy(zt).add(It),ce,xt)),ft.copy(ut).addScaledVector(_t,Fe).addScaledVector(xt,Fe*Yn),ft.y-=ds,ft.x+=Nn*Fe*.067,P===it&&ft.y<1&&(ft.y=1),O.point(ft,ce.multiplyScalar(1.08),xt,.043),Ci?O.I.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2,Ve+2,Ve+3,Ve+4):O.I.push(Ve,Ve+1,Ve+2)}return O.mesh(P.parent,P.name+" \xB7 \u043F\u0443\u0445",R)}function q(P,U,D,O,rt,T,$,J,pt=0){P.surface(rt<2?6:14,rt<2?4:9,(ht,ft)=>{let St=r*(ft-.5),Y=Math.cos(St),et=rt*Math.sin(a*ht)*Y,ut=$*Math.cos(a*ht)*Y,xt=new s(U+et*Math.cos(pt)+ut*Math.sin(pt),D+T*Math.sin(St),O+ut*Math.cos(pt)-et*Math.sin(pt));return[xt,J.clone().multiplyScalar(.68+.32*u(xt.y/15))]})}let H=[],S=(P,U)=>H.push({rows:P,blend:U});S([[-6,54,-8,2,2,2,2],[13,62,-8,93,113,72,79],[63,53,-7,128,134,105,117],[120,37,-12,132,147,118,126],[169,8,-12,139,167,119,124],[206,-15,-6,154,168,122,126],[243,-31,5,157,142,118,114],[278,-56,12,135,125,98,106],[303,-92,21,93,107,84,86],[330,-117,28,69,69,74,63],[357,-127,37,48,42,38,36],[377,-133,41,1,1,1,1]],0);for(let P of[-1,1]){let U=-10+P*68;S([[-12,82,U,1,1,1,1],[5,68,U,84,93,49,43],[30,66,U,99,114,61,51],[82,54,U,99,116,69,55],[121,48,U,81,104,64,54],[157,62,U,68,82,57,51],[188,74,U,41,50,41,33],[213,70,U,1,1,1,1]],27);let D=45+P*33,O=-103+P*11;S([[2,O-3,D,1,1,1,1],[17,O,D,25,28,27,24],[43,O+8,D-4,26,29,27,26],[86,O+16,D-9,30,30,32,28],[132,O+17,D-13,42,39,39,36],[164,O+7,D-14,51,55,47,44],[213,O-4,D-15,58,66,54,49],[258,O+2,D-15,39,46,36,37],[292,O+8,D-21,1,1,1,1]],20),S([[-3,O-10,D+6,3,3,3,3],[6,O-11,D+6,33,34,27,25],[17,O-12,D+5,35,34,27,26],[27,O-9,D+3,31,29,26,24],[41,O-4,D,6,6,6,6]],12),S([[-3,10,U,1,1,1,1],[7,10,U,57,51,29,25],[18,10,U,55,61,29,27],[29,16,U,43,47,24,22],[38,26,U,1,1,1,1]],12)}function L(P,U){if(U<P[0][0]||U>P[P.length-1][0])return null;let D=0;for(;P[D+1][0]<U;)D++;let O=(U-P[D][0])/(P[D+1][0]-P[D][0]),rt=[];for(let T=1;T<=6;T++){let $=P[Math.max(0,D-1)][T],J=P[D][T],pt=P[D+1][T],ht=P[Math.min(P.length-1,D+2)][T];rt.push(J+.5*O*(pt-$+O*(2*$-5*J+4*pt-ht+O*(3*(J-pt)+ht-$))))}return rt}function V(){let P=o?8:5.7,U=o?57:77,D=o?60:82,O=o?45:61,rt=U*D*O,T=new Float32Array(rt),$=new Int32Array(rt).fill(-1),J=[1,U,U*D],pt=(o?[-27,-2,-22]:[-37,-2,-30]).map(Y=>Y*P);for(let Y=0;Y<D;Y++){let et=pt[1]+P*Y,ut=H.map(xt=>L(xt.rows,et));for(let xt=0;xt<O;xt++)for(let _t=0;_t<U;_t++){let It=pt[0]+P*_t,zt=pt[2]+P*xt,ce=200;for(let he=0;he<ut.length;he++){let ue=ut[he];if(!ue)continue;let ee=It-ue[0],se=zt-ue[1],ve=Math.max(1,ue[ee<0?2:3]),be=Math.max(1,ue[se>0?4:5]),we=H[he].blend,Pe=(Math.sqrt(f(ee/ve)+f(se/be))-1)*Math.min(ve,be);ce=we?Math.min(ce,Pe)-Math.max(0,we-Math.abs(ce-Pe))**2/(4*we):Pe}T[_t+U*(Y+D*xt)]=Math.max(ce,-et)}}let ht=X(),ft=[0,1,U,U+1,U*D,U*D+1,U*D+U,U*D+U+1],St=new s;for(let Y=0;Y<O-1;Y++)for(let et=0;et<D-1;et++)for(let ut=0;ut<U-1;ut++){let xt=ut+U*(et+D*Y),_t=0;for(let se=0;se<8;se++)T[xt+ft[se]]<0&&(_t|=1<<se);if(_t===0||_t===255)continue;let It=0;St.set(0,0,0);for(let se=0;se<8;se++)for(let ve=0;ve<3;ve++){let be=1<<ve;if(se&be||!((_t>>se^_t>>se+be)&1))continue;let we=T[xt+ft[se]],Pe=T[xt+ft[se+be]];St.x+=se&1,St.y+=se>>1&1,St.z+=se>>2&1,St.setComponent(ve,St.getComponent(ve)+we/(we-Pe)),It++}St.multiplyScalar(P/It),St.x+=pt[0]+ut*P,St.y+=pt[1]+et*P,St.z+=pt[2]+Y*P;let{x:zt,y:ce,z:he}=St,ue=.38*m(zt+116,ce-273,81,39)+.17*m(zt+43,ce-92,31,96)+.08*m(zt-14,ce-186,64,33)+.29*m(zt+38,ce-36,41,31),ee=Q(zt,ce,he,(.97-ue)*(.36+.64*u((ce+1)/26)));$[xt]=ht.point(St,ee);for(let se=0;se<3;se++){if(((_t^_t>>(1<<se))&1)===0)continue;let ve=J[(se+1)%3],be=J[(se+2)%3],we=$[xt],Pe=$[xt-ve],ke=$[xt-be-ve],Qe=$[xt-be];Math.min(we,Pe,ke,Qe)<0||(_t&1?ht.I.push(we,Pe,ke,we,ke,Qe):ht.I.push(we,ke,Pe,we,Qe,ke))}}for(let Y of[-1,1]){let et=45+Y*33,ut=-103+Y*11;for(let xt=-1;xt<=1;xt++){let _t=v(16447471).multiplyScalar(xt===-1?.81:.95);q(ht,ut-36+xt*5+Math.abs(xt)*3,10.7,et+10+xt*12,16,10.8,8.4,_t,-.29),q(ht,-35+3*xt+Math.abs(xt)*4,10.1,-8+Y*72+xt*12,16,10.4,8.9,_t,-.24)}}return ht}let tt=z(n,"\u0413\u0440\u0443\u0434\u044C \u0438 \u0445\u043E\u043B\u043A\u0430"),it=V().mesh(tt,"\u041B\u0430\u043F\u043A\u0438 \u0438 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0435"),B=Z(it,42700,(P,U,D)=>{let O=m(P.x+146,P.y-251,96,79),rt=m(P.x-70,P.y-85,111,91),T=u((P.y-195)/107);return D.set(.52+.22*U.x-.55*O+.79*T,-1,.31*U.z-.17),P.y<115&&P.x<-59&&D.set(-.31,-1,.24*U.z),(9+16*u((P.y-42)/92)+21*O+16*rt)*u(P.y/26)}),st={value:0};for(let P of[it,B]){let U=P.material,D=U.clone();D.onBeforeCompile=O=>{U.onBeforeCompile(O),O.uniforms.breathAmount=st,O.vertexShader=`uniform float breathAmount;
`+O.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float chest=smoothstep(64.,174.,position.y)*(1.-smoothstep(270.,360.,position.y));
        transformed+=breathAmount*chest*vec3(normal.x*2.4,2.4,normal.z*3.1);
      `)},D.customProgramCacheKey=()=>U===k?"cat-skin-breath":"cat-fuzz-breath",P.material=D}G(it),G(B);let j=X();j.sweep([[98,63,-33],[155,55,5],[194,47,51],[241,47,83],[292,48,93],[351,49,94],[401,49,82],[431,49,54],[432,48,26],[415,48,9],[402,48,8]],[22,27,29,32,32,32,32,33,33,34,35,36,38,40,43,45,47,47,48,46,45,39,30,1],o?22:30,o?72:112,(P,U)=>x.clone().lerp(M,.35+.23*Math.cos(U*a)).multiplyScalar(.58+.16*u((P-.35)/.31)));let dt=j.mesh(n,"\u0425\u0432\u043E\u0441\u0442"),lt=Z(dt,15400,(P,U,D)=>{let O=u((P.x-210)/210);return D.set(1-1.11*O,-.31,.54-1.54*O),(24+10*O)*(.8+.2*u((P.y+235)/48))});for(let P of[dt,lt])G(P,"tail");let yt=[dt,lt].map(P=>{let U=P.geometry.attributes.position,D=U.array.slice(),O=new Float32Array(U.count);for(let $=0;$<U.count;$++)O[$]=u((U.getX($)-231)/208);P.geometry.computeBoundingSphere(),P.geometry.boundingSphere.radius+=46,U.setUsage(Gc);let rt=NaN,T=NaN;return($,J)=>{if(!(Math.abs($-rt)+Math.abs(J-T)<.18)){rt=$,T=J;for(let pt=0;pt<O.length;pt++){let ht=O[pt],ft=pt*3;U.array[ft]=D[ft]+ht*($+ht*J),U.array[ft+2]=D[ft+2]+ht*(.82*J-.76*$)}U.needsUpdate=!0}}}),Tt=z(n,"\u0413\u043E\u043B\u043E\u0432\u0430",-128,323,62);Tt.scale.set(.837,.787,.798);let Ct=X();function Dt(P){let U=P>0?P/81:P/84,D=Math.sqrt(Math.max(0,1-U*U));return[95*D*(1+.072*m(P+27,0,26)-.017*m(P-28,0,23)+.081*m(P+62,0,19)),D]}function Pt(P,U){let[D,O]=Dt(U),rt=Math.sqrt(Math.max(0,1-f(P/(D+.002)))),T=Math.abs(P),$=8*m(P,U-38,56,35)+3.1*m(T-35,U-24,31,13)-4.4*m(T-35,U-5,20,14)+6.2*m(T-57,U+15,28,21)+17*m(P,U+25,18,34)+4*m(P,U+33,14,9)+23*m(T-17,U+44,27,20)+14*m(P,U+66,36,13)-4*m(P,U+56,3,14);return 84*rt*O+42*u((-U-46)/38)+$*u(rt/.34)*u((U+84)/16)*u((81-U)/17)}Ct.surface(o?116:168,o?72:102,(P,U)=>{let D=r*(U-.5),O=Math.sin(D)*(U<.5?84:81),[rt,T]=Dt(O),$=rt*Math.sin(P*a),J=Math.cos(P*a),pt=J<0?J*T*96+42*u((-O-46)/38):Pt($,O),ht=Math.abs($),ft=.96-.195*m(ht-38,O-4,24,16)-.15*m($,O+55,25,5);return[new s($,O,pt),F($,O,pt,J,ft)]});let Rt=Ct.mesh(Tt,"\u041C\u043E\u0440\u0434\u043E\u0447\u043A\u0430"),Wt=Z(Rt,32900,(P,U,D)=>{let O=u((P.z-21)/47)*u((74-Math.abs(P.x))/29),rt=u(2*m(Math.abs(P.x)-38,P.y-6,28,21))*u((P.z-32)/25),T=u((P.z-86)/19)*u((26-Math.abs(P.x))/12);return D.set(P.x/87,P.y/44-.72,-.83+.98*u((-P.y-48)/23)),(1-rt)*(1-T)*d(12+14*m(P.y+19,0,34),4.3,O)+4*u((-P.y-56)/21)});for(let P of[Rt,Wt])G(P,"face");let Ot=[];for(let P of[-1,1]){let U=z(Tt,"\u0423\u0445\u043E",P*54,42,6);Ot.push(U),U.rotation.y=P*.33;let D=X();D.surface(o?26:44,o?15:23,($,J)=>{let pt=a*$,ht=Math.cos(pt),ft=Math.sin(pt),St=Math.pow(1-Math.pow(J,1.19),.57),Y=ft*((35+4*u(J/.3))*St+.55),et=82*J-15+4*ht-13*ft*(1-J)*P,ut=u(ht)*u(J/.22)*u((1-J)/.18),xt=31*ht*St+5+J*J*3-25*ut*St-11*(1-J)*Math.max(-ht,0),_t=u((ht-.27)/.43)*u((J-.15)/.25)*u((1-J)/.16),It=x.clone().lerp(y,_t*.47).lerp(N,_t*(.12+.37*u(1-J)));return It.multiplyScalar(.82+.18*J-.26*_t*(1-J)),[new s(Y+(26+4*Math.sin(J*r))*P*J,et,xt),It]});let O=D.mesh(U,"\u0423\u0448\u043D\u0430\u044F \u0440\u0430\u043A\u043E\u0432\u0438\u043D\u0430"),rt=Z(O,2010,($,J,pt)=>{let ht=Math.abs($.x-P*.3*$.y);return pt.set(P*.23-.08*$.x,.94,.13),$.z>2&&ht<14?4:9});for(let $ of[O,rt])G($,"ear",P);let T=X();for(let $=0;$<216;$++){let J=.12+.55*c(),pt=-P*(24*(1-J)-23*J),ht=65*J,ft=10+8*(1-J)+c()*4,St=c(),Y=x.clone().multiplyScalar(.77),et=new s(.15*P,.5,.84),ut=T.point(new s(pt,ht,ft),Y,et);T.point(new s(pt+.62,ht+.54,ft+.2),Y,et),T.point(new s(pt+P*St*21,ht+c()*15,ft+c()*1.7),Y,et),T.I.push(ut,ut+1,ut+2)}T.mesh(U,"\u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043A\u0438\u0441\u0442\u043E\u0447\u043A\u0438",R)}let Vt=X();function Jt(P,U,D,O=12){Vt.sweep(P.map(([rt,T,$])=>[rt,T,Pt(rt,T)+($||0)]),U,6,O,rt=>D)}let ne=v(14064027);Vt.surface(30,12,(P,U)=>{let D=(P-.5)*2,O=D*(2.7+9.91*u(U*1.6)),rt=-44.8+14.4*U+4.2*f(D)-7.2*f(D)*U;return[new s(O,rt,Pt(O,rt)-.43+2.99*Math.sqrt(1-D*D)*Math.sin(r*U)),ne.clone().lerp(y,u(U)*.46).multiplyScalar(.64+.36*U)]},!1,!1),Jt([[0,-42,2],[0,-49,1.15],[0,-58,1.2]],[.23,.37,.31],v(10976119));for(let P of[-1,1]){Jt([[0,-58,.78],[6*P,-61,.98],[14*P,-63.9,.97],[21*P,-65.1,.6]],[.56,.6,.43,.09],v(10848641)),Jt([[3.7*P,-39.8,2.13],[6.8*P,-37.4,1.91],[9.41*P,-37.49,.94]],[.24,1.04,.34],v(9196626));for(let U=0;U<3;U++)for(let D=0;D<4;D++){let O=P*(16+5.25*D+U*1.6),rt=-43-U*4.4+D*.65;q(Vt,O,rt,Pt(O,rt)+.32,.41,.42,.53,v(12432558))}}let te=Vt.mesh(Tt,"\u041D\u043E\u0441 \u0438 \u0440\u043E\u0442");te.castShadow=!1;let re=new de,ie=[],pe=[],I=[];function bt(P,U){let D=new un(P.map($=>new s(...$))),O=10,rt=D.getPoints(O),T=ie.length/3;rt.forEach(($,J)=>{let pt=J/O,ht=rt[Math.max(0,J-1)],ft=rt[Math.min(O,J+1)],St=2.35*U/Math.hypot(ft.x-ht.x,ft.y-ht.y);for(let et of[-1,1])ie.push($.x-(ft.y-ht.y)*St*et,$.y+(ft.x-ht.x)*St*et,$.z),pe.push(et,pt);let Y=T+2*J;J<O&&I.push(Y,Y+1,Y+2,Y+1,Y+2,Y+3)})}for(let P of[-1,1]){for(let U=0;U<12;U++){let D=P*(21+c()*10),O=-41-12*c(),rt=Pt(D,O),T=33-U*5.98-5*c(),$=139+c()*47-U;bt([[D,O,rt],[P*51,O+T*.32+2,rt+9],[P*90,O+T*.62+1,rt+9],[P*$,O+T-14,rt+c()*18-21]],U%4===0?.85:.56)}for(let U=0;U<4;U++){let D=P*(31+c()*14),O=21+4*c(),rt=Pt(D,O);bt([[D,O,rt],[D+P*14,O+13,rt+6],[D+P*(24+19*c()),O+21+26*c(),rt+3]],.28)}}re.setAttribute("position",new Kt(ie,3)),re.setAttribute("uv",new Kt(pe,2)),re.setIndex(I);let Mt=new De(re,new Ye({transparent:!0,depthWrite:!1,side:Ae,forceSinglePass:!0,vertexShader:`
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
    `}));Mt.name="\u0423\u0441\u044B",Tt.add(Mt);let wt=[];for(let P of[-1,1]){let St=function(Y){O.visible=Y>.034;for(let et=0;et<=24;et++){let ut=et/12-1,xt=1-ut*ut,_t=P*(35.5+14.25*ut),It=Math.pow(xt,.68),zt=3.7+1.13*ut-(1-Y)*4.54*xt,ce=zt+Y*(13.9-ut*1.35)*It,he=zt-Y*(11.17+ut*1.7)*It;for(let ee=0;ee<=10;ee++){let se=d(ce,he,ee/10),ve=ee*25+et;pt.setXYZ(ve,_t,se,Pt(_t,se)+1.2+3.1*xt*Math.sin(ee*r/10)*Y),ht.setXY(ve,(ut+.032)*P,(se-2.67)/15.4)}let ue=.27+.73*It;for(let ee=0;ee<10;ee++){let se=[6.4,3.8,2.1,1.26,-.39,.49,-.65,-1.34,-2.61,-4.73][ee]*ue,ve=(ee<5?ce:he)+se,we=[-.37,1.13,1.71,1.77,.67,.67,1.43,1.33,.75,-.38][ee]*(.45+.55*It),Pe=ee*25+et,ke=ft[ee];J.setXYZ(Pe,_t,ve,Pt(_t,ve)+we),$.setXYZ(Pe,ke.r,ke.g,ke.b)}}pt.needsUpdate=ht.needsUpdate=J.needsUpdate=!0,T.geometry.computeVertexNormals()},U=new qe(1,1,24,10),D=new Ye({side:Ae,vertexShader:`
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
      }`}),O=new De(U,D);O.frustumCulled=!1,O.name="\u0420\u0430\u0434\u0443\u0436\u043A\u0430",Tt.add(O);let rt=new qe(1,1,24,9),T=new De(rt,k),$=new We(new Float32Array(750),3);rt.setAttribute("color",$),T.frustumCulled=!1,T.name="\u0412\u0435\u043A\u0438",Tt.add(T);let J=T.geometry.attributes.position,pt=U.attributes.position,ht=U.attributes.uv,ft=[15327701,12692644,7823710,3483939,2235165,2760738,4667701,11835024,14930887,16183783].map(v);for(let Y of[O,T])Y.geometry.boundingSphere=new Vn(new s(37*P,6,74),39);wt.push(St)}let ct=0,Lt=0,Et=-1,At=0;function E(P,U,D=0,O=0,rt=!1){Number.isFinite(P)||(P=0),U=Math.max(0,Math.min(.25,Number.isFinite(U)?U:0));let T=rt?0:P;ct=d(ct,h(D),1-Math.exp(-U*5.65)),Lt=d(Lt,h(O),1-Math.exp(-U*.86)),At=rt?0:At+U*(1.47+ct*.31-Lt*.31);let $=Math.sin(At),J=ct,pt=Lt;st.value=$;let ht=rt?0:u((Math.sin(T*.27-.23)-.06)/.69),ft=(1-pt)*(1-ht);Tt.position.y=319+1.6*$+9*J+4*ft-4*pt,Tt.position.x=-128+1.1*$-2.9*J,Tt.rotation.order="YXZ",Tt.rotation.y=-.454-.118*Math.sin(T*.29)-.032*Math.sin(T*.19)+J*.091,Tt.rotation.x=.223-.062*ft+.019*Math.sin(T*.36)-.225*J+.084*pt,Tt.rotation.z=-.014+.037*Math.sin(T*.34)+.129*J-.051*pt;let St=Math.pow(Math.max(0,Math.cos(T*.81+.95)),56),Y=u((St-.02)*1.17),et=(.298+.066*Math.cos(T*.74)+.175*Math.pow(Math.max(0,Math.sin(.28*T-1.6)),4))*ft*(1-Y)*(1-u((J-.064)/.46));Math.abs(et-Et)>.004&&(wt.forEach(ut=>ut(h(et))),Et=et);for(let ut=0;ut<2;ut++){let xt=rt?0:Math.pow(Math.max(0,Math.cos(T*.93+1.24+ut*2.35)),41);Ot[ut].rotation.z=(ut?1:-1)*(-.082+.015*Math.sin(.53*T)-.146*xt-.086*J),Ot[ut].rotation.x=-.14+.11*xt+.074*J}for(let ut of yt)ut(Math.sin(T*.69)*(14+21*J)*(1-.75*pt),6*Math.sin(T*1.16+.23)+J*21)}E(0,0);let _=[[Tt,0,-6,9,.093],[n,-83,222,10,.136],[n,55,132,0,.143]],W=new Vn,ot=new s;function at(P,U,D){for(let[O,rt,T,$,J]of _){W.center.set(rt,T,$).applyMatrix4(O.matrixWorld);let pt=P.origin.distanceTo(W.center);if(W.radius=J+Math.min(.056,11*U*pt),P.intersectSphere(W,ot)&&P.origin.distanceTo(ot)<D)return ot.clone()}}return{group:e,update:E,touch:at}}var Of=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,.1,1.18,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Bf(i,t,e,n,s,r,a){let o=!!i.extensions.has("EXT_color_buffer_float"),l=o?Mn:an,c=new $e(1,1,{type:l,depthTexture:new Hn(1,1,yn)}),h=i.getContext(),u=B=>Array.from(h.getInternalformatParameter(h.RENDERBUFFER,B,h.SAMPLES)||[]),d=u(o?h.RGBA16F:h.RGBA8),f=u(h.DEPTH_COMPONENT24),m=matchMedia("(pointer:coarse)").matches;function v(B){let st=m?54e5:168e5;return(m?[4,2]:[4,2]).find(j=>B*j<=st&&d.includes(j)&&f.includes(j))||0}let g=()=>new $e(1,1,{type:l,depthBuffer:!1}),p=Array.from({length:5},()=>[g(),g()]),y=new ji,N=new is(-1,1,1,-1,0,1),A=new De(new qe(2,2),new En);A.frustumCulled=!1,y.add(A);let C=B=>({value:B}),M={wiped:C(a),useDrops:C(0),waterField:C(r?.map||s),paneMap:C(s),base:C(c.texture),depthMap:C(c.depthTexture),source:C(null),delta:C(new Ft),stepMode:C(0),time:C(0),gate:C(0),lamp:C(1),rain:C(0),strength:C(1),resolution:C(new Ft),inverseP:C(e.projectionMatrixInverse),world:C(e.matrixWorld),pet:C(0)};p.forEach(([B],st)=>M["b"+st]=C(B.texture));let x=B=>new Ye({depthTest:!1,depthWrite:!1,uniforms:M,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+B}),b=x(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),Q=()=>new $e(1,1,{type:l,depthBuffer:!1}),F=Q(),G=Q(),z=!1,k=0;Object.assign(M,{prev:C(null),prevVP:C(new ye),invVP:C(new ye),confidence:C(0),trees:C(null)});let R=x(`
 uniform vec2 resolution;
 uniform float confidence;
 uniform sampler2D base,prev,depthMap;
 uniform mat4 invVP,prevVP;
 void main(){
   vec2 px=.91/resolution;
   vec4 center=texture2D(base,v);
   vec4 a=texture2D(base,v+px),b=texture2D(base,v-px);
   vec4 c=texture2D(base,v+px*vec2(1.,-1.)),d=texture2D(base,v+px*vec2(-1.,1.));
   vec4 avg=.25*(a+b+c+d);
   float plant=1.-min(center.a,avg.a);
   float gate=smoothstep(.01,.34,plant);
   vec4 rayPos=invVP*vec4(v*2.-1.,texture2D(depthMap,v).r*2.-1.,1.);
   vec3 plantPos=rayPos.xyz/max(rayPos.w,.00001);
   if(abs(plantPos.x)>3.08&&plantPos.y>0.&&plantPos.y<5.&&plantPos.z<4.2)gate=max(gate,.8);
   if(gate<.001){gl_FragColor=vec4(0.);return;}
   // Current frame has a light subpixel footprint. Clamp the reprojected
   // radiance to local neighbours, rejecting occlusions and camera cuts.
   vec3 now=mix(center.rgb,avg.rgb,.61+.12*smoothstep(3.,6.,abs(plantPos.x)));
   vec4 world=rayPos;
   vec4 p=prevVP*world;
   vec2 old=.5+.5*p.xy/max(p.w,.0001);
   float travel=length((old-v)*resolution);
   float blend=confidence*(1.-smoothstep(1.3,4.,travel))*(.86-.18*smoothstep(.16,1.94,travel));
   if(blend>.001&&all(greaterThan(old,vec2(0.)))&&all(lessThan(old,vec2(1.)))){
     vec4 past=texture2D(prev,old);
     vec3 lo=min(min(a.rgb,b.rgb),min(c.rgb,d.rgb));
     vec3 hi=max(max(a.rgb,b.rgb),max(c.rgb,d.rgb));
     vec3 range=.002+.19*(hi-lo);
     vec3 history=clamp(past.rgb,min(now,lo)-range,max(now,hi)+range);
     float occlusion=smoothstep(.14,.81,past.a)*smoothstep(.18,.83,gate);
     now=mix(now,history,blend*occlusion);
   }
   gl_FragColor=vec4(now,gate);
 }`),X=x(`
 uniform sampler2D wiped;
float dewAt(float u,float y,float pitch){
 float k=floor(u/pitch),j=step(1.217,y)+step(1.96,y);
 vec2 heights=j<.5?vec2(.9385,1.1855):(j<1.5?vec2(1.2485,1.9235):vec2(1.9965,2.1935));
 float l=mix(.054,.039,mod(k,2.));
 vec2 uv=vec2((u-k*pitch-l)/(pitch-.093),(y-heights.x)/(heights.y-heights.x));
 float inside=step(0.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
 float flip=mod(k+j,2.);
 uv.x=mix(uv.x,1.-uv.x,flip);
 uv.x+=.048*sin(3.71*k+uv.y*5.)*uv.x*(1.-uv.x)*4.;
 return texture2D(wiped,clamp(uv,0.,1.)).g*inside*(.89+.11*cos(5.2*k+j));
}
 uniform float useDrops;uniform sampler2D waterField,paneMap,base,depthMap,b0,b1,b2,b3,b4,trees;
 uniform mat4 inverseP,world;
 uniform float gate,lamp,strength,time,rain;
 uniform vec2 resolution;
 ${Of}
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
 // A lane can catch several beads on a single, slightly winding path.
 vec4 runnel(vec2 p,float seed){
 float lane=floor(p.x*11.+seed);
 float h=fract(sin(lane*13.171+seed)*731.72);
 float phase=fract(time*(.037+.036*h)+h*5.9);
 float descent=phase+.013*sin(phase*37.+h*31.)+.007*sin(phase*59.);
 float bottom=2.49-1.94*descent;
 float y=p.y-bottom;
 float x=(fract(p.x*11.+seed)-.28-.44*fract(h*37.))/11.-.0022*sin(31.*p.y+29.*h)-.0018*sin(58.*p.y+lane);
 float availability=smoothstep(.35,.68,h)*smoothstep(h*.55,h*.55+.21,rain);
 float aa=max(.0004,fwidth(p.y)*.65);
 float grow=.0042+.0018*smoothstep(-.05,.10,sin(p.y*36.+h));
 float bead=length(vec2(x,y*.63));
 float head=1.-smoothstep(grow-aa,grow+aa,bead);
 float trail=(1.-smoothstep(.00045,.0019+aa,abs(x)))*smoothstep(.0,.018,y)*(1.-smoothstep(.02,.32,y));
 float mask=availability*(head+.36*trail);
 return vec4(clamp(vec2(x,y*.47)/grow,-1.,1.)*mask,mask*(.028+.22*smoothstep(.0,.004,-x)),availability*trail);
 }
 float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){
 float d=texture2D(depthMap,v).x;
 vec4 endP=inverseP*vec4(v*2.-1.,d*2.-1.,1.);
 vec3 ray=mat3(world)*(endP.xyz/endP.w);float len=min(length(ray),8.);
 vec3 dir=normalize(ray);vec3 start=world[3].xyz;
 vec2 glass=start.xy+dir.xy*start.z/max(-dir.z,.0001);
float outside=0.;
vec3 bead=vec3(0.);

// Stop the ray at opaque frames, plants and other foreground objects.
vec2 uv=v;
float tx=((dir.x<0.?-1.85:2.18)-start.x)/(abs(dir.x)<.00001?.00001:dir.x);
vec3 hit=start+tx*dir;
float sidePane=step(.0,tx)*step(tx+.047,length(ray))*band(hit.z,.05,4.37,.012)*band(hit.y,.93,2.2,.012);
vec2 coord=sidePane>.5?vec2(hit.z,hit.y):glass;
float pane=0.;
float haze=0.,condensation=0.;
if(pane>.001){
 vec3 data=texture2D(paneMap,coord*.83).rgb;
 float pitchX=sidePane>.5?4.42/7.:(coord.x<.1?.65:.505);
 float along=sidePane>.5?coord.x:(coord.x<.1?coord.x+1.85:coord.x-1.18);
 float margin=abs(fract(along/pitchX+.5)-.5)*pitchX;
 pane*=smoothstep(.033,.056,margin);
 haze=data.b*pane;condensation=pane*dewAt(along,coord.y,pitchX);
 if(rain>.001){
 if(useDrops>.5){
 vec2 p=vec2(coord.x*.42+.06,clamp((coord.y-.85)*.71,0.,1.));
 vec2 u=vec2(1./1024.,0.),w=vec2(0.,1./512.);
 vec2 f=texture2D(waterField,p).rg;
 vec2 slope=vec2(texture2D(waterField,p+u).r-texture2D(waterField,p-u).r,texture2D(waterField,p+w).r-texture2D(waterField,p-w).r);
 bead.xy=slope*1.33;
 bead.z=.024*f.r+.176*pow(max(0.,dot(slope,vec2(.52,-.85))),2.);
 haze*=1.-min(1.,f.g*3.);
 }else{
 vec4 flow=runnel(coord,3.8)+runnel(coord,17.26);
 bead=drops(coord,33.,0.)*vec3(.32,.32,.115)*(1.-clamp(flow.w,0.,1.))+flow.xyz;
 bead*=pane;
 haze*=1.-.6*clamp(flow.w,0.,1.);
 }
 }
 float border=min(abs(coord.y-1.217),abs(coord.y-1.96));bead*=pane*smoothstep(.028,.054,border)*smoothstep(.93,.966,coord.y)*(1.-smoothstep(2.168,2.2,coord.y));vec2 offset=(data.rg-.5)*vec2(.0031,.0039)*vec2(resolution.y/resolution.x,1.)+bead.xy*.008*rain;
 vec2 testUV=v+offset*pane;
 float other=texture2D(depthMap,testUV).r;
 vec4 obj=inverseP*vec4(testUV*2.-1.,other*2.-1.,1.);
 float dist=sidePane>.5?tx:start.z/max(-dir.z,.0001);
 if(length(obj.xyz/obj.w)>dist+.012)uv=testUV;
}
vec3 c=texture2D(base,uv).rgb;
 vec2 px=.67/resolution;
 vec3 a=texture2D(base,uv+vec2(px.x,0.)).rgb,b=texture2D(base,uv-vec2(px.x,0.)).rgb;
 vec3 e=texture2D(base,uv+vec2(0.,px.y)).rgb,f=texture2D(base,uv-vec2(0.,px.y)).rgb;
 vec3 avg=(a+b+e+f)*.25;
 c=mix(c,avg,.54*smoothstep(.023,.16,length(avg-c)));
 vec4 stable=texture2D(trees,uv);
 c=mix(c,mix(stable.rgb,avg,.25),stable.a); c=mix(c,avg,haze*.32);
 // Reduced circle of confusion behind the subject. Reject sharp foreground taps.
 float aperture=1.-smoothstep(.16,.67,min(length(start-vec3(-.41,.907,2.85)),min(length(start-vec3(.21,1.185,2.39)),length(start-vec3(-.62,1.275,2.31)))));
 float focal=1.16+.56*(1.-smoothstep(.18,.65,length(start-vec3(-.966,1.456,1.68))));
 float radius=aperture*smoothstep(focal+.22,focal+2.72,length(ray))*resolution.y*.0037;
 radius=max(radius,condensation*resolution.y*.0065);if(radius>.48){
 vec3 accum=c;float samples=1.;
 for(int i=0;i<12;i++){
 float a=float(i)*2.399963;
 vec2 p=uv+vec2(cos(a),sin(a))*radius*sqrt((float(i)+.5)/12.)/resolution;
 float z=texture2D(depthMap,p).r;
 float weight=smoothstep(d-.004,d-.0005,z);
 accum+=texture2D(base,p).rgb*weight;samples+=weight;
 }
 c=mix(c,accum/samples,smoothstep(.48,1.34,radius)*.88);
 }
 float n=noise(gl_FragCoord.xy);
 if(strength>.001){
 vec3 bloom=.23*texture2D(b0,v).rgb+.22*texture2D(b1,v).rgb+.24*texture2D(b2,v).rgb+.29*texture2D(b3,v).rgb+.17*texture2D(b4,v).rgb;
 // Integrate only to the surface or the glazing, whichever is nearer.
 float interior=clamp(start.z/max(-dir.z,.0001),0.,len);
 if(tx>0.&&start.x>-1.85&&start.x<2.18)interior=min(interior,tx);
 float gardenDist=max(0.,min(19.,length(ray))-interior);
 float mistHeight=exp(-max(.0,start.y+dir.y*(interior+gardenDist*.43)-.17)*.85);
 float veil=(1.-exp(-gardenDist*(.044+.027*rain)))*mistHeight;
 c=mix(c,vec3(.018,.038,.112),veil*strength*.46);
 float moon=0.,hot=0.,silver=0.,amber=0.;
 const int STEPS=24;
 float stride=interior/float(STEPS);
 for(int i=0;i<STEPS;i++){
  vec3 p=start+dir*((float(i)+.33+n*.34)*stride);
  moon+=beam(p);
  vec3 a=p-vec3(-.743,1.765,1.262);
  hot+=exp(-dot(a,a)*8.1);
  vec3 s=(p-vec3(.69,.46,.714))*vec3(1.,.88,.78);
  silver+=exp(-dot(s,s)*.97);
  vec3 k=(p-vec3(-.743,1.28,1.262))*vec3(1.,.73,.8);
  amber+=exp(-dot(k,k)*1.95);
 }
 vec3 mist=vec3(.004,.012,.033)*moon*stride*(.97+.03*sin(time*.45))*(1.-.33*rain);
 mist+=vec3(.21,.125,.043)*hot*stride*lamp;
 mist+=vec3(.002,.016,.031)*silver*stride*(1.-.23*rain);
 mist+=vec3(.044,.022,.011)*amber*stride*lamp;
 // Suspended haze picks up the colour of the nearest source. Crossfade at the balcony door.
 vec3 contact=start+dir*interior;
 float gold=exp(-length((contact-vec3(-.743,1.47,1.262))*vec3(.8,.5,.75))*.74)*lamp;
 float frost=exp(-length((contact-vec3(.94,.67,.24))*vec3(.64,.6,.66))*.69);
 float mixzone=sqrt(max(0.,gold*frost));
 float extinction=1.-exp(-.016*max(interior-.86,0.));
 vec3 air=vec3(.017,.027,.063)+gold*vec3(.162,.069,.023)+frost*vec3(.012,.07,.159)+mixzone*vec3(.103,.044,.078);
 c=mix(c,air,strength*extinction*(1.-outside*.65));
 // The dense column of light belongs behind nearby subjects. Soft falloff in front.
 float localAir=mix(.16+.84*smoothstep(1.30,4.7,interior),1.,outside);
 
// Separate the core and outer halo in scene-linear light. Rose in the
// bounce, a trace of aqua on blue speculars. Both follow the actual source.
vec3 wide=texture2D(b4,v).rgb;
float fire=max(0.,wide.r-wide.b*.74);
float ice=max(0.,wide.b-wide.r);
vec3 halation=vec3(.207,.078,.031)*fire+vec3(.018,.075,.105)*ice;
vec3 surface=start+ray;
float pathLight=beam(vec3(surface.xy,max(0.,surface.z)))*smoothstep(0.,.15,surface.z)*(1.-rain*.61);
c*=1.+strength*pathLight*vec3(.11,.27,.39);
// Bounce from lime plaster, sheltered recess and wet path in world coordinates.
vec3 S=surface;
float porch=smoothstep(-.4,.22,S.z)*(1.-smoothstep(3.,6.,S.z));
float shade=smoothstep(.35,1.96,S.z)*smoothstep(.42,1.38,-S.x)*porch;
c*=1.-.33*porch*smoothstep(.72,1.32,-S.x)*smoothstep(.42,.86,S.y);
c*=1.-shade*vec3(.82,.77,.59);
float edgeBlue=exp(-length((S-vec3(-1.68,1.33,.012))*vec3(3.,1.4,3.)));
c+=vec3(.029,.067,.135)*edgeBlue*(1.-.6*rain);
float yard=smoothstep(.06,.72,-S.z)*(1.-smoothstep(10.,14.,-S.z));
float road=S.x-1.11+.435*S.z;
float strip=exp(-road*road*2.35-abs(S.y)*4.1);
c+=vec3(.071,.156,.186)*yard*strip*(1.-.63*rain)*(.68+.32*cos(S.z*1.7));
c*=1.-.33*yard*smoothstep(.57,1.48,abs(road))*(1.-smoothstep(.15,1.29,S.y));
float gZ=S.z+8.23;
float gX=S.x-4.8+.22*gZ;
float slit=exp(-abs(gZ)*10.-pow(abs(gX)*1.45,4.));
float spill=exp(-abs(gX)*23.-abs(gZ)*1.82);
c+=vec3(.55,1.16,1.66)*(slit+.77*spill)*exp(-gate*9.)*(1.-smoothstep(-.04,.05,S.y))*(1.-.7*rain);
float back=exp(-abs(S.z+8.36)*3.-abs(S.x-4.62)*.64-abs(S.y-1.42)*.95);
c+=vec3(.011,.026,.13)*back*(1.-.62*rain);
c+=strength*(bloom*vec3(.59,.584,.57)+mist*.63*localAir+halation);

 // Blurred reflection of the shade in the outer pane.
 vec3 mirrorLamp=vec3(-.54,1.684,-1.37);
 float reflection=length((start+dir*length(start-mirrorLamp)-mirrorLamp)*vec3(.76,1.,1.));
 c+=0.*outside*lamp*vec3(.028,.015,.006)*exp(-2.42*reflection*reflection);
 }
 c+=bead.z*rain*vec3(.35,.66,.92);
 float l=dot(c,vec3(.22,.70,.08));
 
c*=.75+.32*smoothstep(.018,.19,l);
float cool=smoothstep(.002,.08,c.b-c.r);
float warm=smoothstep(.003,.15,c.r-c.b);
c*=mix(vec3(1.),vec3(.89,1.09,1.15),cool);
c+=warm*vec3(.002,.001,.0005)*exp(-l*2.);
c=mix(vec3(l),c,1.175);

 c+=vec3(.001,.0016,.004)*strength*exp(-l*5.);
 vec2 r=(v-.5)*vec2(1.13,.91);
 c*=1.-strength*.8*smoothstep(.014,.49,dot(r,r));
 c*=mix(1.01,.966,lamp);
 c=max(c,vec3(0.));
 c*=mix(vec3(1.),vec3(.85,.94,1.04),strength*exp(-l*3.));

 vec3 film=ACESFilmicToneMapping(c);
 film+=vec3(.0015,.0014,.0046)*strength;
film+=vec3(.002,.001,.001)*strength*smoothstep(.03,.24,l)*(1.-smoothstep(.26,1.,l));
 gl_FragColor=vec4(film,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=((n-.5)*.009)*strength;
 }`.replace("varying_unused","")),Z=new de,q=[],H=[];for(let B=0;B<636;B++){let st=B<75,j=B>607;q.push(st?-.65+(n()-.5)*1.58:n()*5.6-2.8,n()*2.9,j?-n()*2.3-.24:st?.74+n()*1.64:n()*4.86+.04),H.push(n()*6.28,n(),j?1:0)}Z.setAttribute("position",new Kt(q,3)),Z.setAttribute("seed",new Kt(H,3));let S=new Cr(Z,new Ye({uniforms:M,depthWrite:!1,transparent:!0,blending:as,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${Of}
 void main(){
 float t=time*(.17+.125*seed.y)+seed.x;
 vec3 p=position+vec3(.112*sin(t)+.031*sin(2.37*t),.091*cos(1.14*t+seed.x),.067*cos(.73*t));
 float moon=p.z>0.?beam(p):0.;
 vec3 dl=p-vec3(-.743,1.765,1.262);
 float gold=exp(-dot(dl,dl)*1.76)*lamp;
 float cat=exp(-length(p-vec3(.56,.34,.982))*3.)*pet;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float z=-mv.z;
 float phase=.5+.5*sin(t*2.7+seed.x);
 float k=pow(seed.y,3.);
 float blink=seed.z*pow(phase,4.);
 tint=(vec3(.71,.89,1.)*moon*1.01+vec3(1.,.58,.15)*gold*1.72+vec3(.89,1.,.21)*(blink*3.+cat)+vec3(.037,.045,.045))*(.25+.75*phase)*(.29+4.56*k)*smoothstep(.24,1.1,z);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp((1.9+k*5.2+blink*4.)*resolution.y/810.*3.55/max(.7,z),1.5,26.);
 }`,fragmentShader:`varying vec3 tint;
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));S.frustumCulled=!1,S.renderOrder=5,t.add(S);function L(B,st){A.material=B,i.setRenderTarget(st),i.render(y,N)}function V(B,st,j,dt=!1){M.source.value=B.texture,M.delta.value.set(j?1.12/st.width:0,j?0:1.12/st.height),M.stepMode.value=+dt,L(b,st)}let tt=0,it=0;return function(st,j,dt,lt,yt,Tt,Ct=0){let Dt=i.domElement.width,Pt=i.domElement.height;if((Dt!==tt||Pt!==it)&&(tt=Dt,it=Pt,z=!1,F.setSize(Dt,Pt),G.setSize(Dt,Pt),c.samples=v(Dt*Pt),c.setSize(Dt,Pt),M.resolution.value.set(Dt,Pt),p.forEach((Wt,Ot)=>Wt.forEach(Vt=>Vt.setSize(Math.max(1,Dt>>Ot+1),Math.max(1,Pt>>Ot+1))))),M.useDrops.value=!Tt&&yt>0&&r?.draw(st,dt)?1:0,M.gate.value=Ct,M.lamp.value=j,M.time.value=st,M.rain.value=dt,M.pet.value=lt,M.strength.value=yt,S.visible=!Tt&&yt>0,Tt||yt===0){z=!1,i.setRenderTarget(null),i.render(t,e);return}i.setRenderTarget(c),i.render(t,e),M.invVP.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),M.prev.value=F.texture,M.confidence.value=z&&st>k&&st-k<.115?Math.min(1,.044/(st-k)):0,L(R,G),M.trees.value=G.texture,M.prevVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),[F,G]=[G,F],k=st,z=!0;let Rt=c;for(let[Wt,Ot]of p)V(Rt,Ot,!0,Rt===c),V(Ot,Wt,!1),Rt=Wt;L(X,null)}}function zf({low:i,shader:t,add:e,finish:n,texture:s}){let r=814225;function a(){return(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}let o=(H,S)=>H+(S-H)*a(),{sin:l,cos:c,sqrt:h,exp:u,PI:d}=Math,f=d*2,m=(H,S)=>[H[0]*S,H[1]*S,H[2]*S],v=t(`
   uniform float t,rain;
   attribute vec3 pigment;
   attribute float flex;
   centroid varying vec3 c,wp,rest;
   void main(){
     vec3 p=position;rest=p;
     // Low-frequency travelling gusts. Signed flex distinguishes the bank
     // from the canopy. All vertices on a blade have the same phase field.
     float meadow=step(flex,0.);
     float phase=dot(p,vec3(-1.62,.45,.72));
     float wave=sin(phase+.415*t)+.39*sin(phase*1.83+.648*t+.72*p.y);
     float reach=.67*abs(flex)*(1.+rain*.27);
     vec3 bend=vec3(.012*wave,.004*sin(phase+.48*t+.8),.007*sin(.86*phase+.395*t));
     float gust=.5+.5*sin(.43*t-.19*p.x+.38*sin(.71*t)); bend.x+=.026*gust*gust+.007*sin(.86*t+.52*phase); wp=p+reach*bend*vec3(1.,1.-.78*meadow,1.);
     // Warm light from the stone lantern. Rest-space colour prevents tiny
     // glints from crawling across the moving leaves.
     vec3 d=p-vec3(-.392,.53,-3.22);
     float glow=exp(-1.68*dot(d,d));
     float facing=clamp(pigment.g*10.,.05,1.);
     c=pigment+vec3(.085,.041,.007)*glow*facing;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,`
   centroid varying vec3 c,wp,rest;
   void main(){
     // Soft leaf-scale mottling is anchored to the plant in its rest pose.
     vec2 st=rest.xy*vec2(1.,1.43)+rest.z*vec2(.67,-.39);
     float shade=noiseAt(st*11.)-.5;
     float marks=noiseAt(st*32.)-.5;
     float textureWeight=smoothstep(.35,1.4,rest.y);
     float k=1.+(.135+.076*textureWeight)*shade+(.074+.037*textureWeight)*marks;
     gl_FragColor=vec4(aerial(c*k*.82,wp)*(1.-rain*.22),0.);
     ${n}
   }`,{side:Ae});function g(){let H=[],S=[],L=[],V=[];function tt(j,dt,lt,yt,Tt,Ct){return H.push(j,dt,lt),S.push(yt[0]*Tt,yt[1]*Tt,yt[2]*Tt),L.push(Ct),L.length-1}function it(j,dt,lt){V.push(j,dt,lt)}function B(j,dt){V.push(j,j+1,dt,dt,j+1,dt+1)}function st(j){let dt=new de;for(let[lt,yt,Tt]of[["position",H,3],["pigment",S,3],["flex",L,1]])dt.setAttribute(lt,new Kt(yt,Tt));dt.setIndex(V),dt.computeBoundingSphere(),dt.boundingSphere.radius+=.05,e(j,dt,v,1),H.length=S.length=L.length=V.length=0}return{v:tt,face:it,strip:B,put:st}}let p=g(),y=g(),N=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function A(H,S,L,V,tt,it,B,st,j,dt,lt){let yt=c(V),Tt=l(V),Ct=o(-.63,.63),Dt=p.v;function Pt(Rt,Wt,Ot){let Vt=it*(st*Rt+.41*Rt*(1-Rt)+Wt*Ct*.46-.12*Math.abs(Wt));return Dt(H+yt*it*Rt-Tt*B*Wt,S+Vt,L+Tt*it*Rt+yt*B*Wt,j,Ot,dt*(1+.14*Rt))}if(lt){let Rt=Pt(.32,0,.91);for(let[Wt,Ot]of N)Pt(Wt,Ot,.68+.48*Wt+.12*Ot+.11*tt);for(let Wt=0;Wt<12;Wt++)p.face(Rt,Rt+Wt+1,Rt+(Wt+1)%12+1)}else{let Rt=Pt(0,0,.54);Pt(.43,-.62,.77),Pt(.45,0,1.05),Pt(.45,.62,.87),Pt(1,0,1.17),p.face(Rt,Rt+1,Rt+2),p.face(Rt,Rt+2,Rt+3),p.face(Rt+1,Rt+4,Rt+2),p.face(Rt+2,Rt+4,Rt+3)}}let C=[],M=[],x=[],b=[],Q=s(512,512,H=>{function S(V,tt,it,B,st){let j=V+B*c(it),dt=tt+B*l(it);if(H.beginPath(),H.moveTo(V,tt),H.lineTo(j,dt),H.lineWidth=st*.81,H.strokeStyle="rgba(36,36,36,.87)",H.stroke(),st>0)for(let lt=-1;lt<=1;lt++){let yt=lt===0?1:o(.57,.98);S(V+(j-V)*yt,tt+(dt-tt)*yt,it+lt*o(.44,.9)+o(-.17,.17),B*o(.46,.79),st-1)}if(st<2)for(let lt=0;lt<12;lt++){let yt=f*a(),Tt=o(3,24),Ct=j+c(yt)*Tt,Dt=dt+l(yt)*Tt*.69,Pt=Math.floor(o(119,193)*(.55+.47*(1-Dt/512)));H.fillStyle="rgb("+Pt+","+Pt+","+Pt+")",H.beginPath(),H.ellipse(Ct,Dt,o(7,15),o(4.1,8.2),yt*.72,0,f),H.fill()}}for(let V=0;V<13;V++)S(256,338,o(-d-.32,.36),o(53,99),3);H.globalCompositeOperation="destination-in",H.translate(256,256),H.scale(1,.95);let L=H.createRadialGradient(0,0,172,0,0,249);L.addColorStop(0,"white"),L.addColorStop(.77,"rgba(255,255,255,.82)"),L.addColorStop(1,"#ffffff00"),H.fillStyle=L,H.fillRect(-256,-270,512,540)}),F=t(`
    centroid varying vec2 st;
    centroid varying vec3 c,wp;
    attribute vec3 pigment;uniform float t;
    void main(){
      wp=position;
      wp.x+=.0027*sin(.29*t-wp.x+wp.z*.6)*uv.y;
      st=uv;c=pigment;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,`
    centroid varying vec2 st;
    centroid varying vec3 c,wp;
    uniform sampler2D arbor;
    void main(){
      vec4 b=texture2D(arbor,st,.65);
      vec3 leaf=c*(.633+.58*b.r)*(.92+.09*sin(wp.x*2.7+wp.y*2.3+wp.z))*vec3(.77,.83,.88);
      gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),b.a);
      ${n}
    }`,{side:Ae,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:Q}}});F.forceSinglePass=!0;function G(H,S,L,V,tt,it,B,st){let j=L<-8;!j&&S<1&&(tt*=.84,S-=.06,it=Math.min(it,.72)),j&&S<1.9&&(S-=.16,tt*=.83);let lt=a()*f;for(let yt=0;yt<(j||i?2:3);yt++){let Tt=yt===0?Math.atan2(st,V):lt+yt*2.39,Ct=c(Tt),Dt=l(Tt),Pt=yt===0?0:o(.07,.21),Rt=yt===0?1.18:o(.67,.97),Wt=H+Pt*Dt*V,Ot=S+o(-.075,.134)*tt,Vt=L-Pt*Ct*it,Jt=o(-.27,.27);for(let ne=0;ne<=2;ne++)for(let te=0;te<=2;te++){let re=C.length/3,ie=(te-1)*.5*Rt,pe=(ne-1)*.5*Rt,I=.34*(1-2.8*ie*ie-2.8*pe*pe);C.push(Wt+V*(ie*Ct-Dt*I),Ot+tt*(pe+Jt*ie+.105*I),Vt+it*(ie*Dt+Ct*I)),M.push(te*.5,ne*.5);let bt=(.81+.42*pe+.13*ie)*(.71+yt*.114);x.push(B[0]*bt,B[1]*bt,B[2]*bt),te&&ne&&b.push(re-4,re-3,re,re-4,re,re-1)}}}function z(){let H=new de;for(let[S,L,V]of[["position",C,3],["pigment",x,3],["uv",M,2]])H.setAttribute(S,new Kt(L,V));H.setIndex(b),e("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",H,F,0),C.length=M.length=x.length=b.length=0}function k(H,S,L,V,tt,it,B,st){let j=B===.026,dt=L<-8,lt=L>-4.7;H+=B*.45;let yt=V*.74+Math.abs(st)*.48,Tt=.5+.5*l(H*3.8+L*2+S*4.3),Ct=(dt?.21:lt?1:.56)*(.81+.24*Tt),Dt=j?.91+Tt*.09+.06*c(3*S+L*4):.97,Pt=[it[0]*Dt*.86,it[1]*Dt,it[2]*Dt*(.89+.14*Tt)];if(j){let Ot=.72+.13*c(S*6.6+H*2.7+L*2.9)+.12*l(H*5.2-S*3.1+L*.44);Pt[0]=.6*Pt[0]+.4*Ot*.026,Pt[1]=.54*Pt[1]+.46*Ot*.11,Pt[2]=.57*Pt[2]+.43*Ot*.114}if(!j){let Ot=r;r=Math.abs(Math.floor(L*41235+H*71276+S*419))%4294967296,G(H,S,L,V,tt,yt,Pt,st),r=Ot;return}let Rt=i?12:19,Wt=a()*f;for(let Ot=0;Ot<Rt;Ot++){let Vt=Wt+2.39996*Ot+o(-.34,.34),Jt=c(Vt),ne=l(Vt),te=o(.035,.321),re=o(-.19,.25)-.51*(te-.19),ie=Math.min(.103,V*o(.19,.331)),pe=.74+.49*re+.12*Jt-.054*ne,I=o(.82,1.12),bt=m(Pt,Math.max(.4,pe)*o(.94,1.13));bt[2]*=I,bt[0]*=1.99-I,A(H+Jt*V*te,S+tt*re,L+ne*yt*te,Vt+o(-.67,.67),Jt,ie,ie*o(.55,.78),o(-.71,.15),bt,Ct,!i||Ot%3===0)}}function R(){z(),p.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function X(H,S,L,V,tt,it,B,st,j,dt,lt,yt){let Tt=c(V),Ct=l(V),Dt=o(-.94,.94),Pt=o(-.38,.38),Rt=y.v,Wt;for(let Ot=0;Ot<=lt;Ot++){let Vt=Ot/lt,Jt=it*(.36*Vt+.64*Vt*Vt),ne=tt*Vt*(1+st*(1-Vt)),te=H+Tt*Jt,re=L+Ct*Jt,ie=S+ne,pe=V+Dt*Vt+Pt,I=B*(.69+.75*Vt)*(1-Vt*Vt),bt=-l(pe)*I,Mt=c(pe)*I,wt=dt*(.23+.82*Vt+.16*l(d*Vt)),ct=-yt*Vt*Vt;if(Ot===lt){let Lt=Rt(te,ie,re,j,wt,ct);y.face(Wt,Wt+1,Lt)}else{let Lt=Rt(te-bt,ie,re-Mt,j,wt*.86,ct);Rt(te+bt,ie+.29*I,re+Mt,j,wt*1.12,ct),Ot&&y.strip(Wt,Lt),Wt=Lt}}}function Z(H){r=51610;for(let S=0;S<(i?805:1350);S++){let L=a()*f,V=o(1.035,1.96),{x:tt,y:it,z:B}=H(L,V);if(B>-1.26||B<-6.94||tt>4.95)continue;let st=B>-4.1&&tt<2.1,j=.5+.5*l(2.61*tt+2.17*B+.35*c(B*5.7)),dt=o(.126,.237)*(.81+.62*j),lt=a()*f,yt=.5+.5*c(tt*4.5-2*B),Tt=m([.014+.012*yt,.088+.018*yt,.104-.027*yt],o(.59,1.09)),Ct=st?i?7:11:7,Dt=o(.007,.015)*(i?1.22:1);for(let Pt=0;Pt<Ct;Pt++){let Rt=lt+2.4*Pt+o(-.27,.27),Wt=(Pt+1)/Ct,Ot=dt*(.21+Wt*.67),Vt=dt*(1.12-.57*Wt)*o(.8,1.24),Jt=c(Rt),ne=l(Rt);X(tt+Jt*.028,it-.033,B+ne*.028,Rt,Vt,Ot,Dt*o(.6,1.1),.15+Wt*1.67,Tt,o(.72,1.14)*(.86+.14*Jt),st?6:4,2.1*Vt)}}y.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function q(H){if(H.z<-6.8)return;let S=y.v;for(let L=0;L<(i?5:8);L++){let V=L*2.39996+H.x,tt=c(V),it=l(V),B=o(.27,.48),st=m([.029,.11,.08],o(.54,.97)),j=i?7:10,dt;for(let lt=0;lt<=j;lt++){let yt=lt/j,Tt=B*yt,Ct=B*(.51*l(2.71*yt)+.11*yt),Dt=H.x+tt*Tt,Pt=H.z+it*Tt,Rt=H.y+Ct-.013,Wt=.0037*(1-yt*.77),Ot=-.54*yt*yt,Vt=.36+.64*l(yt*2.12),Jt=S(Dt-it*Wt,Rt,Pt+tt*Wt,st,Vt,Ot);if(S(Dt+it*Wt,Rt,Pt-tt*Wt,st,Vt,Ot),lt&&y.strip(dt,Jt),dt=Jt,lt!==0)for(let ne of[-1,1]){let te=ne*B*(.047+.17*l(yt*d))*o(.83,1.1),re=(.165-.061*yt)*B,ie=Dt+tt*re-it*te,pe=Pt+it*re+tt*te,I=Rt+.039*B+.37*(1-yt)*re,bt=Vt*o(.87,1.14),Mt=B*.044,wt=Jt;for(let ct=1;ct<=3;ct++){let Lt=ct*.25,Et=Mt*l(Lt*d)*(.78+.36*Lt),At=Dt+(ie-Dt)*Lt,E=Rt+(I-Rt)*Lt+Et*.68,_=Pt+(pe-Pt)*Lt,W=S(At-tt*Et,E,_-it*Et,st,bt*(.61+.28*Lt),Ot);S(At+tt*Et,E-Et*.45,_+it*Et,st,bt*(.82+.26*Lt),Ot),ct===1?y.face(wt,W,W+1):y.strip(wt,W),wt=W}y.face(wt,wt+1,S(ie,I,pe,st,bt*.88,Ot))}}}}return{cluster:k,canopy:R,bank:Z,fern:q}}function kf(i){let t=i.maps,e=new Oe;e.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let n=K,s=(...I)=>new n(...I),r=Math.PI,a=19770624,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=(I,bt)=>I+(bt-I)*o(),c=I=>I[Math.floor(o()*I.length)],h=matchMedia("(pointer:coarse)").matches,u=[],d=[],f=[];function m(I,bt,Mt,wt=!1){let ct=document.createElement("canvas");ct.width=I,ct.height=bt,Mt(ct.getContext("2d"),I,bt);let Lt=new ts(ct);return wt&&(Lt.wrapS=Lt.wrapT=Jn),u.push(Lt),Lt}let v=m(256,256,(I,bt,Mt)=>{let wt=I.createImageData(bt,Mt);for(let ct=0;ct<wt.data.length;ct+=4)wt.data[ct]=o()*256,wt.data[ct+1]=o()*256,wt.data[ct+2]=o()*256,wt.data[ct+3]=255;I.putImageData(wt,0,0)},!0),g={value:0},p={value:0},y={value:0},N={t:g,rain:p,noiseTex:{value:v}},A=`
    uniform float t,rain;
    uniform sampler2D noiseTex;
    float noiseAt(vec2 uv){return texture2D(noiseTex,uv/256.).r;}
    float gauss(vec2 x){return exp(-dot(x,x));}
    const vec2 moonRay=vec2(.349,.145);
    const vec3 lamp=vec3(-1.06,1.63,-3.62);
    // Air scatters the cold skylight most strongly just above the ground.
    // Warm windows keep their contrast while unlit walls recede.
    vec3 aerial(vec3 c,vec3 p){
      vec3 v=p-cameraPosition;
      float farAir=smoothstep(4.,21.,length(v));
      float layer=exp(-max(.0,p.y-.2)*.57);
      float halo=exp(-abs(v.x+v.z*moonRay.x)*.12);
      float fog=farAir*(.42+.267*layer+.081*rain);
      // A low, cool veil across the far orchard. Keep foreground leaves clear.
      float orchard=smoothstep(4.4,11.8,length(v))*(.115+.143*layer)*(.77+.23*halo);
      fog+=(1.-fog)*orchard;
      vec3 tint=mix(vec3(.009,.033,.074),vec3(.024,.072,.126),halo);
      tint+=orchard*vec3(.029,.075,.115)*(.52+.48*halo);float emit=smoothstep(.094,.76,max(c.r,c.g));
      // Separate the shady border below the wall from the blue orchard beyond.
      float beyond=smoothstep(8.7,14.,-p.z);
      float border=smoothstep(5.,7.6,-p.z)*(1.-beyond)*(1.-smoothstep(.42,1.9,p.y));
      fog*=1.-.41*border;
      tint+=beyond*vec3(.008,.023,.052);
      return mix(c,tint,fog*(1.-.76*emit));
    }
 `,C=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function M(I,bt,Mt={}){let wt=new Ye({...Mt,uniforms:{...N,...Mt.uniforms},vertexShader:I,fragmentShader:A+bt});return f.push(wt),wt}function x(I,bt,Mt,wt=0){let ct=new De(bt,Mt);return ct.name=I,ct.renderOrder=wt,ct.receiveShadow=ct.castShadow=!1,e.add(ct),d.push(bt),ct}let b=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,F={value:m(512,512,(I,bt,Mt)=>{let wt=I.createImageData(bt,Mt),ct=wt.data,Lt=7429,Et=Float32Array.from({length:65536},()=>(Lt=Math.imul(Lt,1664525)+1013904223>>>0)/4294967296-.5);function At(E,_,W){E*=W,_*=W;let ot=Math.floor(E),at=Math.floor(_),P=ot&W-1,U=ot+1&W-1,D=(at&W-1)*256,O=(at+1&W-1)*256;return E-=ot,_-=at,E*=E*(3-2*E),_*=_*(3-2*_),(Et[D+P]*(1-E)+Et[D+U]*E)*(1-_)+(Et[O+P]*(1-E)+Et[O+U]*E)*_}for(let E=0;E<Mt;E++)for(let _=0;_<bt;_++){let W=_/bt,ot=E/Mt,at=4*(_+E*bt),P=At(W,ot,8)*.051+At(W,ot,32)*.013,U=At(ot,W,8)*.055+At(ot,W,32)*.012;W+=P,ot+=U;let D=At(W,ot,8)*.78+.49*At(W,ot,16)+.28*At(W,ot,32)+.17*At(W,ot,64)+.095*At(W,ot,128)+.055*At(W,ot,256);ct[at]=ct[at+1]=ct[at+2]=128+208*D,ct[at+3]=255}I.putImageData(wt,0,0)},!0)},G=M(`
   varying vec3 dir;
   void main(){
     dir=position;
     vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*dir,1.);
     gl_Position=p.xyww;
   }`,`
   varying vec3 dir;
   uniform sampler2D vapor;
   float fb(vec2 p){
     return .49*noiseAt(p)+.29*noiseAt(2.07*p)+.14*noiseAt(4.21*p)+.08*noiseAt(8.43*p);
   }
   void main(){
     vec3 rd=normalize(dir);
     vec2 q=vec2(atan(rd.x,-rd.z),asin(rd.y));
     vec2 offset=q-moonRay;
     float a=length(offset);
     vec3 sky=mix(vec3(.011,.071,.168),vec3(.002,.012,.082),smoothstep(.0,.295,q.y));
     sky=mix(vec3(.024,.068,.122),sky,smoothstep(-.06,.044,q.y));
     sky+=vec3(.017,.079,.186)*exp(-a*9.);

     float height=max(rd.y,.0);
     vec2 domeUV=rd.xz/(.25+height);
     vec2 high=domeUV*vec2(.082,.154)+vec2(.11+.00039*t,.124);
     float cirrus=texture2D(vapor,high).r;
     vec2 p=domeUV*vec2(.182,.227)+vec2(.298,.486)+vec2(.00115,.00028)*t;
     vec2 sun=normalize(vec2(sin(moonRay.x),-cos(moonRay.x))*cos(moonRay.y)/(.25+sin(moonRay.y))-domeUV+vec2(.0001));
     float bulk=texture2D(vapor,p).r;
     vec2 wisps=p*2.88+vec2(-.00058*t,.001);
     float folds=texture2D(vapor,wisps*3.25).r; float v=.64*bulk+.25*texture2D(vapor,wisps).r+.11*folds;
     float cloud=smoothstep(.478,.604,v+rain*.13)*smoothstep(.0,.082,height);
     vec2 sp=q*269.;
     vec3 h=texture2D(noiseTex,(floor(sp)+.5)/256.).rgb;
     sky+=vec3(.52,.77,.94)*smoothstep(.966,1.,h.r)*gauss((fract(sp)-h.gb)*5.5)*(.61+.23*sin(t*.71+h.y*41.));
     vec2 disc=offset/.0302;
     vec3 rock=normalize(vec3(disc,sqrt(max(.0,1.-dot(disc,disc)))));
     float maria=fb(rock.xy*3.+vec2(2.4,.1)+rock.z);
     maria=mix(maria,smoothstep(.32,.68,maria),.58);
     float face=1.-smoothstep(.0294,.0312,a);
     vec3 lunar=vec3(.49,1.19,1.44)*(.31+maria*1.17)*(.72+.24*rock.z);
     sky=mix(sky,lunar,face);
     sky+=vec3(.21,.56,.66)*exp(-a*22.);

     float halo=exp(-a*5.2);
     float haze=exp(-abs(q.y-.075)*10.);
     float glow=exp(-a*13.);
     sky+=vec3(.029,.022,.052)*haze;
     sky+=vec3(.022,.052,.118)*halo;
     float veil=smoothstep(.43,.81,cirrus);
     sky=mix(sky,vec3(.048,.068,.168)+vec3(.28,.5,.68)*halo,veil*.32*(1.-face));
     float ahead=texture2D(vapor,p+sun*.006).r;
     float ridge=texture2D(vapor,p+sun*.036).r;
     float sideLight=clamp(.11+(bulk-ahead)*4.8+(bulk-ridge)*.85,0.,1.);
     float edge=1.-smoothstep(.47,.62,v);
     float through=(1.-.88*cloud)*glow;
     vec3 shadow=mix(vec3(.008,.015,.066),vec3(.032,.077,.148),haze);
     vec3 rim=vec3(.021,.056,.111)+vec3(.18,.41,.69)*halo;
     vec3 volume=shadow+rim*(.035+.53*sideLight+.73*edge)+vec3(.058,.109,.19)*halo;
     volume+=vec3(.19,.49,.79)*through;
     sky=mix(sky,volume,cloud*(.91+.08*rain)*(1.-.59*face));
     sky+=vec3(.046,.14,.23)*halo*cloud*edge;
     sky*=vec3(.39,.65,.83)*(1.-rain*.41);
     // Two rows of moonlit foothills with atmospheric separation.
     for(int i=0;i<2;i++){
        float f=float(i);
        float x=q.x+1.6*f;
        float crest=.094-.026*f+.014*sin(17.*x)+.011*sin(29.*x+.71)+.011*sin(8.*x-.41);
        crest+=.008*(noiseAt(vec2(115.*x,70.))-.5)+.003*(noiseAt(vec2(410.*x,31.))-.5);
        float depth=crest-q.y;
        vec3 rockTone=mix(vec3(.013,.052,.125),vec3(.007,.026,.063),f);
        rockTone+=vec3(.01,.025,.048)*smoothstep(0.,.066,depth);
        rockTone*=.93+.09*noiseAt(vec2(97.*x+41.*depth,17.+19.*depth))+.069*noiseAt(vec2(206.*x-59.*depth,48.+139.*depth));
        sky=mix(sky,rockTone,smoothstep(-.0015,.0015,depth));
     }
     sky+=vec3(.005,.022,.042)*haze;
     gl_FragColor=vec4(sky,1.);
     ${C}
   }`,{side:je,depthWrite:!1,depthTest:!0,uniforms:{vapor:F}}),z=x("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new dn(2,2,2),G,98);z.position.y=-250,z.frustumCulled=!1,z.raycast=()=>{};let R=M(`
   attribute float kind; varying float surface;
   attribute vec3 tint; centroid varying vec3 vTint; centroid varying vec3 wp;
   uniform float t;
   void main(){
     wp=position;surface=kind;
     vTint=tint;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,`
   varying float surface;uniform sampler2D cedar,granite;
   centroid varying vec3 vTint; centroid varying vec3 wp;
   void main(){
     vec3 c=vTint;
     float grain=noiseAt(wp.xz*82.+wp.y*73.)-.5;
     float wash=noiseAt(wp.xz*12.+wp.yx*19.)-.5;
     float mottling=noiseAt(wp.xz*36.+wp.yy*29.)-.5;
     if(surface>.5){
       // The pigment replaces the original scalar noise. Sample in world metres.
       if(surface>3.5){
        vec2 st=vec2(wp.x+wp.z*.718,wp.y);
        float knots=noiseAt(st*vec2(6.,2.))-.5;
        float split=noiseAt(vec2(st.x*67.+knots*3.,st.y*6.));
        float mossPatch=smoothstep(.44,.67,noiseAt(st*7.)+.22*wash);
        c*=.46+.95*split+.49*knots;
        c+=vec3(.008,.015,.013)*mossPatch*(1.-smoothstep(.2,1.8,wp.y));
       }else if(surface<1.5){
        vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
        vec3 wt=pow(abs(n),vec3(3.));wt/=max(.001,wt.x+wt.y+wt.z);
        vec3 salt=texture2D(granite,wp.zy*1.52).rgb*wt.x+
                  texture2D(granite,wp.xz*1.52).rgb*wt.y+
                  texture2D(granite,wp.xy*1.52).rgb*wt.z;
        c*=clamp(salt*vec3(2.42,2.42,2.83),vec3(.39),vec3(1.87));
        vec3 halfV=normalize(normalize(cameraPosition-wp)+normalize(vec3(-.2,.72,-.9)));
        c+=vec3(.029,.059,.072)*pow(max(.0,dot(n,halfV)),11.)*(.46+rain)*salt.g;
       }else{
        vec2 st=surface<2.5?vec2(wp.y*.83,(wp.x+wp.z*.67)*2.12):vec2(wp.x*.59,(wp.y+wp.z)*1.84);
        vec3 pine=texture2D(cedar,st).rgb;
        c*=clamp(.39+pine*vec3(1.45,3.27,6.45),vec3(.53),vec3(1.67));
       }
     }else c*=1.+grain*.61+wash*.38+mottling*.37;
     c+=vec3(.002,.003,.013)*wash;
     c=aerial(c,wp);
     c*=1.-rain*.19;
     gl_FragColor=vec4(c,1.);
     ${C}
   }`,{side:Ae,uniforms:{cedar:{value:t.sugi},granite:{value:t.andesite}}});function X(I=0){let bt=[],Mt=[],wt=[],ct=[],Lt=[];function Et(W,ot=[1,1,1],at=0,P=0,U=I){return bt.push(U),Mt.push(W.x,W.y,W.z),wt.push(...ot),ct.push(at,P),Mt.length/3-1}function At(W,ot,at){Lt.push(W,ot,at)}function E(W,ot,at,P,U,D=U){let O=Et(W,U);Et(ot,U,1),Et(at,D,1,1),Et(P,D,0,1),At(O,O+1,O+2),At(O,O+2,O+3)}function _(W,ot,at=1){let P=new de;return P.setAttribute("position",new Kt(Mt,3)),P.setAttribute("tint",new Kt(wt,3)),ot===R?P.setAttribute("kind",new Kt(bt,1)):P.setAttribute("uv",new Kt(ct,2)),P.setIndex(Lt),x(W,P,ot,at)}return{tri:At,quad:E,v:Et,put:_}}let Z=(I,bt)=>I.map(Mt=>Mt*bt),q=X(),H=X(2),S=X(2),L=X(3);function V(I,bt,Mt,wt,ct,Lt=6){if(Mt>.038&&I.distanceTo(bt)>.28){let W=new un([0,.31,.64,1].map((U,D)=>{let O=I.clone().lerp(bt,U),rt=D===1||D===2?Math.min(.064,Mt*.35):0;return O.x+=rt*Math.sin(I.x*12+D*1.32+bt.z),O.z+=rt*Math.sin(I.z*11+D*1.76),O})),ot=8,at=W.computeFrenetFrames(ot,!1),P=[];for(let U=0;U<=ot;U++){let D=[],O=W.getPointAt(U/ot);for(let rt=0;rt<14;rt++){let T=rt*2*r/14,$=at.normals[U].clone().multiplyScalar(Math.cos(T)).addScaledVector(at.binormals[U],Math.sin(T)),J=(Mt+(wt-Mt)*U/ot)*(1+.058*Math.sin(5*T+U*.36)+.24*Math.exp(-Math.max(0,O.y)*5)),pt=.61+Math.max(0,-$.z)*1.01+.36*Math.abs($.x)+.16*Math.sin(T*4+U*.44);D.push(H.v(O.clone().addScaledVector(W.getTangentAt(U/ot),U===0?-Mt*.38:U===ot?wt*.42:0).addScaledVector($,J),Z(ct,pt),0,0,4))}if(P.push(D),U)for(let rt=0;rt<14;rt++){let T=(rt+1)%14,$=P[U-1];H.tri($[rt],D[rt],D[T]),H.tri($[rt],D[T],$[T])}}for(let U=0;U<Lt;U++)o();return}let Et=new n().subVectors(bt,I).normalize(),At=new n().crossVectors(Et,Math.abs(Et.z)>.94?s(1,0,0):s(0,0,1)).normalize(),E=new n().crossVectors(Et,At),_;for(let W=0;W<Lt;W++){let ot=At.clone().multiplyScalar(Math.cos(2*r*W/Lt)).addScaledVector(E,Math.sin(2*r*W/Lt)),at=Z(ct,.67+Math.abs(ot.y)*.13+Math.max(0,-ot.z)*1.5+o()*.16),P=lt.clone().sub(I),U=Math.max(0,ot.dot(P.normalize()))*Math.exp(-.76*lt.distanceToSquared(I));at[0]+=U*.136,at[1]+=U*.062,at[2]+=U*.021;let D=H.v(I.clone().addScaledVector(ot,Mt),at);H.v(bt.clone().addScaledVector(ot,wt),at),W||(_=D);let O=W===Lt-1?_:D+2;H.tri(D,O,D+1),H.tri(D+1,O,O+1)}}let tt=zf({low:h,shader:M,add:x,finish:C,texture:m});function it(I,bt,Mt,wt,ct,Lt,Et=0){let At=l(-.63,.63)*wt;tt.cluster(I,bt,Mt,wt,ct,Lt,Et,At)}let B=[.008,.016,.027];function st(I,bt,Mt,wt,ct){a=Math.abs(Math.floor(bt*271353));let Lt=Math.sign(I),Et=ot=>(I>3&&bt>-2&&(ot.x=Math.max(ot.x,3.19)),I<-4&&bt>0&&(ot.x=Math.min(ot.x,-3.96)),ot);function At(ot,at,P,U,D){let O=s(Math.sin(at),Math.cos(at),l(-.34,.34)).normalize(),rt=Et(ot.clone().addScaledVector(O,P));if(D>1){let T=ot.clone().lerp(rt,.52);T.x+=Math.cos(rt.y*17.13)*P*.047,T.z-=Math.sin(rt.x*11.37)*P*.067,V(ot,T,U,U*.79,B,6),V(T,rt,U*.79,U*.66,B,6)}else V(ot,rt,U,U*(D?.66:.18),B,4);if(D>0)for(let T=-1;T<=1;T++){let $=ot.clone().lerp(rt,T===0?1:l(.63,.99));At($,at*.74+l(-.35,.35)+T*l(.26,.86),P*l(.58,.8),U*l(.49,.71),D-1)}if(D===0||D===1){let T=l(.44,1.51),$=Z([.005,.046,.054],T),J=l(.61,1.23)*Mt/6*(h?1.18:1);if(it(rt.x,rt.y+.08,rt.z,J*1.23,J*.99,$,o()*.12),I===-.55&&D===0&&rt.z>-2.88&&rt.y>1.43&&rt.y<3.12&&o()<.46&&yt++<14){let pt=.041+.013*o();V(rt,rt.clone().add(s(0,-.116,0)),.0033,.0021,B,4),Rt(rt.x,rt.y-.132,rt.z,pt,pt*1.05,pt,[.21,.072,.018],!0)}}}let E=s(I,-.4,bt),_=s(I+ct*.53,Mt*.35,bt+.09),W=E.clone().lerp(_,.68);W.x+=.052,W.z-=.12,V(E,W,wt,wt*.84,B,9),V(W,_,wt*.84,wt*.74,B,9);for(let ot=-1;ot<2;ot++){let at=W.clone().lerp(_,ot===0?1:l(.3,1));At(at,ct*.38+ot*l(.31,.77),Mt*l(.19,.285),wt*.59,h?2:3)}}let{sin:j,cos:dt}=Math,lt=s(-1.07,2.1,1.3),yt=0;st(-.55,-2.6,2.85,.15,-.31),st(5.85,-1.89,4.23,.154,.22),st(1,-6.23,2.97,.086,-.24),st(6.87,-8.93,3.55,.14,.12);let Tt=M(b,`
 varying vec3 wp;varying vec2 st;
 uniform sampler2D gravel;
 void main(){
  vec2 p=wp.xz;
  float noise=noiseAt(p*2.7),dirt=noiseAt(p*17.);
  float center=1.1-.4353*p.y+.165*sin(1.46*p.y);
  float s=abs(p.x-center)+.14*(noise-.5)+.07*(dirt-.5);
  float edge=smoothstep(.57,.96,s);
  float ditch=abs(p.x-(.18-.297*p.y+.042*sin(2.1*p.y)));
  vec3 clay=texture2D(gravel,p*.77).rgb;
  vec3 earth=vec3(.049,.084,.127)*(.34+1.17*clay.g+.31*noise+.21*dirt);
  float crown=.5+.5*noiseAt(p*vec2(1.2,1.3)+.008*t);
  earth*=.4+.84*crown*crown;
  earth+=vec3(.062,.025,.008)*exp(-1.7*length(p-vec2(-.21,.2)));
  earth=mix(earth,vec3(.006,.026,.034)*(.42+.64*noise+.51*dirt),edge);
  earth*=.4+.6*smoothstep(-8.57,-7.41,p.y);
  earth*=.58+.42*smoothstep(.16,.42,ditch);
  if(ditch<.142){
   float ripple=noiseAt(vec2(p.x*19.,p.y*46.+.71*t))-.5;
   float light=.25+pow(.5+.5*cos(p.y*6.37+.6*t+5.*ripple),6.);
   earth=vec3(.006,.029,.06)+vec3(.015,.181,.35)*light*smoothstep(.01,.105,.142-ditch);
  }
  gl_FragColor=vec4(aerial(earth,wp)*(1.-rain*.18),1.);
  ${C}
 }`,{uniforms:{gravel:{value:t.andesite}}}),Ct=x("\u0421\u0430\u0434\u043E\u0432\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430",new qe(24,9.29),Tt);Ct.rotation.x=-r/2,Ct.position.set(1,-.068,-4.55);for(let[I,bt,Mt,wt]of[[-.31,2.38,-2.14,1],[-.83,2.26,-2.34,-1],[-1.28,2.79,-2.53,-1]]){let ct=s(I,bt,Mt),Lt=s(I+wt*.37,bt+.026,Mt+.25),Et=s(I+wt*.61,bt-.109,Mt+.36);V(ct,Lt,.024,.014,B),V(Lt,Et,.013,.003,B),it(Et.x,Et.y+.137,Et.z,.61,.41,[.011,.061,.063],.02);for(let At=0;At<(I<-1?1:2);At++){let E=Et.clone().lerp(Lt,.52*At),_=l(.045,.054),W=E.clone().add(s(.015*At,-.056-.073*At,.061));V(E,W,.004,.002,B,4),Rt(W.x,W.y-.026,W.z,_,_*1.04,_,[.244,.086,.016],!0)}}let Dt=I=>1.1-.4353*I+.165*j(I*1.46),Pt=I=>.18-.297*I+.042*j(2.1*I);function Rt(I,bt,Mt,wt,ct,Lt,Et,At=!1){let E=At?10:7,_=At?7:4,W=o()*6.28,ot;for(let at=0;at<=_;at++){let P=[],U=r*(at/_-.5);for(let D=0;D<E;D++){let O=r*2*D/E,rt=dt(U)*(At?1:l(.82,1.12)),T=.59+.43*j(U)+.23*dt(O-1.6)*rt,$=Z(Et,T);At&&($[1]*=.87+.23*dt(O),$[2]+=.012),P.push(q.v(s(I+wt*rt*j(O+W),bt+ct*j(U),Mt+Lt*rt*dt(O+W)),$,0,0,At?0:1)),at&&D&&(q.tri(ot[D-1],ot[D],P[D]),q.tri(ot[D-1],P[D],P[D-1]))}at&&(q.tri(ot[E-1],ot[0],P[0]),q.tri(ot[E-1],P[0],P[E-1])),ot=P}}for(let I of[-1,1])for(let bt=-.05;bt>-8.45;){let Mt=l(.073,.131);Rt(Pt(bt)+I*(.14+Mt*.63),-.051,bt,Mt,Mt*.66,Mt*1.27,Z([.038,.073,.105],l(.76,1.19))),bt-=Mt*2.14}for(let I=0;I<60;I++){let bt=l(-7.9,-.08),Mt=Dt(bt)+c([-1,1])*l(.46,.79),wt=l(.017,.046);Rt(Mt,-.063,bt,wt,wt*.5,wt,[.052,.085,.107])}for(let I=0;I<90;I++){let bt=l(-8.2,-.18),Mt=o()>.51?Dt(bt)+l(1.08,3.8):Pt(bt)-l(.51,4),wt=l(.37,1.14);it(Mt,-.08+wt*.21,bt,wt,wt*.77,Z([.008,.048,.045],l(.45,1.15)))}for(let I=0;I<17;I++){let bt=l(-5.4,-.17),Mt=o()>.52?Dt(bt)+l(.76,1.2):Pt(bt)-l(.34,.83);tt.fern(s(Mt,-.062,bt))}tt.bank((I,bt)=>{let Mt=-.06-6.92*(bt-1.035)/.925,wt=I<3.14?Dt(Mt)+.69+1.42*(I/3.14)**2:Pt(Mt)-.26-1.86*((I-3.14)/3.14)**2;return s(wt,-.054,Mt)});let Wt=a;a=31577;for(let[I,bt,Mt,wt,ct]of[[-2,-12,2,4.1,2.1],[.5,-13,2.15,3.8,1.66],[1.94,-10.65,2.51,2.3,1.6],[7.54,-11.8,2.26,3.46,2.22],[10.75,-14.7,2.12,3,1.35],[12.87,-10.9,2.53,3.77,2.76],[13.93,-4.7,3.17,4.1,3.4]])for(let Lt=0;Lt<10;Lt++){let Et=Lt*2.4,At=Math.sqrt(Lt/10),E=At*dt(Et),_=At*j(Et);it(I+E*wt*.39,Mt+_*ct*.38,bt+l(-.51,.51),wt*l(.43,.75),ct*l(.47,.81),Z([.005,.023,.05],.87+.28*_))}let Ot=[[.98,-7.84,.77,1.93],[2.12,-7.77,1.03,1.31],[3.04,-7.72,.59,.79],[6.38,-7.72,.67,.87],[7.09,-7.66,1.05,1.17],[8.65,-7.11,.58,1.51],[10.6,-7.71,1.48,1.74],[3.45,-3.07,1.04,1.24],[2.96,-1.21,.77,1.14],[11.59,-2.16,1.13,1.05],[11.62,-.69,.55,.88],[5.3,-4.93,.64,1.03],[-1.85,-7.2,2.31,1.63],[-1.04,-7.45,1.64,1.63],[-.18,-7.65,1.21,1.7],[-1.75,-5.45,1.15,1.24],[-1.62,-3.85,.94,1.1],[6.76,-7.78,1.6,1.5]];for(let[I,bt,Mt,wt]of Ot){let ct=I>11;for(let Lt=0;Lt<11;Lt++){let Et=l(-.43,.43),At=l(-.18,.18),E=Mt*(.89-.78*Math.abs(Et))*l(.61,1.14),_=I+(ct?At:Et*wt),W=bt+(ct?Et*wt:At);it(_,E*.41,W,wt*l(.51,.91),E*1.52,[.004,.032,.039]),it(_,E*.84,W,wt*l(.23,.51),E*.62,Z([.008,.057,.063],l(.7,1.18)))}}a=Wt,tt.canopy();let Vt=X(),Jt=M(`
    attribute vec3 tint;
    centroid varying vec3 pigment,wp;
    centroid varying vec2 st;
    uniform float t;
    void main(){
      pigment=tint;st=uv;wp=position;
      wp.x+=.004*sin(.415*t+dot(position,vec3(-1.62,.45,.72)))*uv.y;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,`
    centroid varying vec3 pigment,wp;
    centroid varying vec2 st;
    void main(){
      float f=abs(st.x);
      float vein=st.y*6.4-1.11*f+.58*f*f;
      float footprint=length(fwidth(st));
      float rib=(1.-smoothstep(.006,.036+footprint,f))*(1.-smoothstep(.028,.16,footprint));
      float thin=(1.-smoothstep(.011,.116,abs(fract(vein)-.5)))*(1.-smoothstep(.012,.063,footprint));
      float fleck=noiseAt(wp.xz*78.+wp.yy*63.)-.5;
      float shade=noiseAt(wp.xy*20.+wp.zz*15.)-.5;
      vec3 c=pigment*(.955+fleck*.22+shade*.4+.46*rib+.18*thin);
      c+=vec3(.005,.009,.012)*smoothstep(.75,1.,f)*st.y;
      gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.18),.0);
      ${C}
    }`,{side:Ae});function ne(I,bt,Mt,wt,ct,Lt){let Et=Math.sin(Lt*86.31),At=Math.cos(Lt*21.43),E=h||I.z<-3.4?7:13,_;for(let W=0;W<=E;W++){let ot=W/E,at=Math.sin(ot*r),P=Math.pow(Math.max(0,at),.79)*wt*(.344-.103*ot)*(W%2?.918:1.04),U=wt*(.253*at-ot*(.192+.211*Et)),D=I.clone().add(s(bt*ot*wt,U,Mt*ot*wt)),O=.56+.57*ot+.11*at,rt=Vt.v(D,Z(ct,O*1.14),0,ot);for(let T of[-1,1]){let $=T*P,J=D.clone().add(s(-Mt*$,P*(.19+At*T*.44),bt*$));Vt.v(J,Z(ct,O*(.89+T*At*.21)),T,ot)}if(W)for(let T of[1,2])Vt.tri(rt,rt+T,_),Vt.tri(rt+T,_,_+T);_=rt}}let te=X();function re(I,bt,Mt,wt,ct,Lt=null){let Et=s(I,bt,Mt),At=Lt||s(I+.055,-.068,Mt+.037),E=At.clone().lerp(Et,.63);Lt?(E.y+=.105,V(At,E,.012,.005,[.009,.046,.039]),V(E,Et,.005,.0027,[.009,.058,.044])):V(At,Et,.0042,.0027,[.009,.066,.044]);for(let W=0;W<8;W++){let ot=W/10,at=W*2.39+Mt,P=ot<.63?At.clone().lerp(E,ot/.63):E.clone().lerp(Et,(ot-.63)/.37);ne(P,dt(at),j(at),l(.075,.128)*(Lt?1.32:1),Lt?[.009,.053,.052]:[.019,.096,.065],at)}let _=Lt?h?7:10:20;for(let W=0;W<_;W++){let ot=W*2.4+(Lt?I*17:0),at=W/_,P=s(dt(ot),0,j(ot)),U=s(-j(ot),0,dt(ot)),D;for(let O=0;O<=3;O++){let rt=O/3,T=[];for(let $=-2;$<=2;$++){let J=$*.5,pt=Et.clone().addScaledVector(P,wt*(.14+.35*at)*J*(.41+rt*.58)).addScaledVector(U,wt*(.08+.88*at)*(.26+.74*rt-.19*J*J));pt.y+=wt*((1.5-at)*rt-.21*J*J+.135*j(4*J+W)-.47);let ht=te.v(pt,Z(ct,(.31+.8*rt+.21*at)*(.78+.36*dt(ot))));if(T.push(ht),O&&$>-2){let ft=$+2;te.tri(D[ft-1],D[ft],T[ft]),te.tri(T[ft-1],D[ft-1],T[ft])}}D=T}}}for(let[I,bt,Mt,wt]of[[2.24,-.61,5,[.28,.157,.18]],[2.98,-1.54,4,[.205,.021,.047]],[.16,-1.74,5,[.227,.026,.057]],[-.59,-.34,4,[.21,.041,.086]],[4.32,-5.22,4,[.222,.124,.166]]])for(let ct=0;ct<Mt;ct++)re(I+l(-.18,.19),l(.18,.56),bt+l(-.15,.15),l(.041,.06),wt);a=78143;for(let[I,bt,Mt,wt]of[[1.82,-7.46,1.08,4],[6.81,-7.27,.92,5],[10.33,-7.23,1.49,4],[3.15,-3.04,1.01,7],[2.86,-1.68,.85,7],[2.84,-.63,.69,6],[5.01,-4.64,.8,4],[-1.13,-6.62,1.6,9],[.16,-6.72,1.04,7],[-1.43,-4.48,1.1,5],[6.42,-7.11,1.61,8],[2.65,-7.02,.71,5]]){let ct=s(I,-.06,bt);for(let Lt=0;Lt<wt;Lt++){let Et=Math.sin(Lt*2.4)*.43,At=l(-.18,.18),E=Mt*(Lt===0?1:l(.48,.91)),_=I<6&&Lt%3===0?[.26,.162,.183]:[.295,.016,.047];re(I+(I>11?At:Et),E,bt+(I>11?Et:At),l(.054,.084),_,ct)}}Vt.put("\u0420\u043E\u0437\u043E\u0432\u044B\u0435 \u043A\u0443\u0441\u0442\u044B",Jt),te.put("\u0427\u0430\u0439\u043D\u044B\u0435 \u0440\u043E\u0437\u044B",R),H.put("\u0410\u0431\u0440\u0438\u043A\u043E\u0441\u044B",R),q.put("\u0420\u0435\u0447\u043D\u044B\u0435 \u043A\u0430\u043C\u043D\u0438 \u0438 \u043F\u043B\u043E\u0434\u044B",R),a=93501;let ie=X();for(let I=0;I<39;I++){let bt=l(-2.2,3.8),Mt=l(-.14,1.65),wt=l(-6.48,-1.2),ct=l(.016,.029),Lt=[o(),o(),o()];ie.quad(s(bt-ct,Mt-ct,wt),s(bt+ct,Mt-ct,wt),s(bt+ct,Mt+ct,wt),s(bt-ct,Mt+ct,wt),Lt)}for(let I=0;I<15;I++){let bt=l(.47,2.81),Mt=l(-5.41,-2.31),wt=l(.01,.48),ct=l(.008,.015),Lt=[o(),o(),o()];ie.quad(s(bt-ct,wt-ct,Mt),s(bt+ct,wt-ct,Mt),s(bt+ct,wt+ct,Mt),s(bt-ct,wt+ct,Mt),Lt)}let pe=M(`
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
      ${C}
    }`,{transparent:!0,blending:as,depthWrite:!1,side:Ae});return ie.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",pe,2),i.scene.add(e),{group:e,update(I,bt,Mt,wt,ct){wt||(g.value=I),p.value=Mt}}}function Vf(i){let{mat:t,paint:e,maps:n}=i,{PI:s,sin:r,cos:a}=Math,o=784132,l,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,h="#a73939",u="#cb6351",d="#782437",f="#30243a",m="#253b50",v="#3d6773",g="#779180",p="#e9cd98",y="#c99055",N="#723d37",A="#ceb082";function C(S,L,V,tt,it){l.save(),l.translate(S,L),l.rotate(tt),l.scale(V,V),it(),l.restore()}function M(S,L,V,tt,it){l.fillStyle=it,l.fillRect(S,L,V,tt)}function x(S,L,V,tt=1){l.beginPath();for(let it=0;it<L.length;it+=2)l.lineTo(L[it],L[it+1]);l.closePath(),S&&(l.fillStyle=S,l.fill()),V&&(l.lineWidth=tt,l.strokeStyle=V,l.stroke())}function b(S,L,V=8,tt,it=1,B=1){let st=[];for(let j=0;j<V;j++){let dt=2*s*j/V,lt=S*(j%2?B:1);st.push(a(dt)*lt,r(dt)*lt)}x(L,st,tt,it)}function Q(S,L,V){for(let tt=0;tt<S;tt++)C(0,0,1,(tt+L)*s*2/S,()=>V(tt))}function F(S,L,V,tt,it){C(S,L,V/100,0,()=>{b(99,tt,16,f,4,.85),b(89,it,16,A,3,.8),b(79,tt,16,f,2,.77),Q(8,0,B=>{x(B%2?y:p,[31,0,56,-12,74,0,56,12],f,2),G(57,0,8,B%2?h:v)}),b(36,it,8,A,4),b(29,m,8,f,3),b(26,u,12,p,2,.48),b(10,y,6,f,2)})}function G(S,L,V,tt){C(S,L,V,0,()=>b(1,tt,4))}function z(S,L,V,tt,it,B,st){for(let j=0;j<4;j++){let dt=(j%2?L:S)-2*V,lt=Math.max(2,Math.round((dt-tt)/(1.11*tt))),yt=(dt-tt)/lt;C([V,S-V,S-V,V][j],[V,V,L-V,L-V][j],1,s*j/2,()=>{M(0,0,dt,tt,it),M(0,0,dt,tt*.075,B),M(0,tt*.91,dt,tt*.07,B);for(let Tt=0;Tt<lt;Tt++)C(tt*.5+yt*Tt,tt*.49,tt/20,0,()=>{b(8,Tt%2?st:B,4,f,1),b(5,Tt%2?f:d,4),b(2,B,4),M(9,-1.5,3,3,st)})})}}function k(S,L,V){C(S,L,V/100,s/4,()=>{let tt=[0,-100,30,-100,30,-80,54,-80,54,-54,80,-54,80,-30,100,-30,100,0],it=[];Q(4,0,B=>{for(let st=0;st<tt.length;st+=2){let j=s*.5*B,dt=tt[st],lt=tt[st+1];it.push(dt*a(j)-lt*r(j),dt*r(j)+lt*a(j))}}),x(m,it,f,7),x(null,it,y,3),C(0,0,.92,0,()=>x(d,it,p,2)),Q(4,0,()=>{x(m,[0,40,22,66,21,78,8,78,8,69,15,69,0,57,-15,69,-8,69,-8,78,-21,78,-22,66],A,2),G(0,74,8,y),G(0,74,4,f)}),F(0,0,57,v,h)})}function R(S,L,V){M(0,0,S,L,V?d:h);for(let tt=0;tt<L/46;tt++)for(let it=0;it<S/46;it++){let B=(it+.5*(tt%2))*46,st=tt*46;C(B,st,1,s/4,()=>{b(19,null,4,V?"#913641":"#ba5144",2),b(9,V?h:d,8,N,1,.48),b(3,y,4)})}for(let[tt,it,B]of[[0,0,0],[S,0,s/2],[S,L,s],[0,L,-s/2]])C(tt,it,1,B,()=>{x(m,[0,0,284,0,0,284],y,7),x(v,[0,0,238,0,0,238],h,7),F(96,96,39,d,u),F(161,99,16,m,y),F(99,161,16,m,y)});if(V){k(288,384,163);for(let tt of[-1,1]){F(288,384+tt*240,61,m,y);for(let it of[-1,1])F(288+136*it,384+tt*154,38,v,h)}}else{for(let tt of[247,512,777]){k(tt,256,tt===512?135:107);for(let it of[-1,1])F(tt,256+it*149,24,m,h)}for(let tt of[380,644])for(let it of[-1,1])F(tt,256+it*102,40,f,y),C(tt,256+it*40,1,0,()=>b(26,v,8,A,2,.5))}M(0,0,S,9,f),M(0,L-9,S,9,f),M(0,0,9,L,f),M(S-9,0,9,L,f),z(S,L,8,13,d,A,u),z(S,L,23,37,m,y,u),z(S,L,62,14,N,p,v)}function X(){M(0,0,512,512,"#385870"),C(256,256,1,0,()=>{b(219,null,84,g,6),b(145,null,72,y,4),Q(8,.5,S=>{C(0,171,1,0,()=>{for(let L of[-1,1])l.save(),l.scale(L,1),x(g,[0,33,24,39,47,19,51,-6,32,1,22,22],f,3),x(y,[4,30,31,20,45,2,33,24]),l.restore();F(0,-29,46,S%2?d:h,S%2?y:u)})}),F(0,0,96,d,u)});for(let S of[72,440])for(let L of[72,440])F(S,L,46,d,A);z(512,512,2,23,d,y,g)}function Z(){M(0,0,512,512,"#b06746");for(let S=-1;S<=3;S++)for(let L=-1;L<3;L++)C(86+S*171,134+L*246+S%2*123,1,0,()=>{for(let[V,tt]of[[1,A],[.9,d],[.74,v],[.59,m],[.49,h],[.37,y],[.26,f],[.15,g]])C(0,0,V,0,()=>x(tt,[0,-153,24,-65,39,-88,42,-40,72,-23,84,0,54,23,38,79,22,65,0,137,-22,65,-38,79,-54,23,-84,0,-72,-23,-42,-40,-39,-88,-24,-65]))})}function q(){M(0,0,512,512,d);let S=0;for(let L=0;L<3;L++)for(let[V,tt]of[[27,h],[4,y],[6,f],[9,p],[29,v],[4,f],[9,u],[13,y],[3,p],[11,N],[3,p],[5,h],[18,m],[6,g],[20,d],[4,y]]){if(M(0,S,512,V,tt),V>14)for(let it=0;it<32;it++)G(it*16,S+V*.5,4,tt===h?d:y);S+=V}}function H(S,L,V,tt=!1){let it=e(S,L,st=>{let j=document.createElement("canvas");j.width=S,j.height=L,l=j.getContext("2d",{willReadFrequently:!0}),l.lineJoin="round",V();let dt=l.getImageData(0,0,S,L),lt=dt.data.slice(),yt=dt.data,Tt=Int32Array.from({length:S},(Dt,Pt)=>Math.round((c()-.5)*(tt?18:1.55)+1.4*r(Pt*.054)+r(Pt*.18))),Ct=Float32Array.from({length:4096},()=>c()-.5);for(let Dt=0;Dt<L;Dt++){let Pt=Math.round(1.3*r(Dt*.048)+.55*r(Dt*.18)+c()*1.7-.85),Rt=c()*11-5+(Dt%3===0?-8:3),Wt=Dt>>4,Ot=Dt%16/16,Vt=Wt*64,Jt=Vt+64;for(let ne=0;ne<S;ne++){let te=(ne+Dt*S)*4,re=ne>>4,ie=ne%16/16,pe=((1-ie)*Ct[Vt+re]+ie*Ct[Vt+re+1])*(1-Ot)+((1-ie)*Ct[Jt+re]+ie*Ct[Jt+re+1])*Ot,I=(Math.max(0,Math.min(S-1,ne+Pt))+S*Math.max(0,Math.min(L-1,Dt+Tt[ne])))*4,bt=Rt+c()*22-10+((ne+(Dt>>1&1))%3===0?-8:4);yt[te]=lt[I]+bt+pe*33,yt[te+1]=lt[I+1]+bt+pe*20,yt[te+2]=lt[I+2]+bt+pe*9}}st.putImageData(dt,0,0)}),B=t(16777215,{map:it,roughness:.99,normalMap:n.linen_n,roughnessMap:n.linen_r});return B.normalScale.set(.21,.21),B}return{rug:H(1024,512,()=>R(1024,512,!1)),wall:H(576,768,()=>R(576,768,!0)),suzani:H(512,512,X),ikat:H(512,512,Z,!0),bolster:H(512,512,q)}}function Gf(i,t){let{mat:e,mesh:n,paint:s,maps:r,turned:a,ring:o,ball:l,smudge:c,add:h,combine:u}=i,d=Math.PI,f=h(new Oe,0,0,0,t),m="#173568",v="#f7f0d7",g="#daad60",p=s(1024,256,(S,L,V)=>{let tt=S.createLinearGradient(0,0,0,V);for(let[st,j]of[[0,"#112440"],[.25,"#173970"],[.64,"#204881"],[1,"#0e2451"]])tt.addColorStop(st,j);S.fillStyle=tt,S.fillRect(0,0,L,V);for(let st of[28,219])S.fillStyle=v,S.fillRect(0,st,1024,6),S.fillStyle=g,S.fillRect(0,st+10,1024,3);function it(st,j=v,dt=4){S.strokeStyle=j,S.lineWidth=dt,S.stroke(new Path2D(st))}function B(st,j=v){S.fillStyle=j,S.fill(new Path2D(st))}S.lineCap=S.lineJoin="round";for(let st=0;st<4;st++){S.save(),S.translate(128+st*256,130);for(let j of[-1,1])S.save(),S.scale(j,1),it("M 0 77 C 23 30 85 81 110 26 Q 118 3 98 -9 T 80 13 Q 85 22 94 12"),B("M 5 46 Q 24 33 37 15 Q 56 -11 73 -4 Q 54 3 51 20 Q 49 39 5 46"),B("M 53 46 Q 69 44 82 31 Q 76 48 53 46"),it("M 46 -40 Q 72 -69 91 -46 C 120 -13 128 -50 128 -69",v,4.6),B("M 18 -59 Q 36 -82 65 -77 Q 49 -59 18 -59",g),S.restore();B("M 0 34 C -9 23 -34 26 -41 7 C -74 -11 -43 -47 -20 -41 Q 0 -81 20 -41 C 44 -49 72 -11 41 7 C 36 26 9 23 0 34"),it("M 0 27 Q 5 -11 -21 -36 M 0 20 Q 4 -14 21 -36 M 0 21 Q -20 -3 -42 6 M 0 21 Q 20 -3 42 6",m,3.8),it("M 0 53 Q 0 24 0 16",g,5),S.fillStyle=v;for(let j of[-110,110])S.beginPath(),S.arc(j,57,4,0,2*d),S.fill();S.restore()}});p.wrapS=Jn;let y={normalMap:r.enamel_n,normalScale:new Ft(.055,.055),roughness:.31,roughnessMap:r.enamel_r},N=e(1653106,y),A=e(16777215,{...y,map:p}),C=e(16445913,y),M=e(15842415,{roughness:.29,metalness:.45,roughnessMap:r.brass_r}),x=e(14068871,{map:r.brass,normalMap:r.brass_n,normalScale:new Ft(.15,.15),roughness:.59,metalness:.32,roughnessMap:r.brass_r}),b=e(7813401,{roughness:.154,metalness:.05}),Q=e(11493415,{roughness:.22});function F(S,L,V,tt,it,B,st){let j=a(S,L,V,tt,it,f,72),{uv:dt,position:lt}=j.geometry.attributes;if(L===A)for(let yt=0;yt<dt.count;yt++)dt.setY(yt,ei.clamp((lt.getY(yt)-B)/(st-B),.005,.995));return j}F([[0,0],[.249,0],[.265,.002],[.285,.016],[.289,.022],[.288,.025],[.283,.026],[.28,.019],[.269,.012],[.253,.006],[0,.006]],x,0,0,0);for(let[S,L,V]of[[.285,.024,.0021],[.255,.008,.0013],[.242,.0062,7e-4],[.236,.0062,65e-5]])o(0,L,0,S,V,M,f);let G=.022,z=-.084,k=.0065,R=(S,L)=>F(S,L,G,k,z,.009,.166);R([[0,0],[.046,0],[.05,.006],[.049,.011],[.073,.022],[.09,.043],[.099,.071],[.098,.097],[.086,.12],[.065,.139],[.058,.151],[.059,.157],[.063,.16],[.056,.161],[.05,.152],[0,.15]],A),R([[0,.155],[.054,.155],[.064,.161],[.063,.166],[.046,.173],[.028,.187],[.012,.192],[.009,.199],[0,.198]],N);for(let[S,L,V]of[[.006,.049,.0017],[.158,.061,.0014],[.166,.0618,.0016],[.189,.021,.0011],[.198,.011,.0014]])o(G,k+S,z,L,V,M,f);l(G,k+.207,z,.014,.013,.014,N,f),l(G,k+.218,z,.006,.003,.006,M,f);function X(S,L,V){let tt=new un(S.map(([Tt,Ct,Dt])=>new K(Tt,Ct,Dt))),it=38,B=18,st=tt.computeFrenetFrames(it,!1),j=[],dt=[],lt=[];for(let Tt=0;Tt<=it+(V?3:0);Tt++){let Ct=Math.min(it,Tt),Dt=tt.getPointAt(Ct/it),Pt=Ct/it*(L.length-1),Rt=Math.min(Math.floor(Pt),L.length-2),Wt=ei.lerp(L[Rt],L[Rt+1],Pt-Rt);Tt>it&&(Wt-=[0,7e-4,.003,.004][Tt-it],Dt.addScaledVector(st.tangents[it],[0,.001,0,-.021][Tt-it]));for(let Ot=0;Ot<=B;Ot++){let Vt=Ot/B*2*d,Jt=Dt.clone().addScaledVector(st.normals[Ct],Math.cos(Vt)*Wt).addScaledVector(st.binormals[Ct],Math.sin(Vt)*Wt);if(j.push(Jt.x,Jt.y,Jt.z),lt.push(Ot/B,Tt/it),Ot*Tt){let ne=Tt*(B+1)+Ot;dt.push(ne-B-2,ne-B-1,ne,ne-B-2,ne,ne-1)}}}let yt=new de;if(yt.setAttribute("position",new Kt(j,3)),yt.setAttribute("uv",new Kt(lt,2)),yt.setIndex(dt),yt.computeVertexNormals(),n(yt,N,G,k,z,f),V){let Tt=tt.getPointAt(1),Ct=st.tangents[it];o(G+Tt.x,k+Tt.y,z+Tt.z,L.at(-1),.0014,M,f).quaternion.setFromUnitVectors(new K(0,0,1),Ct)}}X([[-.068,.127,0],[-.125,.149,0],[-.155,.124,0],[-.146,.083,0],[-.077,.036,0]],[.015,.0105,.0108,.0103,.014],!1),X([[.075,.064,0],[.109,.083,0],[.128,.123,0],[.146,.162,0],[.168,.171,0]],[.028,.021,.013,.011,.014],!0),c(f,G,.0069,z,.27,.25,.92);let Z=[[-.152,.019],[-.018,.148],[.149,.058]];for(let[S,L]of Z){F([[0,0],[.024,0],[.025,.002],[.024,.008],[.033,.012],[.047,.023],[.055,.038],[.061,.055],[.062,.056],[.061,.057],[.059,.057]],A,S,.0064,L,.005,.06),F([[.06,.057],[.058,.056],[.051,.039],[.044,.027],[.032,.017],[0,.012]],C,S,.0064,L);for(let[tt,it]of[[.061,.0565],[.024,.003]])o(S,.0064+it,L,tt,.001,M,f);F([[.0536,.045],[.051,.044],[0,.044]],b,S,.0064,L),o(S,.0064+.0444,L,.0524,68e-5,Q,f),c(f,S,.0064+3e-4,L,.127,.121,.86)}u(f);let q=s(64,64,S=>{let L=S.createRadialGradient(32,32,0,32,32,31);L.addColorStop(0,"#fff"),L.addColorStop(1,"#fff0"),S.fillStyle=L,S.fillRect(0,0,64,64)}),H=Array.from({length:18},()=>{let S=new Gs({map:q,color:16771010,depthWrite:!1,transparent:!0,opacity:0});return h(new Ar(S),0,0,0,f)});return function(L){H.forEach((V,tt)=>{let it=(L*.31+tt/18)%1;V.position.set(-.018+.016*Math.sin(6*it+L*1.35)*it+.009*it,.056+it*.167,.148+.011*it*Math.cos(8*it+L)),V.scale.set(.021+.068*it,.036+.071*it,1),V.material.opacity=.026*Math.sin(it*d)})}}function Hf(i,t){let{rand:e,rod:n,thread:s,mat:r,mesh:a,ball:o,combine:l}=i,c=Math.PI,{cos:h,sin:u}=Math,d=r(5650209),f=r(6509352);for(let M of[-.64,-1.28])n([-.92,2.38,M],[3.6,2.38,M],.024,d,t);for(let M=-.82;M<3.6;M+=.6)n([M,2.36,.1],[M,2.36,-1.38],.021,d,t);let m=[],v=[],g=[],p=[],y=r(3943513,{roughness:.43});for(let M of[.139,2.26]){s(Array.from({length:42},(x,b)=>[M+.114*u(b*.36),b*.057,.058+.094*h(b*.36)]),.024,d,t);for(let x of[-1,1])for(let b=0;b<3;b++){let Q=M,F=-b*.73-.17,G=[];for(let z=0;z<20;z++){let k=z/20,R=M+x*1.52*k,X=2.321+.048*u(z*.73)-.12*u(c*k),Z=F-.33*k+.088*u(z*1.7),q=Math.max(0,1-Math.abs(R-.39*(4.1-Z))/.91);if(X+=.265*q,G.push([R,X,Z]),!(q>.56)){if(z%3===0&&e()<.187)for(let H=0;H<26;H++){let S=.043*(1-H/32);o(R+h(H*2.4)*S,X-.056-H*.006,Z+u(H*2.4)*S,.018,.021,.018,y,t)}for(let H of[-1,1]){let S=.052+.065*e(),L=e()*6.28,V=.34+e()*1.23,tt=new K(R,X,Z),it=new K(R+h(L)*S,X-S*(.36+e()),Z+u(L)*S),B=m.length/3,st=new jt([6979892,3500850,6590264,8231232,4356405][Math.floor(e()*5)]);m.push(...it.toArray()),g.push(...st.clone().multiplyScalar(1.31).toArray());let j=new _n(V,L,e()*1.62);for(let dt=0;dt<25;dt++){let lt=dt/24*2*c,yt=S*(.87+.134*h(lt*5)+.061*h(lt*11)-.35*Math.pow(Math.max(0,-h(lt)),12)),Tt=new K(yt*u(lt),-.138*yt-.011*h(lt*3),yt*h(lt)).applyEuler(j).add(it);m.push(...Tt.toArray()),g.push(...st.clone().multiplyScalar(.83+.14*h(lt*5)).toArray()),dt&&p.push(B,B+dt,B+dt+1)}}}}s(G,.007,f,t)}}let N=new de;N.setIndex(p),N.setAttribute("position",new Kt(m,3)),N.setAttribute("color",new Kt(g,3)),N.computeVertexNormals();let A={value:0},C=new xi({vertexColors:!0,side:Ae,roughness:.81});return C.onBeforeCompile=M=>{M.uniforms.vineTime=A,M.vertexShader=`uniform float vineTime;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=sin(vineTime*.83+position.x*2.+position.z);transformed.x+=.014*wave;transformed.y+=.008*sin(vineTime*1.3+position.x*2.7+position.z);`)},a(N,C,0,0,0,t),M=>A.value=M}async function Wf(i,t,e,n){let s=await Uf(i,t,e,n),{maps:r,rand:a,paint:o,mat:l,add:c,box:h,mesh:u,cyl:d,ring:f,ball:m,rod:v,thread:g,turned:p,smudge:y,combine:N,ivory:A,brass:C,black:M,porcelain:x}=s,{PI:b,sin:Q,cos:F}=Math,G=new Map;function z(Y,et,ut,xt,_t=t){let It=c(new Oe,Y,et,ut,_t);return xt&&G.set(It,xt),It}let k=Vf(s),R=await kf(s),X=(Y,et,ut=.26,xt=.81)=>l(Y,Gi(r,et,ut,xt)),Z=X(11436127,"kuri"),q=X(8805187,"sugi"),H=X(14988161,"straight"),S=X(16773080,"tsuchi",.38,1.05),L=X(16774120,"plafond",.23,.99),V=X(13151888,"tsuchi",.42,1.1),tt=X(4489659,"straight",.35,.76),it=X(4546672,"sugi"),B=(Y,et,ut,xt,_t,It,zt,ce,he=.004)=>hh(h(et,ut,xt,_t,It,zt,ce,he,Y),_t,It,zt,1.62,.49,It>Math.max(_t,zt),a(),a()),st=(Y,et,ut,xt,_t,It,zt,ce=L,he=.019)=>hh(h(et,ut,xt,_t,It,zt,ce,he,Y),_t,It,zt,1.26,1.26,!1,a(),a()),j=z(0,0,0),dt=[13544079,14926248,14726549,13477263,13873308,13281419].map(Y=>X(Y,"enamel",.2,.68));h(0,-.091,2.4,8,.13,4.86,S,0,j);for(let Y=-9;Y<9;Y++)for(let et=0;et<11;et++){let ut=h((Y+.5)*.436,-.025+a()*.0015,(et+.5)*.436,.433,.049,.433,dt[Math.floor(a()*6)],.004,j);ut.rotation.y=Math.floor(a()*4)*b/2}for(let Y=-9;Y<9;Y++)B(j,(Y+.5)*.436,-.082,-.036,.434,.132,.066,Z);let lt=z(.158,0,.2);lt.rotation.y=-.408,st(lt,-1.82,1.23,1.96,.21,2.62,4.39,L,.024),st(lt,-.85,.313,-.06,1.78,.76,.17,L,.045),st(lt,-.006,.316,-.035,.13,.71,.177,L,.034),B(lt,-.85,.166,1.69,1.7,.247,3.38,Z,.008);for(let Y=0;Y<3;Y++){B(lt,.003,.164,.575+Y*1.1,.035,.16,1.028,q);for(let et of[.088,.242])B(lt,.024,et,.575+Y*1.1,.025,.014,1.031,Z);for(let et of[-.47,.47])m(.025,.16,.575+Y*1.1+et,.005,.009,.009,C,lt)}for(let Y of[.056,.273,.295])B(lt,.01,Y,1.694,.063,.029,3.395,Y===.273?H:q);let yt=l(8732718,{roughness:.97}),Tt=l(12288849);function Ct(Y,et,ut,xt,_t,It,zt,ce,he,ue=.055){let ee=h(et,ut,xt,_t,It,zt,ce,Math.min(.075,Math.min(_t,It,zt)*.38),Y),se=ee.geometry,ve=se.attributes.position,be=se.attributes,we=new dn(_t,It,zt,26,It<.15?6:20,zt>.4?22:8),Pe=we.attributes.position,ke=new K(_t/2,It/2,zt/2),Qe=Math.min(.058,_t*.18,It*.35,zt*.35);for(let Fe=0;Fe<Pe.count;Fe++){let Nn=new K().fromBufferAttribute(Pe,Fe),fn=Nn.clone().clamp(ke.clone().multiplyScalar(-1).addScalar(Qe),ke.clone().addScalar(-Qe)),Ci=Nn.clone().sub(fn).normalize(),Un=Nn.x*2/_t,Yn=Nn.y*2/It,Ve=Nn.z*2/zt,ds=.0034*Q(27*Un+3*Yn)*Math.pow(Math.abs(Un),3)+.0027*Q(15*Yn+6*Ve),ps=ue*(Math.abs(Ci.z)*(1-Un*Un)*(1-Yn*Yn)+Math.abs(Ci.y)*(1-Un*Un)*(1-Ve*Ve));fn.addScaledVector(Ci,Qe+ps+ds),Pe.setXYZ(Fe,fn.x,fn.y,fn.z)}return we.computeVertexNormals(),ee.geometry.dispose(),ee.geometry=we,ee.rotation.set(...he),ee}let Pt=Ct(lt,-.85,.342,1.68,1.67,.089,3.31,k.rug,[0,0,0],.006).geometry.attributes.uv;for(let Y=0;Y<Pt.count;Y++)Pt.setXY(Y,Pt.getY(Y),1-Pt.getX(Y));for(let Y of[.63,1.85,2.85])y(lt,-.83,.394,Y,2.4,.74,.15);function Rt(Y,et,ut,xt,_t,It,zt,ce){let he=z(Y,et,ut,null,lt);he.rotation.y=ce;let ue=Ct(he,0,0,0,xt,_t,It,zt,[-.21,0,.035],.059),ee=[];for(let se=0;se<72;se++){let ve=se*b/36,be=we=>Math.sign(we)*Math.pow(Math.abs(we),.28);ee.push([xt*.504*be(F(ve)),_t*.504*be(Q(ve)),0])}g(ee,.004,Tt,ue,!0),y(lt,Y,.396,ut,xt*1.58,It*2.7,.84)}Rt(-1.39,.589,.77,.57,.415,.19,k.suzani,1.18),Rt(-1.2,.56,.196,.5,.36,.175,k.ikat,.18),Rt(-.43,.454,.43,.59,.133,.45,k.suzani,-.24);let Wt=Ct(lt,-.77,.462,1.29,.57,.132,.49,k.ikat,[.018,-.22,.025],.025);y(lt,-.76,.398,1.29,1.06,1.01,.85);let Ot=d(-1.47,.548,1.702,.157,.157,.96,k.bolster,lt);Ot.rotation.x=b/2;for(let Y of[1.223,2.181])m(-1.47,.55,Y,.15,.15,.03,yt,lt),f(-1.47,.55,Y,.154,.006,Tt,lt).rotation.x=0;let Vt=u(new qe(1.05,1.246,58,50),k.wall,-1.674,1.26,1.13,lt);Vt.rotation.y=b/2;let Jt=Vt.geometry.attributes.position;for(let Y=0;Y<Jt.count;Y++){let et=Jt.getX(Y),ut=Jt.getY(Y);Jt.setZ(Y,.014*Q(22*et+ut)+.008*Q(41*et-2*ut)+.027*ut*ut),Jt.setY(Y,ut+.067*et*et)}Vt.geometry.computeVertexNormals();for(let Y=0;Y<68;Y++){let et=Y/67-.5;v([-1.65,.646+et*et*.067,1.13+et],[-1.645,.59+a()*.019+et*et*.067,1.13+et],.0035,Tt,lt)}B(lt,-1.66,1.92,1.13,.027,.037,1.19,q);let ne=z(-.47,.404,1.87,"tea",lt),te=Gf(s,ne);y(lt,-.47,.399,1.87,.96,.93,.92),y(lt,.024,.004,1.55,.64,4,.93);for(let Y=-2;Y<22;Y++)B(j,0,2.563,Y*.24,7,.068,.24,Z);for(let Y=-4;Y<=4;Y++)B(j,Y*.802,2.474,2.22,.115,.149,5.3,q);for(let Y of[.02,2.64,4.56])B(j,0,2.414,Y,7,.192,.168,Z);for(let Y of[.139,2.26,-1.46]){B(j,Y,1.169,.063,.135,2.38,.142,q,.009);for(let et of[.15,.21,2.08,2.16,2.226])B(j,Y,et,.063,.171,.035,.178,Z);st(j,Y,.084,.063,.201,.18,.194,S),y(j,Y,.004,.099,.65,.6)}st(j,2.79,.28,.08,1.25,.65,.25),st(j,3.35,1.28,4.1,.2,2.68,1.53),st(j,-.2,1.28,4.91,7.36,2.64,.18);for(let Y of[-2.42,-.75,.92,2.59]){B(j,Y,1.04,4.787,1.49,2.08,.08,tt);for(let et of[-.685,0,.685])B(j,Y+et,1.06,4.73,.085,2.1,.05,q);for(let et of[.12,.76,1.92])B(j,Y,et,4.73,1.46,.079,.049,Z)}let re=new En({color:new jt(.55,1.35,2.1)}),ie=[];for(let Y of[-1,1]){let et=4.8+1.01*Y,ut=z(et,0,-8.445,"tv");ie.push(ut);for(let xt=0;xt<9;xt++)B(ut,-Y*(.139+.101*xt),1,-.002,.099,1.92,.066,tt);for(let xt of[.16,1,1.876])B(ut,-Y*.54,xt,.05,.916,.073,.052,it);for(let xt of[.128,.952])B(ut,-Y*xt,1,.05,.066,1.94,.054,it);B(ut,-Y*1.004,.62,.006,.012,1.16,.038,re),f(-Y*.813,.976,.097,.052,.009,C,ut).rotation.x=0,N(ut)}B(j,4.8,2.041,-8.45,2.145,.128,.3,it),st(j,4.2,.56,-13.1,18,1.31,.45,V),h(4.5,-.145,-11.45,16,.14,6.12,S,0,j),Rf(s,j),Pf(s);for(let Y of[.36,1.07])for(let et of[2.41,3.13])B(j,et,.257,Y,.067,.52,.067,Z);for(let Y=0;Y<5;Y++)B(j,2.827,.513,.389+.158*Y,.994,.052,.154,Z);for(let Y of[.345,1.065])B(j,2.812,.446,Y,.92,.119,.039,q);let pe=X(3767682,"celadon",.09,.34);p([[0,0],[.09,0],[.116,.02],[.162,.134],[.159,.205],[.137,.275],[.067,.328],[.057,.423],[.084,.443],[.085,.459],[.072,.455],[.054,.375]],pe,2.663,.542,.544,j),g([[2.71,.935,.544],[2.823,.959,.544],[2.878,.85,.544],[2.798,.757,.544]],.018,pe,j),f(2.663,.981,.544,.078,.007,C,j),y(j,2.663,.542,.544,.55,.44,.7);let I=l(14381861,{roughness:.72});p([[0,0],[.094,.008],[.16,.061],[.165,.079],[.151,.079],[.086,.026],[0,.016]],x,2.59,.541,.95,j);for(let Y=0;Y<8;Y++){let et=2.59+F(Y*2.39)*.087,ut=.95+.078*Q(Y*2.39);m(et,.602+(Y>5?.067:0),ut,.041,.039,.037,I,j)}for(let Y of[3.95]){B(j,3.2,1.456,Y,.095,1.37,.96,Z);for(let et of[-.213,.213])B(j,3.142,1.456,Y+et,.045,1.193,.385,tt);for(let et of[1.1,1.48,1.88])B(j,3.09,et,Y,.04,.034,.84,it)}let bt=Hf(s,j);If(s,j,lt,L,V,dt,Z,C,tt),N(lt),N(j);let Mt=z(-.743,1.765,1.262,"lamp"),wt=l(16768928,{map:r.washi,side:Ae,roughness:.81,emissive:16767628,emissiveMap:r.washi}),ct=l(11496240,{emissive:11489824});g([[0,.77,0],[0,.487,0],[0,.168,0]],.004,M,Mt),d(0,.15,0,.041,.046,.054,C,Mt);let Lt=[[.052,.137],[.081,.119],[.118,.077],[.149,.019],[.167,-.047],[.174,-.103]];p(Lt,wt,0,0,0,Mt);for(let Y=0;Y<14;Y++){let et=Y*b/7;g(Lt.map(([ut,xt])=>[(ut+.002)*F(et),xt,(ut+.002)*Q(et)]),.0025,ct,Mt)}for(let[Y,et]of[Lt[0],Lt.at(-1)])f(0,et,0,Y,.005,C,Mt);let Et=l(16764531,{emissive:16763766});m(0,-.046,0,.048,.057,.048,Et,Mt),Mt.traverse(Y=>Y.castShadow=!1),N(Mt);let At=Ff(r,s.illumination);At.group.position.set(.69,.007,.714),At.group.scale.setScalar(1.43),t.add(At.group),y(t,.81,.007,.772,1.17,.54,.91),y(t,.676,.009,.802,.58,.4,.7),c(new jn(7707391,7.6,6.8),4.47,2.56,-6.27),c(new jn(16772557,2.1,3.4),.6,.96,1.81),c(new jn(16761484,.12,3.8),2.46,1.52,1.36);let E=c(new Hr(8895231,1.6),2.8,4.8,-7.2);E.shadow.radius=3.1,E.castShadow=!0,Object.assign(E.shadow.camera,{left:-7,right:7,bottom:-4.6,top:5.7,near:.1,far:23}),E.shadow.camera.updateProjectionMatrix(),E.shadow.mapSize.set(2048,2048),E.shadow.normalBias=.006,E.shadow.bias=-2e-4;let _=c(new jn(16763786,1,2.4),-.69,1.02,.54),W=c(new Gr(16764559,3.4,4,1.11,.82,2),-.743,1.67,1.262);W.target=c(new Le,-.81,.42,1.11),W.castShadow=!0,W.shadow.mapSize.set(1024,1024),W.shadow.bias=-28e-5,W.shadow.normalBias=.005;let ot=c(new jn(16755297,1.1,3.9),-.75,1.53,1.26);c(new kr(7506670,5522282,.48),0,1,0),c(new jn(9628159,4.44,4.05),1.24,1.52,-.65);let at=new Float32Array(2800*3);for(let Y=0;Y<at.length;Y+=6)at[Y]=a()*10-3,at[Y+1]=a()*5,at[Y+2]=-a()*7;let P=new de,U=new We(at,3);P.setAttribute("position",U);let D=new Er(P,new Hs({transparent:!0,opacity:.08,color:10406388,depthWrite:!1}));t.add(D);let O=o(2,2,Y=>{Y.fillStyle="#808080",Y.fillRect(0,0,2,2)}),rt=Bf(i,t,e,a,O,null,O),T=new Wr,$=[];for(let Y of[j,lt,Mt,...ie])Y.traverse(et=>{et.isMesh&&!et.material.transparent&&$.push(et)});i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let J=0,pt=0,ht=1,ft=0,St=0;return{pick(Y,et,ut){T.setFromCamera(new Ft(Y*2-1,1-et*2),e);let xt=T.intersectObjects($,!1)[0],_t=2*Math.tan(e.fov*b/360)/Math.max(1,i.domElement.clientHeight);if(At.touch(T.ray,_t*(ut?1:.35),xt?.distance??1/0))return{key:"cat"};for(let It=xt?.object;It;It=It.parent)if(G.has(It))return{key:G.get(It)}},pet(){pt=1},draw(Y,et){et.still||(J+=Y),ht+=(+et.lamp-ht)*(1-Math.exp(-Y*3.4)),ft+=(et.rain/3-ft)*(1-Math.exp(-Y*1.67)),re.color.setRGB(.55,1.35,2.1).multiplyScalar(Math.exp(-St*32)*(1-.68*ft));let ut=St;if(St+=(+et.tv-St)*(1-Math.exp(-Y*1.8)),ie[0].rotation.y=-St*1.23,ie[1].rotation.y=St*1.23,Math.abs(ut-St)>.001&&(i.shadowMap.needsUpdate=!0),E.intensity=1.6-.81*ft,_.intensity=ht*.82,W.intensity=ht*6.66,ot.intensity=ht*.27,wt.emissiveIntensity=ht*4.6,Et.emissiveIntensity=ht*6.4,ct.emissiveIntensity=ht*.98,s.illumination.set(ht,1-ft*.51),te?.(J),bt(J,ft),R.update(J,Y,ft,et.still,ht),D.visible=ft>.018,D.visible){D.material.opacity=ft*.14;for(let xt=0;xt<at.length;xt+=6){let _t=(at[xt+1]-Y*(et.still?0:4.7)+5)%5;at[xt+1]=_t,at[xt+3]=at[xt]+.012,at[xt+4]=_t+.125,at[xt+5]=at[xt+2]}U.needsUpdate=!0}At.update(J,Y,pt,et.sleep,et.still),pt=Math.max(0,pt-Y*.25),rt(J,ht,ft,pt,et.fx,!1,St)}}}function Xf(i,t,e){let n,s,r,a,o,l=0,c=0,h,u=!1,d,f=new Map,m=new Map,v=new Map;function g(F,G=0){let z=n.createGain();return z.gain.value=G,z.connect(F),z}function p(F,G,z=.14){let k=n.currentTime,R=F.gain;if(R.cancelAndHoldAtTime)R.cancelAndHoldAtTime(k);else{let X=R.value;R.cancelScheduledValues(k),R.setValueAtTime(X,k)}R.linearRampToValueAtTime(G,k+z)}function y(F,G){if(l=F,c=G,!s)return;let z=s.gain,k=n.currentTime,R=(F-Date.now())/1e3;if(z.cancelAndHoldAtTime)z.cancelAndHoldAtTime(k);else{let q=z.value;z.cancelScheduledValues(k),z.setValueAtTime(q,k)}if(!F){z.linearRampToValueAtTime(1,k+1.6);return}if(R<=0){z.setValueAtTime(0,k);return}let X=Math.min(1.25,R*.05),Z=Math.max(0,R-G/1e3);z.linearRampToValueAtTime(Math.min(1,(R-X)*1e3/G),k+X),Z>X&&z.setValueAtTime(1,k+Z),z.linearRampToValueAtTime(0,k+R)}function N(){if(!n){n=new AudioContext({latencyHint:"playback",sampleRate:32e3});let F=n.createDynamicsCompressor();F.threshold.value=-12,F.knee.value=6,F.ratio.value=5,F.attack.value=.012,F.release.value=.64,F.connect(n.destination),s=g(F,1),r=g(s),a=g(s);let G=n.createBiquadFilter();G.type="lowpass",G.frequency.value=2650,G.Q.value=-.1,G.connect(r),o=g(G);let z=n.createBuffer(1,n.sampleRate*3,n.sampleRate),k=z.getChannelData(0);for(let X=0;X<k.length;X++)k[X]=Math.random()-.5;let R=n.createBufferSource();R.buffer=z,R.loop=!0,R.connect(o),R.start(),y(l,c)}n.state!=="running"&&n.resume().catch(()=>e("device"))}async function A(F,G,z){let k=F==="purr"?.65:1.75,R=f.get(F);if(R&&G){R.level=G,R.gain&&p(R.gain,G,.75);return}if(!G){if(!R)return;if(f.delete(F),R.node){let Z=n.currentTime;v.set(F,(Z-R.began)%R.node.buffer.duration),p(R.gain,0,k),R.node.stop(Z+k+.01),R.node.onended=()=>{R.node.disconnect(),R.gain.disconnect()}}return}let X={level:G};f.set(F,X);try{if(!m.has(F)){let S=fetch(i("room/"+F+".mp3")).then(L=>L.arrayBuffer()).then(L=>n.decodeAudioData(L));m.set(F,S)}let Z=await m.get(F);if(F!=="music"&&!Z.faded){let S=Math.floor(Z.sampleRate*.012);for(let L=0;L<Z.numberOfChannels;L++){let V=Z.getChannelData(L);for(let tt=0;tt<S;tt++){let it=.5-.5*Math.cos(Math.PI*tt/S);V[tt]*=it,V[V.length-tt-1]*=it}}Z.faded=!0}if(f.get(F)!==X)return;let q=n.createBufferSource();q.buffer=Z,q.loop=!0,X.gain=g(z),q.connect(X.gain),X.node=q;let H=v.get(F)||0;X.began=n.currentTime-H,q.start(0,H),p(X.gain,X.level,k)}catch{m.delete(F),f.get(F)===X&&(f.delete(F),e(F))}}function C(){n&&(p(r,t.sound?t.ambience*.007:0,.32),p(a,t.music?t.volume*.0075:0,.55))}function M(){if(n){C(),clearTimeout(d),!t.sound&&!t.music&&(d=setTimeout(()=>{!t.sound&&!t.music&&n.state==="running"&&n.suspend().catch(()=>{})},2150)),A("music",t.music?1:0,a),A("night1",t.sound?t.rain?.13:.32:0,r),A("purr",t.sound&&u?.96:0,r);for(let F=1;F<=3;F++)A("rain"+F,t.sound&&F===t.rain?[0,.86,1.51,1.22][F]:0,r);A("frogs",t.sound?t.tv?.063:.21:0,r)}}function x(F,G,z,k){if(!n||!t.sound)return;let R=g(r),X=n.createOscillator(),Z=n.currentTime;X.frequency.setValueAtTime(F,Z),X.frequency.exponentialRampToValueAtTime(G,Z+z),R.gain.setValueAtTime(1e-5,Z),R.gain.linearRampToValueAtTime(k,Z+.011),R.gain.exponentialRampToValueAtTime(1e-5,Z+z),X.connect(R),X.start(),X.stop(Z+z+.01),X.onended=()=>{R.disconnect(),X.disconnect()}}let b=-10;async function Q(){if(!(!t.sound||n.currentTime-b<.83)){b=n.currentTime;try{m.has("chime")||m.set("chime",fetch(i("room/chime.mp3")).then(k=>k.arrayBuffer()).then(k=>n.decodeAudioData(k)));let F=await m.get("chime");if(!t.sound)return;let G=n.createBufferSource(),z=g(r,.24);G.buffer=F,G.connect(z),G.onended=()=>{G.disconnect(),z.disconnect()},G.start()}catch{m.delete("chime"),x(1216,1215,.76,.024)}}}return{init:N,sync:M,levels:C,schedule:y,chime:Q,pet(){t.sound&&(u||(u=!0,M()),clearTimeout(h),h=setTimeout(()=>{u=!1,M()},4300))},plop(){x(309,805,.28,.046),x(215,370,.25,.034)},click(){x(845,477,.038,.019),x(285,115,.084,.043)},finish(){clearTimeout(h),u=!1,l=0,c=0,n&&(s.gain.cancelScheduledValues(n.currentTime),s.gain.setValueAtTime(0,n.currentTime),M(),v.clear())},wake(){y(l,c)}}}var Gt=i=>document.querySelector(i),Dn=i=>Array.from(document.querySelectorAll(i)),Cl=window.localAsset||(i=>i),Ln=Gt("#world"),Rl=ei.clamp,Si=parent!==window&&new URLSearchParams(location.search).get("preview")==="1",tr=0,uh=0,$f=Si?0:performance.now()+6200,fh=!1;function jf(){$f=performance.now()+6200}if(Si)addEventListener("message",i=>{i.origin!==location.origin||i.source!==parent||(i.data==="tn:pause"&&(fh=!0,Ul()),i.data==="tn:resume"&&(fh=!1,bn()))});else for(let i of["pointermove","pointerdown","wheel","keydown"])addEventListener(i,jf,{passive:!0,capture:!0});var ra=matchMedia("(pointer:coarse)"),ir=matchMedia("(prefers-reduced-motion: reduce)"),er={};try{er=JSON.parse(localStorage.getItem("supa01"))||{}}catch{}var Ht={brightness:92,ambience:39,volume:44,still:ir.matches,savePower:!1,keepPanel:!1,fx:1},Qf=Object.keys(Ht);for(let i of Qf)typeof er[i]==typeof Ht[i]&&(i==="fx"&&![0,.57,1].includes(er[i])||(Ht[i]=typeof er[i]=="number"?Rl(er[i],i==="brightness"?10:0,100):er[i]));Object.assign(Ht,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function xh(){try{localStorage.setItem("supa01",JSON.stringify(Object.fromEntries(Qf.map(i=>[i,Ht[i]]))))}catch{}}function aa(i,t){i.querySelector("svg")||i.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),i.querySelector("use").setAttribute("href","#i-"+t)}Dn("[data-i]").forEach(i=>aa(i,i.dataset.i));var Ti=document.body,ua=document.createElement("div");ua.id="dimmer";Ti.appendChild(ua);ra.matches&&(Gt("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0430\u0431\u0430\u0436\u0443\u0440\u0430, \u043A\u043E\u0442\u0430, \u043F\u043E\u0434\u043D\u043E\u0441\u0430 \u0438\u043B\u0438 \u0432\u043E\u0440\u043E\u0442.");var qf,pn=!1,Tl=!1,Yf,dh=!1,_h=!1,mn=null,Ai=new Set,wl=-50,ri=()=>Gt("dialog[open]");function Wi(i,t=2500){clearTimeout(Yf);let e=Gt("#notice");e.textContent=i,e.style.opacity=1,Yf=setTimeout(()=>{e.style.opacity=0},t)}function Ei(i=6800){clearTimeout(qf),Ti.classList.remove("idle"),!Ht.keepPanel&&(qf=setTimeout(()=>{!ri()&&!mn&&!Gt("button:focus-visible")&&!pn&&(Ti.classList.add("idle"),Gt("#tip").hidden=!0)},i))}function Pl(i){if(i==="gallery")for(let t of document.querySelectorAll(".views img[data-src]"))t.src=t.dataset.src,delete t.dataset.src;pn||ri()||(mn=null,Ai.clear(),Gt("#tip").hidden=!0,Gt("#"+i).showModal(),Ei())}Dn("dialog").forEach(i=>{i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-close]"))&&i.close()}),i.addEventListener("close",()=>{Ei(),i.id==="air"&&clearInterval(id)})});Gt("#adjust").onclick=()=>Pl("mix");Gt("#views").onclick=()=>Pl("gallery");Gt("#full").hidden=!document.fullscreenEnabled;Gt("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Wi("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;aa(Gt("#full"),i?"small":"full"),Gt("#full").ariaLabel=i?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});Ht.flowers=!0;var qn=Xf(Cl,Ht,i=>{(i==="music"||i==="device")&&(Ht.music=!1),i!=="music"&&(Ht.sound=!1),Il(),qn.sync(),Wi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),td=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function Il(){for(let i of["lamp","tv","rain","sound","music"])Gt("#"+i).setAttribute("aria-pressed",!!Ht[i]);Gt("#rain").dataset.level=Ht.rain,Gt("#rain").ariaLabel=td[Ht.rain],aa(Gt("#sound"),Ht.sound?"audio":"quiet");for(let i of Dn("[data-bus]")){let t=i.dataset.bus;aa(i,t==="music"?Ht.music?"stop":"play":Ht.sound?"audio":"quiet"),i.setAttribute("aria-pressed",Ht[t])}Gt("#sound").ariaLabel=Ht.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",Gt("#record").textContent=Ht.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",aa(Gt(".disc"),Ht.music?"stop":"play"),Gt("#music").ariaLabel="\u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u043A\u0430\u0442\u0430 \xB7 "+(Ht.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function vh(i){if(!pn){if(i==="rain"?(Ht.rain=(Ht.rain+1)%4,Wi(td[Ht.rain])):Ht[i]=!Ht[i],i==="music"||i==="sound"){if(Ht[i])try{qn.init()}catch{Ht[i]=!1,Wi("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}i==="sound"&&Wi(Ht.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(i==="lamp"||i==="tv")&&qn.click(),Il(),qn.sync(),bn()}}for(let i of["lamp","tv","sound","rain","music"])Gt("#"+i).onclick=()=>vh(i);Dn("[data-bus]").forEach(i=>i.onclick=()=>vh(i.dataset.bus));Il();function fa(){Gt("#shade").style.opacity=1-Ht.brightness/100,Ti.style.setProperty("--ui-bright",Math.min(1,.54+Ht.brightness/174)),Ti.classList.toggle("still",Ht.still),Gt("#keepPanel").checked=Ht.keepPanel,Gt("#still").checked=Ht.still,Gt("#savePower").checked=Ht.savePower;for(let i of Dn("[data-fx]"))i.setAttribute("aria-pressed",Number(i.dataset.fx)===Ht.fx)}for(let i of Dn(".levels input")){i.value=Ht[i.id];let t=i.nextElementSibling;t.value=i.value+"%",i.oninput=()=>{Ht[i.id]=+i.value,t.value=i.value+"%",fa(),qn.levels(),xh()}}for(let i of Dn("[data-fx]"))i.onclick=()=>{Ht.fx=Number(i.dataset.fx),fa(),xh(),bn()};for(let i of["still","savePower","keepPanel"])Gt("#"+i).onchange=t=>{Ht[i]=t.target.checked,fa(),xh(),Ei(),i==="savePower"&&Mh(),bn()};ir.addEventListener("change",()=>{Ht.still=ir.matches,fa(),bn()});fa();var wi=0,ca=0,ed=0,nd=0,id=0;function sd(){ri()?.close(),pn=!0,Ai.clear(),mn=null,Gt("#tip").hidden=!0,Gt("#wake").hidden=!1,Gt("#wake").focus({preventScroll:!0}),Gt("#stage").inert=!0,Dn(".chrome").forEach(i=>i.inert=!0),Ul()}function rd(){pn&&(pn=!1,Gt("#wake").hidden=!0,Gt("#stage").inert=!1,Dn(".chrome").forEach(i=>i.inert=!1),Tl&&(Tl=!1,qn.wake(),Ht.sleep=0,ua.style.opacity=0),Ei(),bn())}Gt("#dark").onclick=sd;Gt("#wake").onclick=rd;function sr(){let i=wi-Date.now(),t=wi>0;if(t&&i<=0){ad();return}let e=Math.max(0,Math.ceil(i/1e3)),n=Math.floor(e/60)+":"+String(e%60).padStart(2,"0");Gt("#timer span").textContent=t?n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",Gt("#timer").ariaLabel=t?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",Gt("#timer").classList.toggle("selected",t),Gt("#timeinfo").textContent=t?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",Gt("#cancel").hidden=!t,Gt("#choose button").textContent=t?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",Ht.sleep=t?Rl(1-i/ca,0,1):0,Tl||(ua.style.opacity=Ht.sleep),ri()&&(ri().style.opacity=1-Ht.sleep*.78)}function yh(){clearTimeout(ed),clearInterval(nd),wi=ca=0;for(let i of Dn("dialog"))i.style.opacity=""}function ad(){wi&&(yh(),Tl=!0,Ht.music=Ht.sound=!1,qn.finish(),Il(),ua.style.opacity=1,sd(),sr())}function od(i){yh();let t=Math.round(i*6e4);wi=Date.now()+t,ca=Math.min(6e4,t*.65),qn.schedule(wi,ca),ed=setTimeout(ad,t),nd=setInterval(sr,500),sr(),Gt("#timing").close(),Wi("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+i+" \u043C\u0438\u043D")}Gt("#timer").onclick=()=>{sr(),Pl("timing")};for(let i of Dn("#minutes button"))i.ariaLabel=i.textContent+" \u043C\u0438\u043D\u0443\u0442",i.onclick=()=>{Gt("#amount").value=i.textContent,od(+i.textContent)};Gt("#choose").onsubmit=i=>{i.preventDefault(),od(+Gt("#amount").value)};Gt("#cancel").onclick=()=>{yh(),sr(),qn.schedule(0,0),Gt("#timing").close(),Wi("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};Gt("#breath").onclick=()=>{Pl("air");let i=performance.now(),t="",e=()=>{let n=(performance.now()-i)/1e3%10,s=n<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";s!==t&&(t=s,Gt("#phase").textContent=s);let r=n<4?n/4:(10-n)/6;Gt("#halo").style.transform="scale("+(Ht.still?.82:.61+.37*(.5-.5*Math.cos(r*Math.PI)))+")"};e(),id=setInterval(e,50)};var oa,ai,Zf,In,yi=0,nr=0,ld=0,Hi=0,bi=0,Ll=0,ph=44,Jf,ha=1;function s_(i){let[t,e,n,s,r,a,o]=us[i];return ha<1&&([e,n,s,r,a,o]=ch[i]),[e,n,s,r,a,o]}var Dl=!0;function r_(){let i=document.getElementById("tilt3"),t=document.getElementById("still"),e={apply(){},reset(){},active:!1};if(Si||!navigator.maxTouchPoints||!window.isSecureContext)return e;let n=window.DeviceMotionEvent||window.DeviceOrientationEvent;if(!n)return e;let s=i.parentElement,r=document.getElementById("tiltHint");s.parentElement.hidden=!1;let a={ru:["\u041D\u0430\u043A\u043B\u043E\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u0414\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u043F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],uk:["\u041D\u0430\u0445\u0438\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u041F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u0445\u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043A\u0430\u043C\u0435\u0440\u0443.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],en:["Phone tilt","Tilt your phone gently to look around.","Sensor unavailable. Swipe to look around."],es:["Inclinaci\xF3n del m\xF3vil","Inclina el m\xF3vil para mirar alrededor.","Sensor no disponible. Desliza el dedo."],pt:["Inclina\xE7\xE3o do celular","Incline o celular para olhar ao redor.","Sensor indispon\xEDvel. Deslize o dedo."],de:["Handy neigen","Neige das Handy, um dich umzusehen.","Sensor nicht verf\xFCgbar. Wische stattdessen."],fr:["Inclinaison du t\xE9l\xE9phone","Incline le t\xE9l\xE9phone pour regarder autour de toi.","Capteur indisponible. Glisse le doigt."],ja:["\u7AEF\u672B\u306E\u50BE\u304D","\u30B9\u30DE\u30DB\u3092\u3086\u3063\u304F\u308A\u50BE\u3051\u3066\u898B\u56DE\u305B\u307E\u3059\u3002","\u30BB\u30F3\u30B5\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],ko:["\uD734\uB300\uD3F0 \uAE30\uC6B8\uC774\uAE30","\uD734\uB300\uD3F0\uC744 \uCC9C\uCC9C\uD788 \uAE30\uC6B8\uC5EC \uB458\uB7EC\uBCF4\uC138\uC694.","\uC13C\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uC4F8\uC5B4\uBCF4\uC138\uC694."],zh:["\u503E\u659C\u624B\u673A","\u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5373\u53EF\u73AF\u987E\u56DB\u5468\u3002","\u4F20\u611F\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6ED1\u52A8\u5C4F\u5E55\u3002"]},o=new URLSearchParams(location.search).get("lang")||document.documentElement.lang,l=a[o]||a.en;s.querySelector("label").textContent=l[0],r.textContent=l[1];let c=null,h=0,u=0,d=0,f=0,m,v=0,g=0,p,y=!1,N=Math.PI/180;function A(){c=null,h=u=0}function C(b=!1){g++,y=i.checked=!1,clearTimeout(p),A(),removeEventListener("devicemotion",M),removeEventListener("deviceorientation",M),r.textContent=l[b?2:1],d=f=0}function M(b){if(!y||document.hidden||pn||Ht.still||Ht.sleep)return;let Q,F,G;if(b.type==="devicemotion"){let H=b.accelerationIncludingGravity;if(!H||![H.x,H.y,H.z].every(Number.isFinite))return;let S=/Android/i.test(navigator.userAgent)?-1:1;Q=H.x*S,F=H.y*S,G=H.z*S}else{if(!Number.isFinite(b.beta)||!Number.isFinite(b.gamma))return;let H=b.beta*N,S=b.gamma*N;Q=Math.sin(S)*Math.cos(H),F=-Math.sin(H),G=-Math.cos(S)*Math.cos(H)}let z=Math.hypot(Q,F,G);if(z<.7||z>13)return;clearTimeout(p);let k=(screen.orientation?.angle??window.orientation??0)*N,R=(Q*Math.cos(k)-F*Math.sin(k))/z,X=(Q*Math.sin(k)+F*Math.cos(k))/z,Z=performance.now();(!c||m!==k||Z-v>1250)&&(c=[R,X,G/z],m=k),v=Z;let q=H=>Math.sign(H)*Math.max(0,Math.abs(H)-.019);h=-.25*Math.tanh(2.3*q(R-c[0])),u=.16*Math.tanh(2.5*q((X-c[1])*c[2]-(G/z-c[2])*c[1]))}i.onchange=async()=>{if(!i.checked)return C();let b=++g;try{if(typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted"){b===g&&C(!0);return}if(b!==g||Ht.still)return;y=!0,A(),r.textContent=l[1],addEventListener(window.DeviceMotionEvent?"devicemotion":"deviceorientation",M,{passive:!0}),p=setTimeout(()=>{!document.hidden&&!c&&C(!0)},5e3)}catch{b===g&&C(!0)}};function x(){i.disabled=Ht.still,Ht.still&&C(),s.style.opacity=Ht.still?".55":"1"}return x(),t.addEventListener("change",()=>queueMicrotask(x)),ir.addEventListener("change",()=>queueMicrotask(x)),addEventListener("pagehide",()=>C()),document.addEventListener("visibilitychange",A),{reset:A,get active(){return y},apply(b,Q){if(!y)return;if(Ht.still||Ht.sleep){C();return}if(mn||ri())return;let F=1-Math.exp(-Q*5.2);d+=(h-d)*F,f+=(u-f)*F,b.rotation.y+=d,b.rotation.x+=f}}}var mh=r_();function Al(i){mh.reset(),tr=0,Si||jf(),yi=i,Dl=!0,[nr,ld,Hi,bi,Ll,ph]=s_(i);for(let[t,e]of Dn(".views button").entries())e.setAttribute("aria-current",+e.dataset.view===i);In&&(In.fov=cd(),In.updateProjectionMatrix()),bn()}function cd(){if(ha<1)return ph;let i=Math.max(1,Math.min(1.33,1.67/ha));return ei.radToDeg(2*Math.atan(Math.tan(ei.degToRad(ph/2))*i))}function fs(i){if(!(!ai||!us[i])){if(Ai.clear(),mn=null,Gt("#tip").hidden=!0,ri()?.close(),clearTimeout(Jf),Ht.still){Al(i),Gt("#curtain").style.opacity=0;return}Gt("#curtain").style.opacity=1,Jf=setTimeout(()=>{Al(i),requestAnimationFrame(()=>requestAnimationFrame(()=>Gt("#curtain").style.opacity=0))},395)}}for(let[i,[t]]of us.entries()){let e=document.createElement("button"),n=new Image;n.alt="",n.decoding="async",n.dataset.src=Cl("room/v"+i+".jpg"),e.append(n,t),e.title=i>18?t:t+" \xB7 "+(i<10?(i+1)%10:["P","I","U","Y","K","H","J","N","L"][i-10]),e.dataset.view=i,e.onclick=()=>fs(i),Gt(".views").append(e)}function Mh(){if(ha=innerWidth/innerHeight,!oa||!In)return;Dl&&Al(yi),In.aspect=ha,In.fov=cd(),In.updateProjectionMatrix();let i=Si?96e4:Ht.savePower?89e4:ra.matches?13e5:31e5,t=Math.min(Ht.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(i/(innerWidth*innerHeight)));oa.setPixelRatio(t),oa.setSize(innerWidth,innerHeight,!1),bn()}addEventListener("resize",Mh);function hd(i,t){Dl=!1;let e=nr-Math.sin(bi)*i+Math.cos(bi)*t,n=Hi-Math.cos(bi)*i-Math.sin(bi)*t;if(yi===16||yi===18||yi>=19){Math.hypot(e-us[yi][1],n-us[yi][3])<.43&&(nr=e,Hi=n);return}let s=(r,a)=>r>-1.8&&r<3.1&&a<4.55&&a>-2.6&&(a<0||r>.23-a*.42)&&!(r>2.12&&a<.35&&a>0);s(e,Hi)&&(nr=e),(s(nr,n)||Hi<=-.88&&n>Hi)&&(Hi=n)}function El(i){return ai?.pick(i.clientX/innerWidth,i.clientY/innerHeight,i.pointerType==="touch"||i.pointerType==="pen")}var a_={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0410\u0431\u0430\u0436\u0443\u0440",tea:"\u041A \u0447\u0430\u044E",tv:"\u0412\u043E\u0440\u043E\u0442\u0430",flowers:"\u0413\u0435\u0440\u0430\u043D\u044C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435",gardenLamp:"\u0422\u0435\u043F\u043B\u0438\u0446\u0430"};function Nl(i){if(!i)return;let t=i.key;if(t==="cat"){ai.pet(),qn.pet(),bn();return}if(t==="clock"){Gt("#timer").click();return}let e={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[t];if(e!=null){fs(yi===e?0:e);return}["lamp","tv","music","blind"].includes(t)&&vh(t)}Ln.onpointerdown=i=>{if(mn||!ai||i.button!==0||pn||i.defaultPrevented)return;Gt("#tip").hidden=!0,Ln.setPointerCapture(i.pointerId);let t=El(i);mn={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:bi,pitch:Ll,hit:t,moved:!1},t?.key==="cat"&&Nl(t)};Ln.onpointermove=i=>{let t=mn;if(!t){if(i.pointerType!=="mouse"||i.timeStamp-wl<64)return;wl=i.timeStamp;let s=El(i)?.key;Ln.style.cursor=s?"pointer":"grab";let r=Gt("#tip");if(r.hidden=!s,!s)return;r.textContent=a_[s],r.style.left=Math.min(i.clientX+16,innerWidth-r.offsetWidth-12)+"px",r.style.top=Math.max(9,i.clientY-47)+"px";return}if(i.pointerId!==t.id)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(Math.hypot(e,n)>6&&(t.moved=!0),t.hit?.key==="cat"){i.timeStamp-wl>80&&El(i)?.key==="cat"&&(wl=i.timeStamp,Nl(t.hit));return}t.moved&&(Dl=!1,bi=t.yaw+e*Math.min(.005,2.8/innerHeight),Ll=Rl(t.pitch+n*Math.min(.004,2/innerHeight),-1.27,1.22),bn())};Ln.onpointerleave=()=>{Gt("#tip").hidden=!0};Ln.onpointercancel=Ln.onlostpointercapture=i=>{mn?.id===i.pointerId&&(mn=null)};Ln.onpointerup=i=>{let t=mn;i.pointerId===t?.id&&(mn=null,!t.moved&&t.hit&&t.hit.key!=="cat"&&Math.hypot(i.clientX-t.x,i.clientY-t.y)<9&&El(i)?.key===t.hit.key&&Nl(t.hit))};Ln.onwheel=i=>{ai&&!i.ctrlKey&&(hd(Rl(-i.deltaY*.0012,-.18,.18),0),bn())};for(let i of["pointermove","pointerdown","wheel","focusin"])addEventListener(i,t=>{pn||(i==="pointerdown"&&Ti.classList.contains("idle")&&t.preventDefault(),Ei())},{passive:i!=="pointerdown",capture:!0});addEventListener("keydown",i=>{if(pn){i.preventDefault(),i.repeat||rd();return}if(Ei(),i.metaKey||i.altKey||i.ctrlKey||ri()||i.repeat)return;if(i.code==="Escape"){Gt("#tip").hidden=!0,Ti.classList.add("idle");return}if(i.code==="Space"&&i.target.closest("button"))return;let t={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[i.code];if(t){i.preventDefault();let e=Gt("#"+t);e.hidden||e.click();return}if(/^Digit[0-9]$/.test(i.code)){fs((+i.code.slice(-1)+9)%10);return}if(["KeyJ","KeyN","KeyL"].includes(i.code)){fs(16+["KeyJ","KeyN","KeyL"].indexOf(i.code));return}if(i.code==="KeyK"||i.code==="KeyH"){fs(i.code==="KeyK"?14:15);return}if(i.code==="KeyU"||i.code==="KeyY"){fs(i.code==="KeyU"?12:13);return}if(i.code==="KeyP"||i.code==="KeyI"){fs(i.code==="KeyP"?10:11);return}if(i.code==="KeyC"&&ai){Nl({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(Ai.add(i.code),i.preventDefault(),bn())});addEventListener("keyup",i=>Ai.delete(i.code));addEventListener("blur",()=>{Ai.clear(),mn=null});var Qs=(...i)=>Number(i.some(t=>Ai.has(t))),Mi=0,sa=0,gh=0,Sh=0;function bn(){gh=performance.now()+5300,ai&&!pn&&!document.hidden&&!Mi&&!_h&&(clearTimeout(Sh),Mi=requestAnimationFrame(la))}function Ul(){cancelAnimationFrame(Mi),Mi=0,sa=0,clearTimeout(Sh)}function la(i){if(Mi=0,fh||pn||!ai||document.hidden||_h)return;let t=sa?(i-sa)*.001:.05,e=Ti.classList.contains("idle")||!!ri();if(sa&&t<.96/(Si?20:Ht.savePower?e?12:18:e?24:ra.matches?30:48)){Mi=requestAnimationFrame(la);return}sa=i;let n=Qs("KeyW","ArrowUp")-Qs("KeyS","ArrowDown"),s=Qs("KeyD")-Qs("KeyA"),r=Qs("ArrowLeft")-Qs("ArrowRight"),a=Math.min(.09,t);(n||s||r)&&(bi+=r*a*1.14,hd(n*a*1.03,s*a*1.03),gh=i+1500),In.position.set(nr,ld,Hi);let o=!mh.active&&!Ht.still&&!ir.matches&&!Ht.sleep&&(Si||!ra.matches&&!mn&&!ri()&&!Ai.size&&i>$f);tr+=(Number(o)-tr)*(1-Math.exp(-a*(o?.54:1.55))),(Ht.still||ir.matches)&&(tr=0),uh+=a*(Si?.214:.163)*tr;let l=tr*(Si?1.38:1)*(yi===0?1:.48);if(In.rotation.set(Ll+l*.009*Math.sin(.71*uh+.35),bi+l*.022*Math.sin(uh),0,"YXZ"),mh.apply(In,a),ai.draw(Math.min(t,.13),Ht),dh||(ud(),requestAnimationFrame(()=>requestAnimationFrame(()=>Ei(ra.matches?11800:8400)))),Ht.still&&i>gh&&dh){Sh=setTimeout(()=>{!pn&&!document.hidden&&!Mi&&(Mi=requestAnimationFrame(la))},Math.min(6e4,60030-Date.now()%6e4));return}Mi=requestAnimationFrame(la)}document.addEventListener("visibilitychange",()=>{if(document.hidden){Ul(),Ai.clear();return}wi&&(sr(),wi&&qn.schedule(wi,ca)),pn||(Ei(),bn())});function ud(){dh=!0,Ti.classList.add("ready"),setTimeout(()=>Gt("#load").hidden=!0,875)}function Kf(){_h=!0,Ul(),Ln.hidden=!0,Gt("#stage").style.backgroundImage='url("'+Cl("room/poster.jpg")+'")';for(let i of["views","lamp","tv","rain","looks","still","savePower"]){let t=Gt("#"+i);t.matches("input")?t.parentNode.hidden=!0:t.hidden=!0}Gt(".caption").hidden=!0,ud(),Ei(),Wi("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function o_(){window.roomProgress(15);try{In=new Ke(44,1,.025,80),Zf=new ji,oa=new yl({canvas:Ln,antialias:!0,powerPreference:"default"}),Ln.addEventListener("webglcontextlost",i=>{i.preventDefault(),Kf()}),Mh(),window.roomProgress(19),ai=await Wf(oa,Zf,In,Cl),window.roomProgress(89),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),Al(0),la(performance.now())}catch(i){console.error(i),Kf()}}o_();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
