var uu=0,yc=1,du=2;var es=1,fu=2,Hs=3,Di=0,Ge=1,Me=2,ns=0,Ws=1,is=2,Mc=3,Sc=4,pu=5;var ss=100,mu=101,gu=102,xu=103,_u=104,vu=200,yu=201,Mu=202,Su=203,bc=204,wc=205,bu=206,wu=207,Tu=208,Au=209,Eu=210,Cu=211,Ru=212,Pu=213,Iu=214,Ga=0,Ha=1,Wa=2,Is=3,Xa=4,qa=5,Ya=6,Za=7,Tc=0,Lu=1,Du=2,Xn=0,Ac=1,Ec=2,Cc=3,Hr=4,Rc=5,Pc=6,Ic=7;var Lc=300,rs=301,Xs=302,Co=303,Ro=304,kn=1e3,mn=1001,ai=1002,Ue=1003,Nu=1004;var Wr=1005;var Qe=1006,Po=1007;var hi=1008;var Je=1009,Dc=1010,Nc=1011,qs=1012,Io=1013,cn=1014,Nn=1015,hn=1016,Lo=1017,Do=1018,as=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,Un=1023,oi=1026,ui=1027,zc=1028,No=1029,Ni=1030,Uo=1031;var Fo=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Vo=36196,Go=37492,Ho=37496,Wo=37488,Xo=37489,Jr=37490,qo=37491,Yo=37808,Zo=37809,Jo=37810,Ko=37811,$o=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Kr=36285,dl=36286;var xr=2300,Ja=2301,za=2302,cc=2303,hc=2400,uc=2401,dc=2402;var Uu=3200;var fl=0,Fu=1,un="",Pe="srgb",_r="srgb-linear",vr="linear",ge="srgb";var ka=7680;var Ou=519,Bu=512,zu=513,ku=514,kc=515,Vu=516,Gu=517,Vc=518,Gc=519,Hc=35044;var Wc="300 es",gn=2e3,Ls=2001;function vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=Ds("canvas");return i.style.display="block",i}var Ah={},Ns=null;function yr(...i){let t="THREE."+i.shift();Ns?Ns("log",t,...i):console.log(t,...i)}function Wu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Wu(i);let t="THREE."+i.shift();if(Ns)Ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Wu(i);let t="THREE."+i.shift();if(Ns)Ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dr(...i){let t=i.join(" ");t in Ah||(Ah[t]=!0,jt(...i))}function Xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qu={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[Is]:qa,[Ha]:Ha,[Ya]:Wa,[Za]:Za,[qa]:Is},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=1234567,fr=Math.PI/180,Zi=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function Mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sf(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function bf(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function wf(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function Tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ef(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cf(i,t){return i+Math.random()*(t-i)}function Rf(i){return i*(.5-Math.random())}function Pf(i){i!==void 0&&(Eh=i);let t=Eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function If(i){return i*fr}function Lf(i){return i*Zi}function Df(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*u,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yc(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zc(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Re={DEG2RAD:fr,RAD2DEG:Zi,generateUUID:Ui,clamp:oe,euclideanModulo:Xc,mapLinear:Mf,inverseLerp:Sf,lerp:pr,damp:bf,pingpong:wf,smoothstep:Tf,smootherstep:Af,randInt:Ef,randFloat:Cf,randFloatSpread:Rf,seededRandom:Pf,degToRad:If,radToDeg:Lf,isPowerOfTwo:Df,ceilPowerOfTwo:Nf,floorPowerOfTwo:qc,setQuaternionFromProperEuler:Uf,normalize:Zc,denormalize:Yc},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*v;p<0&&(d=-d,u=-u,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),I=Math.sin(y);m=Math.sin(m*y)/I,o=Math.sin(o*y)/I,l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+v*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-o*u,t[e+2]=c*g+h*u+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new H,Ch=new Gn,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],I=s[4],T=s[7],E=s[2],M=s[5],x=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*p+o*I+l*M,r[6]=a*m+o*T+l*x,r[1]=c*v+h*y+f*E,r[4]=c*p+h*I+f*M,r[7]=c*m+h*T+f*x,r[2]=d*v+u*y+g*E,r[5]=d*p+u*I+g*M,r[8]=d*m+u*T+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=e*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new ie,Rh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var ue=Ff();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Ds("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Bf=0,Vl=new H,Ze=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mn,s=mn,r=Qe,a=hi,o=Un,l=Je,c=i.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ui(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case ai:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case ai:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Lc;Ze.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,T=(u+1)/2,E=(m+1)/2,M=(h+d)/4,x=(f+v)/4,S=(g+p)/4;return I>T&&I>E?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=M/n,r=x/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,g,v,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,v=c*f;e[0]=d+v*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,kf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),bi.crossVectors(n,rn),bi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),bi.crossVectors(n,rn)),bi.normalize(),da.crossVectors(rn,bi),s[0]=bi.x,s[4]=da.x,s[8]=rn.x,s[1]=bi.y,s[5]=da.y,s[9]=rn.y,s[2]=bi.z,s[6]=da.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],I=n[7],T=n[11],E=n[15],M=s[0],x=s[4],S=s[8],q=s[12],P=s[1],O=s[5],N=s[9],B=s[13],C=s[2],V=s[6],W=s[10],G=s[14],z=s[3],b=s[7],L=s[11],F=s[15];return r[0]=a*M+o*P+l*C+c*z,r[4]=a*x+o*O+l*V+c*b,r[8]=a*S+o*N+l*W+c*L,r[12]=a*q+o*B+l*G+c*F,r[1]=h*M+f*P+d*C+u*z,r[5]=h*x+f*O+d*V+u*b,r[9]=h*S+f*N+d*W+u*L,r[13]=h*q+f*B+d*G+u*F,r[2]=g*M+v*P+p*C+m*z,r[6]=g*x+v*O+p*V+m*b,r[10]=g*S+v*N+p*W+m*L,r[14]=g*q+v*B+p*G+m*F,r[3]=y*M+I*P+T*C+E*z,r[7]=y*x+I*O+T*V+E*b,r[11]=y*S+I*N+T*W+E*L,r[15]=y*q+I*B+T*G+E*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],v=t[7],p=t[11],m=t[15],y=l*u-c*d,I=o*u-c*f,T=o*d-l*f,E=a*u-c*h,M=a*d-l*h,x=a*f-o*h;return e*(v*y-p*I+m*T)-n*(g*y-p*E+m*M)+s*(g*I-v*E+m*x)-r*(g*T-v*M+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=e*o-n*a,I=e*l-s*a,T=e*c-r*a,E=n*l-s*o,M=n*c-r*o,x=s*c-r*l,S=h*v-f*g,q=h*p-d*g,P=h*m-u*g,O=f*p-d*v,N=f*m-u*v,B=d*m-u*p,C=y*B-I*N+T*O+E*P-M*q+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/C;return t[0]=(o*B-l*N+c*O)*V,t[1]=(s*N-n*B-r*O)*V,t[2]=(v*x-p*M+m*E)*V,t[3]=(d*M-f*x-u*E)*V,t[4]=(l*P-a*B-c*q)*V,t[5]=(e*B-s*P+r*q)*V,t[6]=(p*T-g*x-m*I)*V,t[7]=(h*x-d*T+u*I)*V,t[8]=(a*N-o*P+c*S)*V,t[9]=(n*P-e*N-r*S)*V,t[10]=(g*M-v*T+m*y)*V,t[11]=(f*T-h*M-u*y)*V,t[12]=(o*q-a*O-l*S)*V,t[13]=(e*O-n*q+s*S)*V,t[14]=(v*I-g*E-p*y)*V,t[15]=(h*E-f*I+d*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,v=a*h,p=a*f,m=o*f,y=l*c,I=l*h,T=l*f,E=n.x,M=n.y,x=n.z;return s[0]=(1-(v+m))*E,s[1]=(u+T)*E,s[2]=(g-I)*E,s[3]=0,s[4]=(u-T)*M,s[5]=(1-(d+m))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(g+I)*x,s[9]=(p-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,f=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===gn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ls)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===gn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ls)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new H,En=new pe,zf=new H(0,0,0),kf=new H(1,1,1),bi=new H,da=new H,rn=new H,Ih=new pe,Lh=new Gn,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vf=0,Dh=new H,ps=new Gn,ti=new pe,fa=new H,sr=new H,Gf=new H,Hf=new Gn,Nh=new H(1,0,0),Uh=new H(0,1,0),Fh=new H(0,0,1),Oh={type:"added"},Wf={type:"removed"},ms={type:"childadded",child:null},Gl={type:"childremoved",child:null},be=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new on,n=new Gn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fa.copy(t):fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(sr,fa,this.up):ti.lookAt(fa,sr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ti),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),ms.child=t,this.dispatchEvent(ms),ms.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};be.DEFAULT_UP=new H(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Xc(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ue.workingToColorSpace(Ye.copy(this),t),Math.round(oe(Ye.r*255,0,255))*65536+Math.round(oe(Ye.g*255,0,255))*256+Math.round(oe(Ye.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Pe){ue.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(pa);let n=pr(wi.h,pa.h,e),s=pr(wi.s,pa.s,e),r=pr(wi.l,pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new ne;ne.NAMES=Yu;var Ji=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new H,ei=new H,Wl=new H,ni=new H,gs=new H,xs=new H,Bh=new H,Xl=new H,ql=new H,Yl=new H,Zl=new xe,Jl=new xe,Kl=new xe,In=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ei.subVectors(n,e),Wl.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(ei),l=Cn.dot(Wl),c=ei.dot(ei),h=ei.dot(Wl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ei.subVectors(t,e),Cn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,n),xs.subVectors(r,n),Xl.subVectors(t,n);let l=gs.dot(Xl),c=xs.dot(Xl);if(l<=0&&c<=0)return e.copy(n);ql.subVectors(t,s);let h=gs.dot(ql),f=xs.dot(ql);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gs,a);Yl.subVectors(t,r);let u=gs.dot(Yl),g=xs.dot(Yl);if(g>=0&&u<=g)return e.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(xs,o);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return Bh.subVectors(r,s),o=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Bh,o);let m=1/(p+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),ga.subVectors(this.max,rr),_s.subVectors(t.a,rr),vs.subVectors(t.b,rr),ys.subVectors(t.c,rr),Ti.subVectors(vs,_s),Ai.subVectors(ys,vs),Wi.subVectors(_s,ys);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!$l(e,_s,vs,ys,ga)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,_s,vs,ys,ga))?!1:(xa.crossVectors(Ti,Ai),e=[xa.x,xa.y,xa.z],$l(e,_s,vs,ys,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new H,new H,new H,new H,new H,new H,new H,new H],Rn=new H,ma=new Ci,_s=new H,vs=new H,ys=new H,Ti=new H,Ai=new H,Wi=new H,rr=new H,ga=new H,xa=new H,Xi=new H;function $l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ce=new H,_a=new Dt,qf=0,Ae=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zc(t,this.array)}};var Sr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new Ci,ar=new H,jl=new H,Hn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(jl)),this.expandByPoint(ar.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zf=0,pn=new pe,Ql=new be,Ms=new H,an=new Ci,or=new Ci,Ne=new H,le=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(an.min,or.min),an.expandByPoint(Ne),Ne.addVectors(an.max,or.max),an.expandByPoint(Ne)):(an.expandByPoint(or.min),an.expandByPoint(or.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Ne.add(Ms)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let q=0;q<n.count;q++)o[q]=new H,l[q]=new H;let h=new H,f=new H,d=new H,u=new Dt,g=new Dt,v=new Dt,p=new H,m=new H;function y(q,P,O){c[q]=c[P]=c[O]=1,h.fromBufferAttribute(n,q),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,O),u.fromBufferAttribute(r,q),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,O),f.sub(h),d.sub(h),g.sub(u),v.sub(u);let N=1/(g.x*v.y-v.x*g.y);isFinite(N)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(N),o[q].add(p),o[P].add(p),o[O].add(p),l[q].add(m),l[P].add(m),l[O].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let q=0,P=I.length;q<P;++q){let O=I[q],N=O.start,B=O.count;for(let C=N,V=N+B;C<V;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let T=new H,E=new H,M=new H,x=new H;function S(q){M.fromBufferAttribute(s,q),x.copy(M);let P=o[q];T.copy(P),T.sub(M.multiplyScalar(M.dot(P))).normalize(),E.crossVectors(x,P);let N=E.dot(l[q])<0?-1:1;a.setXYZW(q,T.x,T.y,T.z,N)}for(let q=0,P=n.count;q<P;++q)c[q]&&S(q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new Ae(d,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var je=new H,wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zc(t,this.data.array)}},tc=new H,Jf=new H,Kf=new ie,Pn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kf.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$f=0,Ln=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=Ws,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bs=class extends Ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ss,lr=new H,bs=new H,ws=new H,Ts=new Dt,cr=new Dt,Zu=new pe,va=new H,hr=new H,ya=new H,kh=new Dt,ec=new Dt,Vh=new Dt,Tr=class extends be{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qa(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new wr(n,3,0,!1)),Ss.setAttribute("uv",new wr(n,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new Dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ma(va.set(-.5,-.5,0),ws,a,bs,s,r),Ma(hr.set(.5,-.5,0),ws,a,bs,s,r),Ma(ya.set(.5,.5,0),ws,a,bs,s,r),kh.set(0,0),ec.set(1,0),Vh.set(1,1);let o=t.ray.intersectTriangle(va,hr,ya,!1,lr);if(o===null&&(Ma(hr.set(-.5,.5,0),ws,a,bs,s,r),ec.set(0,1),o=t.ray.intersectTriangle(va,ya,hr,!1,lr),o===null))return;let l=t.ray.origin.distanceTo(lr);l<t.near||l>t.far||e.push({distance:l,point:lr.clone(),uv:In.getInterpolation(lr,va,hr,ya,kh,ec,Vh,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ma(i,t,e,n,s,r){Ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cr.x=r*Ts.x-s*Ts.y,cr.y=s*Ts.x+r*Ts.y):cr.copy(Ts),i.copy(t),i.x+=cr.x,i.y+=cr.y,i.applyMatrix4(Zu)}var si=new H,nc=new H,Sa=new H,ba=new H,Ki=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nc).addScaledVector(Sa,d),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,I=n.z-a.z,T=Math.abs(l),E=Math.abs(c),M=Math.abs(h),x,S,q,P,O,N,B,C,V,W,G,z;if(T>=E&&T>=M?(q=l,N=f,V=g,z=m,l>=0?(x=c,S=h,P=d,O=u,B=v,C=p,W=y,G=I):(x=h,S=c,P=u,O=d,B=p,C=v,W=I,G=y)):E>=M?(q=c,N=d,V=v,z=y,c>=0?(x=h,S=l,P=u,O=f,B=p,C=g,W=I,G=m):(x=l,S=h,P=f,O=u,B=g,C=p,W=m,G=I)):(q=h,N=u,V=p,z=I,h>=0?(x=l,S=c,P=f,O=d,B=g,C=v,W=m,G=y):(x=c,S=l,P=d,O=f,B=v,C=g,W=y,G=m)),q===0)return null;let b=x/q,L=S/q,F=1/q,Z=P-b*N,Y=O-L*N,D=B-b*V,K=C-L*V,X=W-b*z,st=G-L*z,tt=X*K-st*D,lt=Z*st-Y*X,pt=D*Y-K*Z;if(s){if(tt<0||lt<0||pt<0)return null}else if((tt<0||lt<0||pt<0)&&(tt>0||lt>0||pt>0))return null;let yt=tt+lt+pt;if(yt===0)return null;let bt=F*(tt*N+lt*V+pt*z);return(yt>0?bt<0:bt>0)?null:this.at(bt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gh=new pe,qi=new Ki,wa=new Hn,Hh=new H,Ta=new H,Aa=new H,Ea=new H,ic=new H,Ca=new H,Wh=new H,Ra=new H,Te=class extends be{constructor(t=new le,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ic.fromBufferAttribute(f,t),a?Ca.addScaledVector(ic,h):Ca.addScaledVector(ic.sub(e),h))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(wa.containsPoint(qi.origin)===!1&&(qi.intersectSphere(wa,Hh)===null||qi.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,u.start),I=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let T=y,E=I;T<E;T+=3){let M=o.getX(T),x=o.getX(T+1),S=o.getX(T+2);s=Pa(this,m,t,n,c,h,f,M,x,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),I=o.getX(p+1),T=o.getX(p+2);s=Pa(this,a,t,n,c,h,f,y,I,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,u.start),I=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let T=y,E=I;T<E;T+=3){let M=T,x=T+1,S=T+2;s=Pa(this,m,t,n,c,h,f,M,x,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let y=p,I=p+1,T=p+2;s=Pa(this,a,t,n,c,h,f,y,I,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function jf(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:i}}function Pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ea);let h=jf(i,t,e,n,Ta,Aa,Ea,Wh);if(h){let f=new H;In.getBarycoord(Wh,Ta,Aa,Ea,f),s&&(h.uv=In.getInterpolatedAttribute(s,o,l,c,f,new Dt)),r&&(h.uv1=In.getInterpolatedAttribute(r,o,l,c,f,new Dt)),a&&(h.normal=In.getInterpolatedAttribute(a,o,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};In.getNormal(Ta,Aa,Ea,d.normal),h.face=d,h.barycoord=f}return h}var to=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=new Hn,Qf=new Dt(.5,.5),Ia=new H,Ri=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],I=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,m-g,E-y).normalize(),s[1].setComponents(c+a,u+h,m+g,E+y).normalize(),s[2].setComponents(c+o,u+f,m+v,E+I).normalize(),s[3].setComponents(c-o,u-f,m-v,E-I).normalize(),n)s[4].setComponents(l,d,p,T).normalize(),s[5].setComponents(c-l,u-d,m-p,E-T).normalize();else if(s[4].setComponents(c-l,u-d,m-p,E-T).normalize(),e===gn)s[5].setComponents(c+l,u+d,m+p,E+T).normalize();else if(e===Ls)s[5].setComponents(l,d,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Qf.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new pe,eo=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zs=class extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},no=new H,io=new H,qh=new pe,ur=new Ki,La=new Hn,sc=new H,Yh=new H,so=class extends be{constructor(t=new le,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)no.fromBufferAttribute(e,s-1),io.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=no.distanceTo(io);t.setAttribute("lineDistance",new $t(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;qh.copy(s).invert(),ur.copy(t.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=u,p=g-1;v<p;v+=c){let m=h.getX(v),y=h.getX(v+1),I=Da(this,t,ur,l,m,y,v);I&&e.push(I)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(u),m=Da(this,t,ur,l,v,p,g-1);m&&e.push(m)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=u,p=g-1;v<p;v+=c){let m=Da(this,t,ur,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Da(this,t,ur,l,g-1,u,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(no.fromBufferAttribute(o,s),io.fromBufferAttribute(o,r),e.distanceSqToSegment(no,io,sc,Yh)>n)return;sc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sc);if(!(c<t.near||c>t.far))return{distance:c,point:Yh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zh=new H,Jh=new H,Ar=class extends so{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zh.fromBufferAttribute(e,s),Jh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);t.setAttribute("lineDistance",new $t(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ro=class extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new pe,fc=new Ki,Na=new Hn,Ua=new H,Er=class extends be{constructor(t=new le,e=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Kh.copy(s).invert(),fc.copy(t.ray).applyMatrix4(Kh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,v=u;g<v;g++){let p=c.getX(g);Ua.fromBufferAttribute(f,p),$h(Ua,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,v=u;g<v;g++)Ua.fromBufferAttribute(f,g),$h(Ua,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $h(i,t,e,n,s,r,a){let o=fc.distanceSqToPoint(i);if(o<e){let l=new H;fc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends Ze{constructor(t=[],e=rs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends Ze{constructor(t,e,n=cn,s,r,a,o=Ue,l=Ue,c,h=oi,f=1){if(h!==oi&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Dn{constructor(t,e=cn,n=rs,s,r,a=Ue,o=Ue,l,c=oi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function g(v,p,m,y,I,T,E,M,x,S,q){let P=T/x,O=E/S,N=T/2,B=E/2,C=M/2,V=x+1,W=S+1,G=0,z=0,b=new H;for(let L=0;L<W;L++){let F=L*O-B;for(let Z=0;Z<V;Z++){let Y=Z*P-N;b[v]=Y*y,b[p]=F*I,b[m]=C,c.push(b.x,b.y,b.z),b[v]=0,b[p]=0,b[m]=M>0?1:-1,h.push(b.x,b.y,b.z),f.push(Z/x),f.push(1-L/S),G+=1}}for(let L=0;L<S;L++)for(let F=0;F<x;F++){let Z=d+F+V*L,Y=d+F+V*(L+1),D=d+(F+1)+V*(L+1),K=d+(F+1)+V*L;l.push(Z,Y,K),l.push(Y,D,K),z+=6}o.addGroup(u,z,q),u+=z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ir=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,v=[],p=n/2,m=0;y(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function y(){let T=new H,E=new H,M=0,x=(e-t)/n;for(let S=0;S<=r;S++){let q=[],P=S/r,O=P*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,C=B*l+o,V=Math.sin(C),W=Math.cos(C);E.x=O*V,E.y=-P*n+p,E.z=O*W,f.push(E.x,E.y,E.z),T.set(V,x,W).normalize(),d.push(T.x,T.y,T.z),u.push(B,1-P),q.push(g++)}v.push(q)}for(let S=0;S<s;S++)for(let q=0;q<r;q++){let P=v[q][S],O=v[q+1][S],N=v[q+1][S+1],B=v[q][S+1];(t>0||q!==0)&&(h.push(P,O,B),M+=3),(e>0||q!==r-1)&&(h.push(O,N,B),M+=3)}c.addGroup(m,M,0),m+=M}function I(T){let E=g,M=new Dt,x=new H,S=0,q=T===!0?t:e,P=T===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*P,0),d.push(0,P,0),u.push(.5,.5),g++;let O=g;for(let N=0;N<=s;N++){let C=N/s*l+o,V=Math.cos(C),W=Math.sin(C);x.x=q*W,x.y=p*P,x.z=q*V,f.push(x.x,x.y,x.z),d.push(0,P,0),M.x=V*.5+.5,M.y=W*.5*P+.5,u.push(M.x,M.y),g++}for(let N=0;N<s;N++){let B=E+N,C=O+N;T===!0?h.push(C,C+1,B):h.push(C+1,C,B),S+=3}c.addGroup(m,S,T===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new pe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(oe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(oe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jh=new H,Qh=new H,rc=new Jc,ac=new Jc,oc=new Jc,_n=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qh.subVectors(s[0],s[1]).add(s[0]),c=Qh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),rc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,v,p),ac.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,v,p),oc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ac.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),oc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(rc.calc(l),ac.calc(l),oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function tp(i,t){let e=1-i;return e*e*t}function ep(i,t){return 2*(1-i)*i*t}function np(i,t){return i*i*t}function mr(i,t,e,n){return tp(i,t)+ep(i,e)+np(i,n)}function ip(i,t){let e=1-i;return e*e*e*t}function sp(i,t){let e=1-i;return 3*e*e*i*t}function rp(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function gr(i,t,e,n,s){return ip(i,t)+sp(i,e)+rp(i,n)+ap(i,s)}var oo=class extends xn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends xn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends xn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends xn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends xn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends xn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(tu(o,l.x,c.x,h.x,f.x),tu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},op=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:_n,CubicBezierCurve:oo,CubicBezierCurve3:lo,EllipseCurve:Lr,LineCurve:co,LineCurve3:ho,QuadraticBezierCurve:uo,QuadraticBezierCurve3:Dr,SplineCurve:fo});var Nr=class i extends le{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new H,d=new Dt,u=new H,g=new H,v=new H,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-p,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let y=0;y<=e;y++){let I=n+y*h*s,T=Math.sin(I),E=Math.cos(I);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*T,f.y=t[M].y,f.z=t[M].x*E,a.push(f.x,f.y,f.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let x=l[3*M+0]*T,S=l[3*M+1],q=l[3*M+0]*E;c.push(x,S,q)}}for(let y=0;y<e;y++)for(let I=0;I<t.length-1;I++){let T=I+y*t.length,E=T,M=T+t.length,x=T+t.length+1,S=T+1;r.push(E,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*d-a;for(let I=0;I<c;I++){let T=I*f-r;g.push(T,-y,0),v.push(0,0,1),p.push(I/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let I=y+c*m,T=y+c*(m+1),E=y+1+c*(m+1),M=y+1+c*m;u.push(I,T,M),u.push(T,E,M)}this.setIndex(u),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ur=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new H,d=new H,u=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],I=m/n,T=a+I*o,E=t*Math.cos(T),M=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let q=S/e,P=s+q*r;f.x=-M*Math.cos(P),f.y=E,f.z=M*Math.sin(P),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(q+x,1-I),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let I=h[m][y+1],T=h[m][y],E=h[m+1][y],M=h[m+1][y+1];(m!==0||a>0)&&u.push(I,T,M),(m!==n-1||l<Math.PI)&&u.push(T,E,M)}this.setIndex(u),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fr=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new H,u=new H,g=new H;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=s;m++){let y=m/s*r;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,I=(s+1)*(v-1)+p,T=(s+1)*v+p;l.push(m,y,T),l.push(y,I,T)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var $i=class i extends le{constructor(t=new Dr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new Dt,h=new H,f=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function v(){for(let I=0;I<e;I++)p(I);p(r===!1?e:0),y(),m()}function p(I){h=t.getPointAt(I/e,h);let T=a.normals[I],E=a.binormals[I];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),q=-Math.cos(x);l.x=q*T.x+S*E.x,l.y=q*T.y+S*E.y,l.z=q*T.z+S*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let I=1;I<=e;I++)for(let T=1;T<=s;T++){let E=(s+1)*(I-1)+(T-1),M=(s+1)*I+(T-1),x=(s+1)*I+T,S=(s+1)*(I-1)+T;g.push(E,M,S),g.push(M,x,S)}}function y(){for(let I=0;I<=e;I++)for(let T=0;T<=s;T++)c.x=I/e,c.y=T/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new op[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(eu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Ju={clone:os,merge:Ke},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mo=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-n;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*n-e;break;case dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,I=(-1-u)*p+(1.5+u)*v+.5*g,T=u*p-u*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+y*a[c+E]+I*a[l+E]+T*a[f+E];return r}},_o=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},vo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let d=o*2,u=t-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=u*d+g*2,y=f[m],I=f[m+1],T=t*d+g*2,E=h[T],M=h[T+1],x=dp(n,e,y,E,s);r[g]=Ku(x,v,I,M,p)}return r}};function Ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function up(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ku(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=up(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(nu(this.settings.inTangents,t),nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ja;var Ii=class extends ln{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=xr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="color";var So=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="number";var bo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends ln{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=xr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(su(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!su(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function su(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var To=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new To,ks=class{constructor(t){this.manager=t!==void 0?t:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=new WeakMap,Ao=class extends ks{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Va.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Es.get(a);f===void 0&&(f=[],Es.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Ds("img");function l(){h(),e&&e(this);let f=Es.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Es.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Va.remove(`image:${t}`);let d=Es.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}Es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ji=class extends ks{constructor(t){super(t)}load(t,e,n,s){let r=new Ze,a=new Ao(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qi=class extends be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Br=class extends Qi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lc=new pe,ru=new H,au=new H,Vs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Je,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new H,Ba=new Gn,zn=new H,zr=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oa,Ba,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new H,ou=new Dt,lu=new Dt,Oe=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,ou,lu),e.subVectors(lu,ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pc=class extends Vs{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Zi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},kr=class extends Qi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},mc=class extends Vs{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0}},Wn=class extends Qi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ts=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends Vs{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends Qi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Rs=1,Gs=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Cs,Rs,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Cs,Rs,t,e);r.layers=this.layers,this.add(r);let a=new Oe(Cs,Rs,t,e);a.layers=this.layers,this.add(a);let o=new Oe(Cs,Rs,t,e);o.layers=this.layers,this.add(o);let l=new Oe(Cs,Rs,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Cs,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",fp=new RegExp("["+$c+"]","g"),jc="[^"+$c+"]",pp="[^"+$c.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",jc),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),vp=new RegExp("^"+mp+gp+xp+_p+"$"),yp=["material","materials","bones","map"],xc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=xc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var cu=new pe,Gr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ki(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(hu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_c(t[s],this,n,e);return n.sort(hu),n}};function hu(i,t){return i.distance-t.distance}function _c(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_c(r[a],t,e,!0)}}var vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Qc(i,t,e,n){let s=Mp(n);switch(e){case Oc:return i*t;case zc:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case Bc:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Jr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(i){switch(i){case Je:case Dc:return{byteLength:1,components:1};case qs:case Nc:case hn:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case cn:case Io:case Nn:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,Sm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,K0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:wp,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Ep,alphatest_fragment:Cp,alphatest_pars_fragment:Rp,aomap_fragment:Pp,aomap_pars_fragment:Ip,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:zp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Gp,color_fragment:Hp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:$p,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:bm,lights_fragment_end:wm,lightprobes_pars_fragment:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Rm,map_fragment:Pm,map_pars_fragment:Im,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Fm,morphcolor_vertex:Om,morphnormal_vertex:Bm,morphtarget_pars_vertex:zm,morphtarget_vertex:km,normal_fragment_begin:Vm,normal_fragment_maps:Gm,normal_pars_fragment:Hm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Km,opaque_fragment:$m,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:x0,transmission_pars_fragment:_0,uv_pars_fragment:v0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:S0,background_vert:b0,background_frag:w0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:E0,cube_frag:C0,depth_vert:R0,depth_frag:P0,distance_vert:I0,distance_frag:L0,equirect_vert:D0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:B0,meshlambert_vert:z0,meshlambert_frag:k0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:H0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:K0,points_vert:$0,points_frag:j0,shadow_vert:Q0,shadow_frag:tg,sprite_vert:eg,sprite_frag:ng},Bt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Yn={basic:{uniforms:Ke([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ke([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ke([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ke([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ke([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ke([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ke([Bt.points,Bt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ke([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ke([Bt.common,Bt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ke([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ke([Bt.sprite,Bt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ke([Bt.common,Bt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ke([Bt.lights,Bt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Yn.physical={uniforms:Ke([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var ml={r:0,b:0,g:0},ig=new pe,yd=new ie;yd.set(-1,0,0,0,1,0,0,0,1);function sg(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let I=y.isScene===!0?y.background:null;if(I&&I.isTexture){let T=y.backgroundBlurriness>0;I=t.get(I,T)}return I}function g(y){let I=!1,T=u(y);T===null?p(a,o):T&&T.isColor&&(p(T,1),I=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,I){let T=u(I);T&&T.isCubeTexture?(c===void 0&&(c=new Te(new en(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:os(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(I.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=ue.getTransfer(T.colorSpace)!==ge,(h!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Te(new ke(2,2),new Ve({name:"BackgroundMaterial",uniforms:os(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=ue.getTransfer(T.colorSpace)!==ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,I){y.getRGB(ml,Kc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,I,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,I=1){a.set(y),o=I,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(O,N,B,C,V){let W=!1,G=f(O,C,B,N);r!==G&&(r=G,c(r.object)),W=u(O,C,B,V),W&&g(O,C,B,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(O,N,B,C),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function f(O,N,B,C){let V=C.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let G=O.isInstancedMesh===!0?O.id:0,z=W[G];z===void 0&&(z={},W[G]=z);let b=z[B.id];b===void 0&&(b={},z[B.id]=b);let L=b[V];return L===void 0&&(L=d(l()),b[V]=L),L}function d(O){let N=[],B=[],C=[];for(let V=0;V<e;V++)N[V]=0,B[V]=0,C[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:C,object:O,attributes:{},index:null}}function u(O,N,B,C){let V=r.attributes,W=N.attributes,G=0,z=B.getAttributes();for(let b in z)if(z[b].location>=0){let F=V[b],Z=W[b];if(Z===void 0&&(b==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),b==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function g(O,N,B,C){let V={},W=N.attributes,G=0,z=B.getAttributes();for(let b in z)if(z[b].location>=0){let F=W[b];F===void 0&&(b==="instanceMatrix"&&O.instanceMatrix&&(F=O.instanceMatrix),b==="instanceColor"&&O.instanceColor&&(F=O.instanceColor));let Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),V[b]=Z,G++}r.attributes=V,r.attributesNum=G,r.index=C}function v(){let O=r.newAttributes;for(let N=0,B=O.length;N<B;N++)O[N]=0}function p(O){m(O,0)}function m(O,N){let B=r.newAttributes,C=r.enabledAttributes,V=r.attributeDivisors;B[O]=1,C[O]===0&&(i.enableVertexAttribArray(O),C[O]=1),V[O]!==N&&(i.vertexAttribDivisor(O,N),V[O]=N)}function y(){let O=r.newAttributes,N=r.enabledAttributes;for(let B=0,C=N.length;B<C;B++)N[B]!==O[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function I(O,N,B,C,V,W,G){G===!0?i.vertexAttribIPointer(O,N,B,V,W):i.vertexAttribPointer(O,N,B,C,V,W)}function T(O,N,B,C){v();let V=C.attributes,W=B.getAttributes(),G=N.defaultAttributeValues;for(let z in W){let b=W[z];if(b.location>=0){let L=V[z];if(L===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(L=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(L=O.instanceColor)),L!==void 0){let F=L.normalized,Z=L.itemSize,Y=t.get(L);if(Y===void 0)continue;let D=Y.buffer,K=Y.type,X=Y.bytesPerElement,st=K===i.INT||K===i.UNSIGNED_INT||L.gpuType===Io;if(L.isInterleavedBufferAttribute){let tt=L.data,lt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,pt=L.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let yt=0;yt<b.locationSize;yt++)m(b.location+yt,tt.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<b.locationSize;yt++)p(b.location+yt);i.bindBuffer(i.ARRAY_BUFFER,D);for(let yt=0;yt<b.locationSize;yt++)I(b.location+yt,Z/b.locationSize,K,F,lt*X,(pt+Z/b.locationSize*yt)*X,st)}else{if(L.isInstancedBufferAttribute){for(let tt=0;tt<b.locationSize;tt++)m(b.location+tt,L.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let tt=0;tt<b.locationSize;tt++)p(b.location+tt);i.bindBuffer(i.ARRAY_BUFFER,D);for(let tt=0;tt<b.locationSize;tt++)I(b.location+tt,Z/b.locationSize,K,F,Z*X,Z/b.locationSize*tt*X,st)}}else if(G!==void 0){let F=G[z];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(b.location,F);break;case 3:i.vertexAttrib3fv(b.location,F);break;case 4:i.vertexAttrib4fv(b.location,F);break;default:i.vertexAttrib1fv(b.location,F)}}}}y()}function E(){q();for(let O in n){let N=n[O];for(let B in N){let C=N[B];for(let V in C){let W=C[V];for(let G in W)h(W[G].object),delete W[G];delete C[V]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let N=n[O.id];for(let B in N){let C=N[B];for(let V in C){let W=C[V];for(let G in W)h(W[G].object),delete W[G];delete C[V]}}delete n[O.id]}function x(O){for(let N in n){let B=n[N];for(let C in B){let V=B[C];if(V[O.id]===void 0)continue;let W=V[O.id];for(let G in W)h(W[G].object),delete W[G];delete V[O.id]}}}function S(O){for(let N in n){let B=n[N],C=O.isInstancedMesh===!0?O.id:0,V=B[C];if(V!==void 0){for(let W in V){let G=V[W];for(let z in G)h(G[z].object),delete G[z];delete V[W]}delete B[C],Object.keys(B).length===0&&delete n[N]}}}function q(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function ag(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Je&&x!==Nn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:I,maxFragmentUniforms:T,maxSamples:E,samples:M}}function lg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,I=y*4,T=m.clippingState||null;l.value=T,T=h(g,d,I,u);for(let E=0;E!==I;++E)T[E]=e[E];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=u+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let I=0,T=u;I!==v;++I,T+=4)a.copy(f[I]).applyMatrix4(y,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Qr=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:ns});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=Qe),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ju=256,cg=3,hg=20,Md=256,Sd=16,ug=3,dg=new H,fg=new ne,xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Te(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=dg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(fg));let p=new Gs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,qc(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Xs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-cg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rs||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ug)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qu(i,t,e){return new Qr(i,{minFilter:hi,generateMipmaps:t,type:hn,colorSpace:_r,depthBuffer:e})}function ta(i,t,e){return new Ve({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ge,blending:ns,depthTest:!1,depthWrite:!1})}function pg(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function mg(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function gg(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function td(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Co||u===Ro)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Qr(g.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Co||u===Ro,v=u===rs||u===Xs;if(g||v){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new xl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new xl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Co?d.mapping=rs:u===Ro&&(d.mapping=Xs),d}function l(d){let u=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,I=p.count>=65535?br:Sr,T=new I(Math.ceil(y/3)*6,1),E=T.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,q=0;S<y;S+=3){let P=x[S+0],O=x[S+1],N=x[S+2];E[q++]=P,E[q++]=O,E[q++]=O,E[q++]=N,E[q++]=N,E[q++]=P}}else{m=p.version;for(let x=0,S=0;x<y;x+=3){let q=x+0,P=x+1,O=x+2;E[S++]=q,E[S++]=P,E[S++]=P,E[S++]=O,E[S++]=O,E[S++]=q}}T.version=m;let M=r.get(g);M&&t.remove(M),r.set(g,T)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function yg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let v=0;for(let p=0;p<u;p++)v+=d[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let q=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],I=0;u===!0&&(I=1),g===!0&&(I=2),v===!0&&(I=3);let T=o.attributes.position.count*I,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let M=new Float32Array(T*E*4*f),x=new Mr(M,T,E,f);x.type=Nn,x.needsUpdate=!0;let S=I*4;for(let P=0;P<f;P++){let O=p[P],N=m[P],B=y[P],C=T*E*4*P;for(let V=0;V<O.count;V++){let W=V*S;u===!0&&(s.fromBufferAttribute(O,V),M[C+W+0]=s.x,M[C+W+1]=s.y,M[C+W+2]=s.z,M[C+W+3]=0),g===!0&&(s.fromBufferAttribute(N,V),M[C+W+4]=s.x,M[C+W+5]=s.y,M[C+W+6]=s.z,M[C+W+7]=0),v===!0&&(s.fromBufferAttribute(B,V),M[C+W+8]=s.x,M[C+W+9]=s.y,M[C+W+10]=s.z,M[C+W+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Dt(T,E)},n.set(o,d),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function bg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var wg={[Ac]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Tg(i,t,e,n,s,r){let a=new ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new le;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,f),u=new ts(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,I=[],T=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),l!==null&&l.setSize(E,M);for(let x=0;x<I.length;x++){let S=I[x];S.setSize&&S.setSize(E,M)}},this.setEffects=function(E){I=E,T=I.length>0&&I[0].isRenderPass===!0;let M=a.width,x=a.height;I.length>0&&o===null&&(o=new ze(M,x,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(M,x,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&I.some(q=>q.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Dn(M,x),r===!0&&(c.format=ui,c.type=as)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let q=0;q<I.length;q++){let P=I[q];P.setSize&&P.setSize(M,x),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,M){if(p||E.toneMapping===Xn&&I.length===0)return!1;if(y=M,M!==null){let x=M.width,S=M.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return T===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Xn,!0},this.hasRenderPass=function(){return T},this.end=function(E,M){E.toneMapping=m,p=!0;let x=a,S=o;for(let q=0;q<I.length;q++){let P=I[q];P.enabled!==!1&&(P.render(E,S,x,M),P.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,f.defines={},ue.getTransfer(g)===ge&&(f.defines.SRGB_TRANSFER="");let q=wg[v];q&&(f.defines[q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(y),E.render(d,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var bd=new Ze,wd=new Dn(1,1),Td=new Rr(1),Ad=new Mr,Ed=new ja,Cd=new Cr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),Le(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),Le(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Le(e,n)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function yl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(wd):r=bd,e.setTexture2D(t||r,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(Td):r=Cd,e.setTextureCube(t||r,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function Xg(i){switch(i){case 5126:return Ag;case 35664:return Eg;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Zg(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Jg(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Kg(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jg(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qg(i,t){i.uniform1iv(this.addr,t)}function tx(i,t){i.uniform2iv(this.addr,t)}function ex(i,t){i.uniform3iv(this.addr,t)}function nx(i,t){i.uniform4iv(this.addr,t)}function ix(i,t){i.uniform1uiv(this.addr,t)}function sx(i,t){i.uniform2uiv(this.addr,t)}function rx(i,t){i.uniform3uiv(this.addr,t)}function ax(i,t){i.uniform4uiv(this.addr,t)}function ox(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yl(wd):a=bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lx(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function cx(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yl(Td):a=Cd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function ux(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return Kg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function dx(i,t,e){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),a=th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new nh(o,i,t):new ih(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new sh(o),od(e,f)),e=f}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);dx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fx=37297,px=0;function mx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new ie;function gx(i){ue._getMatrix(cd,ue.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mx(i.getShaderSource(t),o)}else return r}function xx(i,t){let e=gx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _x={[Ac]:"Linear",[Ec]:"Reinhard",[Cc]:"Cineon",[Hr]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function vx(i,t){let e=_x[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new H;function yx(){ue.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Sx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(wx,Tx)}function Tx(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Ax,Ex)}function Ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Cx={[es]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function Rx(i){return Cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[Xs]:"ENVMAP_MODE_REFRACTION"};function Ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function Dx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[i.combine]||"ENVMAP_BLENDING_NONE"}function Nx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Rx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ix(e),f=Dx(e),d=Mx(e),u=Sx(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(jr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(v=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Xn?vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=rh(a),a=ud(a,e),a=dd(a,e),o=rh(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,I=m+p+o,T=ld(s,s.VERTEX_SHADER,y),E=ld(s,s.FRAGMENT_SHADER,I);s.attachShader(g,T),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(E)||"",C=O.trim(),V=N.trim(),W=B.trim(),G=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,E);else{let b=hd(s,T,"vertex"),L=hd(s,E,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+b+`
`+L)}else C!==""?jt("WebGLProgram: Program Info Log:",C):(V===""||W==="")&&(z=!1);z&&(P.diagnostics={runnable:G,programLog:C,vertexShader:{log:V,prefix:v},fragmentShader:{log:W,prefix:p}})}s.deleteShader(T),s.deleteShader(E),x=new Ys(s,g),S=bx(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(g,fx)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var Ux=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function Fx(i){return i===Ni||i===Jr||i===Kr}function Ox(i,t,e,n,s,r){let a=new Fs,o=new ah,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,q,P,O,N){let B=P.fog,C=O.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||V,W),z=d[x.type],b=n.precision;x.precision!==null&&(b=n.getMaxPrecision(x.precision),b!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",b,"instead."));let L=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,F=L!==void 0?L.length:0,Z=0;C.morphAttributes.position!==void 0&&(Z=1),C.morphAttributes.normal!==void 0&&(Z=2),C.morphAttributes.color!==void 0&&(Z=3);let Y,D,K,X;if(z){let Et=Yn[z];Y=Et.vertexShader,D=Et.fragmentShader}else{Y=x.vertexShader,D=x.fragmentShader;let Et=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,Et,Jt),K=Et.id,X=Jt.id}let st=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),lt=O.isInstancedMesh===!0,pt=O.isBatchedMesh===!0,yt=!!x.map,bt=!!x.matcap,wt=!!G,St=wt&&G.isPMREMTexture===!0,Ot=!!x.aoMap,It=!!x.lightMap,Nt=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,te=!!x.displacementMap,Kt=!!x.emissiveMap,Zt=!!x.metalnessMap,Qt=!!x.roughnessMap,re=x.anisotropy>0,R=x.clearcoat>0,_t=x.diffuseRoughness>0,xt=x.dispersion>0,mt=x.retroreflectivity>0,et=x.iridescence>0,Ct=x.sheen>0,Mt=x.transmission>0,vt=re&&!!x.anisotropyMap,A=R&&!!x.clearcoatMap,_=R&&!!x.clearcoatNormalMap,k=R&&!!x.clearcoatRoughnessMap,Q=_t&&!!x.diffuseRoughnessMap,j=et&&!!x.iridescenceMap,gt=et&&!!x.iridescenceThicknessMap,dt=Ct&&!!x.sheenColorMap,$=Ct&&!!x.sheenRoughnessMap,it=!!x.specularMap,ft=!!x.specularColorMap,U=!!x.specularIntensityMap,ht=Mt&&!!x.transmissionMap,ct=Mt&&!!x.thicknessMap,Rt=!!x.gradientMap,Tt=!!x.alphaMap,At=x.alphaTest>0,Vt=!!x.alphaHash,nt=!!x.extensions,at=Xn;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(at=i.toneMapping);let Pt=St?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ft={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:D,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:X,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:b,batching:pt,batchingColor:pt&&O._colorsTexture!==null,instancing:lt,instancingColor:lt&&O.instanceColor!==null,instancingMorph:lt&&O.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:bt,envMap:wt,envMapMode:wt&&G.mapping,envMapPMREM:St,envMapMaxLod:St?Pt.length-1:null,envMapSize:St?Pt[0].width:null,aoMap:Ot,lightMap:It,bumpMap:Nt,normalMap:qt,displacementMap:te,emissiveMap:Kt,normalMapObjectSpace:qt&&x.normalMapType===Fu,normalMapTangentSpace:qt&&x.normalMapType===fl,packedNormalMap:qt&&x.normalMapType===fl&&Fx(x.normalMap.format),metalnessMap:Zt,roughnessMap:Qt,anisotropy:re,anisotropyMap:vt,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:k,diffuseRoughness:_t,diffuseRoughnessMap:Q,dispersion:xt,retroreflection:mt,iridescence:et,iridescenceMap:j,iridescenceThicknessMap:gt,sheen:Ct,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:it,specularColorMap:ft,specularIntensityMap:U,transmission:Mt,transmissionMap:ht,thicknessMap:ct,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:At,alphaHash:Vt,combine:x.combine,mapUv:yt&&u(x.map.channel),aoMapUv:Ot&&u(x.aoMap.channel),lightMapUv:It&&u(x.lightMap.channel),bumpMapUv:Nt&&u(x.bumpMap.channel),normalMapUv:qt&&u(x.normalMap.channel),displacementMapUv:te&&u(x.displacementMap.channel),emissiveMapUv:Kt&&u(x.emissiveMap.channel),metalnessMapUv:Zt&&u(x.metalnessMap.channel),roughnessMapUv:Qt&&u(x.roughnessMap.channel),anisotropyMapUv:vt&&u(x.anisotropyMap.channel),clearcoatMapUv:A&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(x.sheenRoughnessMap.channel),specularMapUv:it&&u(x.specularMap.channel),specularColorMapUv:ft&&u(x.specularColorMap.channel),specularIntensityMapUv:U&&u(x.specularIntensityMap.channel),transmissionMapUv:ht&&u(x.transmissionMap.channel),thicknessMapUv:ct&&u(x.thicknessMap.channel),alphaMapUv:Tt&&u(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(qt||re),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(yt||Tt),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:Kt&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Me,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let q in x.defines)S.push(q),S.push(x.defines[q]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],q;if(S){let P=Yn[S];q=Ju.clone(P.uniforms)}else q=x.uniforms;return q}function I(x,S){let q=h.get(S);return q!==void 0?++q.usedTimes:(q=new Nx(i,S,x,s),c.push(q),h.set(S,q)),q}function T(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:M}}function Bx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,v,p,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function l(d,u,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let I=o(d,u,g,v,p,m);g.transmission>0?n.push(I):g.transparent===!0?s.push(I):e.push(I)}function c(d,u,g,v,p,m){let y=o(d,u,g,v,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||zx),n.length>1&&n.sort(u||md),s.length>1&&s.sort(u||md)}function f(){for(let d=t,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new ne};break;case"SpotLight":e={position:new H,direction:new H,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hx=0;function Wx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xx(i){let t=new Vx,e=Gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new pe,a=new pe;function o(c){let h=0,f=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,g=0,v=0,p=0,m=0,y=0,I=0,T=0,E=0,M=0,x=0,S=0,q=0,P=0;c.sort(Wx);for(let N=0,B=c.length;N<B;N++){let C=c[N],V=C.color,W=C.intensity,G=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ni?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=V.r*W,f+=V.g*W,d+=V.b*W;else if(C.isLightProbe){for(let b=0;b<9;b++)n.probe[b].addScaledVector(C.sh.coefficients[b],W);P++}else if(C.isSunLight){let b=t.get(C);if(b.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,F=e.get(C);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=F,n.sunShadowMap[g]=z;let Z=L.getViewportCount();for(let Y=0;Y<Z;Y++)n.sunShadowMatrix[v+Y]=L.getMatrix(Y),n.sunShadowCascade[v+Y]=L._cascadeData[Y];v+=Z,g++}n.sun[u]=b,u++}else if(C.isDirectionalLight){let b=t.get(C);if(b.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,F=e.get(C);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=b,p++}else if(C.isSpotLight){let b=t.get(C);b.position.setFromMatrixPosition(C.matrixWorld),b.color.copy(V).multiplyScalar(W),b.distance=G,b.coneCos=Math.cos(C.angle),b.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),b.decay=C.decay,n.spot[y]=b;let L=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,L.updateMatrices(C),C.castShadow&&q++),n.spotLightMatrix[y]=L.matrix,C.castShadow){let F=e.get(C);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=z,x++}y++}else if(C.isRectAreaLight){let b=t.get(C);b.color.copy(V).multiplyScalar(W),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),n.rectArea[I]=b,I++}else if(C.isPointLight){let b=t.get(C);if(b.color.copy(C.color).multiplyScalar(C.intensity),b.distance=C.distance,b.decay=C.decay,C.castShadow){let L=C.shadow,F=e.get(C);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,F.shadowCameraNear=L.camera.near,F.shadowCameraFar=L.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=b,m++}else if(C.isHemisphereLight){let b=t.get(C);b.skyColor.copy(C.color).multiplyScalar(W),b.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[T]=b,T++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let O=n.hash;(O.sunLength!==u||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==y||O.rectAreaLength!==I||O.hemiLength!==T||O.numSunShadows!==g||O.numDirectionalShadows!==E||O.numPointShadows!==M||O.numSpotShadows!==x||O.numSpotMaps!==S||O.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=I,n.point.length=m,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-q,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=q,n.numLightProbes=P,O.sunLength=u,O.directionalLength=p,O.pointLength=m,O.spotLength=y,O.rectAreaLength=I,O.hemiLength=T,O.numSunShadows=g,O.numDirectionalShadows=E,O.numPointShadows=M,O.numSpotShadows=x,O.numSpotMaps=S,O.numLightProbes=P,n.version=Hx++)}function l(c,h){let f=0,d=0,u=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,I=c.length;y<I;y++){let T=c[y];if(T.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),f++}else if(T.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(T.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(T.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function xd(i){let t=new Xx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`,Jx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Kx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],_d=new pe,$r=new H,eh=new H;function $x(i,t,e){let n=new Ri,s=new Dt,r=new Dt,a=new xe,o=new mo,l=new go,c={},h=e.maxTextureSize,f={[Di]:Ge,[Ge]:Di,[Me]:Me},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Yx,fragmentShader:Zx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let m=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===fu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let q=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ns),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(V=>V.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,V=M.length;C<V;C++){let W=M[C],G=W.shadow;if(G===void 0){jt("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let z=G.getFrameExtents();s.multiply(z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,G.mapSize.y=r.y));let b=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=b,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hs){if(W.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ze(s.x,s.y,{format:Ni,type:hn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new Dn(s.x,s.y,Nn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue}else W.isPointLight?(G.map=new Qr(s.x),G.map.depthTexture=new Rr(s.x,cn)):(G.map=new ze(s.x,s.y),G.map.depthTexture=new Dn(s.x,s.y,cn)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=oi,this.type===es?(G.map.depthTexture.compareFunction=b?Vc:kc,G.map.depthTexture.minFilter=Qe,G.map.depthTexture.magFilter=Qe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let L=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,S);let F=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Z=0;Z<L;Z++){let Y=G.getCamera(Z);if(W.isPointLight){let D=G.camera,K=G.matrix,X=W.distance||D.far;X!==D.far&&(D.far=X,D.updateProjectionMatrix()),$r.setFromMatrixPosition(W.matrixWorld),D.position.copy($r),eh.copy(D.position),eh.add(Jx[Z]),D.up.copy(Kx[Z]),D.lookAt(eh),D.updateMatrixWorld(),K.makeTranslation(-$r.x,-$r.y,-$r.z),_d.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G._frustum.setFromProjectionMatrix(_d,D.coordinateSystem,D.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(G.map),i.clear());let D=G.getViewport(Z);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),N.viewport(a)}n=G.getFrustum(Z),T(x,S,Y,W,F,this.type)}G.isPointLightShadow!==!0&&this.type===Hs&&y(G,S),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(q,P,O)};function y(M,x){let S=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new ze(s.x,s.y,{format:Ni,type:hn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,v,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,u,v,null)}function I(M,x,S,q){let P=null,O=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)P=O;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=P.uuid,B=x.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let V=C[B];V===void 0&&(V=P.clone(),C[B]=V,x.addEventListener("dispose",E)),P=V}if(P.visible=x.visible,P.wireframe=x.wireframe,q===Hs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=S}return P}function T(M,x,S,q,P,O){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===Hs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=t.update(M),V=M.material;if(Array.isArray(V)){let W=C.groups;for(let G=0,z=W.length;G<z;G++){let b=W[G],L=V[b.materialIndex];if(L&&L.visible){let F=I(M,L,q,O);M.onBeforeShadow(i,M,x,S,C,F,b),i.renderBufferDirect(S,null,C,F,M,b),M.onAfterShadow(i,M,x,S,C,F,b)}}}else if(V.visible){let W=I(M,V,q,O);M.onBeforeShadow(i,M,x,S,C,W,null),i.renderBufferDirect(S,null,C,W,M,null),M.onAfterShadow(i,M,x,S,C,W,null)}}let B=M.children;for(let C=0,V=B.length;C<V;C++)T(B[C],x,S,q,P,O)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let q=c[S],P=M.target.uuid;P in q&&(q[P].dispose(),delete q[P])}}}function jx(i,t){function e(){let U=!1,ht=new xe,ct=null,Rt=new xe(0,0,0,0);return{setMask:function(Tt){ct!==Tt&&!U&&(i.colorMask(Tt,Tt,Tt,Tt),ct=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,At,Vt,nt,at){at===!0&&(Tt*=nt,At*=nt,Vt*=nt),ht.set(Tt,At,Vt,nt),Rt.equals(ht)===!1&&(i.clearColor(Tt,At,Vt,nt),Rt.copy(ht))},reset:function(){U=!1,ct=null,Rt.set(-1,0,0,0)}}}function n(){let U=!1,ht=!1,ct=null,Rt=null,Tt=null;return{setReversed:function(At){if(ht!==At){let Vt=t.get("EXT_clip_control");At?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ht=At;let nt=Tt;Tt=null,this.setClear(nt)}},getReversed:function(){return ht},setTest:function(At){At?tt(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(At){ct!==At&&!U&&(i.depthMask(At),ct=At)},setFunc:function(At){if(ht&&(At=qu[At]),Rt!==At){switch(At){case Ga:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=At}},setLocked:function(At){U=At},setClear:function(At){Tt!==At&&(Tt=At,ht&&(At=1-At),i.clearDepth(At))},reset:function(){U=!1,ct=null,Rt=null,Tt=null,ht=!1}}}function s(){let U=!1,ht=null,ct=null,Rt=null,Tt=null,At=null,Vt=null,nt=null,at=null;return{setTest:function(Pt){U||(Pt?tt(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Pt){ht!==Pt&&!U&&(i.stencilMask(Pt),ht=Pt)},setFunc:function(Pt,Ft,Et){(ct!==Pt||Rt!==Ft||Tt!==Et)&&(i.stencilFunc(Pt,Ft,Et),ct=Pt,Rt=Ft,Tt=Et)},setOp:function(Pt,Ft,Et){(At!==Pt||Vt!==Ft||nt!==Et)&&(i.stencilOp(Pt,Ft,Et),At=Pt,Vt=Ft,nt=Et)},setLocked:function(Pt){U=Pt},setClear:function(Pt){at!==Pt&&(i.clearStencil(Pt),at=Pt)},reset:function(){U=!1,ht=null,ct=null,Rt=null,Tt=null,At=null,Vt=null,nt=null,at=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],v=null,p=!1,m=null,y=null,I=null,T=null,E=null,M=null,x=null,S=new ne(0,0,0),q=0,P=!1,O=null,N=null,B=null,C=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,z=0,b=i.getParameter(i.VERSION);b.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(b)[1]),G=z>=1):b.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),G=z>=2);let L=null,F={},Z=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),D=new xe().fromArray(Z),K=new xe().fromArray(Y);function X(U,ht,ct,Rt){let Tt=new Uint8Array(4),At=i.createTexture();i.bindTexture(U,At),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ct;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ht+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return At}let st={};st[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(Is),Nt(!1),qt(yc),tt(i.CULL_FACE),Ot(ns);function tt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function pt(U,ht){return d[U]!==ht?(i.bindFramebuffer(U,ht),d[U]=ht,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function yt(U,ht){let ct=g,Rt=!1;if(U){ct=u.get(ht),ct===void 0&&(ct=[],u.set(ht,ct));let Tt=U.textures;if(ct.length!==Tt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Vt=Tt.length;At<Vt;At++)ct[At]=i.COLOR_ATTACHMENT0+At;ct.length=Tt.length,Rt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ct)}function bt(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let wt={[ss]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};wt[xu]=i.MIN,wt[_u]=i.MAX;let St={[vu]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(U,ht,ct,Rt,Tt,At,Vt,nt,at,Pt){if(U===ns){p===!0&&(lt(i.BLEND),p=!1);return}if(p===!1&&(tt(i.BLEND),p=!0),U!==pu){if(U!==m||Pt!==P){if((y!==ss||E!==ss)&&(i.blendEquation(i.FUNC_ADD),y=ss,E=ss),Pt)switch(U){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}I=null,T=null,M=null,x=null,S.set(0,0,0),q=0,m=U,P=Pt}return}Tt=Tt||ht,At=At||ct,Vt=Vt||Rt,(ht!==y||Tt!==E)&&(i.blendEquationSeparate(wt[ht],wt[Tt]),y=ht,E=Tt),(ct!==I||Rt!==T||At!==M||Vt!==x)&&(i.blendFuncSeparate(St[ct],St[Rt],St[At],St[Vt]),I=ct,T=Rt,M=At,x=Vt),(nt.equals(S)===!1||at!==q)&&(i.blendColor(nt.r,nt.g,nt.b,at),S.copy(nt),q=at),m=U,P=!1}function It(U,ht){U.side===Me?lt(i.CULL_FACE):tt(i.CULL_FACE);let ct=U.side===Ge;ht&&(ct=!ct),Nt(ct),U.blending===Ws&&U.transparent===!1?Ot(ns):Ot(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Rt=U.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){O!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),O=U)}function qt(U){U!==uu?(tt(i.CULL_FACE),U!==N&&(U===yc?i.cullFace(i.BACK):U===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),N=U}function te(U){U!==B&&(G&&i.lineWidth(U),B=U)}function Kt(U,ht,ct){U?(tt(i.POLYGON_OFFSET_FILL),(C!==ht||V!==ct)&&(C=ht,V=ct,a.getReversed()&&(ht=-ht,ct=-ct),i.polygonOffset(ht,ct))):lt(i.POLYGON_OFFSET_FILL)}function Zt(U){U?tt(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Qt(U){U===void 0&&(U=i.TEXTURE0+W-1),L!==U&&(i.activeTexture(U),L=U)}function re(U,ht,ct){ct===void 0&&(L===null?ct=i.TEXTURE0+W-1:ct=L);let Rt=F[ct];Rt===void 0&&(Rt={type:void 0,texture:void 0},F[ct]=Rt),(Rt.type!==U||Rt.texture!==ht)&&(L!==ct&&(i.activeTexture(ct),L=ct),i.bindTexture(U,ht||st[U]),Rt.type=U,Rt.texture=ht)}function R(){let U=F[L];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function mt(){try{i.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function et(){try{i.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function vt(){try{i.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function A(){try{i.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function _(){try{i.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function k(){try{i.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Q(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function j(U,ht){f[U]!==ht&&(i.pixelStorei(U,ht),f[U]=ht)}function gt(U){D.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),D.copy(U))}function dt(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function $(U,ht){let ct=c.get(ht);ct===void 0&&(ct=new WeakMap,c.set(ht,ct));let Rt=ct.get(U);Rt===void 0&&(Rt=i.getUniformBlockIndex(ht,U.name),i.uniformBlockBinding(ht,Rt,Rt),ct.set(U,Rt))}function it(U,ht,ct){let Tt=c.get(ht).get(U);l[Tt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ct),l[Tt]=ct)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},L=null,F={},d={},l={},u=new WeakMap,g=[],v=null,p=!1,m=null,y=null,I=null,T=null,E=null,M=null,x=null,S=new ne(0,0,0),q=0,P=!1,O=null,N=null,B=null,C=null,V=null,D.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:lt,bindFramebuffer:pt,drawBuffers:yt,useProgram:bt,setBlending:Ot,setMaterial:It,setFlipSided:Nt,setCullFace:qt,setLineWidth:te,setPolygonOffset:Kt,setScissorTest:Zt,activeTexture:Qt,bindTexture:re,unbindTexture:R,compressedTexImage2D:_t,compressedTexImage3D:xt,texImage2D:_,texImage3D:k,pixelStorei:j,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:it,texStorage2D:vt,texStorage3D:A,texSubImage2D:mt,texSubImage3D:et,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Mt,scissor:gt,viewport:dt,reset:ft}}function Qx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,_){return p?new OffscreenCanvas(A,_):Ds("canvas")}function y(A,_,k){let Q=1,j=vt(A);if((j.width>k||j.height>k)&&(Q=k/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let gt=Math.floor(Q*j.width),dt=Math.floor(Q*j.height);d===void 0&&(d=m(gt,dt));let $=_?m(gt,dt):d;return $.width=gt,$.height=dt,$.getContext("2d").drawImage(A,0,0,gt,dt),jt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+gt+"x"+dt+")."),$}else return"data"in A&&jt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function I(A){return A.generateMipmaps}function T(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,_,k,Q,j,gt=!1){if(A!==null){if(i[A]!==void 0)return i[A];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;Q&&(dt=t.get("EXT_texture_norm16"),dt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),k===i.SHORT&&dt&&($=dt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),_===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),k===i.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),_===i.RGB&&(k===i.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),k===i.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let it=gt?vr:ue.getTransfer(j);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=it===ge?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),k===i.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,_){let k;return A?_===null||_===cn||_===as?k=i.DEPTH24_STENCIL8:_===Nn?k=i.DEPTH32F_STENCIL8:_===qs&&(k=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===cn||_===as?k=i.DEPTH_COMPONENT24:_===Nn?k=i.DEPTH_COMPONENT32F:_===qs&&(k=i.DEPTH_COMPONENT16),k}function S(A,_){return I(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ue&&A.minFilter!==Qe?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function q(A){let _=new WeakRef(A);n.get(A).__ref=_,g.add(_),v.register(A,_,_)}function P(A){let _=n.get(A).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function O(A){B(A.target)}function N(A){C(A.target)}function B(A){A.removeEventListener("dispose",O),P(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function C(A){A.removeEventListener("dispose",N),P(A),z(A)}function V(){for(let A of g){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?C(_):B(_))}g.clear(),f.clear()}function W(A){let _=n.get(A);if(_.__webglInit===void 0)return;let k=A.source,Q=u.get(k);if(Q){let j=Q[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(Q).length===0&&u.delete(k)}n.remove(A)}function G(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let k=A.source,Q=u.get(k);delete Q[_.__cacheKey],a.memory.textures--}function z(A){let _=n.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&B(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let gt=0;gt<_.__webglFramebuffer[j].length;gt++)i.deleteFramebuffer(_.__webglFramebuffer[j][gt]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Q=A.textures;for(let j=0,gt=Q.length;j<gt;j++){let dt=n.get(Q[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(Q[j])}n.remove(A)}let b=0;function L(){b=0}function F(){return b}function Z(A){b=A}function Y(){let A=b;return A>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),b+=1,A}function D(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function K(A,_){let k=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let Q=A.image;if(Q===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(k,A,_);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function X(A,_){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){It(k,A,_);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function st(A,_){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){It(k,A,_);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function tt(A,_){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Nt(k,A,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let lt={[kn]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[ai]:i.MIRRORED_REPEAT},pt={[Ue]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},yt={[Bu]:i.NEVER,[Gc]:i.ALWAYS,[zu]:i.LESS,[kc]:i.LEQUAL,[ku]:i.EQUAL,[Vc]:i.GEQUAL,[Vu]:i.GREATER,[Gu]:i.NOTEQUAL};function bt(A,_){if(_.type===Nn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Qe||_.magFilter===Po||_.magFilter===Wr||_.magFilter===hi||_.minFilter===Qe||_.minFilter===Po||_.minFilter===Wr||_.minFilter===hi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,lt[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,lt[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,lt[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pt[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pt[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ue||_.minFilter!==Wr&&_.minFilter!==hi||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function wt(A,_){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",O),q(_));let Q=_.source,j=u.get(Q);j===void 0&&(j={},u.set(Q,j));let gt=D(_);if(gt!==A.__cacheKey){j[gt]===void 0&&(j[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[gt].usedTimes++;let dt=j[A.__cacheKey];dt!==void 0&&(j[A.__cacheKey].usedTimes--,dt.usedTimes===0&&G(_)),A.__cacheKey=gt,A.__webglTexture=j[gt].texture}return k}function St(A,_,k){return Math.floor(Math.floor(A/k)/_)}function Ot(A,_,k,Q){let gt=A.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,k,Q,_.data);else{gt.sort((U,ht)=>U.start-ht.start);let dt=0;for(let U=1;U<gt.length;U++){let ht=gt[dt],ct=gt[U],Rt=ht.start+ht.count,Tt=St(ct.start,_.width,4),At=St(ht.start,_.width,4);ct.start<=Rt+1&&Tt===At&&St(ct.start+ct.count-1,_.width,4)===Tt?ht.count=Math.max(ht.count,ct.start+ct.count-ht.start):(++dt,gt[dt]=ct)}gt.length=dt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let U=0,ht=gt.length;U<ht;U++){let ct=gt[U],Rt=Math.floor(ct.start/4),Tt=Math.ceil(ct.count/4),At=Rt%_.width,Vt=Math.floor(Rt/_.width),nt=Tt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,At,Vt,nt,at,k,Q,_.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function It(A,_,k){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);let j=wt(A,_),gt=_.source;e.bindTexture(Q,A.__webglTexture,i.TEXTURE0+k);let dt=n.get(gt);if(gt.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let at=ue.getPrimaries(ue.workingColorSpace),Pt=_.colorSpace===un?null:ue.getPrimaries(_.colorSpace),Ft=_.colorSpace===un||at===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let it=y(_.image,!1,s.maxTextureSize);it=Mt(_,it);let ft=r.convert(_.format,_.colorSpace),U=r.convert(_.type),ht=M(_.internalFormat,ft,U,_.normalized,_.colorSpace,_.isVideoTexture);bt(Q,_);let ct,Rt=_.mipmaps,Tt=_.isVideoTexture!==!0,At=dt.__version===void 0||j===!0,Vt=gt.dataReady,nt=S(_,it);if(_.isDepthTexture)ht=x(_.format===ui,_.type),At&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,ht,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,ht,it.width,it.height,0,ft,U,null));else if(_.isDataTexture)if(Rt.length>0){Tt&&At&&e.texStorage2D(i.TEXTURE_2D,nt,ht,Rt[0].width,Rt[0].height);for(let at=0,Pt=Rt.length;at<Pt;at++)ct=Rt[at],Tt?Vt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ct.width,ct.height,ft,U,ct.data):e.texImage2D(i.TEXTURE_2D,at,ht,ct.width,ct.height,0,ft,U,ct.data);_.generateMipmaps=!1}else Tt?(At&&e.texStorage2D(i.TEXTURE_2D,nt,ht,it.width,it.height),Vt&&Ot(_,it,ft,U)):e.texImage2D(i.TEXTURE_2D,0,ht,it.width,it.height,0,ft,U,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Tt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ht,Rt[0].width,Rt[0].height,it.depth);for(let at=0,Pt=Rt.length;at<Pt;at++)if(ct=Rt[at],_.format!==Un)if(ft!==null)if(Tt){if(Vt)if(_.layerUpdates.size>0){let Ft=Qc(ct.width,ct.height,_.format,_.type);for(let Et of _.layerUpdates){let Jt=ct.data.subarray(Et*Ft/ct.data.BYTES_PER_ELEMENT,(Et+1)*Ft/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Et,ct.width,ct.height,1,ft,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,ct.width,ct.height,it.depth,ft,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,ht,ct.width,ct.height,it.depth,0,ct.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,ct.width,ct.height,it.depth,ft,U,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,ht,ct.width,ct.height,it.depth,0,ft,U,ct.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Tt&&At&&e.texStorage2D(i.TEXTURE_2D,nt,ht,Rt[0].width,Rt[0].height);for(let at=0,Pt=Rt.length;at<Pt;at++)ct=Rt[at],_.format!==Un?ft!==null?Tt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,ct.width,ct.height,ft,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,at,ht,ct.width,ct.height,0,ct.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Vt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ct.width,ct.height,ft,U,ct.data):e.texImage2D(i.TEXTURE_2D,at,ht,ct.width,ct.height,0,ft,U,ct.data)}else if(_.isDataArrayTexture)if(Tt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ht,it.width,it.height,it.depth),Vt)if(_.layerUpdates.size>0){let at=Qc(it.width,it.height,_.format,_.type);for(let Pt of _.layerUpdates){let Ft=it.data.subarray(Pt*at/it.data.BYTES_PER_ELEMENT,(Pt+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,it.width,it.height,1,ft,U,Ft)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,U,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,it.width,it.height,it.depth,0,ft,U,it.data);else if(_.isData3DTexture)Tt?(At&&e.texStorage3D(i.TEXTURE_3D,nt,ht,it.width,it.height,it.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,U,it.data)):e.texImage3D(i.TEXTURE_3D,0,ht,it.width,it.height,it.depth,0,ft,U,it.data);else if(_.isFramebufferTexture){if(At)if(Tt)e.texStorage2D(i.TEXTURE_2D,nt,ht,it.width,it.height);else{let at=it.width,Pt=it.height;for(let Ft=0;Ft<nt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,ht,at,Pt,0,ft,U,null),at>>=1,Pt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),it.parentNode!==at){at.appendChild(it),f.add(_),at.onpaint=Pt=>{let Ft=Pt.changedElements;for(let Et of f)Ft.includes(Et.image)&&(Et.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Ft=i.RGBA,Et=i.RGBA,Jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ft,Et,Jt,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Tt&&At){let at=vt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,nt,ht,at.width,at.height)}for(let at=0,Pt=Rt.length;at<Pt;at++)ct=Rt[at],Tt?Vt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ft,U,ct):e.texImage2D(i.TEXTURE_2D,at,ht,ft,U,ct);_.generateMipmaps=!1}else if(Tt){if(At){let at=vt(it);e.texStorage2D(i.TEXTURE_2D,nt,ht,at.width,at.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,U,it)}else e.texImage2D(i.TEXTURE_2D,0,ht,ft,U,it);I(_)&&_.mipmapsAutoUpdate===!0&&T(Q),dt.__version=gt.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Nt(A,_,k){if(_.image.length!==6)return;let Q=wt(A,_),j=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let gt=n.get(j);if(j.version!==gt.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let dt=ue.getPrimaries(ue.workingColorSpace),$=_.colorSpace===un?null:ue.getPrimaries(_.colorSpace),it=_.colorSpace===un||dt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=_.isCompressedTexture||_.image[0].isCompressedTexture,U=_.image[0]&&_.image[0].isDataTexture,ht=[];for(let Et=0;Et<6;Et++)!ft&&!U?ht[Et]=y(_.image[Et],!0,s.maxCubemapSize):ht[Et]=U?_.image[Et].image:_.image[Et],ht[Et]=Mt(_,ht[Et]);let ct=ht[0],Rt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),At=M(_.internalFormat,Rt,Tt,_.normalized,_.colorSpace),Vt=_.isVideoTexture!==!0,nt=gt.__version===void 0||Q===!0,at=j.dataReady,Pt=S(_,ct);bt(i.TEXTURE_CUBE_MAP,_);let Ft;if(_.isDepthTexture){if(At=x(_.format===ui,_.type),nt)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,ct.width,ct.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,ct.width,ct.height,0,Rt,Tt,null)}else if(ft){Vt&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,At,ct.width,ct.height);for(let Et=0;Et<6;Et++){Ft=ht[Et].mipmaps;for(let Jt=0;Jt<Ft.length;Jt++){let de=Ft[Jt];_.format!==Un?Rt!==null?Vt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt,0,0,de.width,de.height,Rt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt,At,de.width,de.height,0,de.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt,0,0,de.width,de.height,Rt,Tt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt,At,de.width,de.height,0,Rt,Tt,de.data)}}}else{if(Ft=_.mipmaps,Vt&&nt){Ft.length>0&&Pt++;let Et=vt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,At,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(U){Vt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ht[Et].width,ht[Et].height,Rt,Tt,ht[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,ht[Et].width,ht[Et].height,0,Rt,Tt,ht[Et].data);for(let Jt=0;Jt<Ft.length;Jt++){let He=Ft[Jt].image[Et].image;Vt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt+1,0,0,He.width,He.height,Rt,Tt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt+1,At,He.width,He.height,0,Rt,Tt,He.data)}}else{Vt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Rt,Tt,ht[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,Rt,Tt,ht[Et]);for(let Jt=0;Jt<Ft.length;Jt++){let de=Ft[Jt];Vt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt+1,0,0,Rt,Tt,de.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Jt+1,At,Rt,Tt,de.image[Et])}}}I(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),gt.__version=j.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function qt(A,_,k,Q,j,gt){let dt=r.convert(k.format,k.colorSpace),$=r.convert(k.type),it=M(k.internalFormat,dt,$,k.normalized,k.colorSpace),ft=n.get(_),U=n.get(k);if(U.__renderTarget=_,!ft.__hasExternalTextures){let ht=Math.max(1,_.width>>gt),ct=Math.max(1,_.height>>gt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,gt,it,ht,ct,_.depth,0,dt,$,null):e.texImage2D(j,gt,it,ht,ct,0,dt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,j,U.__webglTexture,0,mt(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,j,U.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(A,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let Q=_.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,gt=x(_.stencilBuffer,j),dt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),gt,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),gt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,gt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,A)}else{let Q=_.textures;for(let j=0;j<Q.length;j++){let gt=Q[j],dt=r.convert(gt.format,gt.colorSpace),$=r.convert(gt.type),it=M(gt.internalFormat,dt,$,gt.normalized,gt.colorSpace);et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),it,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),it,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,it,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(A,_,k){let Q=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(_.depthTexture);j.__renderTarget=_;let gt=Q?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||gt.width!==_.width||gt.height!==_.height)&&(gt.width=_.width,gt.height=_.height,_.depthTexture.needsUpdate=!0),Q?tt(_.depthTexture,0):K(_.depthTexture,0);let dt=j.__webglTexture,$=mt(_),it=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ft=_.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===oi)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,it,dt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ft,it,dt,0);else if(_.depthTexture.format===ui)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,it,dt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ft,it,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(A){let _=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",j)};Q.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=Q}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(k)for(let Q=0;Q<6;Q++)Kt(_.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?Kt(_.__webglFramebuffer[0],A,0):Kt(_.__webglFramebuffer,A,0);else if(k){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),te(_.__webglDepthbuffer[Q],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,gt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),te(_.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(A,_,k){let Q=n.get(A);_!==void 0&&qt(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Zt(A)}function re(A){let _=A.texture,k=n.get(A),Q=n.get(_);A.addEventListener("dispose",N),q(A);let j=A.textures,gt=A.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),gt){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let it=0;it<_.mipmaps.length;it++)k.__webglFramebuffer[$][it]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(dt)for(let $=0,it=j.length;$<it;$++){let ft=n.get(j[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&et(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let it=j[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ft=r.convert(it.format,it.colorSpace),U=r.convert(it.type),ht=M(it.internalFormat,ft,U,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),ct=mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,ht,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),te(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),bt(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)qt(k.__webglFramebuffer[$][it],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else qt(k.__webglFramebuffer[$],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);I(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,it=j.length;$<it;$++){let ft=j[$],U=n.get(ft),ht=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,U.__webglTexture),bt(ht,ft),qt(k.__webglFramebuffer,A,ft,i.COLOR_ATTACHMENT0+$,ht,0),I(ft)&&T(ht)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,Q.__webglTexture),bt($,_),_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)qt(k.__webglFramebuffer[it],A,_,i.COLOR_ATTACHMENT0,$,it);else qt(k.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,$,0);I(_)?T($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Zt(A)}function R(A){let _=A.textures;for(let k=0,Q=_.length;k<Q;k++){let j=_[k];if(I(j)&&j.mipmapsAutoUpdate===!0){let gt=E(A),dt=n.get(j).__webglTexture;e.bindTexture(gt,dt),T(gt),e.unbindTexture()}}}let _t=[];function xt(A){if(A.samples>0){if(et(A)===!1){let _=A.textures,k=A.width,Q=A.height,j=i.COLOR_BUFFER_BIT,gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(A),$=_.length>1;if($)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let U=n.get(_[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,j,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&_t.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let U=n.get(_[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function mt(A){return Math.min(s.maxSamples,A.samples)}function et(A){let _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ct(A){let _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function Mt(A,_){let k=A.colorSpace,Q=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==_r&&k!==un&&(ue.getTransfer(k)===ge?(Q!==Un||j!==Je)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",k)),_}function vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=L,this.getTextureUnits=F,this.setTextureUnits=Z,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=tt,this.rebindTextures=Qt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=et,this.dispose=V}function t_(i,t){function e(n,s=un){let r,a=ue.getTransfer(s);if(n===Je)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===Un)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===Jr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Go)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Kr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",p=new lh,m={},y=e.getContextAttributes(),I=null,T=null,E=[],M=[],x=new Dt,S=null,q=null,P=new Oe;P.viewport=new xe;let O=new Oe;O.viewport=new xe;let N=[P,O],B=new Eo,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=E[D];return K===void 0&&(K=new Os,E[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=E[D];return K===void 0&&(K=new Os,E[D]=K),K.getGripSpace()},this.getHand=function(D){let K=E[D];return K===void 0&&(K=new Os,E[D]=K),K.getHandSpace()};function W(D){let K=M.indexOf(D.inputSource);if(K===-1)return;let X=E[K];X!==void 0&&(X.update(D.inputSource,D.frame,c||a),X.dispatchEvent({type:D.type,data:D.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",z);for(let D=0;D<E.length;D++){let K=M[D];K!==null&&(M[D]=null,E[D].disconnect(K))}C=null,V=null,p.reset();for(let D in m)delete m[D];if(t.setRenderTarget(I),u=null,d=null,f=null,s=null,T=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),q!==null){let D=q.camera;D.fov=q.fov,D.zoom=q.zoom,D.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,st=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=y.stencil?ui:oi,st=y.stencil?as:cn);let lt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new ze(d.textureWidth,d.textureHeight,{format:Un,type:Je,depthTexture:new Dn(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new ze(u.framebufferWidth,u.framebufferHeight,{format:Un,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(D){for(let K=0;K<D.removed.length;K++){let X=D.removed[K],st=M.indexOf(X);st>=0&&(M[st]=null,E[st].disconnect(X))}for(let K=0;K<D.added.length;K++){let X=D.added[K],st=M.indexOf(X);if(st===-1){for(let lt=0;lt<E.length;lt++)if(lt>=M.length){M.push(X),st=lt;break}else if(M[lt]===null){M[lt]=X,st=lt;break}if(st===-1)break}let tt=E[st];tt&&tt.connect(X)}}function b(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let K=D.near,X=D.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(X=p.depthFar)),B.near=O.near=P.near=K,B.far=O.far=P.far=X,(C!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,V=B.far),B.layers.mask=D.layers.mask|6,P.layers.mask=B.layers.mask&-5,O.layers.mask=B.layers.mask&-3;let st=D.parent,tt=B.cameras;b(B,st);for(let lt=0;lt<tt.length;lt++)b(tt[lt],st);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),q===null&&D.isPerspectiveCamera&&(q={camera:D,fov:D.fov,zoom:D.zoom}),L(D,B,st)};function L(D,K,X){X===null?D.matrix.copy(K.matrixWorld):(D.matrix.copy(X.matrixWorld),D.matrix.invert(),D.matrix.multiply(K.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Zi*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=D)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(D){return m[D]};let F=null;function Z(D,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let X=h.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let st=!1;X.length!==B.cameras.length&&(B.cameras.length=0,st=!0);for(let yt=0;yt<X.length;yt++){let bt=X[yt],wt=null;if(u!==null)wt=u.getViewport(bt);else{let Ot=f.getViewSubImage(d,bt);wt=Ot.viewport,yt===0&&(t.setRenderTargetTextures(T,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(T))}let St=N[yt];St===void 0&&(St=new Oe,St.layers.enable(yt),St.viewport=new xe,N[yt]=St),St.matrix.fromArray(bt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(bt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(wt.x,wt.y,wt.width,wt.height),yt===0&&(B.matrix.copy(St.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),st===!0&&B.cameras.push(St)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let yt=f.getDepthInformation(X[0]);yt&&yt.isValid&&yt.texture&&p.init(yt,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<X.length;yt++){let bt=X[yt].camera;if(bt){let wt=m[bt];wt||(wt=new Pr,m[bt]=wt);let St=f.getCameraImage(bt);wt.sourceTexture=St}}}}for(let X=0;X<E.length;X++){let st=M[X],tt=E[X];st!==null&&tt!==void 0&&tt.update(st,K,c||a)}F&&F(D,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Y=new vd;Y.setAnimationLoop(Z),this.setAnimationLoop=function(D){F=D},this.dispose=function(){}}},i_=new pe,Rd=new ie;Rd.set(-1,0,0,0,1,0,0,0,1);function s_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Kc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,I,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,I):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ge&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ge&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),I=y.envMap,T=y.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(T)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,I){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=I*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ge&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,t,e,n){let s={},r={};function a(y,I){let T=I.program;n.uniformBlockBinding(y,T,s[y.id])}function o(y,I){let T=s[y.id];T===void 0&&(g(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",p));let E=I.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let I=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(y){let I=s[y.id],T=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let M=0,x=T.length;M<x;M++){let S=T[M];if(Array.isArray(S))for(let q=0,P=S.length;q<P;q++)h(S[q],M,q,E);else h(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,I,T,E){if(d(y,I,T,E)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let q=0;q<x.length;q++){let P=x[q],O=v(P,!0);f(P,y.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function f(y,I,T){typeof y=="number"||typeof y=="boolean"?I[T]=y:y.isMatrix3?(I[T]=y.elements[0],I[T+1]=y.elements[1],I[T+2]=y.elements[2],I[T+3]=0,I[T+4]=y.elements[3],I[T+5]=y.elements[4],I[T+6]=y.elements[5],I[T+7]=0,I[T+8]=y.elements[6],I[T+9]=y.elements[7],I[T+10]=y.elements[8],I[T+11]=0):ArrayBuffer.isView(y)?I.set(y.subarray(0,I.length-T),T):y.toArray(I,T)}function d(y,I,T,E){let M=y.value,x=I+"_"+T;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let S=E[x],q=!1;for(let P=0;P<M.length;P++)u(M[P],S,P)===!0&&(q=!0);return q}return u(M,E,x)}function u(y,I,T){if(I[T]===void 0)return typeof y=="number"||typeof y=="boolean"?I[T]=y:ArrayBuffer.isView(y)?I[T]=y.slice():I[T]=y.clone(),!0;{let E=I[T];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return I[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let I=y.uniforms,T=0,E=16;for(let x=0,S=I.length;x<S;x++){let q=Array.isArray(I[x])?I[x]:[I[x]];for(let P=0,O=q.length;P<O;P++){let N=q[P],B=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(I[x])||Array.isArray(N.value),V=T;for(let G=0,z=B.length;G<z;G++){let b=B[G],L=v(b,C),F=T%E,Z=F%L.boundary,Y=F+Z;T+=Z,Y!==0&&E-Y<L.storage&&(T+=E-Y),G===0&&(V=T),T+=L.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((T-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let M=T%E;return M>0&&(T+=E-M),y.__size=T,y.__cache={},this}function v(y,I){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),I===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(y){let I=y.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function o_(){return qn===null&&(qn=new to(a_,16,16,Ni,hn),qn.name="DFG_LUT",qn.minFilter=Qe,qn.magFilter=Qe,qn.wrapS=mn,qn.wrapT=mn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var _l=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=u,p=new Set([Fo,Uo,No]),m=new Set([Je,cn,qs,as,Lo,Do]),y=new Uint32Array(4),I=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},E=null,M=null,x=[],S=[],q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,N=null,B=null,C=null,V=null;this._outputColorSpace=Pe;let W=0,G=0,z=null,b=-1,L=null,F=new xe,Z=new xe,Y=null,D=new ne(0),K=0,X=e.width,st=e.height,tt=1,lt=null,pt=null,yt=new xe(0,0,X,st),bt=new xe(0,0,X,st),wt=!1,St=new Ri,Ot=new eo,It=!1,Nt=!1,qt=new pe,te=new H,Kt=new xe,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function re(){return z===null?tt:1}let R=n;function _t(w,J){return e.getContext(w,J)}let xt,mt,et,Ct,Mt,vt,A,_,k,Q,j,gt,dt,$,it,ft,U,ht,ct,Rt,Tt,At,Vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Et,!1),R===null){let J="webgl2";if(R=_t(J,w),R===null)throw _t(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ee("WebGLRenderer: "+w.message),w}function nt(){xt=new _g(R),xt.init(),Tt=new t_(R,xt),mt=new og(R,xt,t,Tt),et=new jx(R,xt),mt.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),B=R.createFramebuffer(),C=R.createFramebuffer(),V=R.createFramebuffer(),Ct=new Mg(R),Mt=new Bx,vt=new Qx(R,xt,et,Mt,mt,Tt,Ct),A=new xg(P),_=new bp(R),At=new rg(R,_),k=new vg(R,_,Ct,At),Q=new bg(R,k,_,At,Ct),ht=new Sg(R,mt,vt),it=new lg(Mt),j=new Ox(P,A,xt,mt,At,it),gt=new s_(P,Mt),dt=new kx,$=new qx(xt),U=new sg(P,A,et,Q,g,l),ft=new $x(P,Q,mt),Vt=new r_(R,Ct,mt,et),ct=new ag(R,xt,Ct),Rt=new yg(R,xt,Ct),Ct.programs=j.programs,P.capabilities=mt,P.extensions=xt,P.properties=Mt,P.renderLists=dt,P.shadowMap=ft,P.state=et,P.info=Ct}v!==Je&&(q=new Tg(v,e.width,e.height,o,s,r));let at=new ch(P,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(w){w!==void 0&&(tt=w,this.setSize(X,st,!1))},this.getSize=function(w){return w.set(X,st)},this.setSize=function(w,J,ut=!0){if(at.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,st=J,e.width=Math.floor(w*tt),e.height=Math.floor(J*tt),ut===!0&&(e.style.width=w+"px",e.style.height=J+"px"),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(X*tt,st*tt).floor()},this.setDrawingBufferSize=function(w,J,ut){X=w,st=J,tt=ut,e.width=Math.floor(w*ut),e.height=Math.floor(J*ut),this.setViewport(0,0,w,J)},this.setEffects=function(w){if(v===Je){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let J=0;J<w.length;J++)if(w[J].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,J,ut,rt){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,J,ut,rt),et.viewport(F.copy(yt).multiplyScalar(re()).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,J,ut,rt){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,J,ut,rt),et.scissor(Z.copy(bt).multiplyScalar(re()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(w){et.setScissorTest(wt=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,ut=!0){let rt=0;if(w){let ot=!1;if(z!==null){let Ut=z.texture.format;ot=p.has(Ut)}if(ot){let Ut=z.texture.type,Ht=m.has(Ut),Lt=U.getClearColor(),zt=U.getClearAlpha(),Yt=Lt.r,se=Lt.g,ce=Lt.b;Ht?(y[0]=Yt,y[1]=se,y[2]=ce,y[3]=zt,R.clearBufferuiv(R.COLOR,0,y)):(I[0]=Yt,I[1]=se,I[2]=ce,I[3]=zt,R.clearBufferiv(R.COLOR,0,I))}else rt|=R.COLOR_BUFFER_BIT}J&&(rt|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(rt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&R.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U.dispose(),dt.dispose(),$.dispose(),vt.dispose(),Mt.dispose(),A.dispose(),Q.dispose(),k.dispose(),At.dispose(),Vt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",$n),at.removeEventListener("sessionend",hs),wn.stop()};function Pt(w){w.preventDefault(),yr("WebGLRenderer: Context Lost."),O=!0}function Ft(){yr("WebGLRenderer: Context Restored."),O=!1;let w=Ct.autoReset,J=ft.enabled,ut=ft.autoUpdate,rt=ft.needsUpdate,ot=ft.type;nt(),Ct.autoReset=w,ft.enabled=J,ft.autoUpdate=ut,ft.needsUpdate=rt,ft.type=ot}function Et(w){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Jt(w){let J=w.target;J.removeEventListener("dispose",Jt),de(J)}function de(w){He(w),Mt.remove(w)}function He(w){let J=Mt.get(w).programs;J!==void 0&&(J.forEach(function(ut){j.releaseProgram(ut)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,ut,rt,ot,Ut){J===null&&(J=Zt);let Ht=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Lt=ir(w,J,ut,rt,ot);et.setMaterial(rt,Ht);let zt=ut.index,Yt=1;if(rt.wireframe===!0){if(zt=k.getWireframeAttribute(ut),zt===void 0)return;Yt=2}let se=ut.drawRange,ce=ut.attributes.position,Wt=se.start*Yt,he=(se.start+se.count)*Yt;Ut!==null&&(Wt=Math.max(Wt,Ut.start*Yt),he=Math.min(he,(Ut.start+Ut.count)*Yt)),zt!==null?(Wt=Math.max(Wt,0),he=Math.min(he,zt.count)):ce!=null&&(Wt=Math.max(Wt,0),he=Math.min(he,ce.count));let Ee=he-Wt;if(Ee<0||Ee===1/0)return;At.setup(ot,rt,Lt,ut,zt);let ve,_e=ct;if(zt!==null&&(ve=_.get(zt),_e=Rt,_e.setIndex(ve)),ot.isMesh)rt.wireframe===!0?(et.setLineWidth(rt.wireframeLinewidth*re()),_e.setMode(R.LINES)):_e.setMode(R.TRIANGLES);else if(ot.isLine){let We=rt.linewidth;We===void 0&&(We=1),et.setLineWidth(We*re()),ot.isLineSegments?_e.setMode(R.LINES):ot.isLineLoop?_e.setMode(R.LINE_LOOP):_e.setMode(R.LINE_STRIP)}else ot.isPoints?_e.setMode(R.POINTS):ot.isSprite&&_e.setMode(R.TRIANGLES);if(ot.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))_e.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let We=ot._multiDrawStarts,Xt=ot._multiDrawCounts,$e=ot._multiDrawCount,me=zt?_.get(zt).bytesPerElement:1,Gi=Mt.get(rt).currentProgram.getUniforms();for(let Xe=0;Xe<$e;Xe++)Gi.setValue(R,"_gl_DrawID",Xe),_e.render(We[Xe]/me,Xt[Xe])}else if(ot.isInstancedMesh)_e.renderInstances(Wt,Ee,ot.count);else if(ut.isInstancedBufferGeometry){let We=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Xt=Math.min(ut.instanceCount,We);_e.renderInstances(Wt,Ee,Xt)}else _e.render(Wt,Ee)};function bn(w,J,ut,rt){N!==null&&w.isNodeMaterial&&N.setObject(rt,w),It===!0&&it.setState(w,ut,!1),w.transparent===!0&&w.side===Me&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,Tn(w,J,rt),w.side=Di,w.needsUpdate=!0,Tn(w,J,rt),w.side=Me):Tn(w,J,rt)}this.compile=function(w,J,ut=null){ut===null&&(ut=w),N!==null&&N.renderStart(w,J,ut),M=$.get(ut),M.init(J),S.push(M),ut.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(M.pushLight(ot),ot.castShadow&&M.pushShadow(ot))}),w!==ut&&w.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(M.pushLight(ot),ot.castShadow&&M.pushShadow(ot))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Nt=this.localClippingEnabled,It=it.init(this.clippingPlanes,Nt),It===!0&&it.setGlobalState(this.clippingPlanes,J),N!==null&&ft.render(M.state.shadowsArray,ut,J);let rt=new Set;return w.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ut=ot.material;if(Ut)if(Array.isArray(Ut))for(let Ht=0;Ht<Ut.length;Ht++){let Lt=Ut[Ht];bn(Lt,ut,J,ot),rt.add(Lt)}else bn(Ut,ut,J,ot),rt.add(Ut)}),M=S.pop(),N!==null&&N.renderEnd(),rt},this.compileAsync=function(w,J,ut=null){let rt=this.compile(w,J,ut);return new Promise(ot=>{function Ut(){if(rt.forEach(function(Ht){let zt=Mt.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&rt.delete(Ht)}),rt.size===0){ot(w);return}setTimeout(Ut,10)}xt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let zi=null;function On(w){zi&&zi(w)}function $n(){wn.stop()}function hs(){wn.start()}let wn=new vd;wn.setAnimationLoop(On),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(w){zi=w,at.setAnimationLoop(w),w===null?wn.stop():wn.start()},at.addEventListener("sessionstart",$n),at.addEventListener("sessionend",hs),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(w,J);let ut=at.enabled===!0&&at.isPresenting===!0,rt=q!==null&&(z===null||ut)&&q.begin(P,z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(J),J=at.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,J,z),M=$.get(w,S.length),M.init(J),M.state.textureUnits=vt.getTextureUnits(),S.push(M),qt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Ot.setFromArrayCamera(J):St.setFromProjectionMatrix(qt,gn,J.reversedDepth),Nt=this.localClippingEnabled,It=it.init(this.clippingPlanes,Nt),E=dt.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ht=P.xr.getDepthSensingMesh();Ht!==null&&Bn(Ht,J,-1/0,P.sortObjects)}Bn(w,J,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),P.sortObjects===!0&&E.sort(lt,pt),Qt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Qt&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),It===!0&&it.beginShadows();let ot=M.state.shadowsArray;if(ft.render(ot,w,J),It===!0&&it.endShadows(),(rt&&q.hasRenderPass())===!1){let Ht=E.opaque,Lt=E.transmissive;if(M.setupLights(),J.isArrayCamera){let zt=J.cameras;if(Lt.length>0)for(let Yt=0,se=zt.length;Yt<se;Yt++){let ce=zt[Yt];er(Ht,Lt,w,ce)}Qt&&U.render(w);for(let Yt=0,se=zt.length;Yt<se;Yt++){let ce=zt[Yt];us(E,w,ce,ce.viewport)}}else Lt.length>0&&er(Ht,Lt,w,J),Qt&&U.render(w),us(E,w,J)}z!==null&&G===0&&(vt.updateMultisampleRenderTarget(z),vt.updateRenderTargetMipmap(z)),rt&&q.end(P),w.isScene===!0&&w.onAfterRender(P,w,J),At.resetDefaultState(),b=-1,L=null,S.pop(),S.length>0?(M=S[S.length-1],vt.setTextureUnits(M.state.textureUnits),It===!0&&it.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,N!==null&&N.renderEnd()};function Bn(w,J,ut,rt){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)ut=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ht=J.isArrayCamera?Ot:St;if(!w.frustumCulled||w.intersectsFrustum(Ht)){rt&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qt);let Lt=Q.update(w),zt=w.material;zt.visible&&E.push(w,Lt,zt,ut,Kt.z,null,J)}}else if(w.isMesh||w.isLine||w.isPoints){let Ht=J.isArrayCamera?Ot:St;if(!w.frustumCulled||w.intersectsFrustum(Ht)){let Lt=Q.update(w),zt=w.material;if(rt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Kt.copy(Lt.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(qt)),Array.isArray(zt)){let Yt=Lt.groups;for(let se=0,ce=Yt.length;se<ce;se++){let Wt=Yt[se],he=zt[Wt.materialIndex];he&&he.visible&&E.push(w,Lt,he,ut,Kt.z,Wt,J)}}else zt.visible&&E.push(w,Lt,zt,ut,Kt.z,null,J)}}}let Ut=w.children;for(let Ht=0,Lt=Ut.length;Ht<Lt;Ht++)Bn(Ut[Ht],J,ut,rt)}function us(w,J,ut,rt){let{opaque:ot,transmissive:Ut,transparent:Ht}=w;M.setupLightsView(ut),It===!0&&it.setGlobalState(P.clippingPlanes,ut),rt&&et.viewport(F.copy(rt)),ot.length>0&&yi(ot,J,ut),Ut.length>0&&yi(Ut,J,ut),Ht.length>0&&yi(Ht,J,ut),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function er(w,J,ut,rt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[rt.id]===void 0){let Wt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[rt.id]=new ze(1,1,{generateMipmaps:!0,type:Wt?hn:Je,minFilter:hi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Ut=M.state.transmissionRenderTarget[rt.id],Ht=rt.viewport||F;Ut.setSize(Ht.z*P.transmissionResolutionScale,Ht.w*P.transmissionResolutionScale);let Lt=P.getRenderTarget(),zt=P.getActiveCubeFace(),Yt=P.getActiveMipmapLevel();P.setRenderTarget(Ut),P.getClearColor(D),K=P.getClearAlpha(),K<1&&P.setClearColor(16777215,.5),P.clear(),Qt&&U.render(ut);let se=P.toneMapping;P.toneMapping=Xn;let ce=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),M.setupLightsView(rt),It===!0&&it.setGlobalState(P.clippingPlanes,rt),yi(w,ut,rt),vt.updateMultisampleRenderTarget(Ut),vt.updateRenderTargetMipmap(Ut),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let he=0,Ee=J.length;he<Ee;he++){let ve=J[he],{object:_e,geometry:We,material:Xt,group:$e}=ve;if(Xt.side===Me&&_e.layers.test(rt.layers)){let me=Xt.side;Xt.side=Ge,Xt.needsUpdate=!0,ki(_e,ut,rt,We,Xt,$e),Xt.side=me,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(vt.updateMultisampleRenderTarget(Ut),vt.updateRenderTargetMipmap(Ut))}P.setRenderTarget(Lt,zt,Yt),P.setClearColor(D,K),ce!==void 0&&(rt.viewport=ce),P.toneMapping=se}function yi(w,J,ut){let rt=J.isScene===!0?J.overrideMaterial:null;for(let ot=0,Ut=w.length;ot<Ut;ot++){let Ht=w[ot],{object:Lt,geometry:zt,group:Yt}=Ht,se=Ht.material;se.allowOverride===!0&&rt!==null&&(se=rt),Lt.layers.test(ut.layers)&&ki(Lt,J,ut,zt,se,Yt)}}function ki(w,J,ut,rt,ot,Ut){N!==null&&ot.isNodeMaterial&&N.setObject(w,ot),w.onBeforeRender(P,J,ut,rt,ot,Ut),w.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ot.onBeforeRender(P,J,ut,rt,w,Ut),ot.transparent===!0&&ot.side===Me&&ot.forceSinglePass===!1?(ot.side=Ge,ot.needsUpdate=!0,P.renderBufferDirect(ut,J,rt,ot,w,Ut),ot.side=Di,ot.needsUpdate=!0,P.renderBufferDirect(ut,J,rt,ot,w,Ut),ot.side=Me):P.renderBufferDirect(ut,J,rt,ot,w,Ut),w.onAfterRender(P,J,ut,rt,ot,Ut)}function Mi(w){let J=0;for(let ut of w)ut.texture!==null&&J++;return J}function Tn(w,J,ut){J.isScene!==!0&&(J=Zt);let rt=Mt.get(w),ot=M.state.lights,Ut=M.state.shadowsArray,Ht=ot.state.version,Lt=j.getParameters(w,ot.state,Ut,J,ut,M.state.lightProbeGridArray),zt=j.getProgramCacheKey(Lt),Yt=rt.programs;rt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?J.environment:null,rt.fog=J.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;rt.envMap=A.get(w.envMap||rt.environment,se),rt.envMapRotation=rt.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",Jt),Yt=new Map,rt.programs=Yt,rt.programVariants=new Map);let ce=Yt.get(zt);if(ce!==void 0){if(rt.currentProgram===ce&&rt.lightsStateVersion===Ht)return Vi(w,Lt),ce}else Lt.uniforms=j.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,ut,Lt),w.onBeforeCompile(Lt,P),ce=j.acquireProgram(Lt,zt),Yt.set(zt,ce),rt.uniforms=Lt.uniforms;let Wt=rt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Wt.clippingPlanes=it.uniform),Vi(w,Lt),rt.needsLights=Ol(w),rt.lightsStateVersion=Ht,rt.needsLights&&(Wt.ambientLightColor.value=ot.state.ambient,Wt.lightProbe.value=ot.state.probe,Wt.sunLights.value=ot.state.sun,Wt.sunLightShadows.value=ot.state.sunShadow,Wt.directionalLights.value=ot.state.directional,Wt.directionalLightShadows.value=ot.state.directionalShadow,Wt.spotLights.value=ot.state.spot,Wt.spotLightShadows.value=ot.state.spotShadow,Wt.rectAreaLights.value=ot.state.rectArea,Wt.ltc_1.value=ot.state.rectAreaLTC1,Wt.ltc_2.value=ot.state.rectAreaLTC2,Wt.pointLights.value=ot.state.point,Wt.pointLightShadows.value=ot.state.pointShadow,Wt.hemisphereLights.value=ot.state.hemi,Wt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Wt.sunShadowCascade.value=ot.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ot.state.spotLightMatrix,Wt.spotLightMap.value=ot.state.spotLightMap,Wt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Mi(M.state.lightProbeGridArray),rt.currentProgram=ce,rt.uniformsList=null,ce}function nr(w,J,ut,rt,ot){let Ut=Mt.get(w),Ht=Ut.currentProgram.id+","+rt+","+ot,Lt=Ut.programVariants.get(Ht);return Lt===void 0?(Lt=Tn(w,J,ut),Ut.programVariants.set(Ht,Lt)):(Ut.currentProgram=Lt,Ut.uniformsList=null,Ut.outputColorSpace=rt,Ut.toneMapping=ot),Lt}function jn(w){if(w.uniformsList===null){let J=w.currentProgram.getUniforms();w.uniformsList=Ys.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Vi(w,J){let ut=Mt.get(w);ut.outputColorSpace=J.outputColorSpace,ut.batching=J.batching,ut.batchingColor=J.batchingColor,ut.instancing=J.instancing,ut.instancingColor=J.instancingColor,ut.instancingMorph=J.instancingMorph,ut.skinning=J.skinning,ut.morphTargets=J.morphTargets,ut.morphNormals=J.morphNormals,ut.morphColors=J.morphColors,ut.morphTargetsCount=J.morphTargetsCount,ut.numClippingPlanes=J.numClippingPlanes,ut.numIntersection=J.numClipIntersection,ut.vertexAlphas=J.vertexAlphas,ut.vertexTangents=J.vertexTangents,ut.toneMapping=J.toneMapping}function ir(w,J,ut,rt,ot){J.isScene!==!0&&(J=Zt),vt.resetTextureUnits();let Ut=J.fog,Ht=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?J.environment:null,Lt=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ue.workingColorSpace,zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Yt=A.get(rt.envMap||Ht,zt),se=rt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ce=!!ut.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Wt=!!ut.morphAttributes.position,he=!!ut.morphAttributes.normal,Ee=!!ut.morphAttributes.color,ve=Xn;rt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ve=P.toneMapping);let _e=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,We=_e!==void 0?_e.length:0,Xt=Mt.get(rt),$e=M.state.lights;if(It===!0&&(Nt===!0||w!==L)){let Se=w===L&&rt.id===b;it.setState(rt,w,Se)}let me=!1,Gi=!1;rt.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==$e.state.version||ot.isBatchedMesh&&Xt.batching===!1||!ot.isBatchedMesh&&Xt.batching===!0||ot.isBatchedMesh&&Xt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Xt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Xt.instancing===!1||!ot.isInstancedMesh&&Xt.instancing===!0||ot.isSkinnedMesh&&Xt.skinning===!1||!ot.isSkinnedMesh&&Xt.skinning===!0||ot.isInstancedMesh&&Xt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Xt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Xt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Xt.instancingMorph===!1&&ot.morphTexture!==null||Xt.envMap!==Yt||rt.fog===!0&&Xt.fog!==Ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==it.numPlanes||Xt.numIntersection!==it.numIntersection)||Xt.vertexAlphas!==se||Xt.vertexTangents!==ce||Xt.morphTargets!==Wt||Xt.morphNormals!==he||Xt.morphColors!==Ee||Xt.morphTargetsCount!==We||Xt.numLightProbeGrids!==Mi(M.state.lightProbeGridArray)?me=!0:(Xt.outputColorSpace!==Lt||Xt.toneMapping!==ve)&&(Gi=!0):(me=!0,Xt.__version=rt.version);let Xe=Xt.currentProgram;(me===!0||Gi===!0)&&(Xe=Gi===!0?nr(rt,J,ot,Lt,ve):Tn(rt,J,ot),N&&rt.isNodeMaterial&&N.onUpdateProgram(rt,Xe,Xt));let ua=!1,Si=!1,Hi=!1,fe=Xe.getUniforms(),Fe=Xt.uniforms;if(et.useProgram(Xe.program)&&(ua=!0,Si=!0,Hi=!0),rt.id!==b&&(b=rt.id,Si=!0),ua||L!==w){et.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(R,"projectionMatrix",w.projectionMatrix),fe.setValue(R,"viewMatrix",w.matrixWorldInverse);let De=fe.map.cameraPosition;De!==void 0&&De.setValue(R,te.setFromMatrixPosition(w.matrixWorld)),mt.logarithmicDepthBuffer&&fe.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&fe.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),L!==w&&(L=w,Si=!0,Hi=!0)}if(Xt.needsLights&&($e.state.sunShadowMap.length>0&&fe.setValue(R,"sunShadowMap",$e.state.sunShadowMap,vt),$e.state.directionalShadowMap.length>0&&fe.setValue(R,"directionalShadowMap",$e.state.directionalShadowMap,vt),$e.state.spotShadowMap.length>0&&fe.setValue(R,"spotShadowMap",$e.state.spotShadowMap,vt),$e.state.pointShadowMap.length>0&&fe.setValue(R,"pointShadowMap",$e.state.pointShadowMap,vt)),ot.isSkinnedMesh){fe.setOptional(R,ot,"bindMatrix"),fe.setOptional(R,ot,"bindMatrixInverse");let Se=ot.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),fe.setValue(R,"boneTexture",Se.boneTexture,vt))}ot.isBatchedMesh&&(fe.setOptional(R,ot,"batchingTexture"),fe.setValue(R,"batchingTexture",ot._matricesTexture,vt),fe.setOptional(R,ot,"batchingIdTexture"),fe.setValue(R,"batchingIdTexture",ot._indirectTexture,vt),fe.setOptional(R,ot,"batchingColorTexture"),ot._colorsTexture!==null&&fe.setValue(R,"batchingColorTexture",ot._colorsTexture,vt));let An=ut.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ht.update(ot,ut,Xe),(Si||Xt.receiveShadow!==ot.receiveShadow)&&(Xt.receiveShadow=ot.receiveShadow,fe.setValue(R,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&J.environment!==null&&(Fe.envMapIntensity.value=J.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=o_()),Si){if(fe.setValue(R,"toneMappingExposure",P.toneMappingExposure),Xt.needsLights&&Fl(Fe,Hi),Ut&&rt.fog===!0&&gt.refreshFogUniforms(Fe,Ut),gt.refreshMaterialUniforms(Fe,rt,tt,st,M.state.transmissionRenderTarget[w.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Se=T,De=0;for(let Qn of M.state.lightProbeGridArray)Qn.texture!==null&&(Se.textures[De]=Qn.texture,Se.min[De]=Qn.boundingBox.min,Se.max[De]=Qn.boundingBox.max,Se.resolution[De]=Qn.resolution,De++);for(let Qn in Se)Se[Qn].length=De;Fe.probesSH.value=Se.textures,Fe.probesMin.value=Se.min,Fe.probesMax.value=Se.max,Fe.probesResolution.value=Se.resolution}Ys.upload(R,jn(Xt),Fe,vt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ys.upload(R,jn(Xt),Fe,vt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&fe.setValue(R,"center",ot.center),fe.setValue(R,"modelViewMatrix",ot.modelViewMatrix),fe.setValue(R,"normalMatrix",ot.normalMatrix),fe.setValue(R,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){let Se=rt.uniformsGroups;for(let De=0,Qn=Se.length;De<Qn;De++){let Th=Se[De];Vt.update(Th,Xe),Vt.bind(Th,Xe)}}return Xe}function Fl(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.sunLights.needsUpdate=J,w.sunLightShadows.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Ol(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,J,ut){let rt=Mt.get(w);rt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Mt.get(w.texture).__webglTexture=J,Mt.get(w.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ut,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){let ut=Mt.get(w);ut.__webglFramebuffer=J,ut.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(w,J=0,ut=0){z=w,W=J,G=ut;let rt=null,ot=!1,Ut=!1;if(w){let Lt=Mt.get(w);if(Lt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(R.FRAMEBUFFER,Lt.__webglFramebuffer),F.copy(w.viewport),Z.copy(w.scissor),Y=w.scissorTest,et.viewport(F),et.scissor(Z),et.setScissorTest(Y),b=-1;return}else if(Lt.__webglFramebuffer===void 0)vt.setupRenderTarget(w);else if(Lt.__hasExternalTextures)vt.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(Lt.__boundDepthTexture!==se){if(se!==null&&Mt.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ut=!0);let Yt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[J])?rt=Yt[J][ut]:rt=Yt[J],ot=!0):w.samples>0&&vt.useMultisampledRTT(w)===!1?rt=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?rt=Yt[ut]:rt=Yt,F.copy(w.viewport),Z.copy(w.scissor),Y=w.scissorTest}else F.copy(yt).multiplyScalar(tt).floor(),Z.copy(bt).multiplyScalar(tt).floor(),Y=wt;if(ut!==0&&(rt=B),et.bindFramebuffer(R.FRAMEBUFFER,rt)&&et.drawBuffers(w,rt),et.viewport(F),et.scissor(Z),et.setScissorTest(Y),ot){let Lt=Mt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt.__webglTexture,ut)}else if(Ut){let Lt=J;for(let zt=0;zt<w.textures.length;zt++){let Yt=Mt.get(w.textures[zt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,ut,Lt)}}else if(w!==null&&ut!==0){let Lt=Mt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,ut)}b=-1};function wh(w){let J=Mt.get(w);return(J.__readFormat!==w.format||J.__readType!==w.type)&&(J.__readFormat=w.format,J.__readType=w.type,J.__formatReadable=mt.textureFormatReadable(w.format),J.__typeReadable=mt.textureTypeReadable(w.type)),J}this.readRenderTargetPixels=function(w,J,ut,rt,ot,Ut,Ht,Lt=0){if(!(w&&w.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt){et.bindFramebuffer(R.FRAMEBUFFER,zt);try{let Yt=w.textures[Lt],se=Yt.format,ce=Yt.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Lt);let Wt=wh(Yt);if(Wt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-rt&&ut>=0&&ut<=w.height-ot&&R.readPixels(J,ut,rt,ot,Tt.convert(se),Tt.convert(ce),Ut)}finally{let Yt=z!==null?Mt.get(z).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,J,ut,rt,ot,Ut,Ht,Lt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt)if(J>=0&&J<=w.width-rt&&ut>=0&&ut<=w.height-ot){et.bindFramebuffer(R.FRAMEBUFFER,zt);let Yt=w.textures[Lt],se=Yt.format,ce=Yt.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Lt);let Wt=wh(Yt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,he),R.bufferData(R.PIXEL_PACK_BUFFER,Ut.byteLength,R.STREAM_READ),R.readPixels(J,ut,rt,ot,Tt.convert(se),Tt.convert(ce),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Ee=z!==null?Mt.get(z).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,Ee);let ve=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Xu(R,ve,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,he),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ut),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(he),R.deleteSync(ve),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,ut=0){let rt=Math.pow(2,-ut),ot=Math.floor(w.image.width*rt),Ut=Math.floor(w.image.height*rt),Ht=J!==null?J.x:0,Lt=J!==null?J.y:0;vt.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,ut,0,0,Ht,Lt,ot,Ut),et.unbindTexture()},this.copyTextureToTexture=function(w,J,ut=null,rt=null,ot=0,Ut=0){let Ht,Lt,zt,Yt,se,ce,Wt,he,Ee,ve=w.isCompressedTexture?w.mipmaps[Ut]:w.image;if(ut!==null)Ht=ut.max.x-ut.min.x,Lt=ut.max.y-ut.min.y,zt=ut.isBox3?ut.max.z-ut.min.z:1,Yt=ut.min.x,se=ut.min.y,ce=ut.isBox3?ut.min.z:0;else{let fe=Math.pow(2,-ot);Ht=Math.floor(ve.width*fe),Lt=Math.floor(ve.height*fe),w.isDataArrayTexture?zt=ve.depth:w.isData3DTexture?zt=Math.floor(ve.depth*fe):zt=1,Yt=0,se=0,ce=0}rt!==null?(Wt=rt.x,he=rt.y,Ee=rt.z):(Wt=0,he=0,Ee=0);let _e=Tt.convert(J.format),We=Tt.convert(J.type),Xt;J.isData3DTexture?(vt.setTexture3D(J,0),Xt=R.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(vt.setTexture2DArray(J,0),Xt=R.TEXTURE_2D_ARRAY):(vt.setTexture2D(J,0),Xt=R.TEXTURE_2D),et.activeTexture(R.TEXTURE0),et.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,J.flipY),et.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),et.pixelStorei(R.UNPACK_ALIGNMENT,J.unpackAlignment);let $e=et.getParameter(R.UNPACK_ROW_LENGTH),me=et.getParameter(R.UNPACK_IMAGE_HEIGHT),Gi=et.getParameter(R.UNPACK_SKIP_PIXELS),Xe=et.getParameter(R.UNPACK_SKIP_ROWS),ua=et.getParameter(R.UNPACK_SKIP_IMAGES);et.pixelStorei(R.UNPACK_ROW_LENGTH,ve.width),et.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve.height),et.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),et.pixelStorei(R.UNPACK_SKIP_ROWS,se),et.pixelStorei(R.UNPACK_SKIP_IMAGES,ce);let Si=w.isDataArrayTexture||w.isData3DTexture,Hi=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){let fe=Mt.get(w),Fe=Mt.get(J),An=Mt.get(fe.__renderTarget),Se=Mt.get(Fe.__renderTarget);et.bindFramebuffer(R.READ_FRAMEBUFFER,An.__webglFramebuffer),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let De=0;De<zt;De++)Si&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,ot,ce+De),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(J).__webglTexture,Ut,Ee+De)),R.blitFramebuffer(Yt,se,Yt+Ht,se+Lt,Wt,he,Wt+Ht,he+Lt,R.DEPTH_BUFFER_BIT,R.NEAREST);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ot!==0||w.isRenderTargetTexture||Mt.has(w)){let fe=Mt.get(w),Fe=Mt.get(J);et.bindFramebuffer(R.READ_FRAMEBUFFER,C),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,V);for(let An=0;An<zt;An++)Si?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.__webglTexture,ot,ce+An):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fe.__webglTexture,ot),Hi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fe.__webglTexture,Ut,Ee+An):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Fe.__webglTexture,Ut),ot!==0?R.blitFramebuffer(Yt,se,Yt+Ht,se+Lt,Wt,he,Wt+Ht,he+Lt,R.COLOR_BUFFER_BIT,R.NEAREST):Hi?R.copyTexSubImage3D(Xt,Ut,Wt,he,Ee+An,Yt,se,Ht,Lt):R.copyTexSubImage2D(Xt,Ut,Wt,he,Yt,se,Ht,Lt);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Hi?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Xt,Ut,Wt,he,Ee,Ht,Lt,zt,_e,We,ve.data):J.isCompressedArrayTexture?R.compressedTexSubImage3D(Xt,Ut,Wt,he,Ee,Ht,Lt,zt,_e,ve.data):R.texSubImage3D(Xt,Ut,Wt,he,Ee,Ht,Lt,zt,_e,We,ve):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ut,Wt,he,Ht,Lt,_e,We,ve.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ut,Wt,he,ve.width,ve.height,_e,ve.data):R.texSubImage2D(R.TEXTURE_2D,Ut,Wt,he,Ht,Lt,_e,We,ve);et.pixelStorei(R.UNPACK_ROW_LENGTH,$e),et.pixelStorei(R.UNPACK_IMAGE_HEIGHT,me),et.pixelStorei(R.UNPACK_SKIP_PIXELS,Gi),et.pixelStorei(R.UNPACK_SKIP_ROWS,Xe),et.pixelStorei(R.UNPACK_SKIP_IMAGES,ua),Ut===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&R.generateMipmap(Xt),et.unbindTexture()},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?vt.setTextureCube(w,0):w.isData3DTexture?vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?vt.setTexture2DArray(w,0):vt.setTexture2D(w,0),et.unbindTexture()},this.resetState=function(){W=0,G=0,z=null,et.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function Zn(i,[t,e,n],[s,r,a],o){return[i,t,e,n,Math.atan2(t-s,n-a),Math.atan2(r-e,Math.hypot(s-t,a-n)),o]}var ls=[Zn("\u0414\u0432\u043E\u0440 \u0441 \u0442\u043E\u043F\u0447\u0430\u043D\u043E\u043C",[.06,1.26,4.29],[-.016,1.021,0],47),Zn("\u0427\u0430\u0439 \u0432 \u043F\u0438\u0430\u043B\u0430\u0445",[-.41,.907,2.85],[-1.013,.511,1.72],33),Zn("\u0421\u044E\u0437\u0430\u043D\u0435",[-.41,1.18,2.48],[-1.576,.92,.62],50),Zn("\u041F\u043E\u0434 \u043B\u043E\u0437\u043E\u0439",[.82,1.33,1.64],[1.16,1.13,-2.33],53),Zn("\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0442",[1.08,.67,2.21],[.74,.34,.81],39),Zn("\u0410\u0431\u0430\u0436\u0443\u0440",[-.054,1.55,2.57],[-.76,1.73,1.22],37),Zn("\u0423 \u0430\u0440\u044B\u043A\u0430",[1.6,.81,.32],[.56,.69,-3.68],48),Zn("\u0421\u0438\u043D\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",[1.74,1.23,-1.28],[4.57,1.3,-8.5],36),Zn("\u041D\u0430 \u0442\u043E\u043F\u0447\u0430\u043D\u0435",[-1.71,.97,2.47],[.74,1.08,.27],52),Zn("\u041B\u0443\u043D\u043D\u0430\u044F \u043D\u043E\u0447\u044C",[.29,1.1,3.04],[1.18,1.53,-1.3],43)],hh=ls.map(i=>[...i.slice(1,6),Math.min(89,i[6]*1.65)]);hh[0]=[-.15,1.29,4.42,-.082,-.071,83];function Pd(i,t){let e=833,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,{sin:s,cos:r,PI:a}=Math,o=i.paint(768,768,(h,f,d)=>{h.fillStyle="#888",h.fillRect(0,0,f,d);for(let u=0;u<2200;u++){h.save(),h.translate(n()*f,n()*d),h.rotate((n()-.5)*2.65);let g=12+94*n(),v=5+n()*32,p=n()>.5?235:27,m=h.createLinearGradient(0,-v,0,v);m.addColorStop(0,"rgba("+[p,p,p,.01]+")"),m.addColorStop(.83,"rgba("+[p,p,p,.11]+")"),m.addColorStop(1,"rgba("+[p,p,p,.017]+")"),h.fillStyle=m,h.beginPath(),h.moveTo(-g,-v*.7),h.quadraticCurveTo(0,-v*1.1,g,-v*.6),h.lineTo(.9*g,v*.56),h.quadraticCurveTo(-.12*g,v*1.24,-g,v*.6),h.fill(),u%3===0&&(h.strokeStyle="rgba(245,245,245,.13)",h.lineWidth=.85,h.stroke()),h.restore()}for(let u=0;u<14e3;u++){let g=f*n(),v=d*n(),p=.35+2.6*n()**6;h.fillStyle="rgba(30,30,30,.27)",h.fillRect(g,v,p,p*.75),h.fillStyle="rgba(250,250,250,.26)",h.fillRect(g,v+p*.76,p,.65)}});o.colorSpace=un;let l=i.mat(14537403,{roughness:.94,map:o,bumpMap:o,bumpScale:.018});l.customProgramCacheKey=()=>"whitewash-4",l.onBeforeCompile=h=>{h.uniforms.phaseLight={value:i.illumination},h.fragmentShader=`uniform vec2 phaseLight;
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
 #include <opaque_fragment>`)};function c(h,f,d,u,g,v=!1,p=.34){let m=d-h,y=u-f,I=Math.hypot(m,y),T=-y/I,E=m/I,M=new le,x=[],S=[],q=[],P=Math.ceil(I*19),O=[[0,-.17],[0,.16],[0,.51],[0,.95],[0,1.48],[0,g-.12],[.006,g-.067],[.027,g-.028],[.062,g-.006],[p*.49,g],[p-.045,g-.016],[p,g-.087],[p,-.17]],N=O.length;for(let B=0;B<=P;B++){let C=B/P,V=I*C,W=(.022*s(V*3.1+h)+.009*r(V*8.6+f)+.005*s(21*V)+.052*s(V*1.32+f))*(v?.33:1);for(let G=0;G<N;G++){let[z,b]=O[G];b+=W*Math.min(1,Math.max(0,b-.8)),z+=v?0:.013*s(V*4.4+b*7.4)+.007*r(V*11.9-b*3.2),x.push(h+m*C-T*z,b,f+y*C-E*z),S.push(V/2.1,(b+z)/2.1);let L=B*N+G;B&&G&&q.push(L-N-1,L-1,L,L-N-1,L,L-N)}}M.setAttribute("position",new $t(x,3)),M.setAttribute("uv",new $t(S,2)),M.setIndex(q),M.computeVertexNormals(),i.mesh(M,l,0,0,0,t)}c(-2.74,-8.34,3.81,-8.34,2.087),c(5.79,-8.34,8.2,-8.34,2.09),c(8.15,-8.37,3.2,-1.84,2.12),c(3.2,-1.85,3.2,3.39,2.15,!0),c(-2.56,1,-2.56,-8.46,2.08),t.userData.lintel||(t.userData.lintel=!0,i.box(4.8,2.039,-8.443,2.14,.161,.365,l,.056,t));for(let h of[3.79,5.81]){let f=i.box(h,1.04,-8.448,.314,2.341,.49,l,.112,t),d=f.geometry.attributes.position;for(let u=0;u<d.count;u++)d.setX(u,d.getX(u)+.016*s(d.getY(u)*3.1+h));f.geometry.computeVertexNormals()}}function Id(i,t=3.2){let{sin:e,cos:n,PI:s}=Math,r=812,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Be;i.scene.add(o);let l=i.mat(5784362,{roughness:.92}),c=[],h=[],f=[],d=[[0,-.24],[.24,-.54],[.28,-.48],[.54,-.54],[.55,-.41],[.76,-.35],[.66,-.28],[.72,-.15],[.41,-.078],[.72,-.04],[.69,.06],[.91,.23],[.81,.26],[.84,.39],[.68,.37],[.61,.53],[.37,.37],[.29,.34],[.39,.58],[.28,.6],[.26,.78],[.18,.74],[0,1.08]],u=[...d,...d.slice(1,-1).reverse().map(([N,B])=>[-N,B])],g=-1.75,v=2.9,p=2.143,m=document.createElement("canvas");m.width=1536,m.height=720;let y=m.getContext("2d");function I(N,B=0){y.beginPath();for(let[C,V,W]of N){let G=t-C;y.lineTo((W+.78*G-g)*m.width/(v-g),(1-(V-.84*G)/p)*m.height)}B?(y.lineWidth=B*680,y.stroke()):y.fill()}function T(N,B){let C=new _n(N.map(W=>new H(...W))),V=new $i(C,N.length===3?3:N.length,B,B<.003?3:5,!1);i.mesh(V,l,0,0,0,o).castShadow=!1,I(N,B)}function E(N,B,C){let[V,W,G]=N,z=B*(.29+a()*.84),b=(a()-.5)*1.6,L=new on(z,b,.25+a()*.66,"XZY"),F=new H(V-.045,W-.059,G+B*C*.57),Z=new ne([5011757,3432754,2644027,5798451,5799490][Math.floor(a()*5)]),Y=c.length/3;function D(X,st){c.push(X.x,X.y,X.z),h.push(Z.r*st,Z.g*st,Z.b*st)}T([N,[V-.019,W-.017,G+B*C*.37],F.toArray()],.0023),D(F,1.43);let K=[];for(let X=0;X<u.length;X++){let[st,tt]=u[X],lt=a()*.13-.065,pt=.26*Math.abs(st)+.31*tt*tt+.077*e(9*st+3*tt),yt=new H(pt,-tt,st).multiplyScalar(C*(1+lt)).applyEuler(L).add(F);yt.x=Math.min(t-.035,yt.x),D(yt,.8+.21*n(5*Math.atan2(st,tt))+.1*a()),K.push(yt.toArray()),f.push(Y,Y+X+1,Y+1+(X+1)%u.length)}I(K)}function M(N,B,C,V,W,G){let z=b=>[t-W-.054*e(5*b+G),2.29-B*b+.028*e(10*b),N+C*b+.079*e(8*b+G)];T(Array.from({length:18},(b,L)=>z(L/17)),.0068);for(let b=0;b<V;b++){let L=(b+a()*.48)/V,F=b%2?1:-1;if(E(z(L),F,(.081+.068*a())*(1-.39*L*L)),b%4===2){let[Z,Y,D]=z(L);T(Array.from({length:22},(K,X)=>{let st=X/21;return[Z+.042*st,Y-.09*st+.03*e(st*12),D-F*(.13*Math.min(st*2.35,1)+.022*(1-n(st*12)))]}),.00155)}}}M(1.69,1.56,-.49,13,.29,1.3),M(1.24,1.11,.48,10,.21,2.1),M(1.29,.72,-.69,9,.35,1.9),M(2.4,.95,-.37,8,.23,.7),M(-1.36,.97,.36,9,.29,.45),M(-1.28,.58,.66,7,.21,2.4),M(-.29,.43,.72,8,.24,.8),M(.58,1.31,-.44,12,.31,.12),M(-.07,.86,.27,9,.24,2.4);let x=new le;x.setAttribute("position",new $t(c,3)),x.setAttribute("color",new $t(h,3)),x.setIndex(f),x.computeVertexNormals();let S=i.mat(16777215,{vertexColors:!0,side:Me,roughness:.84,emissive:398857});i.mesh(x,S,0,0,0,o).castShadow=!1,i.combine(o);let q=i.paint(1536,720,(N,B,C)=>{for(let[W,G]of[[12,.61],[3,.83]])N.filter="blur("+W+"px)",N.globalAlpha=G,N.drawImage(m,0,0);N.filter="none",N.globalAlpha=1,N.globalCompositeOperation="destination-in";let V=N.createLinearGradient(0,0,B,0);for(let[W,G]of[[0,"transparent"],[.04,"black"],[.92,"black"],[1,"transparent"]])V.addColorStop(W,G);N.fillStyle=V,N.fillRect(0,0,B,C)});q.wrapS=q.wrapT=mn;let P=new tn({map:q,opacity:.84,transparent:!0,depthWrite:!1}),O=i.mesh(new ke(v-g,p),P,t-.007,p/2,(g+v)/2,o);O.rotation.y=-s/2,O.castShadow=O.receiveShadow=!1,o.name="\u0412\u0438\u043D\u043E\u0433\u0440\u0430\u0434 \u043D\u0430 \u0441\u0430\u0434\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u0435"}function Ld(i,t,e,n,s,r,a,o,l){let{mat:c,paint:h,rand:f,box:d,ball:u,cyl:g,thread:v,smudge:p,add:m,turned:y,ring:I,scene:T}=i,E=h(512,512,(B,C,V)=>{B.fillStyle="#b8af97",B.fillRect(0,0,C,V);for(let W=0;W<3200;W++){let G=f()*C,z=f()*V,b=f()**3*44+1;B.fillStyle=f()<.52?"rgba(152,94,58,.028)":"rgba(105,135,156,.032)",B.beginPath(),B.ellipse(G,z,b,.71*b,f()*3,0,Math.PI*2),B.fill()}for(let W=0;W<11e3;W++)B.fillStyle=f()<.4?"rgba(92,54,23,.18)":"rgba(245,231,201,.24)",B.fillRect(f()*C,f()*V,f()*2.2+.45,f()*1.14+.52)});for(let B of[n,s,l,...r]){let C=B.onBeforeCompile,V=B.customProgramCacheKey();B.customProgramCacheKey=()=>V+"-supa-clay",B.onBeforeCompile=function(W,G){C.call(this,W,G),W.uniforms.clayField={value:E},W.fragmentShader=`uniform sampler2D clayField;
`+W.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 cc=texture2D(clayField,vMapUv*1.35).rgb;diffuseColor.rgb*=clamp(vec3(1.)+1.35*(cc-vec3(.39,.34,.25)),.68,1.22);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.34*(cc.g-.355),.2,1.);`)}}let M=c(5520687),x=c(6440759),S=(B,C,V)=>u(B,C,V,.006,.006,.008,o,t);for(let B of[.22,2.1])for(let C of[.139,2.26])S(C,B,.143);for(let B of[.139,2.26]){for(let C of[-1,1]){let V=d(B+.169*C,2.19,.079,.063,.436,.089,a,.008,t);V.rotation.z=-C*.84}for(let C=0;C<6;C++)I(B,.92+C*.016,.062,.105,.006,x,t)}let q=c(6834745,{transparent:!0,opacity:.32,depthWrite:!1});for(let[B,C,V,W]of[[-.19,.677,.028,.24],[-.65,.674,.031,.13],[-.88,.521,.032,.124]]){let G=[];for(let z=0;z<13;z++)G.push([B-.078*z/12+f()*.025,C-z/12*W,V+f()*.001]);v(G,.0017,q,e)}for(let B=0;B<28;B++){let C=1.5+f()*7.8,V=-10.7-f()*1.8,W=.3+f()*.7;u(C,.19+f()*.53,V,W,.61*W,.73*W,B%3?M:a,t)}for(let B of[3.7,5.9])p(t,B,.001,-8.22,.84,1.05,.74);let P=c(2697776);d(5.83,1.05,-15,6,2.24,1.7,P,0,t);let O=c(16764056,{emissive:16755280,emissiveIntensity:1.04});for(let B of[4.67,6.42]){d(B,1.43,-14.13,.73,1.11,.07,a,.01,t);for(let C of[-.15,.15])for(let V of[-.21,.21])d(B+C,1.43+V,-14.076,.259,.387,.01,O,0,t)}let N=c(8411965);d(-1.682,1.018,.341,.046,.105,.126,N,.008,e),g(-1.645,1.029,.34,.027,.027,.039,i.ivory,e).rotation.z=Math.PI/2,v([[-1.679,1.065,.34],[-1.689,1.36,.34],[-1.686,1.86,.34],[-1.69,2.22,.34],[-1.67,2.447,.34]],.004,M,e)}var l_=`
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
`,c_=`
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
`,h_=`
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
`;function Dd(i,t){let e=i.normalMap?.name,n=e==="celadon_n"||e==="enamel_n",s=e==="tatami_n"?l_:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(e)?c_:null;if(!n&&!s)return;let r=i.onBeforeCompile,a=i.customProgramCacheKey()+"-detail-"+e;i.customProgramCacheKey=()=>a,i.userData.glaze=n,i.onBeforeCompile=function(o,l){r.call(this,o,l),n?(o.uniforms.roomLight={value:t},o.fragmentShader=`uniform vec2 roomLight;
`+o.fragmentShader.replace("#include <opaque_fragment>",h_+`
#include <opaque_fragment>`)):o.fragmentShader=o.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",s+`
#include <clearcoat_normal_fragment_begin>`)}}var ea=new H;function vn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ea.copy(t),ea[n]=0,ea.normalize();let c=.5*a/(a+o),h=1-ea.angleTo(i)/l;return Math.sign(ea[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ml=class i extends en{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,h=new H(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new H,p=.5/a;for(let m=0,y=0;m<f.length;m+=3,y+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),u[y+0]=vn(v,c,"z","y",r,n),u[y+1]=1-vn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),u[y+0]=1-vn(v,c,"z","y",r,n),u[y+1]=1-vn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),u[y+0]=1-vn(v,c,"x","z",r,t),u[y+1]=vn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[y+0]=1-vn(v,c,"x","z",r,t),u[y+1]=1-vn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[y+0]=1-vn(v,c,"x","y",r,t),u[y+1]=1-vn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),u[y+0]=vn(v,c,"x","y",r,t),u[y+1]=1-vn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Nd=["urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function Ud(i,t){let e={},s=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(a=>[a+"_n",a+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",...Nd.flatMap(a=>[a,a+"_n",a+"_r"])],r=0;return await Promise.all(s.map(async(a,o,l)=>{let c=await i.loadAsync(t("room/"+a+".webp")),h=a.split("_")[0];c.name=a,c.anisotropy=6,c.wrapS=c.wrapT=Nd.includes(h)||a==="weft"?kn:ai,c.colorSpace=/_([nr])$/.test(a)||a==="weft"?un:Pe,a==="weft"&&c.repeat.set(.5,.5),e[a]=c,window.roomProgress(Math.round(19+57*++r/l.length))})),e}function Fi(i,t,e,n){return{map:i[t],normalMap:i[t+"_n"],normalScale:new Dt(e,e),roughnessMap:i[t+"_r"],roughness:n}}function uh(i,t,e,n,s,r,a=!1,o=0,l=0){let c=i.geometry.attributes.uv,h=["sugi","hinoki","kuri"].includes(i.material.map?.name);for(let f=0;f<c.count;f++){let d=Math.floor(3*f/c.count),u=c.getX(f)*(d===0?n:t),g=c.getY(f)*(d===1?n:e),v=a&&d!==1||h&&d===1&&n>t;c.setXY(f,o+(v?g:u)/s,l+(v?u:g)/r)}return i}async function Fd(i,t,e,n){let s=Math.PI,r=Re.clamp,a={value:0};i.shadowMap.enabled=!0,i.shadowMap.type=es,i.toneMapping=Hr,i.toneMappingExposure=.96,t.background=new ne(1057602);let o=213,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=new Dt(1,1);function h(G,z={}){let b=new ci({color:G,roughness:.73,...z});return z.normalMap?.wrapS===ai&&(b.onBeforeCompile=L=>{let F=ae.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_maps>",F)}),Dd(b,c),b}let f="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",d=0;function u(G,z,b,L,F=t){return G.position.set(z,b,L),G.name=f+"_"+ ++d,F.add(G),G}function g(G,z,b,L,F,Z){let Y=u(new Te(G,z),b,L,F,Z);return Y.castShadow=Y.receiveShadow=!0,Y}let v=(G,z,b,L,F,Z,Y,D=0,K)=>g(D?new Ml(L,F,Z,2,D):new en(L,F,Z),Y,G,z,b,K),p=(G,z,b,L,F,Z,Y,D)=>g(new Ir(L,F,Z,24),Y,G,z,b,D),m=(G,z,b,L,F,Z,Y,D)=>{let K=g(new Ur(1,16,10),Y,G,z,b,D);return K.scale.set(L,F,Z),K},y=(G,z,b,L,F,Z,Y)=>{let D=g(new Fr(L,F,8,56),Z,G,z,b,Y);return D.rotation.x=s/2,D};function I(G,z,b,L,F){let Z=new H(...G),Y=new H(...z),D=Y.clone().sub(Z),K=p(...Z.lerp(Y,.5).toArray(),b,b,D.length(),L,F);return K.quaternion.setFromUnitVectors(new H(0,1,0),D.normalize()),K}function T(G,z,b){let L=document.createElement("canvas");L.width=G,L.height=z,b(L.getContext("2d"),G,z);let F=new li(L);return F.colorSpace=Pe,F.anisotropy=8,F.wrapS=F.wrapT=ai,F}let E=new ji,M=await Ud(E,n),x=h(16775406,Fi(M,"enamel",.084,.58)),S=h(16774365,{...Fi(M,"brass",.11,.436),metalness:.54}),q=h(11974847,Fi(M,"bakelite",.091,.57)),P=h(16776436,Fi(M,"enamel",.079,.49)),O=h(16775666,Fi(M,"plafond",.049,1.15));function N(G,z,b,L,F,Z,Y=48){if(z.userData.glaze){Y=96;for(let K=0;K<2;K++){let X=[G[0]];for(let st=1;st<G.length;st++){let[tt,lt]=G[st-1],[pt,yt]=G[st];for(let bt of[.18,.82])X.push([tt+(pt-tt)*bt,lt+(yt-lt)*bt])}X.push(G.at(-1)),G=X}}let D=new Nr(G.map(([K,X])=>new Dt(K,X)),Y);return g(D,z,b,L,F,Z)}function B(G,z,b,L,F=!1){let Z=new _n(G.map(Y=>new H(...Y)),F);return g(new $i(Z,Math.max(28,G.length*2),z,6,F),b,0,0,0,L)}let C=T(256,256,G=>{let z=G.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,"#000e"),z.addColorStop(1,"#0000"),G.fillStyle=z,G.fillRect(0,0,256,256)});function V(G,z,b,L,F,Z,Y=.78,D=0){let K=g(new ke(F,Z),new tn({map:C,transparent:!0,opacity:Y,depthWrite:!1}),z,b,L,G);return K.rotation.set(-s/2,D,0,"YXZ"),K.castShadow=K.receiveShadow=!1,K.renderOrder=1,K}function W(G){let z=new Map;for(let b of G.children){if(!b.isMesh||!b.geometry.attributes.uv||b.material.transparent||b.material.vertexColors)continue;let L=b.material.uuid+"_"+b.castShadow+"_"+b.receiveShadow;z.has(L)||z.set(L,[]),z.get(L).push(b)}for(let b of z.values()){if(b.length<3)continue;let L=b.reduce((X,st)=>X+st.geometry.attributes.position.count,0),F=new le,Z=[];for(let[X,st]of[["position",3],["normal",3],["uv",2]])F.setAttribute(X,new Ae(new Float32Array(L*st),st));let Y=0;for(let X of b){X.updateMatrix();let st=X.geometry;st.applyMatrix4(X.matrix);for(let pt in F.attributes)F.attributes[pt].array.set(st.attributes[pt].array,Y*F.attributes[pt].itemSize);let tt=st.attributes.position.count,lt=st.index?.array;for(let pt=0;pt<(lt?.length||tt);pt++)Z.push(Y+(lt?lt[pt]:pt));Y+=tt,X.removeFromParent(),st.dispose()}F.setIndex(Z);let D=b[0],K=new Te(F,D.material);K.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+D.name,K.castShadow=D.castShadow,K.receiveShadow=D.receiveShadow,G.add(K)}}return{illumination:c,scene:t,maps:M,rand:l,paint:T,mat:h,add:u,box:v,mesh:g,cyl:p,ring:y,ball:m,rod:I,thread:B,turned:N,ambient:C,smudge:V,combine:W,ivory:x,brass:S,black:q,porcelain:P,ceiling:O}}var we=new In,Sl=new H,Od=new Dt,Bd=new Dt,zd=new Dt,bl=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,s=t?t.count/3:e.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,f=3*l+1,d=3*l+2;t&&(h=t.getX(h),f=t.getX(f),d=t.getX(d)),n&&(c=n.getX(h)+n.getX(f)+n.getX(d)),we.a.fromBufferAttribute(e,h),we.b.fromBufferAttribute(e,f),we.c.fromBufferAttribute(e,d),c*=we.getArea(),r[l]=c}let a=new Float32Array(s),o=0;for(let l=0;l<s;l++)o+=r[l],a[l]=o;return this.distribution=a,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,s){let r=this._sampleFaceIndex();return this._sampleFace(r,t,e,n,s)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let e=this.distribution,n=0,s=e.length-1,r=-1;for(;n<=s;){let a=Math.ceil((n+s)/2);if(a===0||e[a-1]<=t&&e[a]>t){r=a;break}else t<e[a]?s=a-1:n=a+1}return r}_sampleFace(t,e,n,s,r){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let l=this.indexAttribute,c=t*3,h=t*3+1,f=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),f=l.getX(f)),we.a.fromBufferAttribute(this.positionAttribute,c),we.b.fromBufferAttribute(this.positionAttribute,h),we.c.fromBufferAttribute(this.positionAttribute,f),e.set(0,0,0).addScaledVector(we.a,a).addScaledVector(we.b,o).addScaledVector(we.c,1-(a+o)),n!==void 0&&(this.normalAttribute!==void 0?(we.a.fromBufferAttribute(this.normalAttribute,c),we.b.fromBufferAttribute(this.normalAttribute,h),we.c.fromBufferAttribute(this.normalAttribute,f),n.set(0,0,0).addScaledVector(we.a,a).addScaledVector(we.b,o).addScaledVector(we.c,1-(a+o)).normalize()):we.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(we.a.fromBufferAttribute(this.colorAttribute,c),we.b.fromBufferAttribute(this.colorAttribute,h),we.c.fromBufferAttribute(this.colorAttribute,f),Sl.set(0,0,0).addScaledVector(we.a,a).addScaledVector(we.b,o).addScaledVector(we.c,1-(a+o)),s.r=Sl.x,s.g=Sl.y,s.b=Sl.z),r!==void 0&&this.uvAttribute!==void 0&&(Od.fromBufferAttribute(this.uvAttribute,c),Bd.fromBufferAttribute(this.uvAttribute,h),zd.fromBufferAttribute(this.uvAttribute,f),r.set(0,0).addScaledVector(Od,a).addScaledVector(Bd,o).addScaledVector(zd,1-(a+o))),this}};function kd(i,t,e){let n=i.getObjectByProperty("isMesh",!0),s={value:0},r={value:new H().copy(t.position).normalize()},a={value:new H().copy(e.position).normalize()},o=n.material;o.onBeforeCompile=M=>{Object.assign(M.uniforms,{mode:s,moon:r,sun:a}),M.fragmentShader=`uniform float mode;uniform vec3 moon,sun;
`+M.fragmentShader.replace("#include <opaque_fragment>",`
 if(mode>.5){
 vec3 smoothN=normalize(vNormal);
 vec3 vn=normalize(mix(smoothN,normal,.22));
 vec3 view=normalize(vViewPosition);
 float fuzz=pow(1.-clamp(dot(vn,view),0.,1.),2.5);
 float blue=smoothstep(-.26,.68,dot(vn,mat3(viewMatrix)*moon));
 float gold=smoothstep(.04,.87,dot(vn,mat3(viewMatrix)*sun));
 outgoingLight+=sqrt(diffuseColor.rgb)*fuzz*(vec3(.22,.62,1.04)*blue+vec3(.52,.28,.13)*gold);
 }
 #include <opaque_fragment>`)};let l=93121,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,h=new bl(n).setRandomGenerator(c).build(),f=[],d=[],u=[],g=[],v=[],p=new H,m=new H,y=new H;for(let M=0;M<14900;M++){if(h.sample(p,m),p.y<.024&&p.x<.32||p.y>.709||p.y>.55&&p.z>.184)continue;let x=p.x>.32,S=p.y<.289&&!x;y.set((c()-.5)*.51,-1,x?.58:-.32+c()*.45),y.addScaledVector(m,-y.dot(m)).normalize().multiplyScalar(.74).addScaledVector(m,.84).normalize();let q=(.009+c()**2*.017)*(x?.86:S?.48:1);for(let[P,O]of[[-1,0],[1,0],[c()-.5,1]])f.push(...p.toArray()),d.push(...m.toArray()),u.push(...y.toArray()),g.push(q),v.push(P,O)}let I=new le;for(let[M,x,S]of[["position",f,3],["normal",d,3],["direction",u,3],["len",g,1],["uv",v,2]])I.setAttribute(M,new $t(x,S));let T=new Ve({transparent:!0,side:Me,depthWrite:!1,forceSinglePass:!0,uniforms:{moon:r,sun:a},vertexShader:`
 uniform vec3 moon,sun;attribute float len;attribute vec3 direction;varying vec2 st;varying vec3 tint;varying float alpha;
 void main(){
 vec3 N=normalize(normalMatrix*normal);
 vec4 P=modelViewMatrix*vec4(position,1.);
 vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*direction);
 vec3 side=normalize(cross(V,D)+vec3(.00001));
 P.xyz+=length(modelViewMatrix[0].xyz)*len*(D*uv.y+side*uv.x*.25-N*.08);
 gl_Position=projectionMatrix*P;st=uv;
 float blue=smoothstep(-.24,.7,dot(N,mat3(viewMatrix)*moon));
 float gold=smoothstep(-.13,.89,dot(N,mat3(viewMatrix)*sun));
 tint=vec3(.07,.1,.17)+vec3(.34,.87,1.35)*blue+vec3(.82,.43,.22)*gold;
 alpha=(1.-smoothstep(.06,.68,abs(dot(V,N))))*(.14+.32*max(blue,gold));
 }`,fragmentShader:`
 varying vec2 st;varying vec3 tint;varying float alpha;
 void main(){gl_FragColor=vec4(tint,alpha*(1.-smoothstep(.05,.98,st.y))*(1.-smoothstep(.28,1.,abs(st.x))));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),E=new Te(I,T);return E.visible=!1,n.add(E),M=>{s.value=M,E.visible=M===2}}var Vd=`uniform vec4 pose,life,ears,lean;
vec3 swing(vec3 v,vec3 axis,float angle){
 float s=sin(angle),c=cos(angle);
 return v*c+cross(axis,v)*s+axis*dot(axis,v)*(1.-c);
}
void joint(inout vec3 p,inout vec3 n,vec3 root,vec3 rot,float weight){
 float a=length(rot);
 vec3 axis=rot/max(.000001,a);
 p=root+swing(p-root,axis,a*weight);
 n=swing(n,axis,a*weight);
}
vec3 animateCat(vec3 point,inout vec3 norm){
 vec3 p=point;
 // Three bends along the curled tail. Keep the end on the support plane.
 if(point.x>.285){
  float root=smoothstep(.285,.475,p.x);
  float tip=smoothstep(.303,.401,p.x)+smoothstep(.275,.346,p.z);
  float flex=min(1.,tip)*smoothstep(.12,.38,p.z);
  joint(p,norm,vec3(.304,.055,.038),vec3(0.,life.y,0.),root);
  joint(p,norm,vec3(.573,.046,.162),vec3(0.,life.z,0.),flex);
  p.y+=life.w*flex;
  return p;
 }
 if(point.y<.078)return point;
 vec3 across=normalize(vec3(.964,0.,.267));
 vec3 forward=normalize(vec3(-.267,0.,.964));
 float u=dot(point-vec3(-.255,.713,.210),across);
 float lateral=sign(u);
 float earWeight=smoothstep(.712,.755,point.y)*smoothstep(.049,.088,abs(u));
 float flick=u<0.?ears.x:ears.y;
 vec3 base=vec3(-.255,.718,.21)+across*lateral*.09;
 joint(p,norm,base,flick*(across*.74-forward*lateral*.66),earWeight);
 // Neck rotation ends below the jaw. All facial features travel as a unit.
 float neck=smoothstep(.346,.535,point.y+.31*(point.z-.08)-.20*(point.x+.19));
 float shoulders=smoothstep(.16,.48,point.y)*(1.-smoothstep(-.05,.23,point.x));
 float ribs=smoothstep(.094,.295,point.y)*(1.-smoothstep(.34,.485,point.y))*(1.-smoothstep(.05,.242,point.x));
 joint(p,norm,vec3(-.203,.53,.127),pose.xyz,neck);
 p+=neck*vec3(0.,pose.w,0.);
 joint(p,norm,vec3(-.119,.229,.02),vec3(lean.x,0.,lean.y),shoulders);
 p+=shoulders*vec3(lean.z,.003*life.x,lean.w);
 p+=ribs*vec3(-.003, .002, (point.z-.015)*.035)*life.x;
 return p;
}\r
\r
`;async function Gd(){let[i,t]=await Promise.all([fetch(window.localAsset("cat.bin")).then(lt=>lt.arrayBuffer()),new ji().loadAsync(window.localAsset("snow.webp"))]),e=H,n=new Be,s=new le,r=!1,a=!1;n.name="\u0421\u043D\u0435\u0436\u043E\u043A";let o=r?.54:a?.51:.548,l=27805,c=new Float32Array(i,288444,l*3),h=new Int16Array(i,288444+l*16,l*3),f=new Float32Array(l*3),d=new e,u=new e,g=new e(0,1,0);for(let lt=0;lt<l;lt++){let pt=lt*3;d.fromArray(c,pt),u.fromArray(h,pt).normalize();let yt=d.x+.088,bt=d.y-.294,wt=d.z-.376,St=.49757*yt-.86742*wt,Ot=.86742*yt+.49757*wt,It=St-(St<0?-.034:.052),Nt=.99453*bt-.10443*Ot+.051-Math.sign(St)*It*.36;f.set([It,Nt,Ot],pt);let qt=.10443*Ot-.99453*bt,te=Re.smoothstep(qt,.052,.127)*Re.smoothstep(Ot,.013,.095),Kt=.01*te;if(d.x-=.86742*Kt,d.z-=.49757*Kt,d.y+=.0065*te,d.applyAxisAngle(g,-1.32).add(new e(.122,.395,.165)),u.applyAxisAngle(g,-1.32),r&&d.x>.31&&d.z>.293){let Qt=d.z-.293,re=Math.min(Qt/.119,Math.PI/2),R=.119+d.y-.055;d.y=.055-.119+Math.cos(re)*R-Math.max(0,Qt-.119*Math.PI/2),d.z=.293+Math.sin(re)*R,u.applyAxisAngle(new e(1,0,0),re)}if(a&&d.x>.34){let Zt=Math.atan2(d.z-.245,d.x-.41),Qt=Re.smoothstep(Zt,-1.62,1.35),re=Re.smoothstep(d.x,.34,.414),R=Zt>0?1:re,_t=.196+.019*Math.sin(Zt),xt=.17+.025*Re.smoothstep(Zt,-1.38,-.16)+.014*Re.smoothstep(Zt,.24,1.05),mt=Zt+.18*Re.smoothstep(Zt,.42,1.84),et=Math.hypot(d.x-.41,d.z-.245)+_t-xt,Ct=R*Re.smoothstep(Zt,-1.86,-.68);d.x+=Ct*(.41+et*Math.cos(mt)-d.x),d.z+=Ct*(.245+et*Math.sin(mt)+.038*Qt-d.z),d.y-=R*(.046*Re.smoothstep(Zt,-.91,1.04)+.009*Math.exp(-4*(Zt+.24)**2)),u.applyAxisAngle(g,-Ct*(mt-Zt))}d.toArray(c,pt),u.multiplyScalar(32767).toArray(h,pt)}s.setIndex(new Ae(new Uint16Array(i,0,144222),1)),s.setAttribute("position",new Ae(c,3)),s.setAttribute("normal",new Ae(h,3,!0)),s.setAttribute("uv",new Ae(new Uint16Array(i,288444+l*12,l*2),2,!0)),s.setAttribute("eye",new Ae(f,3)),t.flipY=!1,t.colorSpace=Pe,t.anisotropy=4;let v=new ci({map:t,roughness:.82}),p=new Te(s,v);p.scale.setScalar(o),p.castShadow=!0,p.receiveShadow=!0,n.add(p);let m={value:1},y={value:new xe},I={value:new xe},T={value:new xe},E={value:new xe},M={pose:y,life:I,ears:T,lamp:m,lean:E};kd(n,{position:new e(.82,.74,-1)},{position:new e(-1,1,.6)})(2);let S=p.children[0];Object.assign(S.material.uniforms,M),S.material.vertexShader=Vd+`
`+S.material.vertexShader.replace("vec3 N=normalize(normalMatrix*normal);","vec3 nn=normal;vec3 pp=animateCat(position,nn);vec3 N=normalize(normalMatrix*nn);").replace("vec4(position,1.)","vec4(pp,1.)").replace("vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*direction);","vec3 strand=direction;animateCat(position,strand);vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*strand);");let q=document.createElement("canvas");q.width=q.height=256;let P=q.getContext("2d");function O(lt,pt,yt,bt,wt){P.save(),P.translate((lt+.48)*200,(pt+.64)*200),P.scale(yt*200,bt*200);let St=P.createRadialGradient(0,0,0,0,0,1);for(let Ot of[0,.38,.76,1])St.addColorStop(Ot,"rgba(4,5,16,"+wt*Math.pow(1-Ot*Ot,3)+")");P.fillStyle=St,P.fillRect(-1,-1,2,2),P.restore()}O(.03,.01,.46,.36,.78),O(-.256,.055,.101,.091,.87),O(-.19,.166,.11,.081,.87),O(.065,.015,.296,.26,.88);for(let[lt,pt]of[[.33,.048],[.445,.081],[.546,.122],[.599,.204],[.602,.282],[.568,.362],[.477,.411],[.39,.42]])(!r&&!a||pt<.24)&&O(lt,pt,.143,.096,.52);let N=new Te(new ke(1.28,1.28),new tn({map:new li(q),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));N.raycast=()=>{},N.rotation.x=-Math.PI/2,N.position.set(.16*o,.002,0),N.scale.setScalar(o),n.add(N);let B=v.onBeforeCompile;v.onBeforeCompile=(lt,pt)=>{B.call(v,lt,pt),Object.assign(lt.uniforms,M),lt.vertexShader=Vd+`
attribute vec3 eye;varying vec3 vEye;
`+lt.vertexShader.replace("#include <beginnormal_vertex>",`
 #include <beginnormal_vertex>
 vEye=eye;
 float eyelid=(1.-smoothstep(.018,.031,abs(eye.x)))*(1.-smoothstep(.011,.026,abs(eye.y)))*smoothstep(.052,.073,eye.z);
 vec3 q=position;
 q.y-=eyelid*ears.z*eye.y*.24;
 vec3 moved=animateCat(q,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=moved;"),lt.fragmentShader=`uniform vec4 ears;uniform float lamp;varying vec3 vEye;
`+lt.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float lidMask=(1.-smoothstep(.017,.026,abs(vEye.x)))*(1.-smoothstep(.009,.020,abs(vEye.y)))*smoothstep(.061,.079,vEye.z)*(1.-smoothstep(.098,.108,vEye.z));
 float lineY=vEye.y+.004-8.*vEye.x*vEye.x;
 float aa=clamp(fwidth(lineY)*.63,.0005,.003);
 float crease=(1.-smoothstep(.0012-aa,.0018+aa,abs(lineY)))*(1.-smoothstep(.012,.023,abs(vEye.x)));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.58,.55,.53),vec3(.037,.026,.032),crease),lidMask*smoothstep(.12,1.,ears.z));
 `).replace("if(mode>.5){","outgoingLight=outgoingLight*CATPOWER+diffuseColor.rgb*(vec3(.039,.061,.118)+vec3(.063,.037,.011)*lamp);if(mode>.5){").replace("CATPOWER",r?"0.31":"0.63").replace("*gold);","*gold*lamp);")};let C=0,V=20,W=0,G=0,z=0,b=1,L=0,F=0,Z=(lt,pt,yt)=>{let bt=Math.max(0,Math.min(1,(lt-pt)/(yt-pt)));return bt*bt*bt*(10+bt*(6*bt-15))},Y=(lt,pt,yt,bt,wt)=>Z(lt,pt,yt)*(1-Z(lt,bt,wt)),D=(lt,pt)=>Y(lt,pt,pt+.135,pt+.16,pt+.44)-.19*Y(lt,pt+.32,pt+.49,pt+.52,pt+.76);function K(lt,pt,yt=0,bt=0,wt=!1,St=1){m.value=St,pt=Math.max(0,Math.min(.13,pt));let Ot=(ft,U,ht)=>ft+(U-ft)*-Math.expm1(-pt*ht);G=Ot(G,wt?1:0,6),z=Ot(z,Math.min(1,Number(bt)||0),1.6),wt||(C+=pt),yt>.83&&(W<.83||yt>W+.003)&&(V>3.7&&(V=0,b*=-1),L=0),W=yt,L+=pt,V+=pt,L<.22&&V>1.18&&V<2.1&&(V=1.18);let It=V,Nt=C%28,qt=1-G,te=qt*(1-z),Kt=Y(Nt,.91,2.24,3.8,5.62),Zt=Y(Nt,9.3,10.22,12.4,14.18),Qt=Y(Nt,16.3,18.3,20,22.64),re=Y(Nt,23.42,24.76,25.55,27.75),R=C%8.4,xt=(Y(R,0,1.56,1.61,4.07)+.86*Y(R,4.08,5.53,5.6,8.4)-.42)*qt*(1-.28*z),mt=Y(It,.04,.64,1.93,3.65),et=Y(It,.26,1.12,1.46,2.74),Ct=Y(It,0,.24,.25,.62),Mt=Y(It,1.38,1.94,2.1,3.2),vt=qt*(1-.35*z);F=Ot(F,mt,7);let A=te*(1-.96*mt),_=b*vt,k=(a?-.03:.014)+A*(-.063*Kt+.038*Zt+.126*Qt-.04*re),Q=-.075+A*(-.234*Kt+.285*Zt-.074*Qt+.091*re),j=A*(.032*Kt-.094*Zt+.048*Qt);k+=vt*(.048*Ct-.161*mt+.058*Mt)+.135*z-.012*xt,Q+=_*(.157*et-.04*Mt),j+=_*(.189*et+.05*mt-.061*Mt),y.value.set(k,Q,j,vt*(.01*mt-.005*Ct)-.015*z),E.value.set(-.024*A*Kt-.031*vt*mt,.042*_*F,-.009*_*et,.015*vt*F);let gt=Math.max(Y(Nt,3.2,3.36,3.54,3.98),Y(Nt,7.56,7.72,7.79,8.07),Y(Nt,13,13.2,13.49,14.07),Y(Nt,17.82,18.32,19.97,21.1),Y(Nt,25.4,25.57,25.74,26.24)),dt=Math.max(gt*te,z,Y(It,.055,.34,1.93,2.96));T.value.set(A*(.144*D(Nt,.56)+.1*D(Nt,15.2))+vt*(.113*D(It,.08)+.058*mt),A*(.142*D(Nt,8.94)+.108*D(Nt,22.2))+vt*(.095*D(It,.35)+.051*mt),.06+.94*dt,0);let $=A*(Y(Nt,1.71,3.42,3.53,5.86)-.73*Y(Nt,11.01,12.91,13.3,15.29)+.5*Y(Nt,22.3,23.88,24.2,26.43)),it=vt*(Y(It,.42,1.59,1.66,3.19)-.35*Y(It,2.44,3.13,3.2,4.05));I.value.set(xt,(r||a?.03:.079)*($+it),(.108*$+.203*it)*(r?.42:a?.56:1),.012*Math.abs(it)+.004*Math.abs($))}K(0,0);let X=new Hn,st=new e;function tt(lt,pt,yt){for(let[bt,wt,St,Ot]of[[-.26,.63,.17,.159],[-.148,.399,.036,.196],[.035,.373,.002,.164],[.13,.205,-.015,.212],[.458,.071,.15,.077]])if(X.center.set(bt,wt,St).applyMatrix4(p.matrixWorld),X.radius=Ot*o*n.scale.x+Math.min(.046,10*pt*lt.origin.distanceTo(X.center)),lt.intersectSphere(X,st)&&st.distanceTo(lt.origin)<yt)return st.clone()}return{group:n,update:K,touch:tt}}var Hd=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,.1,1.18,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Wd(i,t,e,n,s,r,a){let o=!!i.extensions.has("EXT_color_buffer_float"),l=o?hn:Je,c=new ze(1,1,{type:l,depthTexture:new Dn(1,1,cn)}),h=i.getContext(),f=D=>Array.from(h.getInternalformatParameter(h.RENDERBUFFER,D,h.SAMPLES)||[]),d=f(o?h.RGBA16F:h.RGBA8),u=f(h.DEPTH_COMPONENT24),g=matchMedia("(pointer:coarse)").matches;function v(D){let K=g?54e5:168e5;return(g?[4,2]:[4,2]).find(X=>D*X<=K&&d.includes(X)&&u.includes(X))||0}let p=()=>new ze(1,1,{type:l,depthBuffer:!1}),m=Array.from({length:5},()=>[p(),p()]),y=new Ji,I=new ts(-1,1,1,-1,0,1),T=new Te(new ke(2,2),new tn);T.frustumCulled=!1,y.add(T);let E=D=>({value:D}),M={wiped:E(a),useDrops:E(0),waterField:E(r?.map||s),paneMap:E(s),base:E(c.texture),depthMap:E(c.depthTexture),source:E(null),delta:E(new Dt),stepMode:E(0),time:E(0),gate:E(0),lamp:E(1),rain:E(0),strength:E(1),resolution:E(new Dt),inverseP:E(e.projectionMatrixInverse),world:E(e.matrixWorld),pet:E(0)};m.forEach(([D],K)=>M["b"+K]=E(D.texture));let x=D=>new Ve({depthTest:!1,depthWrite:!1,uniforms:M,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+D}),S=x(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),q=()=>new ze(1,1,{type:l,depthBuffer:!1}),P=q(),O=q(),N=!1,B=0;Object.assign(M,{prev:E(null),prevVP:E(new pe),invVP:E(new pe),confidence:E(0),trees:E(null)});let C=x(`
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
 }`),V=x(`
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
 ${Hd}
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
 }`.replace("varying_unused","")),W=new le,G=[],z=[];for(let D=0;D<636;D++){let K=D<75,X=D>607;G.push(K?-.65+(n()-.5)*1.58:n()*5.6-2.8,n()*2.9,X?-n()*2.3-.24:K?.74+n()*1.64:n()*4.86+.04),z.push(n()*6.28,n(),X?1:0)}W.setAttribute("position",new $t(G,3)),W.setAttribute("seed",new $t(z,3));let b=new Er(W,new Ve({uniforms:M,depthWrite:!1,transparent:!0,blending:is,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${Hd}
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
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));b.frustumCulled=!1,b.renderOrder=5,t.add(b);function L(D,K){T.material=D,i.setRenderTarget(K),i.render(y,I)}function F(D,K,X,st=!1){M.source.value=D.texture,M.delta.value.set(X?1.12/K.width:0,X?0:1.12/K.height),M.stepMode.value=+st,L(S,K)}let Z=0,Y=0;return function(K,X,st,tt,lt,pt,yt=0){let bt=i.domElement.width,wt=i.domElement.height;if((bt!==Z||wt!==Y)&&(Z=bt,Y=wt,N=!1,P.setSize(bt,wt),O.setSize(bt,wt),c.samples=v(bt*wt),c.setSize(bt,wt),M.resolution.value.set(bt,wt),m.forEach((Ot,It)=>Ot.forEach(Nt=>Nt.setSize(Math.max(1,bt>>It+1),Math.max(1,wt>>It+1))))),M.useDrops.value=!pt&&lt>0&&r?.draw(K,st)?1:0,M.gate.value=yt,M.lamp.value=X,M.time.value=K,M.rain.value=st,M.pet.value=tt,M.strength.value=lt,b.visible=!pt&&lt>0,pt||lt===0){N=!1,i.setRenderTarget(null),i.render(t,e);return}i.setRenderTarget(c),i.render(t,e),M.invVP.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),M.prev.value=P.texture,M.confidence.value=N&&K>B&&K-B<.115?Math.min(1,.044/(K-B)):0,L(C,O),M.trees.value=O.texture,M.prevVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),[P,O]=[O,P],B=K,N=!0;let St=c;for(let[Ot,It]of m)F(St,It,!0,St===c),F(It,Ot,!1),St=Ot;L(V,null)}}function Xd({low:i,shader:t,add:e,finish:n,texture:s}){let r=814225;function a(){return(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}let o=(z,b)=>z+(b-z)*a(),{sin:l,cos:c,sqrt:h,exp:f,PI:d}=Math,u=d*2,g=(z,b)=>[z[0]*b,z[1]*b,z[2]*b],v=t(`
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
   }`,{side:Me});function p(){let z=[],b=[],L=[],F=[];function Z(X,st,tt,lt,pt,yt){return z.push(X,st,tt),b.push(lt[0]*pt,lt[1]*pt,lt[2]*pt),L.push(yt),L.length-1}function Y(X,st,tt){F.push(X,st,tt)}function D(X,st){F.push(X,X+1,st,st,X+1,st+1)}function K(X){let st=new le;for(let[tt,lt,pt]of[["position",z,3],["pigment",b,3],["flex",L,1]])st.setAttribute(tt,new $t(lt,pt));st.setIndex(F),st.computeBoundingSphere(),st.boundingSphere.radius+=.05,e(X,st,v,1),z.length=b.length=L.length=F.length=0}return{v:Z,face:Y,strip:D,put:K}}let m=p(),y=p(),I=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function T(z,b,L,F,Z,Y,D,K,X,st,tt){let lt=c(F),pt=l(F),yt=o(-.63,.63),bt=m.v;function wt(St,Ot,It){let Nt=Y*(K*St+.41*St*(1-St)+Ot*yt*.46-.12*Math.abs(Ot));return bt(z+lt*Y*St-pt*D*Ot,b+Nt,L+pt*Y*St+lt*D*Ot,X,It,st*(1+.14*St))}if(tt){let St=wt(.32,0,.91);for(let[Ot,It]of I)wt(Ot,It,.68+.48*Ot+.12*It+.11*Z);for(let Ot=0;Ot<12;Ot++)m.face(St,St+Ot+1,St+(Ot+1)%12+1)}else{let St=wt(0,0,.54);wt(.43,-.62,.77),wt(.45,0,1.05),wt(.45,.62,.87),wt(1,0,1.17),m.face(St,St+1,St+2),m.face(St,St+2,St+3),m.face(St+1,St+4,St+2),m.face(St+2,St+4,St+3)}}let E=[],M=[],x=[],S=[],q=s(512,512,z=>{function b(F,Z,Y,D,K){let X=F+D*c(Y),st=Z+D*l(Y);if(z.beginPath(),z.moveTo(F,Z),z.lineTo(X,st),z.lineWidth=K*.81,z.strokeStyle="rgba(36,36,36,.87)",z.stroke(),K>0)for(let tt=-1;tt<=1;tt++){let lt=tt===0?1:o(.57,.98);b(F+(X-F)*lt,Z+(st-Z)*lt,Y+tt*o(.44,.9)+o(-.17,.17),D*o(.46,.79),K-1)}if(K<2)for(let tt=0;tt<12;tt++){let lt=u*a(),pt=o(3,24),yt=X+c(lt)*pt,bt=st+l(lt)*pt*.69,wt=Math.floor(o(119,193)*(.55+.47*(1-bt/512)));z.fillStyle="rgb("+wt+","+wt+","+wt+")",z.beginPath(),z.ellipse(yt,bt,o(7,15),o(4.1,8.2),lt*.72,0,u),z.fill()}}for(let F=0;F<13;F++)b(256,338,o(-d-.32,.36),o(53,99),3);z.globalCompositeOperation="destination-in",z.translate(256,256),z.scale(1,.95);let L=z.createRadialGradient(0,0,172,0,0,249);L.addColorStop(0,"white"),L.addColorStop(.77,"rgba(255,255,255,.82)"),L.addColorStop(1,"#ffffff00"),z.fillStyle=L,z.fillRect(-256,-270,512,540)}),P=t(`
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
    }`,{side:Me,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:q}}});P.forceSinglePass=!0;function O(z,b,L,F,Z,Y,D,K){let X=L<-8;!X&&b<1&&(Z*=.84,b-=.06,Y=Math.min(Y,.72)),X&&b<1.9&&(b-=.16,Z*=.83);let tt=a()*u;for(let lt=0;lt<(X||i?2:3);lt++){let pt=lt===0?Math.atan2(K,F):tt+lt*2.39,yt=c(pt),bt=l(pt),wt=lt===0?0:o(.07,.21),St=lt===0?1.18:o(.67,.97),Ot=z+wt*bt*F,It=b+o(-.075,.134)*Z,Nt=L-wt*yt*Y,qt=o(-.27,.27);for(let te=0;te<=2;te++)for(let Kt=0;Kt<=2;Kt++){let Zt=E.length/3,Qt=(Kt-1)*.5*St,re=(te-1)*.5*St,R=.34*(1-2.8*Qt*Qt-2.8*re*re);E.push(Ot+F*(Qt*yt-bt*R),It+Z*(re+qt*Qt+.105*R),Nt+Y*(Qt*bt+yt*R)),M.push(Kt*.5,te*.5);let _t=(.81+.42*re+.13*Qt)*(.71+lt*.114);x.push(D[0]*_t,D[1]*_t,D[2]*_t),Kt&&te&&S.push(Zt-4,Zt-3,Zt,Zt-4,Zt,Zt-1)}}}function N(){let z=new le;for(let[b,L,F]of[["position",E,3],["pigment",x,3],["uv",M,2]])z.setAttribute(b,new $t(L,F));z.setIndex(S),e("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",z,P,0),E.length=M.length=x.length=S.length=0}function B(z,b,L,F,Z,Y,D,K){let X=D===.026,st=L<-8,tt=L>-4.7;z+=D*.45;let lt=F*.74+Math.abs(K)*.48,pt=.5+.5*l(z*3.8+L*2+b*4.3),yt=(st?.21:tt?1:.56)*(.81+.24*pt),bt=X?.91+pt*.09+.06*c(3*b+L*4):.97,wt=[Y[0]*bt*.86,Y[1]*bt,Y[2]*bt*(.89+.14*pt)];if(X){let It=.72+.13*c(b*6.6+z*2.7+L*2.9)+.12*l(z*5.2-b*3.1+L*.44);wt[0]=.6*wt[0]+.4*It*.026,wt[1]=.54*wt[1]+.46*It*.11,wt[2]=.57*wt[2]+.43*It*.114}if(!X){let It=r;r=Math.abs(Math.floor(L*41235+z*71276+b*419))%4294967296,O(z,b,L,F,Z,lt,wt,K),r=It;return}let St=i?12:19,Ot=a()*u;for(let It=0;It<St;It++){let Nt=Ot+2.39996*It+o(-.34,.34),qt=c(Nt),te=l(Nt),Kt=o(.035,.321),Zt=o(-.19,.25)-.51*(Kt-.19),Qt=Math.min(.103,F*o(.19,.331)),re=.74+.49*Zt+.12*qt-.054*te,R=o(.82,1.12),_t=g(wt,Math.max(.4,re)*o(.94,1.13));_t[2]*=R,_t[0]*=1.99-R,T(z+qt*F*Kt,b+Z*Zt,L+te*lt*Kt,Nt+o(-.67,.67),qt,Qt,Qt*o(.55,.78),o(-.71,.15),_t,yt,!i||It%3===0)}}function C(){N(),m.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function V(z,b,L,F,Z,Y,D,K,X,st,tt,lt){let pt=c(F),yt=l(F),bt=o(-.94,.94),wt=o(-.38,.38),St=y.v,Ot;for(let It=0;It<=tt;It++){let Nt=It/tt,qt=Y*(.36*Nt+.64*Nt*Nt),te=Z*Nt*(1+K*(1-Nt)),Kt=z+pt*qt,Zt=L+yt*qt,Qt=b+te,re=F+bt*Nt+wt,R=D*(.69+.75*Nt)*(1-Nt*Nt),_t=-l(re)*R,xt=c(re)*R,mt=st*(.23+.82*Nt+.16*l(d*Nt)),et=-lt*Nt*Nt;if(It===tt){let Ct=St(Kt,Qt,Zt,X,mt,et);y.face(Ot,Ot+1,Ct)}else{let Ct=St(Kt-_t,Qt,Zt-xt,X,mt*.86,et);St(Kt+_t,Qt+.29*R,Zt+xt,X,mt*1.12,et),It&&y.strip(Ot,Ct),Ot=Ct}}}function W(z){r=51610;for(let b=0;b<(i?805:1350);b++){let L=a()*u,F=o(1.035,1.96),{x:Z,y:Y,z:D}=z(L,F);if(D>-1.26||D<-6.94||Z>4.95)continue;let K=D>-4.1&&Z<2.1,X=.5+.5*l(2.61*Z+2.17*D+.35*c(D*5.7)),st=o(.126,.237)*(.81+.62*X),tt=a()*u,lt=.5+.5*c(Z*4.5-2*D),pt=g([.014+.012*lt,.088+.018*lt,.104-.027*lt],o(.59,1.09)),yt=K?i?7:11:7,bt=o(.007,.015)*(i?1.22:1);for(let wt=0;wt<yt;wt++){let St=tt+2.4*wt+o(-.27,.27),Ot=(wt+1)/yt,It=st*(.21+Ot*.67),Nt=st*(1.12-.57*Ot)*o(.8,1.24),qt=c(St),te=l(St);V(Z+qt*.028,Y-.033,D+te*.028,St,Nt,It,bt*o(.6,1.1),.15+Ot*1.67,pt,o(.72,1.14)*(.86+.14*qt),K?6:4,2.1*Nt)}}y.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function G(z){if(z.z<-6.8)return;let b=y.v;for(let L=0;L<(i?5:8);L++){let F=L*2.39996+z.x,Z=c(F),Y=l(F),D=o(.27,.48),K=g([.029,.11,.08],o(.54,.97)),X=i?7:10,st;for(let tt=0;tt<=X;tt++){let lt=tt/X,pt=D*lt,yt=D*(.51*l(2.71*lt)+.11*lt),bt=z.x+Z*pt,wt=z.z+Y*pt,St=z.y+yt-.013,Ot=.0037*(1-lt*.77),It=-.54*lt*lt,Nt=.36+.64*l(lt*2.12),qt=b(bt-Y*Ot,St,wt+Z*Ot,K,Nt,It);if(b(bt+Y*Ot,St,wt-Z*Ot,K,Nt,It),tt&&y.strip(st,qt),st=qt,tt!==0)for(let te of[-1,1]){let Kt=te*D*(.047+.17*l(lt*d))*o(.83,1.1),Zt=(.165-.061*lt)*D,Qt=bt+Z*Zt-Y*Kt,re=wt+Y*Zt+Z*Kt,R=St+.039*D+.37*(1-lt)*Zt,_t=Nt*o(.87,1.14),xt=D*.044,mt=qt;for(let et=1;et<=3;et++){let Ct=et*.25,Mt=xt*l(Ct*d)*(.78+.36*Ct),vt=bt+(Qt-bt)*Ct,A=St+(R-St)*Ct+Mt*.68,_=wt+(re-wt)*Ct,k=b(vt-Z*Mt,A,_-Y*Mt,K,_t*(.61+.28*Ct),It);b(vt+Z*Mt,A-Mt*.45,_+Y*Mt,K,_t*(.82+.26*Ct),It),et===1?y.face(mt,k,k+1):y.strip(mt,k),mt=k}y.face(mt,mt+1,b(Qt,R,re,K,_t*.88,It))}}}}return{cluster:B,canopy:C,bank:W,fern:G}}function qd(i){let t=i.maps,e=new Be;e.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let n=H,s=(...R)=>new n(...R),r=Math.PI,a=19770624,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=(R,_t)=>R+(_t-R)*o(),c=R=>R[Math.floor(o()*R.length)],h=matchMedia("(pointer:coarse)").matches,f=[],d=[],u=[];function g(R,_t,xt,mt=!1){let et=document.createElement("canvas");et.width=R,et.height=_t,xt(et.getContext("2d"),R,_t);let Ct=new li(et);return mt&&(Ct.wrapS=Ct.wrapT=kn),f.push(Ct),Ct}let v=g(256,256,(R,_t,xt)=>{let mt=R.createImageData(_t,xt);for(let et=0;et<mt.data.length;et+=4)mt.data[et]=o()*256,mt.data[et+1]=o()*256,mt.data[et+2]=o()*256,mt.data[et+3]=255;R.putImageData(mt,0,0)},!0),p={value:0},m={value:0},y={value:0},I={t:p,rain:m,noiseTex:{value:v}},T=`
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
 `,E=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function M(R,_t,xt={}){let mt=new Ve({...xt,uniforms:{...I,...xt.uniforms},vertexShader:R,fragmentShader:T+_t});return u.push(mt),mt}function x(R,_t,xt,mt=0){let et=new Te(_t,xt);return et.name=R,et.renderOrder=mt,et.receiveShadow=et.castShadow=!1,e.add(et),d.push(_t),et}let S=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,P={value:g(512,512,(R,_t,xt)=>{let mt=R.createImageData(_t,xt),et=mt.data,Ct=7429,Mt=Float32Array.from({length:65536},()=>(Ct=Math.imul(Ct,1664525)+1013904223>>>0)/4294967296-.5);function vt(A,_,k){A*=k,_*=k;let Q=Math.floor(A),j=Math.floor(_),gt=Q&k-1,dt=Q+1&k-1,$=(j&k-1)*256,it=(j+1&k-1)*256;return A-=Q,_-=j,A*=A*(3-2*A),_*=_*(3-2*_),(Mt[$+gt]*(1-A)+Mt[$+dt]*A)*(1-_)+(Mt[it+gt]*(1-A)+Mt[it+dt]*A)*_}for(let A=0;A<xt;A++)for(let _=0;_<_t;_++){let k=_/_t,Q=A/xt,j=4*(_+A*_t),gt=vt(k,Q,8)*.051+vt(k,Q,32)*.013,dt=vt(Q,k,8)*.055+vt(Q,k,32)*.012;k+=gt,Q+=dt;let $=vt(k,Q,8)*.78+.49*vt(k,Q,16)+.28*vt(k,Q,32)+.17*vt(k,Q,64)+.095*vt(k,Q,128)+.055*vt(k,Q,256);et[j]=et[j+1]=et[j+2]=128+208*$,et[j+3]=255}R.putImageData(mt,0,0)},!0)},O=M(`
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
     ${E}
   }`,{side:Ge,depthWrite:!1,depthTest:!0,uniforms:{vapor:P}}),N=x("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new en(2,2,2),O,98);N.position.y=-250,N.frustumCulled=!1,N.raycast=()=>{};let C=M(`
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
     ${E}
   }`,{side:Me,uniforms:{cedar:{value:t.sugi},granite:{value:t.andesite}}});function V(R=0){let _t=[],xt=[],mt=[],et=[],Ct=[];function Mt(k,Q=[1,1,1],j=0,gt=0,dt=R){return _t.push(dt),xt.push(k.x,k.y,k.z),mt.push(...Q),et.push(j,gt),xt.length/3-1}function vt(k,Q,j){Ct.push(k,Q,j)}function A(k,Q,j,gt,dt,$=dt){let it=Mt(k,dt);Mt(Q,dt,1),Mt(j,$,1,1),Mt(gt,$,0,1),vt(it,it+1,it+2),vt(it,it+2,it+3)}function _(k,Q,j=1){let gt=new le;return gt.setAttribute("position",new $t(xt,3)),gt.setAttribute("tint",new $t(mt,3)),Q===C?gt.setAttribute("kind",new $t(_t,1)):gt.setAttribute("uv",new $t(et,2)),gt.setIndex(Ct),x(k,gt,Q,j)}return{tri:vt,quad:A,v:Mt,put:_}}let W=(R,_t)=>R.map(xt=>xt*_t),G=V(),z=V(2),b=V(2),L=V(3);function F(R,_t,xt,mt,et,Ct=6){if(xt>.038&&R.distanceTo(_t)>.28){let k=new _n([0,.31,.64,1].map((dt,$)=>{let it=R.clone().lerp(_t,dt),ft=$===1||$===2?Math.min(.064,xt*.35):0;return it.x+=ft*Math.sin(R.x*12+$*1.32+_t.z),it.z+=ft*Math.sin(R.z*11+$*1.76),it})),Q=8,j=k.computeFrenetFrames(Q,!1),gt=[];for(let dt=0;dt<=Q;dt++){let $=[],it=k.getPointAt(dt/Q);for(let ft=0;ft<14;ft++){let U=ft*2*r/14,ht=j.normals[dt].clone().multiplyScalar(Math.cos(U)).addScaledVector(j.binormals[dt],Math.sin(U)),ct=(xt+(mt-xt)*dt/Q)*(1+.058*Math.sin(5*U+dt*.36)+.24*Math.exp(-Math.max(0,it.y)*5)),Rt=.61+Math.max(0,-ht.z)*1.01+.36*Math.abs(ht.x)+.16*Math.sin(U*4+dt*.44);$.push(z.v(it.clone().addScaledVector(k.getTangentAt(dt/Q),dt===0?-xt*.38:dt===Q?mt*.42:0).addScaledVector(ht,ct),W(et,Rt),0,0,4))}if(gt.push($),dt)for(let ft=0;ft<14;ft++){let U=(ft+1)%14,ht=gt[dt-1];z.tri(ht[ft],$[ft],$[U]),z.tri(ht[ft],$[U],ht[U])}}for(let dt=0;dt<Ct;dt++)o();return}let Mt=new n().subVectors(_t,R).normalize(),vt=new n().crossVectors(Mt,Math.abs(Mt.z)>.94?s(1,0,0):s(0,0,1)).normalize(),A=new n().crossVectors(Mt,vt),_;for(let k=0;k<Ct;k++){let Q=vt.clone().multiplyScalar(Math.cos(2*r*k/Ct)).addScaledVector(A,Math.sin(2*r*k/Ct)),j=W(et,.67+Math.abs(Q.y)*.13+Math.max(0,-Q.z)*1.5+o()*.16),gt=tt.clone().sub(R),dt=Math.max(0,Q.dot(gt.normalize()))*Math.exp(-.76*tt.distanceToSquared(R));j[0]+=dt*.136,j[1]+=dt*.062,j[2]+=dt*.021;let $=z.v(R.clone().addScaledVector(Q,xt),j);z.v(_t.clone().addScaledVector(Q,mt),j),k||(_=$);let it=k===Ct-1?_:$+2;z.tri($,it,$+1),z.tri($+1,it,it+1)}}let Z=Xd({low:h,shader:M,add:x,finish:E,texture:g});function Y(R,_t,xt,mt,et,Ct,Mt=0){let vt=l(-.63,.63)*mt;Z.cluster(R,_t,xt,mt,et,Ct,Mt,vt)}let D=[.008,.016,.027];function K(R,_t,xt,mt,et){a=Math.abs(Math.floor(_t*271353));let Ct=Math.sign(R),Mt=Q=>(R>3&&_t>-2&&(Q.x=Math.max(Q.x,3.19)),R<-4&&_t>0&&(Q.x=Math.min(Q.x,-3.96)),Q);function vt(Q,j,gt,dt,$){let it=s(Math.sin(j),Math.cos(j),l(-.34,.34)).normalize(),ft=Mt(Q.clone().addScaledVector(it,gt));if($>1){let U=Q.clone().lerp(ft,.52);U.x+=Math.cos(ft.y*17.13)*gt*.047,U.z-=Math.sin(ft.x*11.37)*gt*.067,F(Q,U,dt,dt*.79,D,6),F(U,ft,dt*.79,dt*.66,D,6)}else F(Q,ft,dt,dt*($?.66:.18),D,4);if($>0)for(let U=-1;U<=1;U++){let ht=Q.clone().lerp(ft,U===0?1:l(.63,.99));vt(ht,j*.74+l(-.35,.35)+U*l(.26,.86),gt*l(.58,.8),dt*l(.49,.71),$-1)}if($===0||$===1){let U=l(.44,1.51),ht=W([.005,.046,.054],U),ct=l(.61,1.23)*xt/6*(h?1.18:1);if(Y(ft.x,ft.y+.08,ft.z,ct*1.23,ct*.99,ht,o()*.12),R===-.55&&$===0&&ft.z>-2.88&&ft.y>1.43&&ft.y<3.12&&o()<.46&&lt++<14){let Rt=.041+.013*o();F(ft,ft.clone().add(s(0,-.116,0)),.0033,.0021,D,4),St(ft.x,ft.y-.132,ft.z,Rt,Rt*1.05,Rt,[.21,.072,.018],!0)}}}let A=s(R,-.4,_t),_=s(R+et*.53,xt*.35,_t+.09),k=A.clone().lerp(_,.68);k.x+=.052,k.z-=.12,F(A,k,mt,mt*.84,D,9),F(k,_,mt*.84,mt*.74,D,9);for(let Q=-1;Q<2;Q++){let j=k.clone().lerp(_,Q===0?1:l(.3,1));vt(j,et*.38+Q*l(.31,.77),xt*l(.19,.285),mt*.59,h?2:3)}}let{sin:X,cos:st}=Math,tt=s(-1.07,2.1,1.3),lt=0;K(-.55,-2.6,2.85,.15,-.31),K(5.85,-1.89,4.23,.154,.22),K(1,-6.23,2.97,.086,-.24),K(6.87,-8.93,3.55,.14,.12);let pt=M(S,`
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
  ${E}
 }`,{uniforms:{gravel:{value:t.andesite}}}),yt=x("\u0421\u0430\u0434\u043E\u0432\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430",new ke(24,9.29),pt);yt.rotation.x=-r/2,yt.position.set(1,-.068,-4.55);for(let[R,_t,xt,mt]of[[-.31,2.38,-2.14,1],[-.83,2.26,-2.34,-1],[-1.28,2.79,-2.53,-1]]){let et=s(R,_t,xt),Ct=s(R+mt*.37,_t+.026,xt+.25),Mt=s(R+mt*.61,_t-.109,xt+.36);F(et,Ct,.024,.014,D),F(Ct,Mt,.013,.003,D),Y(Mt.x,Mt.y+.137,Mt.z,.61,.41,[.011,.061,.063],.02);for(let vt=0;vt<(R<-1?1:2);vt++){let A=Mt.clone().lerp(Ct,.52*vt),_=l(.045,.054),k=A.clone().add(s(.015*vt,-.056-.073*vt,.061));F(A,k,.004,.002,D,4),St(k.x,k.y-.026,k.z,_,_*1.04,_,[.244,.086,.016],!0)}}let bt=R=>1.1-.4353*R+.165*X(R*1.46),wt=R=>.18-.297*R+.042*X(2.1*R);function St(R,_t,xt,mt,et,Ct,Mt,vt=!1){let A=vt?10:7,_=vt?7:4,k=o()*6.28,Q;for(let j=0;j<=_;j++){let gt=[],dt=r*(j/_-.5);for(let $=0;$<A;$++){let it=r*2*$/A,ft=st(dt)*(vt?1:l(.82,1.12)),U=.59+.43*X(dt)+.23*st(it-1.6)*ft,ht=W(Mt,U);vt&&(ht[1]*=.87+.23*st(it),ht[2]+=.012),gt.push(G.v(s(R+mt*ft*X(it+k),_t+et*X(dt),xt+Ct*ft*st(it+k)),ht,0,0,vt?0:1)),j&&$&&(G.tri(Q[$-1],Q[$],gt[$]),G.tri(Q[$-1],gt[$],gt[$-1]))}j&&(G.tri(Q[A-1],Q[0],gt[0]),G.tri(Q[A-1],gt[0],gt[A-1])),Q=gt}}for(let R of[-1,1])for(let _t=-.05;_t>-8.45;){let xt=l(.073,.131);St(wt(_t)+R*(.14+xt*.63),-.051,_t,xt,xt*.66,xt*1.27,W([.038,.073,.105],l(.76,1.19))),_t-=xt*2.14}for(let R=0;R<60;R++){let _t=l(-7.9,-.08),xt=bt(_t)+c([-1,1])*l(.46,.79),mt=l(.017,.046);St(xt,-.063,_t,mt,mt*.5,mt,[.052,.085,.107])}for(let R=0;R<90;R++){let _t=l(-8.2,-.18),xt=o()>.51?bt(_t)+l(1.08,3.8):wt(_t)-l(.51,4),mt=l(.37,1.14);Y(xt,-.08+mt*.21,_t,mt,mt*.77,W([.008,.048,.045],l(.45,1.15)))}for(let R=0;R<17;R++){let _t=l(-5.4,-.17),xt=o()>.52?bt(_t)+l(.76,1.2):wt(_t)-l(.34,.83);Z.fern(s(xt,-.062,_t))}Z.bank((R,_t)=>{let xt=-.06-6.92*(_t-1.035)/.925,mt=R<3.14?bt(xt)+.69+1.42*(R/3.14)**2:wt(xt)-.26-1.86*((R-3.14)/3.14)**2;return s(mt,-.054,xt)});let Ot=a;a=31577;for(let[R,_t,xt,mt,et]of[[-2,-12,2,4.1,2.1],[.5,-13,2.15,3.8,1.66],[1.94,-10.65,2.51,2.3,1.6],[7.54,-11.8,2.26,3.46,2.22],[10.75,-14.7,2.12,3,1.35],[12.87,-10.9,2.53,3.77,2.76],[13.93,-4.7,3.17,4.1,3.4]])for(let Ct=0;Ct<10;Ct++){let Mt=Ct*2.4,vt=Math.sqrt(Ct/10),A=vt*st(Mt),_=vt*X(Mt);Y(R+A*mt*.39,xt+_*et*.38,_t+l(-.51,.51),mt*l(.43,.75),et*l(.47,.81),W([.005,.023,.05],.87+.28*_))}let It=[[.98,-7.84,.77,1.93],[2.12,-7.77,1.03,1.31],[3.04,-7.72,.59,.79],[6.38,-7.72,.67,.87],[7.09,-7.66,1.05,1.17],[8.65,-7.11,.58,1.51],[10.6,-7.71,1.48,1.74],[3.45,-3.07,1.04,1.24],[2.96,-1.21,.77,1.14],[11.59,-2.16,1.13,1.05],[11.62,-.69,.55,.88],[5.3,-4.93,.64,1.03],[-1.85,-7.2,2.31,1.63],[-1.04,-7.45,1.64,1.63],[-.18,-7.65,1.21,1.7],[-1.75,-5.45,1.15,1.24],[-1.62,-3.85,.94,1.1],[6.76,-7.78,1.6,1.5]];for(let[R,_t,xt,mt]of It){let et=R>11;for(let Ct=0;Ct<11;Ct++){let Mt=l(-.43,.43),vt=l(-.18,.18),A=xt*(.89-.78*Math.abs(Mt))*l(.61,1.14),_=R+(et?vt:Mt*mt),k=_t+(et?Mt*mt:vt);Y(_,A*.41,k,mt*l(.51,.91),A*1.52,[.004,.032,.039]),Y(_,A*.84,k,mt*l(.23,.51),A*.62,W([.008,.057,.063],l(.7,1.18)))}}a=Ot,Z.canopy();let Nt=V(),qt=M(`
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
      ${E}
    }`,{side:Me});function te(R,_t,xt,mt,et,Ct){let Mt=Math.sin(Ct*86.31),vt=Math.cos(Ct*21.43),A=h||R.z<-3.4?7:13,_;for(let k=0;k<=A;k++){let Q=k/A,j=Math.sin(Q*r),gt=Math.pow(Math.max(0,j),.79)*mt*(.344-.103*Q)*(k%2?.918:1.04),dt=mt*(.253*j-Q*(.192+.211*Mt)),$=R.clone().add(s(_t*Q*mt,dt,xt*Q*mt)),it=.56+.57*Q+.11*j,ft=Nt.v($,W(et,it*1.14),0,Q);for(let U of[-1,1]){let ht=U*gt,ct=$.clone().add(s(-xt*ht,gt*(.19+vt*U*.44),_t*ht));Nt.v(ct,W(et,it*(.89+U*vt*.21)),U,Q)}if(k)for(let U of[1,2])Nt.tri(ft,ft+U,_),Nt.tri(ft+U,_,_+U);_=ft}}let Kt=V();function Zt(R,_t,xt,mt,et,Ct=null){let Mt=s(R,_t,xt),vt=Ct||s(R+.055,-.068,xt+.037),A=vt.clone().lerp(Mt,.63);Ct?(A.y+=.105,F(vt,A,.012,.005,[.009,.046,.039]),F(A,Mt,.005,.0027,[.009,.058,.044])):F(vt,Mt,.0042,.0027,[.009,.066,.044]);for(let k=0;k<8;k++){let Q=k/10,j=k*2.39+xt,gt=Q<.63?vt.clone().lerp(A,Q/.63):A.clone().lerp(Mt,(Q-.63)/.37);te(gt,st(j),X(j),l(.075,.128)*(Ct?1.32:1),Ct?[.009,.053,.052]:[.019,.096,.065],j)}let _=Ct?h?7:10:20;for(let k=0;k<_;k++){let Q=k*2.4+(Ct?R*17:0),j=k/_,gt=s(st(Q),0,X(Q)),dt=s(-X(Q),0,st(Q)),$;for(let it=0;it<=3;it++){let ft=it/3,U=[];for(let ht=-2;ht<=2;ht++){let ct=ht*.5,Rt=Mt.clone().addScaledVector(gt,mt*(.14+.35*j)*ct*(.41+ft*.58)).addScaledVector(dt,mt*(.08+.88*j)*(.26+.74*ft-.19*ct*ct));Rt.y+=mt*((1.5-j)*ft-.21*ct*ct+.135*X(4*ct+k)-.47);let Tt=Kt.v(Rt,W(et,(.31+.8*ft+.21*j)*(.78+.36*st(Q))));if(U.push(Tt),it&&ht>-2){let At=ht+2;Kt.tri($[At-1],$[At],U[At]),Kt.tri(U[At-1],$[At-1],U[At])}}$=U}}}for(let[R,_t,xt,mt]of[[2.24,-.61,5,[.28,.157,.18]],[2.98,-1.54,4,[.205,.021,.047]],[.16,-1.74,5,[.227,.026,.057]],[-.59,-.34,4,[.21,.041,.086]],[4.32,-5.22,4,[.222,.124,.166]]])for(let et=0;et<xt;et++)Zt(R+l(-.18,.19),l(.18,.56),_t+l(-.15,.15),l(.041,.06),mt);a=78143;for(let[R,_t,xt,mt]of[[1.82,-7.46,1.08,4],[6.81,-7.27,.92,5],[10.33,-7.23,1.49,4],[3.15,-3.04,1.01,7],[2.86,-1.68,.85,7],[2.84,-.63,.69,6],[5.01,-4.64,.8,4],[-1.13,-6.62,1.6,9],[.16,-6.72,1.04,7],[-1.43,-4.48,1.1,5],[6.42,-7.11,1.61,8],[2.65,-7.02,.71,5]]){let et=s(R,-.06,_t);for(let Ct=0;Ct<mt;Ct++){let Mt=Math.sin(Ct*2.4)*.43,vt=l(-.18,.18),A=xt*(Ct===0?1:l(.48,.91)),_=R<6&&Ct%3===0?[.26,.162,.183]:[.295,.016,.047];Zt(R+(R>11?vt:Mt),A,_t+(R>11?Mt:vt),l(.054,.084),_,et)}}Nt.put("\u0420\u043E\u0437\u043E\u0432\u044B\u0435 \u043A\u0443\u0441\u0442\u044B",qt),Kt.put("\u0427\u0430\u0439\u043D\u044B\u0435 \u0440\u043E\u0437\u044B",C),z.put("\u0410\u0431\u0440\u0438\u043A\u043E\u0441\u044B",C),G.put("\u0420\u0435\u0447\u043D\u044B\u0435 \u043A\u0430\u043C\u043D\u0438 \u0438 \u043F\u043B\u043E\u0434\u044B",C),a=93501;let Qt=V();for(let R=0;R<39;R++){let _t=l(-2.2,3.8),xt=l(-.14,1.65),mt=l(-6.48,-1.2),et=l(.016,.029),Ct=[o(),o(),o()];Qt.quad(s(_t-et,xt-et,mt),s(_t+et,xt-et,mt),s(_t+et,xt+et,mt),s(_t-et,xt+et,mt),Ct)}for(let R=0;R<15;R++){let _t=l(.47,2.81),xt=l(-5.41,-2.31),mt=l(.01,.48),et=l(.008,.015),Ct=[o(),o(),o()];Qt.quad(s(_t-et,mt-et,xt),s(_t+et,mt-et,xt),s(_t+et,mt+et,xt),s(_t-et,mt+et,xt),Ct)}let re=M(`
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
      ${E}
    }`,{transparent:!0,blending:is,depthWrite:!1,side:Me});return Qt.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",re,2),i.scene.add(e),{group:e,update(R,_t,xt,mt,et){mt||(p.value=R),m.value=xt}}}function Yd(i){let{mat:t,paint:e,maps:n}=i,{PI:s,sin:r,cos:a}=Math,o=784132,l,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,h="#a73939",f="#cb6351",d="#782437",u="#30243a",g="#253b50",v="#3d6773",p="#779180",m="#e9cd98",y="#c99055",I="#723d37",T="#ceb082";function E(b,L,F,Z,Y){l.save(),l.translate(b,L),l.rotate(Z),l.scale(F,F),Y(),l.restore()}function M(b,L,F,Z,Y){l.fillStyle=Y,l.fillRect(b,L,F,Z)}function x(b,L,F,Z=1){l.beginPath();for(let Y=0;Y<L.length;Y+=2)l.lineTo(L[Y],L[Y+1]);l.closePath(),b&&(l.fillStyle=b,l.fill()),F&&(l.lineWidth=Z,l.strokeStyle=F,l.stroke())}function S(b,L,F=8,Z,Y=1,D=1){let K=[];for(let X=0;X<F;X++){let st=2*s*X/F,tt=b*(X%2?D:1);K.push(a(st)*tt,r(st)*tt)}x(L,K,Z,Y)}function q(b,L,F){for(let Z=0;Z<b;Z++)E(0,0,1,(Z+L)*s*2/b,()=>F(Z))}function P(b,L,F,Z,Y){E(b,L,F/100,0,()=>{S(99,Z,16,u,4,.85),S(89,Y,16,T,3,.8),S(79,Z,16,u,2,.77),q(8,0,D=>{x(D%2?y:m,[31,0,56,-12,74,0,56,12],u,2),O(57,0,8,D%2?h:v)}),S(36,Y,8,T,4),S(29,g,8,u,3),S(26,f,12,m,2,.48),S(10,y,6,u,2)})}function O(b,L,F,Z){E(b,L,F,0,()=>S(1,Z,4))}function N(b,L,F,Z,Y,D,K){for(let X=0;X<4;X++){let st=(X%2?L:b)-2*F,tt=Math.max(2,Math.round((st-Z)/(1.11*Z))),lt=(st-Z)/tt;E([F,b-F,b-F,F][X],[F,F,L-F,L-F][X],1,s*X/2,()=>{M(0,0,st,Z,Y),M(0,0,st,Z*.075,D),M(0,Z*.91,st,Z*.07,D);for(let pt=0;pt<tt;pt++)E(Z*.5+lt*pt,Z*.49,Z/20,0,()=>{S(8,pt%2?K:D,4,u,1),S(5,pt%2?u:d,4),S(2,D,4),M(9,-1.5,3,3,K)})})}}function B(b,L,F){E(b,L,F/100,s/4,()=>{let Z=[0,-100,30,-100,30,-80,54,-80,54,-54,80,-54,80,-30,100,-30,100,0],Y=[];q(4,0,D=>{for(let K=0;K<Z.length;K+=2){let X=s*.5*D,st=Z[K],tt=Z[K+1];Y.push(st*a(X)-tt*r(X),st*r(X)+tt*a(X))}}),x(g,Y,u,7),x(null,Y,y,3),E(0,0,.92,0,()=>x(d,Y,m,2)),q(4,0,()=>{x(g,[0,40,22,66,21,78,8,78,8,69,15,69,0,57,-15,69,-8,69,-8,78,-21,78,-22,66],T,2),O(0,74,8,y),O(0,74,4,u)}),P(0,0,57,v,h)})}function C(b,L,F){M(0,0,b,L,F?d:h);for(let Z=0;Z<L/46;Z++)for(let Y=0;Y<b/46;Y++){let D=(Y+.5*(Z%2))*46,K=Z*46;E(D,K,1,s/4,()=>{S(19,null,4,F?"#913641":"#ba5144",2),S(9,F?h:d,8,I,1,.48),S(3,y,4)})}for(let[Z,Y,D]of[[0,0,0],[b,0,s/2],[b,L,s],[0,L,-s/2]])E(Z,Y,1,D,()=>{x(g,[0,0,284,0,0,284],y,7),x(v,[0,0,238,0,0,238],h,7),P(96,96,39,d,f),P(161,99,16,g,y),P(99,161,16,g,y)});if(F){B(288,384,163);for(let Z of[-1,1]){P(288,384+Z*240,61,g,y);for(let Y of[-1,1])P(288+136*Y,384+Z*154,38,v,h)}}else{for(let Z of[247,512,777]){B(Z,256,Z===512?135:107);for(let Y of[-1,1])P(Z,256+Y*149,24,g,h)}for(let Z of[380,644])for(let Y of[-1,1])P(Z,256+Y*102,40,u,y),E(Z,256+Y*40,1,0,()=>S(26,v,8,T,2,.5))}M(0,0,b,9,u),M(0,L-9,b,9,u),M(0,0,9,L,u),M(b-9,0,9,L,u),N(b,L,8,13,d,T,f),N(b,L,23,37,g,y,f),N(b,L,62,14,I,m,v)}function V(){M(0,0,512,512,"#385870"),E(256,256,1,0,()=>{S(219,null,84,p,6),S(145,null,72,y,4),q(8,.5,b=>{E(0,171,1,0,()=>{for(let L of[-1,1])l.save(),l.scale(L,1),x(p,[0,33,24,39,47,19,51,-6,32,1,22,22],u,3),x(y,[4,30,31,20,45,2,33,24]),l.restore();P(0,-29,46,b%2?d:h,b%2?y:f)})}),P(0,0,96,d,f)});for(let b of[72,440])for(let L of[72,440])P(b,L,46,d,T);N(512,512,2,23,d,y,p)}function W(){M(0,0,512,512,"#b06746");for(let b=-1;b<=3;b++)for(let L=-1;L<3;L++)E(86+b*171,134+L*246+b%2*123,1,0,()=>{for(let[F,Z]of[[1,T],[.9,d],[.74,v],[.59,g],[.49,h],[.37,y],[.26,u],[.15,p]])E(0,0,F,0,()=>x(Z,[0,-153,24,-65,39,-88,42,-40,72,-23,84,0,54,23,38,79,22,65,0,137,-22,65,-38,79,-54,23,-84,0,-72,-23,-42,-40,-39,-88,-24,-65]))})}function G(){M(0,0,512,512,d);let b=0;for(let L=0;L<3;L++)for(let[F,Z]of[[27,h],[4,y],[6,u],[9,m],[29,v],[4,u],[9,f],[13,y],[3,m],[11,I],[3,m],[5,h],[18,g],[6,p],[20,d],[4,y]]){if(M(0,b,512,F,Z),F>14)for(let Y=0;Y<32;Y++)O(Y*16,b+F*.5,4,Z===h?d:y);b+=F}}function z(b,L,F,Z=!1){let Y=e(b,L,K=>{let X=document.createElement("canvas");X.width=b,X.height=L,l=X.getContext("2d",{willReadFrequently:!0}),l.lineJoin="round",F();let st=l.getImageData(0,0,b,L),tt=st.data.slice(),lt=st.data,pt=Int32Array.from({length:b},(bt,wt)=>Math.round((c()-.5)*(Z?18:1.55)+1.4*r(wt*.054)+r(wt*.18))),yt=Float32Array.from({length:4096},()=>c()-.5);for(let bt=0;bt<L;bt++){let wt=Math.round(1.3*r(bt*.048)+.55*r(bt*.18)+c()*1.7-.85),St=c()*11-5+(bt%3===0?-8:3),Ot=bt>>4,It=bt%16/16,Nt=Ot*64,qt=Nt+64;for(let te=0;te<b;te++){let Kt=(te+bt*b)*4,Zt=te>>4,Qt=te%16/16,re=((1-Qt)*yt[Nt+Zt]+Qt*yt[Nt+Zt+1])*(1-It)+((1-Qt)*yt[qt+Zt]+Qt*yt[qt+Zt+1])*It,R=(Math.max(0,Math.min(b-1,te+wt))+b*Math.max(0,Math.min(L-1,bt+pt[te])))*4,_t=St+c()*22-10+((te+(bt>>1&1))%3===0?-8:4);lt[Kt]=tt[R]+_t+re*33,lt[Kt+1]=tt[R+1]+_t+re*20,lt[Kt+2]=tt[R+2]+_t+re*9}}K.putImageData(st,0,0)}),D=t(16777215,{map:Y,roughness:.99,normalMap:n.linen_n,roughnessMap:n.linen_r});return D.normalScale.set(.21,.21),D}return{rug:z(1024,512,()=>C(1024,512,!1)),wall:z(576,768,()=>C(576,768,!0)),suzani:z(512,512,V),ikat:z(512,512,W,!0),bolster:z(512,512,G)}}function Zd(i,t){let{mat:e,mesh:n,paint:s,maps:r,turned:a,ring:o,ball:l,smudge:c,add:h,combine:f}=i,d=Math.PI,u=h(new Be,0,0,0,t),g="#173568",v="#f7f0d7",p="#daad60",m=s(1024,256,(b,L,F)=>{let Z=b.createLinearGradient(0,0,0,F);for(let[K,X]of[[0,"#112440"],[.25,"#173970"],[.64,"#204881"],[1,"#0e2451"]])Z.addColorStop(K,X);b.fillStyle=Z,b.fillRect(0,0,L,F);for(let K of[28,219])b.fillStyle=v,b.fillRect(0,K,1024,6),b.fillStyle=p,b.fillRect(0,K+10,1024,3);function Y(K,X=v,st=4){b.strokeStyle=X,b.lineWidth=st,b.stroke(new Path2D(K))}function D(K,X=v){b.fillStyle=X,b.fill(new Path2D(K))}b.lineCap=b.lineJoin="round";for(let K=0;K<4;K++){b.save(),b.translate(128+K*256,130);for(let X of[-1,1])b.save(),b.scale(X,1),Y("M 0 77 C 23 30 85 81 110 26 Q 118 3 98 -9 T 80 13 Q 85 22 94 12"),D("M 5 46 Q 24 33 37 15 Q 56 -11 73 -4 Q 54 3 51 20 Q 49 39 5 46"),D("M 53 46 Q 69 44 82 31 Q 76 48 53 46"),Y("M 46 -40 Q 72 -69 91 -46 C 120 -13 128 -50 128 -69",v,4.6),D("M 18 -59 Q 36 -82 65 -77 Q 49 -59 18 -59",p),b.restore();D("M 0 34 C -9 23 -34 26 -41 7 C -74 -11 -43 -47 -20 -41 Q 0 -81 20 -41 C 44 -49 72 -11 41 7 C 36 26 9 23 0 34"),Y("M 0 27 Q 5 -11 -21 -36 M 0 20 Q 4 -14 21 -36 M 0 21 Q -20 -3 -42 6 M 0 21 Q 20 -3 42 6",g,3.8),Y("M 0 53 Q 0 24 0 16",p,5),b.fillStyle=v;for(let X of[-110,110])b.beginPath(),b.arc(X,57,4,0,2*d),b.fill();b.restore()}});m.wrapS=kn;let y={normalMap:r.enamel_n,normalScale:new Dt(.055,.055),roughness:.31,roughnessMap:r.enamel_r},I=e(1653106,y),T=e(16777215,{...y,map:m}),E=e(16445913,y),M=e(15842415,{roughness:.29,metalness:.45,roughnessMap:r.brass_r}),x=e(14068871,{map:r.brass,normalMap:r.brass_n,normalScale:new Dt(.15,.15),roughness:.59,metalness:.32,roughnessMap:r.brass_r}),S=e(7813401,{roughness:.154,metalness:.05}),q=e(11493415,{roughness:.22});function P(b,L,F,Z,Y,D,K){let X=a(b,L,F,Z,Y,u,72),{uv:st,position:tt}=X.geometry.attributes;if(L===T)for(let lt=0;lt<st.count;lt++)st.setY(lt,Re.clamp((tt.getY(lt)-D)/(K-D),.005,.995));return X}P([[0,0],[.249,0],[.265,.002],[.285,.016],[.289,.022],[.288,.025],[.283,.026],[.28,.019],[.269,.012],[.253,.006],[0,.006]],x,0,0,0);for(let[b,L,F]of[[.285,.024,.0021],[.255,.008,.0013],[.242,.0062,7e-4],[.236,.0062,65e-5]])o(0,L,0,b,F,M,u);let O=.022,N=-.084,B=.0065,C=(b,L)=>P(b,L,O,B,N,.009,.166);C([[0,0],[.046,0],[.05,.006],[.049,.011],[.073,.022],[.09,.043],[.099,.071],[.098,.097],[.086,.12],[.065,.139],[.058,.151],[.059,.157],[.063,.16],[.056,.161],[.05,.152],[0,.15]],T),C([[0,.155],[.054,.155],[.064,.161],[.063,.166],[.046,.173],[.028,.187],[.012,.192],[.009,.199],[0,.198]],I);for(let[b,L,F]of[[.006,.049,.0017],[.158,.061,.0014],[.166,.0618,.0016],[.189,.021,.0011],[.198,.011,.0014]])o(O,B+b,N,L,F,M,u);l(O,B+.207,N,.014,.013,.014,I,u),l(O,B+.218,N,.006,.003,.006,M,u);function V(b,L,F){let Z=new _n(b.map(([pt,yt,bt])=>new H(pt,yt,bt))),Y=38,D=18,K=Z.computeFrenetFrames(Y,!1),X=[],st=[],tt=[];for(let pt=0;pt<=Y+(F?3:0);pt++){let yt=Math.min(Y,pt),bt=Z.getPointAt(yt/Y),wt=yt/Y*(L.length-1),St=Math.min(Math.floor(wt),L.length-2),Ot=Re.lerp(L[St],L[St+1],wt-St);pt>Y&&(Ot-=[0,7e-4,.003,.004][pt-Y],bt.addScaledVector(K.tangents[Y],[0,.001,0,-.021][pt-Y]));for(let It=0;It<=D;It++){let Nt=It/D*2*d,qt=bt.clone().addScaledVector(K.normals[yt],Math.cos(Nt)*Ot).addScaledVector(K.binormals[yt],Math.sin(Nt)*Ot);if(X.push(qt.x,qt.y,qt.z),tt.push(It/D,pt/Y),It*pt){let te=pt*(D+1)+It;st.push(te-D-2,te-D-1,te,te-D-2,te,te-1)}}}let lt=new le;if(lt.setAttribute("position",new $t(X,3)),lt.setAttribute("uv",new $t(tt,2)),lt.setIndex(st),lt.computeVertexNormals(),n(lt,I,O,B,N,u),F){let pt=Z.getPointAt(1),yt=K.tangents[Y];o(O+pt.x,B+pt.y,N+pt.z,L.at(-1),.0014,M,u).quaternion.setFromUnitVectors(new H(0,0,1),yt)}}V([[-.068,.127,0],[-.125,.149,0],[-.155,.124,0],[-.146,.083,0],[-.077,.036,0]],[.015,.0105,.0108,.0103,.014],!1),V([[.075,.064,0],[.109,.083,0],[.128,.123,0],[.146,.162,0],[.168,.171,0]],[.028,.021,.013,.011,.014],!0),c(u,O,.0069,N,.27,.25,.92);let W=[[-.152,.019],[-.018,.148],[.149,.058]];for(let[b,L]of W){P([[0,0],[.024,0],[.025,.002],[.024,.008],[.033,.012],[.047,.023],[.055,.038],[.061,.055],[.062,.056],[.061,.057],[.059,.057]],T,b,.0064,L,.005,.06),P([[.06,.057],[.058,.056],[.051,.039],[.044,.027],[.032,.017],[0,.012]],E,b,.0064,L);for(let[Z,Y]of[[.061,.0565],[.024,.003]])o(b,.0064+Y,L,Z,.001,M,u);P([[.0536,.045],[.051,.044],[0,.044]],S,b,.0064,L),o(b,.0064+.0444,L,.0524,68e-5,q,u),c(u,b,.0064+3e-4,L,.127,.121,.86)}f(u);let G=s(64,64,b=>{let L=b.createRadialGradient(32,32,0,32,32,31);L.addColorStop(0,"#fff"),L.addColorStop(1,"#fff0"),b.fillStyle=L,b.fillRect(0,0,64,64)}),z=Array.from({length:18},()=>{let b=new Bs({map:G,color:16771010,depthWrite:!1,transparent:!0,opacity:0});return h(new Tr(b),0,0,0,u)});return function(L){z.forEach((F,Z)=>{let Y=(L*.31+Z/18)%1;F.position.set(-.018+.016*Math.sin(6*Y+L*1.35)*Y+.009*Y,.056+Y*.167,.148+.011*Y*Math.cos(8*Y+L)),F.scale.set(.021+.068*Y,.036+.071*Y,1),F.material.opacity=.026*Math.sin(Y*d)})}}function Jd(i,t){let{rand:e,rod:n,thread:s,mat:r,mesh:a,ball:o,combine:l}=i,c=Math.PI,{cos:h,sin:f}=Math,d=r(5650209),u=r(6509352);for(let M of[-.64,-1.28])n([-.92,2.38,M],[3.6,2.38,M],.024,d,t);for(let M=-.82;M<3.6;M+=.6)n([M,2.36,.1],[M,2.36,-1.38],.021,d,t);let g=[],v=[],p=[],m=[],y=r(3943513,{roughness:.43});for(let M of[.139,2.26]){s(Array.from({length:42},(x,S)=>[M+.114*f(S*.36),S*.057,.058+.094*h(S*.36)]),.024,d,t);for(let x of[-1,1])for(let S=0;S<3;S++){let q=M,P=-S*.73-.17,O=[];for(let N=0;N<20;N++){let B=N/20,C=M+x*1.52*B,V=2.321+.048*f(N*.73)-.12*f(c*B),W=P-.33*B+.088*f(N*1.7),G=Math.max(0,1-Math.abs(C-.39*(4.1-W))/.91);if(V+=.265*G,O.push([C,V,W]),!(G>.56)){if(N%3===0&&e()<.187)for(let z=0;z<26;z++){let b=.043*(1-z/32);o(C+h(z*2.4)*b,V-.056-z*.006,W+f(z*2.4)*b,.018,.021,.018,y,t)}for(let z of[-1,1]){let b=.052+.065*e(),L=e()*6.28,F=.34+e()*1.23,Z=new H(C,V,W),Y=new H(C+h(L)*b,V-b*(.36+e()),W+f(L)*b),D=g.length/3,K=new ne([6979892,3500850,6590264,8231232,4356405][Math.floor(e()*5)]);g.push(...Y.toArray()),p.push(...K.clone().multiplyScalar(1.31).toArray());let X=new on(F,L,e()*1.62);for(let st=0;st<25;st++){let tt=st/24*2*c,lt=b*(.87+.134*h(tt*5)+.061*h(tt*11)-.35*Math.pow(Math.max(0,-h(tt)),12)),pt=new H(lt*f(tt),-.138*lt-.011*h(tt*3),lt*h(tt)).applyEuler(X).add(Y);g.push(...pt.toArray()),p.push(...K.clone().multiplyScalar(.83+.14*h(tt*5)).toArray()),st&&m.push(D,D+st,D+st+1)}}}}s(O,.007,u,t)}}let I=new le;I.setIndex(m),I.setAttribute("position",new $t(g,3)),I.setAttribute("color",new $t(p,3)),I.computeVertexNormals();let T={value:0},E=new ci({vertexColors:!0,side:Me,roughness:.81});return E.onBeforeCompile=M=>{M.uniforms.vineTime=T,M.vertexShader=`uniform float vineTime;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=sin(vineTime*.83+position.x*2.+position.z);transformed.x+=.014*wave;transformed.y+=.008*sin(vineTime*1.3+position.x*2.7+position.z);`)},a(I,E,0,0,0,t),M=>T.value=M}async function Kd(i,t,e,n){let s=await Fd(i,t,e,n),{maps:r,rand:a,paint:o,mat:l,add:c,box:h,mesh:f,cyl:d,ring:u,ball:g,rod:v,thread:p,turned:m,smudge:y,combine:I,ivory:T,brass:E,black:M,porcelain:x}=s,{PI:S,sin:q,cos:P}=Math,O=new Map;function N(nt,at,Pt,Ft,Et=t){let Jt=c(new Be,nt,at,Pt,Et);return Ft&&O.set(Jt,Ft),Jt}let B=Yd(s),C=await qd(s),V=(nt,at,Pt=.26,Ft=.81)=>l(nt,Fi(r,at,Pt,Ft)),W=V(11436127,"kuri"),G=V(8805187,"sugi"),z=V(14988161,"straight"),b=V(16773080,"tsuchi",.38,1.05),L=V(16774120,"plafond",.23,.99),F=V(13151888,"tsuchi",.42,1.1),Z=V(4489659,"straight",.35,.76),Y=V(4546672,"sugi"),D=(nt,at,Pt,Ft,Et,Jt,de,He,bn=.004)=>uh(h(at,Pt,Ft,Et,Jt,de,He,bn,nt),Et,Jt,de,1.62,.49,Jt>Math.max(Et,de),a(),a()),K=(nt,at,Pt,Ft,Et,Jt,de,He=L,bn=.019)=>uh(h(at,Pt,Ft,Et,Jt,de,He,bn,nt),Et,Jt,de,1.26,1.26,!1,a(),a()),X=N(0,0,0),st=[13544079,14926248,14726549,13477263,13873308,13281419].map(nt=>V(nt,"enamel",.2,.68));h(0,-.091,2.4,8,.13,4.86,b,0,X);for(let nt=-9;nt<9;nt++)for(let at=0;at<11;at++){let Pt=h((nt+.5)*.436,-.025+a()*.0015,(at+.5)*.436,.433,.049,.433,st[Math.floor(a()*6)],.004,X);Pt.rotation.y=Math.floor(a()*4)*S/2}for(let nt=-9;nt<9;nt++)D(X,(nt+.5)*.436,-.082,-.036,.434,.132,.066,W);let tt=N(.158,0,.2);tt.rotation.y=-.408,K(tt,-1.82,1.23,1.96,.21,2.62,4.39,L,.024),K(tt,-.85,.313,-.06,1.78,.76,.17,L,.045),K(tt,-.006,.316,-.035,.13,.71,.177,L,.034),D(tt,-.85,.166,1.69,1.7,.247,3.38,W,.008);for(let nt=0;nt<3;nt++){D(tt,.003,.164,.575+nt*1.1,.035,.16,1.028,G);for(let at of[.088,.242])D(tt,.024,at,.575+nt*1.1,.025,.014,1.031,W);for(let at of[-.47,.47])g(.025,.16,.575+nt*1.1+at,.005,.009,.009,E,tt)}for(let nt of[.056,.273,.295])D(tt,.01,nt,1.694,.063,.029,3.395,nt===.273?z:G);let lt=l(8732718,{roughness:.97}),pt=l(12288849);function yt(nt,at,Pt,Ft,Et,Jt,de,He,bn,zi=.055){let On=h(at,Pt,Ft,Et,Jt,de,He,Math.min(.075,Math.min(Et,Jt,de)*.38),nt),$n=On.geometry,hs=$n.attributes.position,wn=$n.attributes,Bn=new en(Et,Jt,de,26,Jt<.15?6:20,de>.4?22:8),us=Bn.attributes.position,er=new H(Et/2,Jt/2,de/2),yi=Math.min(.058,Et*.18,Jt*.35,de*.35);for(let ki=0;ki<us.count;ki++){let Mi=new H().fromBufferAttribute(us,ki),Tn=Mi.clone().clamp(er.clone().multiplyScalar(-1).addScalar(yi),er.clone().addScalar(-yi)),nr=Mi.clone().sub(Tn).normalize(),jn=Mi.x*2/Et,Vi=Mi.y*2/Jt,ir=Mi.z*2/de,Fl=.0034*q(27*jn+3*Vi)*Math.pow(Math.abs(jn),3)+.0027*q(15*Vi+6*ir),Ol=zi*(Math.abs(nr.z)*(1-jn*jn)*(1-Vi*Vi)+Math.abs(nr.y)*(1-jn*jn)*(1-ir*ir));Tn.addScaledVector(nr,yi+Ol+Fl),us.setXYZ(ki,Tn.x,Tn.y,Tn.z)}return Bn.computeVertexNormals(),On.geometry.dispose(),On.geometry=Bn,On.rotation.set(...bn),On}let wt=yt(tt,-.85,.342,1.68,1.67,.089,3.31,B.rug,[0,0,0],.006).geometry.attributes.uv;for(let nt=0;nt<wt.count;nt++)wt.setXY(nt,wt.getY(nt),1-wt.getX(nt));for(let nt of[.63,1.85,2.85])y(tt,-.83,.394,nt,2.4,.74,.15);function St(nt,at,Pt,Ft,Et,Jt,de,He){let bn=N(nt,at,Pt,null,tt);bn.rotation.y=He;let zi=yt(bn,0,0,0,Ft,Et,Jt,de,[-.21,0,.035],.059),On=[];for(let $n=0;$n<72;$n++){let hs=$n*S/36,wn=Bn=>Math.sign(Bn)*Math.pow(Math.abs(Bn),.28);On.push([Ft*.504*wn(P(hs)),Et*.504*wn(q(hs)),0])}p(On,.004,pt,zi,!0),y(tt,nt,.396,Pt,Ft*1.58,Jt*2.7,.84)}St(-1.39,.589,.77,.57,.415,.19,B.suzani,1.18),St(-1.2,.56,.196,.5,.36,.175,B.ikat,.18),St(-.43,.454,.43,.59,.133,.45,B.suzani,-.24);let Ot=yt(tt,-.77,.462,1.29,.57,.132,.49,B.ikat,[.018,-.22,.025],.025);y(tt,-.76,.398,1.29,1.06,1.01,.85);let It=d(-1.47,.548,1.702,.157,.157,.96,B.bolster,tt);It.rotation.x=S/2;for(let nt of[1.223,2.181])g(-1.47,.55,nt,.15,.15,.03,lt,tt),u(-1.47,.55,nt,.154,.006,pt,tt).rotation.x=0;let Nt=f(new ke(1.05,1.246,58,50),B.wall,-1.674,1.26,1.13,tt);Nt.rotation.y=S/2;let qt=Nt.geometry.attributes.position;for(let nt=0;nt<qt.count;nt++){let at=qt.getX(nt),Pt=qt.getY(nt);qt.setZ(nt,.014*q(22*at+Pt)+.008*q(41*at-2*Pt)+.027*Pt*Pt),qt.setY(nt,Pt+.067*at*at)}Nt.geometry.computeVertexNormals();for(let nt=0;nt<68;nt++){let at=nt/67-.5;v([-1.65,.646+at*at*.067,1.13+at],[-1.645,.59+a()*.019+at*at*.067,1.13+at],.0035,pt,tt)}D(tt,-1.66,1.92,1.13,.027,.037,1.19,G);let te=N(-.47,.404,1.87,"tea",tt),Kt=Zd(s,te);y(tt,-.47,.399,1.87,.96,.93,.92),y(tt,.024,.004,1.55,.64,4,.93);for(let nt=-2;nt<22;nt++)D(X,0,2.563,nt*.24,7,.068,.24,W);for(let nt=-4;nt<=4;nt++)D(X,nt*.802,2.474,2.22,.115,.149,5.3,G);for(let nt of[.02,2.64,4.56])D(X,0,2.414,nt,7,.192,.168,W);for(let nt of[.139,2.26,-1.46]){D(X,nt,1.169,.063,.135,2.38,.142,G,.009);for(let at of[.15,.21,2.08,2.16,2.226])D(X,nt,at,.063,.171,.035,.178,W);K(X,nt,.084,.063,.201,.18,.194,b),y(X,nt,.004,.099,.65,.6)}K(X,2.79,.28,.08,1.25,.65,.25),K(X,3.35,1.28,4.1,.2,2.68,1.53),K(X,-.2,1.28,4.91,7.36,2.64,.18);for(let nt of[-2.42,-.75,.92,2.59]){D(X,nt,1.04,4.787,1.49,2.08,.08,Z);for(let at of[-.685,0,.685])D(X,nt+at,1.06,4.73,.085,2.1,.05,G);for(let at of[.12,.76,1.92])D(X,nt,at,4.73,1.46,.079,.049,W)}let Zt=new tn({color:new ne(.55,1.35,2.1)}),Qt=[];for(let nt of[-1,1]){let at=4.8+1.01*nt,Pt=N(at,0,-8.445,"tv");Qt.push(Pt);for(let Ft=0;Ft<9;Ft++)D(Pt,-nt*(.139+.101*Ft),1,-.002,.099,1.92,.066,Z);for(let Ft of[.16,1,1.876])D(Pt,-nt*.54,Ft,.05,.916,.073,.052,Y);for(let Ft of[.128,.952])D(Pt,-nt*Ft,1,.05,.066,1.94,.054,Y);D(Pt,-nt*1.004,.62,.006,.012,1.16,.038,Zt),u(-nt*.813,.976,.097,.052,.009,E,Pt).rotation.x=0,I(Pt)}D(X,4.8,2.041,-8.45,2.145,.128,.3,Y),K(X,4.2,.56,-13.1,18,1.31,.45,F),h(4.5,-.145,-11.45,16,.14,6.12,b,0,X),Pd(s,X),Id(s);for(let nt of[.36,1.07])for(let at of[2.41,3.13])D(X,at,.257,nt,.067,.52,.067,W);for(let nt=0;nt<5;nt++)D(X,2.827,.513,.389+.158*nt,.994,.052,.154,W);for(let nt of[.345,1.065])D(X,2.812,.446,nt,.92,.119,.039,G);let re=V(3767682,"celadon",.09,.34);m([[0,0],[.09,0],[.116,.02],[.162,.134],[.159,.205],[.137,.275],[.067,.328],[.057,.423],[.084,.443],[.085,.459],[.072,.455],[.054,.375]],re,2.663,.542,.544,X),p([[2.71,.935,.544],[2.823,.959,.544],[2.878,.85,.544],[2.798,.757,.544]],.018,re,X),u(2.663,.981,.544,.078,.007,E,X),y(X,2.663,.542,.544,.55,.44,.7);let R=l(14381861,{roughness:.72});m([[0,0],[.094,.008],[.16,.061],[.165,.079],[.151,.079],[.086,.026],[0,.016]],x,2.59,.541,.95,X);for(let nt=0;nt<8;nt++){let at=2.59+P(nt*2.39)*.087,Pt=.95+.078*q(nt*2.39);g(at,.602+(nt>5?.067:0),Pt,.041,.039,.037,R,X)}for(let nt of[3.95]){D(X,3.2,1.456,nt,.095,1.37,.96,W);for(let at of[-.213,.213])D(X,3.142,1.456,nt+at,.045,1.193,.385,Z);for(let at of[1.1,1.48,1.88])D(X,3.09,at,nt,.04,.034,.84,Y)}let _t=Jd(s,X);Ld(s,X,tt,L,F,st,W,E,Z),I(tt),I(X);let xt=N(-.743,1.765,1.262,"lamp"),mt=l(16768928,{map:r.washi,side:Me,roughness:.81,emissive:16767628,emissiveMap:r.washi}),et=l(11496240,{emissive:11489824});p([[0,.77,0],[0,.487,0],[0,.168,0]],.004,M,xt),d(0,.15,0,.041,.046,.054,E,xt);let Ct=[[.052,.137],[.081,.119],[.118,.077],[.149,.019],[.167,-.047],[.174,-.103]];m(Ct,mt,0,0,0,xt);for(let nt=0;nt<14;nt++){let at=nt*S/7;p(Ct.map(([Pt,Ft])=>[(Pt+.002)*P(at),Ft,(Pt+.002)*q(at)]),.0025,et,xt)}for(let[nt,at]of[Ct[0],Ct.at(-1)])u(0,at,0,nt,.005,E,xt);let Mt=l(16764531,{emissive:16763766});g(0,-.046,0,.048,.057,.048,Mt,xt),xt.traverse(nt=>nt.castShadow=!1),I(xt);let vt=await Gd(r,s.illumination);vt.group.position.set(.69,.007,.714),vt.group.scale.setScalar(1.43),t.add(vt.group),y(t,.81,.007,.772,1.17,.54,.91),y(t,.676,.009,.802,.58,.4,.7),c(new Wn(7707391,7.6,6.8),4.47,2.56,-6.27),c(new Wn(16772557,2.1,3.4),.6,.96,1.81),c(new Wn(16761484,.12,3.8),2.46,1.52,1.36);let A=c(new Vr(8895231,1.6),2.8,4.8,-7.2);A.shadow.radius=3.1,A.castShadow=!0,Object.assign(A.shadow.camera,{left:-7,right:7,bottom:-4.6,top:5.7,near:.1,far:23}),A.shadow.camera.updateProjectionMatrix(),A.shadow.mapSize.set(2048,2048),A.shadow.normalBias=.006,A.shadow.bias=-2e-4;let _=c(new Wn(16763786,1,2.4),-.69,1.02,.54),k=c(new kr(16764559,3.4,4,1.11,.82,2),-.743,1.67,1.262);k.target=c(new be,-.81,.42,1.11),k.castShadow=!0,k.shadow.mapSize.set(1024,1024),k.shadow.bias=-28e-5,k.shadow.normalBias=.005;let Q=c(new Wn(16755297,1.1,3.9),-.75,1.53,1.26);c(new Br(7506670,5522282,.48),0,1,0),c(new Wn(9628159,4.44,4.05),1.24,1.52,-.65);let j=new Float32Array(2800*3);for(let nt=0;nt<j.length;nt+=6)j[nt]=a()*10-3,j[nt+1]=a()*5,j[nt+2]=-a()*7;let gt=new le,dt=new Ae(j,3);gt.setAttribute("position",dt);let $=new Ar(gt,new zs({transparent:!0,opacity:.08,color:10406388,depthWrite:!1}));t.add($);let it=o(2,2,nt=>{nt.fillStyle="#808080",nt.fillRect(0,0,2,2)}),ft=Wd(i,t,e,a,it,null,it),U=new Gr,ht=[];for(let nt of[X,tt,xt,...Qt])nt.traverse(at=>{at.isMesh&&!at.material.transparent&&ht.push(at)});i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let ct=0,Rt=0,Tt=1,At=0,Vt=0;return{pick(nt,at,Pt){U.setFromCamera(new Dt(nt*2-1,1-at*2),e);let Ft=U.intersectObjects(ht,!1)[0],Et=2*Math.tan(e.fov*S/360)/Math.max(1,i.domElement.clientHeight);if(vt.touch(U.ray,Et*(Pt?1:.35),Ft?.distance??1/0))return{key:"cat"};for(let Jt=Ft?.object;Jt;Jt=Jt.parent)if(O.has(Jt))return{key:O.get(Jt)}},pet(){Rt=1},draw(nt,at){at.still||(ct+=nt),Tt+=(+at.lamp-Tt)*(1-Math.exp(-nt*3.4)),At+=(at.rain/3-At)*(1-Math.exp(-nt*1.67)),Zt.color.setRGB(.55,1.35,2.1).multiplyScalar(Math.exp(-Vt*32)*(1-.68*At));let Pt=Vt;if(Vt+=(+at.tv-Vt)*(1-Math.exp(-nt*1.8)),Qt[0].rotation.y=-Vt*1.23,Qt[1].rotation.y=Vt*1.23,Math.abs(Pt-Vt)>.001&&(i.shadowMap.needsUpdate=!0),A.intensity=1.6-.81*At,_.intensity=Tt*.82,k.intensity=Tt*6.66,Q.intensity=Tt*.27,mt.emissiveIntensity=Tt*4.6,Mt.emissiveIntensity=Tt*6.4,et.emissiveIntensity=Tt*.98,s.illumination.set(Tt,1-At*.51),Kt?.(ct),_t(ct,At),C.update(ct,nt,At,at.still,Tt),$.visible=At>.018,$.visible){$.material.opacity=At*.14;for(let Ft=0;Ft<j.length;Ft+=6){let Et=(j[Ft+1]-nt*(at.still?0:4.7)+5)%5;j[Ft+1]=Et,j[Ft+3]=j[Ft]+.012,j[Ft+4]=Et+.125,j[Ft+5]=j[Ft+2]}dt.needsUpdate=!0}vt.update(ct,nt,Rt,at.sleep,at.still,Tt),Rt=Math.max(0,Rt-nt*.25),ft(ct,Tt,At,Rt,at.fx,!1,Vt)}}}function $d(i,t,e){let n,s,r,a,o,l=0,c=0,h,f=!1,d,u=new Map,g=new Map,v=new Map;function p(P,O=0){let N=n.createGain();return N.gain.value=O,N.connect(P),N}function m(P,O,N=.14){let B=n.currentTime,C=P.gain;if(C.cancelAndHoldAtTime)C.cancelAndHoldAtTime(B);else{let V=C.value;C.cancelScheduledValues(B),C.setValueAtTime(V,B)}C.linearRampToValueAtTime(O,B+N)}function y(P,O){if(l=P,c=O,!s)return;let N=s.gain,B=n.currentTime,C=(P-Date.now())/1e3;if(N.cancelAndHoldAtTime)N.cancelAndHoldAtTime(B);else{let G=N.value;N.cancelScheduledValues(B),N.setValueAtTime(G,B)}if(!P){N.linearRampToValueAtTime(1,B+1.6);return}if(C<=0){N.setValueAtTime(0,B);return}let V=Math.min(1.25,C*.05),W=Math.max(0,C-O/1e3);N.linearRampToValueAtTime(Math.min(1,(C-V)*1e3/O),B+V),W>V&&N.setValueAtTime(1,B+W),N.linearRampToValueAtTime(0,B+C)}function I(){if(!n){n=new AudioContext({latencyHint:"playback",sampleRate:32e3});let P=n.createDynamicsCompressor();P.threshold.value=-12,P.knee.value=6,P.ratio.value=5,P.attack.value=.012,P.release.value=.64,P.connect(n.destination),s=p(P,1),r=p(s),a=p(s);let O=n.createBiquadFilter();O.type="lowpass",O.frequency.value=2650,O.Q.value=-.1,O.connect(r),o=p(O);let N=n.createBuffer(1,n.sampleRate*3,n.sampleRate),B=N.getChannelData(0);for(let V=0;V<B.length;V++)B[V]=Math.random()-.5;let C=n.createBufferSource();C.buffer=N,C.loop=!0,C.connect(o),C.start(),y(l,c)}n.state!=="running"&&n.resume().catch(()=>e("device"))}async function T(P,O,N){let B=P==="purr"?.65:1.75,C=u.get(P);if(C&&O){C.level=O,C.gain&&m(C.gain,O,.75);return}if(!O){if(!C)return;if(u.delete(P),C.node){let W=n.currentTime;v.set(P,(W-C.began)%C.node.buffer.duration),m(C.gain,0,B),C.node.stop(W+B+.01),C.node.onended=()=>{C.node.disconnect(),C.gain.disconnect()}}return}let V={level:O};u.set(P,V);try{if(!g.has(P)){let b=fetch(i("room/"+P+".mp3")).then(L=>L.arrayBuffer()).then(L=>n.decodeAudioData(L));g.set(P,b)}let W=await g.get(P);if(P!=="music"&&!W.faded){let b=Math.floor(W.sampleRate*.012);for(let L=0;L<W.numberOfChannels;L++){let F=W.getChannelData(L);for(let Z=0;Z<b;Z++){let Y=.5-.5*Math.cos(Math.PI*Z/b);F[Z]*=Y,F[F.length-Z-1]*=Y}}W.faded=!0}if(u.get(P)!==V)return;let G=n.createBufferSource();G.buffer=W,G.loop=!0,V.gain=p(N),G.connect(V.gain),V.node=G;let z=v.get(P)||0;V.began=n.currentTime-z,G.start(0,z),m(V.gain,V.level,B)}catch{g.delete(P),u.get(P)===V&&(u.delete(P),e(P))}}function E(){n&&(m(r,t.sound?t.ambience*.007:0,.32),m(a,t.music?t.volume*.0075:0,.55))}function M(){if(n){E(),clearTimeout(d),!t.sound&&!t.music&&(d=setTimeout(()=>{!t.sound&&!t.music&&n.state==="running"&&n.suspend().catch(()=>{})},2150)),T("music",t.music?1:0,a),T("night1",t.sound?t.rain?.13:.32:0,r),T("purr",t.sound&&f?.96:0,r);for(let P=1;P<=3;P++)T("rain"+P,t.sound&&P===t.rain?[0,.86,1.51,1.22][P]:0,r);T("frogs",t.sound?t.tv?.063:.21:0,r)}}function x(P,O,N,B){if(!n||!t.sound)return;let C=p(r),V=n.createOscillator(),W=n.currentTime;V.frequency.setValueAtTime(P,W),V.frequency.exponentialRampToValueAtTime(O,W+N),C.gain.setValueAtTime(1e-5,W),C.gain.linearRampToValueAtTime(B,W+.011),C.gain.exponentialRampToValueAtTime(1e-5,W+N),V.connect(C),V.start(),V.stop(W+N+.01),V.onended=()=>{C.disconnect(),V.disconnect()}}let S=-10;async function q(){if(!(!t.sound||n.currentTime-S<.83)){S=n.currentTime;try{g.has("chime")||g.set("chime",fetch(i("room/chime.mp3")).then(B=>B.arrayBuffer()).then(B=>n.decodeAudioData(B)));let P=await g.get("chime");if(!t.sound)return;let O=n.createBufferSource(),N=p(r,.24);O.buffer=P,O.connect(N),O.onended=()=>{O.disconnect(),N.disconnect()},O.start()}catch{g.delete("chime"),x(1216,1215,.76,.024)}}}return{init:I,sync:M,levels:E,schedule:y,chime:q,pet(){t.sound&&(f||(f=!0,M()),clearTimeout(h),h=setTimeout(()=>{f=!1,M()},4300))},plop(){x(309,805,.28,.046),x(215,370,.25,.034)},click(){x(845,477,.038,.019),x(285,115,.084,.043)},finish(){clearTimeout(h),f=!1,l=0,c=0,n&&(s.gain.cancelScheduledValues(n.currentTime),s.gain.setValueAtTime(0,n.currentTime),M(),v.clear())},wake(){y(l,c)}}}var kt=i=>document.querySelector(i),Sn=i=>Array.from(document.querySelectorAll(i)),Cl=window.localAsset||(i=>i),Mn=kt("#world"),Rl=Re.clamp,pi=parent!==window&&new URLSearchParams(location.search).get("preview")==="1",Ks=0,dh=0,sf=pi?0:performance.now()+6200,fh=!1;function rf(){sf=performance.now()+6200}if(pi)addEventListener("message",i=>{i.origin!==location.origin||i.source!==parent||(i.data==="tn:pause"&&(fh=!0,Ul()),i.data==="tn:resume"&&(fh=!1,fn()))});else for(let i of["pointermove","pointerdown","wheel","keydown"])addEventListener(i,rf,{passive:!0,capture:!0});var ia=matchMedia("(pointer:coarse)"),Qs=matchMedia("(prefers-reduced-motion: reduce)"),$s={};try{$s=JSON.parse(localStorage.getItem("supa01"))||{}}catch{}var Gt={brightness:92,ambience:39,volume:44,still:Qs.matches,savePower:!1,keepPanel:!1,fx:1},af=Object.keys(Gt);for(let i of af)typeof $s[i]==typeof Gt[i]&&(i==="fx"&&![0,.57,1].includes($s[i])||(Gt[i]=typeof $s[i]=="number"?Rl($s[i],i==="brightness"?10:0,100):$s[i]));Object.assign(Gt,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function _h(){try{localStorage.setItem("supa01",JSON.stringify(Object.fromEntries(af.map(i=>[i,Gt[i]]))))}catch{}}function sa(i,t){i.querySelector("svg")||i.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),i.querySelector("use").setAttribute("href","#i-"+t)}Sn("[data-i]").forEach(i=>sa(i,i.dataset.i));var xi=document.body,ca=document.createElement("div");ca.id="dimmer";xi.appendChild(ca);ia.matches&&(kt("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0430\u0431\u0430\u0436\u0443\u0440\u0430, \u043A\u043E\u0442\u0430, \u043F\u043E\u0434\u043D\u043E\u0441\u0430 \u0438\u043B\u0438 \u0432\u043E\u0440\u043E\u0442.");var jd,nn=!1,Tl=!1,Qd,ph=!1,vh=!1,sn=null,_i=new Set,wl=-50,Jn=()=>kt("dialog[open]");function Bi(i,t=2500){clearTimeout(Qd);let e=kt("#notice");e.textContent=i,e.style.opacity=1,Qd=setTimeout(()=>{e.style.opacity=0},t)}function vi(i=6800){clearTimeout(jd),xi.classList.remove("idle"),!Gt.keepPanel&&(jd=setTimeout(()=>{!Jn()&&!sn&&!kt("button:focus-visible")&&!nn&&(xi.classList.add("idle"),kt("#tip").hidden=!0)},i))}function Pl(i){if(i==="gallery")for(let t of document.querySelectorAll(".views img[data-src]"))t.src=t.dataset.src,delete t.dataset.src;nn||Jn()||(sn=null,_i.clear(),kt("#tip").hidden=!0,kt("#"+i).showModal(),vi())}Sn("dialog").forEach(i=>{i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-close]"))&&i.close()}),i.addEventListener("close",()=>{vi(),i.id==="air"&&clearInterval(hf)})});kt("#adjust").onclick=()=>Pl("mix");kt("#views").onclick=()=>Pl("gallery");kt("#full").hidden=!document.fullscreenEnabled;kt("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Bi("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;sa(kt("#full"),i?"small":"full"),kt("#full").ariaLabel=i?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});Gt.flowers=!0;var Fn=$d(Cl,Gt,i=>{(i==="music"||i==="device")&&(Gt.music=!1),i!=="music"&&(Gt.sound=!1),Il(),Fn.sync(),Bi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),of=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function Il(){for(let i of["lamp","tv","rain","sound","music"])kt("#"+i).setAttribute("aria-pressed",!!Gt[i]);kt("#rain").dataset.level=Gt.rain,kt("#rain").ariaLabel=of[Gt.rain],sa(kt("#sound"),Gt.sound?"audio":"quiet");for(let i of Sn("[data-bus]")){let t=i.dataset.bus;sa(i,t==="music"?Gt.music?"stop":"play":Gt.sound?"audio":"quiet"),i.setAttribute("aria-pressed",Gt[t])}kt("#sound").ariaLabel=Gt.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",kt("#record").textContent=Gt.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",sa(kt(".disc"),Gt.music?"stop":"play"),kt("#music").ariaLabel="\u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u043A\u0430\u0442\u0430 \xB7 "+(Gt.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function yh(i){if(!nn){if(i==="rain"?(Gt.rain=(Gt.rain+1)%4,Bi(of[Gt.rain])):Gt[i]=!Gt[i],i==="music"||i==="sound"){if(Gt[i])try{Fn.init()}catch{Gt[i]=!1,Bi("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}i==="sound"&&Bi(Gt.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(i==="lamp"||i==="tv")&&Fn.click(),Il(),Fn.sync(),fn()}}for(let i of["lamp","tv","sound","rain","music"])kt("#"+i).onclick=()=>yh(i);Sn("[data-bus]").forEach(i=>i.onclick=()=>yh(i.dataset.bus));Il();function ha(){kt("#shade").style.opacity=1-Gt.brightness/100,xi.style.setProperty("--ui-bright",Math.min(1,.54+Gt.brightness/174)),xi.classList.toggle("still",Gt.still),kt("#keepPanel").checked=Gt.keepPanel,kt("#still").checked=Gt.still,kt("#savePower").checked=Gt.savePower;for(let i of Sn("[data-fx]"))i.setAttribute("aria-pressed",Number(i.dataset.fx)===Gt.fx)}for(let i of Sn(".levels input")){i.value=Gt[i.id];let t=i.nextElementSibling;t.value=i.value+"%",i.oninput=()=>{Gt[i.id]=+i.value,t.value=i.value+"%",ha(),Fn.levels(),_h()}}for(let i of Sn("[data-fx]"))i.onclick=()=>{Gt.fx=Number(i.dataset.fx),ha(),_h(),fn()};for(let i of["still","savePower","keepPanel"])kt("#"+i).onchange=t=>{Gt[i]=t.target.checked,ha(),_h(),vi(),i==="savePower"&&Sh(),fn()};Qs.addEventListener("change",()=>{Gt.still=Qs.matches,ha(),fn()});ha();var gi=0,oa=0,lf=0,cf=0,hf=0;function uf(){Jn()?.close(),nn=!0,_i.clear(),sn=null,kt("#tip").hidden=!0,kt("#wake").hidden=!1,kt("#wake").focus({preventScroll:!0}),kt("#stage").inert=!0,Sn(".chrome").forEach(i=>i.inert=!0),Ul()}function df(){nn&&(nn=!1,kt("#wake").hidden=!0,kt("#stage").inert=!1,Sn(".chrome").forEach(i=>i.inert=!1),Tl&&(Tl=!1,Fn.wake(),Gt.sleep=0,ca.style.opacity=0),vi(),fn())}kt("#dark").onclick=uf;kt("#wake").onclick=df;function tr(){let i=gi-Date.now(),t=gi>0;if(t&&i<=0){ff();return}let e=Math.max(0,Math.ceil(i/1e3)),n=Math.floor(e/60)+":"+String(e%60).padStart(2,"0");kt("#timer span").textContent=t?n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",kt("#timer").ariaLabel=t?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",kt("#timer").classList.toggle("selected",t),kt("#timeinfo").textContent=t?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",kt("#cancel").hidden=!t,kt("#choose button").textContent=t?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",Gt.sleep=t?Rl(1-i/oa,0,1):0,Tl||(ca.style.opacity=Gt.sleep),Jn()&&(Jn().style.opacity=1-Gt.sleep*.78)}function Mh(){clearTimeout(lf),clearInterval(cf),gi=oa=0;for(let i of Sn("dialog"))i.style.opacity=""}function ff(){gi&&(Mh(),Tl=!0,Gt.music=Gt.sound=!1,Fn.finish(),Il(),ca.style.opacity=1,uf(),tr())}function pf(i){Mh();let t=Math.round(i*6e4);gi=Date.now()+t,oa=Math.min(6e4,t*.65),Fn.schedule(gi,oa),lf=setTimeout(ff,t),cf=setInterval(tr,500),tr(),kt("#timing").close(),Bi("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+i+" \u043C\u0438\u043D")}kt("#timer").onclick=()=>{tr(),Pl("timing")};for(let i of Sn("#minutes button"))i.ariaLabel=i.textContent+" \u043C\u0438\u043D\u0443\u0442",i.onclick=()=>{kt("#amount").value=i.textContent,pf(+i.textContent)};kt("#choose").onsubmit=i=>{i.preventDefault(),pf(+kt("#amount").value)};kt("#cancel").onclick=()=>{Mh(),tr(),Fn.schedule(0,0),kt("#timing").close(),Bi("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};kt("#breath").onclick=()=>{Pl("air");let i=performance.now(),t="",e=()=>{let n=(performance.now()-i)/1e3%10,s=n<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";s!==t&&(t=s,kt("#phase").textContent=s);let r=n<4?n/4:(10-n)/6;kt("#halo").style.transform="scale("+(Gt.still?.82:.61+.37*(.5-.5*Math.cos(r*Math.PI)))+")"};e(),hf=setInterval(e,50)};var ra,Kn,tf,yn,di=0,js=0,mf=0,Oi=0,mi=0,Ll=0,mh=44,ef,la=1;function u_(i){let[t,e,n,s,r,a,o]=ls[i];return la<1&&([e,n,s,r,a,o]=hh[i]),[e,n,s,r,a,o]}var Dl=!0;function d_(){let i=document.getElementById("tilt3"),t=document.getElementById("still"),e={apply(){},reset(){},active:!1};if(pi||!navigator.maxTouchPoints||!window.isSecureContext)return e;let n=window.DeviceMotionEvent||window.DeviceOrientationEvent;if(!n)return e;let s=i.parentElement,r=document.getElementById("tiltHint");s.parentElement.hidden=!1;let a={ru:["\u041D\u0430\u043A\u043B\u043E\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u0414\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u043F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],uk:["\u041D\u0430\u0445\u0438\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u041F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u0445\u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043A\u0430\u043C\u0435\u0440\u0443.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],en:["Phone tilt","Tilt your phone gently to look around.","Sensor unavailable. Swipe to look around."],es:["Inclinaci\xF3n del m\xF3vil","Inclina el m\xF3vil para mirar alrededor.","Sensor no disponible. Desliza el dedo."],pt:["Inclina\xE7\xE3o do celular","Incline o celular para olhar ao redor.","Sensor indispon\xEDvel. Deslize o dedo."],de:["Handy neigen","Neige das Handy, um dich umzusehen.","Sensor nicht verf\xFCgbar. Wische stattdessen."],fr:["Inclinaison du t\xE9l\xE9phone","Incline le t\xE9l\xE9phone pour regarder autour de toi.","Capteur indisponible. Glisse le doigt."],ja:["\u7AEF\u672B\u306E\u50BE\u304D","\u30B9\u30DE\u30DB\u3092\u3086\u3063\u304F\u308A\u50BE\u3051\u3066\u898B\u56DE\u305B\u307E\u3059\u3002","\u30BB\u30F3\u30B5\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],ko:["\uD734\uB300\uD3F0 \uAE30\uC6B8\uC774\uAE30","\uD734\uB300\uD3F0\uC744 \uCC9C\uCC9C\uD788 \uAE30\uC6B8\uC5EC \uB458\uB7EC\uBCF4\uC138\uC694.","\uC13C\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uC4F8\uC5B4\uBCF4\uC138\uC694."],zh:["\u503E\u659C\u624B\u673A","\u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5373\u53EF\u73AF\u987E\u56DB\u5468\u3002","\u4F20\u611F\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6ED1\u52A8\u5C4F\u5E55\u3002"]},o=new URLSearchParams(location.search).get("lang")||document.documentElement.lang,l=a[o]||a.en;s.querySelector("label").textContent=l[0],r.textContent=l[1];let c=null,h=0,f=0,d=0,u=0,g,v=0,p=0,m,y=!1,I=Math.PI/180;function T(){c=null,h=f=0}function E(S=!1){p++,y=i.checked=!1,clearTimeout(m),T(),removeEventListener("devicemotion",M),removeEventListener("deviceorientation",M),r.textContent=l[S?2:1],d=u=0}function M(S){if(!y||document.hidden||nn||Gt.still||Gt.sleep)return;let q,P,O;if(S.type==="devicemotion"){let z=S.accelerationIncludingGravity;if(!z||![z.x,z.y,z.z].every(Number.isFinite))return;let b=/Android/i.test(navigator.userAgent)?-1:1;q=z.x*b,P=z.y*b,O=z.z*b}else{if(!Number.isFinite(S.beta)||!Number.isFinite(S.gamma))return;let z=S.beta*I,b=S.gamma*I;q=Math.sin(b)*Math.cos(z),P=-Math.sin(z),O=-Math.cos(b)*Math.cos(z)}let N=Math.hypot(q,P,O);if(N<.7||N>13)return;clearTimeout(m);let B=(screen.orientation?.angle??window.orientation??0)*I,C=(q*Math.cos(B)-P*Math.sin(B))/N,V=(q*Math.sin(B)+P*Math.cos(B))/N,W=performance.now();(!c||g!==B||W-v>1250)&&(c=[C,V,O/N],g=B),v=W;let G=z=>Math.sign(z)*Math.max(0,Math.abs(z)-.019);h=-.25*Math.tanh(2.3*G(C-c[0])),f=.16*Math.tanh(2.5*G((V-c[1])*c[2]-(O/N-c[2])*c[1]))}i.onchange=async()=>{if(!i.checked)return E();let S=++p;try{if(typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted"){S===p&&E(!0);return}if(S!==p||Gt.still)return;y=!0,T(),r.textContent=l[1],addEventListener(window.DeviceMotionEvent?"devicemotion":"deviceorientation",M,{passive:!0}),m=setTimeout(()=>{!document.hidden&&!c&&E(!0)},5e3)}catch{S===p&&E(!0)}};function x(){i.disabled=Gt.still,Gt.still&&E(),s.style.opacity=Gt.still?".55":"1"}return x(),t.addEventListener("change",()=>queueMicrotask(x)),Qs.addEventListener("change",()=>queueMicrotask(x)),addEventListener("pagehide",()=>E()),document.addEventListener("visibilitychange",T),{reset:T,get active(){return y},apply(S,q){if(!y)return;if(Gt.still||Gt.sleep){E();return}if(sn||Jn())return;let P=1-Math.exp(-q*5.2);d+=(h-d)*P,u+=(f-u)*P,S.rotation.y+=d,S.rotation.x+=u}}}var gh=d_();function Al(i){gh.reset(),Ks=0,pi||rf(),di=i,Dl=!0,[js,mf,Oi,mi,Ll,mh]=u_(i);for(let[t,e]of Sn(".views button").entries())e.setAttribute("aria-current",+e.dataset.view===i);yn&&(yn.fov=gf(),yn.updateProjectionMatrix()),fn()}function gf(){if(la<1)return mh;let i=Math.max(1,Math.min(1.33,1.67/la));return Re.radToDeg(2*Math.atan(Math.tan(Re.degToRad(mh/2))*i))}function cs(i){if(!(!Kn||!ls[i])){if(_i.clear(),sn=null,kt("#tip").hidden=!0,Jn()?.close(),clearTimeout(ef),Gt.still){Al(i),kt("#curtain").style.opacity=0;return}kt("#curtain").style.opacity=1,ef=setTimeout(()=>{Al(i),requestAnimationFrame(()=>requestAnimationFrame(()=>kt("#curtain").style.opacity=0))},395)}}for(let[i,[t]]of ls.entries()){let e=document.createElement("button"),n=new Image;n.alt="",n.decoding="async",n.dataset.src=Cl("room/v"+i+".jpg"),e.append(n,t),e.title=i>18?t:t+" \xB7 "+(i<10?(i+1)%10:["P","I","U","Y","K","H","J","N","L"][i-10]),e.dataset.view=i,e.onclick=()=>cs(i),kt(".views").append(e)}function Sh(){if(la=innerWidth/innerHeight,!ra||!yn)return;Dl&&Al(di),yn.aspect=la,yn.fov=gf(),yn.updateProjectionMatrix();let i=pi?96e4:Gt.savePower?89e4:ia.matches?13e5:31e5,t=Math.min(Gt.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(i/(innerWidth*innerHeight)));ra.setPixelRatio(t),ra.setSize(innerWidth,innerHeight,!1),fn()}addEventListener("resize",Sh);function xf(i,t){Dl=!1;let e=js-Math.sin(mi)*i+Math.cos(mi)*t,n=Oi-Math.cos(mi)*i-Math.sin(mi)*t;if(di===16||di===18||di>=19){Math.hypot(e-ls[di][1],n-ls[di][3])<.43&&(js=e,Oi=n);return}let s=(r,a)=>r>-1.8&&r<3.1&&a<4.55&&a>-2.6&&(a<0||r>.23-a*.42)&&!(r>2.12&&a<.35&&a>0);s(e,Oi)&&(js=e),(s(js,n)||Oi<=-.88&&n>Oi)&&(Oi=n)}function El(i){return Kn?.pick(i.clientX/innerWidth,i.clientY/innerHeight,i.pointerType==="touch"||i.pointerType==="pen")}var f_={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0410\u0431\u0430\u0436\u0443\u0440",tea:"\u041A \u0447\u0430\u044E",tv:"\u0412\u043E\u0440\u043E\u0442\u0430",flowers:"\u0413\u0435\u0440\u0430\u043D\u044C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435",gardenLamp:"\u0422\u0435\u043F\u043B\u0438\u0446\u0430"};function Nl(i){if(!i)return;let t=i.key;if(t==="cat"){Kn.pet(),Fn.pet(),fn();return}if(t==="clock"){kt("#timer").click();return}let e={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[t];if(e!=null){cs(di===e?0:e);return}["lamp","tv","music","blind"].includes(t)&&yh(t)}Mn.onpointerdown=i=>{if(sn||!Kn||i.button!==0||nn||i.defaultPrevented)return;kt("#tip").hidden=!0,Mn.setPointerCapture(i.pointerId);let t=El(i);sn={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:mi,pitch:Ll,hit:t,moved:!1},t?.key==="cat"&&Nl(t)};Mn.onpointermove=i=>{let t=sn;if(!t){if(i.pointerType!=="mouse"||i.timeStamp-wl<64)return;wl=i.timeStamp;let s=El(i)?.key;Mn.style.cursor=s?"pointer":"grab";let r=kt("#tip");if(r.hidden=!s,!s)return;r.textContent=f_[s],r.style.left=Math.min(i.clientX+16,innerWidth-r.offsetWidth-12)+"px",r.style.top=Math.max(9,i.clientY-47)+"px";return}if(i.pointerId!==t.id)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(Math.hypot(e,n)>6&&(t.moved=!0),t.hit?.key==="cat"){i.timeStamp-wl>80&&El(i)?.key==="cat"&&(wl=i.timeStamp,Nl(t.hit));return}t.moved&&(Dl=!1,mi=t.yaw+e*Math.min(.005,2.8/innerHeight),Ll=Rl(t.pitch+n*Math.min(.004,2/innerHeight),-1.27,1.22),fn())};Mn.onpointerleave=()=>{kt("#tip").hidden=!0};Mn.onpointercancel=Mn.onlostpointercapture=i=>{sn?.id===i.pointerId&&(sn=null)};Mn.onpointerup=i=>{let t=sn;i.pointerId===t?.id&&(sn=null,!t.moved&&t.hit&&t.hit.key!=="cat"&&Math.hypot(i.clientX-t.x,i.clientY-t.y)<9&&El(i)?.key===t.hit.key&&Nl(t.hit))};Mn.onwheel=i=>{Kn&&!i.ctrlKey&&(xf(Rl(-i.deltaY*.0012,-.18,.18),0),fn())};for(let i of["pointermove","pointerdown","wheel","focusin"])addEventListener(i,t=>{nn||(i==="pointerdown"&&xi.classList.contains("idle")&&t.preventDefault(),vi())},{passive:i!=="pointerdown",capture:!0});addEventListener("keydown",i=>{if(nn){i.preventDefault(),i.repeat||df();return}if(vi(),i.metaKey||i.altKey||i.ctrlKey||Jn()||i.repeat)return;if(i.code==="Escape"){kt("#tip").hidden=!0,xi.classList.add("idle");return}if(i.code==="Space"&&i.target.closest("button"))return;let t={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[i.code];if(t){i.preventDefault();let e=kt("#"+t);e.hidden||e.click();return}if(/^Digit[0-9]$/.test(i.code)){cs((+i.code.slice(-1)+9)%10);return}if(["KeyJ","KeyN","KeyL"].includes(i.code)){cs(16+["KeyJ","KeyN","KeyL"].indexOf(i.code));return}if(i.code==="KeyK"||i.code==="KeyH"){cs(i.code==="KeyK"?14:15);return}if(i.code==="KeyU"||i.code==="KeyY"){cs(i.code==="KeyU"?12:13);return}if(i.code==="KeyP"||i.code==="KeyI"){cs(i.code==="KeyP"?10:11);return}if(i.code==="KeyC"&&Kn){Nl({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(_i.add(i.code),i.preventDefault(),fn())});addEventListener("keyup",i=>_i.delete(i.code));addEventListener("blur",()=>{_i.clear(),sn=null});var Js=(...i)=>Number(i.some(t=>_i.has(t))),fi=0,na=0,xh=0,bh=0;function fn(){xh=performance.now()+5300,Kn&&!nn&&!document.hidden&&!fi&&!vh&&(clearTimeout(bh),fi=requestAnimationFrame(aa))}function Ul(){cancelAnimationFrame(fi),fi=0,na=0,clearTimeout(bh)}function aa(i){if(fi=0,fh||nn||!Kn||document.hidden||vh)return;let t=na?(i-na)*.001:.05,e=xi.classList.contains("idle")||!!Jn();if(na&&t<.96/(pi?20:Gt.savePower?e?12:18:e?24:ia.matches?30:48)){fi=requestAnimationFrame(aa);return}na=i;let n=Js("KeyW","ArrowUp")-Js("KeyS","ArrowDown"),s=Js("KeyD")-Js("KeyA"),r=Js("ArrowLeft")-Js("ArrowRight"),a=Math.min(.09,t);(n||s||r)&&(mi+=r*a*1.14,xf(n*a*1.03,s*a*1.03),xh=i+1500),yn.position.set(js,mf,Oi);let o=!gh.active&&!Gt.still&&!Qs.matches&&!Gt.sleep&&(pi||!ia.matches&&!sn&&!Jn()&&!_i.size&&i>sf);Ks+=(Number(o)-Ks)*(1-Math.exp(-a*(o?.54:1.55))),(Gt.still||Qs.matches)&&(Ks=0),dh+=a*(pi?.214:.163)*Ks;let l=Ks*(pi?1.38:1)*(di===0?1:.48);if(yn.rotation.set(Ll+l*.009*Math.sin(.71*dh+.35),mi+l*.022*Math.sin(dh),0,"YXZ"),gh.apply(yn,a),Kn.draw(Math.min(t,.13),Gt),ph||(_f(),requestAnimationFrame(()=>requestAnimationFrame(()=>vi(ia.matches?11800:8400)))),Gt.still&&i>xh&&ph){bh=setTimeout(()=>{!nn&&!document.hidden&&!fi&&(fi=requestAnimationFrame(aa))},Math.min(6e4,60030-Date.now()%6e4));return}fi=requestAnimationFrame(aa)}document.addEventListener("visibilitychange",()=>{if(document.hidden){Ul(),_i.clear();return}gi&&(tr(),gi&&Fn.schedule(gi,oa)),nn||(vi(),fn())});function _f(){ph=!0,xi.classList.add("ready"),setTimeout(()=>kt("#load").hidden=!0,875)}function nf(){vh=!0,Ul(),Mn.hidden=!0,kt("#stage").style.backgroundImage='url("'+Cl("room/poster.jpg")+'")';for(let i of["views","lamp","tv","rain","looks","still","savePower"]){let t=kt("#"+i);t.matches("input")?t.parentNode.hidden=!0:t.hidden=!0}kt(".caption").hidden=!0,_f(),vi(),Bi("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function p_(){window.roomProgress(15);try{yn=new Oe(44,1,.025,80),tf=new Ji,ra=new _l({canvas:Mn,antialias:!0,powerPreference:"default"}),Mn.addEventListener("webglcontextlost",i=>{i.preventDefault(),nf()}),Sh(),window.roomProgress(19),Kn=await Kd(ra,tf,yn,Cl),window.roomProgress(89),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),Al(0),aa(performance.now())}catch(i){console.error(i),nf()}}p_();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
