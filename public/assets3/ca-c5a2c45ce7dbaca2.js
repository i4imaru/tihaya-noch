/*! MIT License

Copyright (c) 2026 SamG-Coder and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

 */
var uu=0,yc=1,du=2;var ss=1,fu=2,Ws=3,Oi=0,Ze=1,Me=2,rs=0,Xs=1,as=2,Mc=3,Sc=4,pu=5;var os=100,mu=101,gu=102,xu=103,vu=104,_u=200,yu=201,Mu=202,Su=203,bc=204,wc=205,bu=206,wu=207,Tu=208,Au=209,Eu=210,Cu=211,Ru=212,Pu=213,Iu=214,Ga=0,Ha=1,Wa=2,Ls=3,Xa=4,qa=5,Ya=6,Za=7,Tc=0,Lu=1,Du=2,Kn=0,Ac=1,Ec=2,Cc=3,Hr=4,Rc=5,Pc=6,Ic=7;var Lc=300,ls=301,qs=302,Co=303,Ro=304,Xn=1e3,bn=1001,ui=1002,Ve=1003,Nu=1004;var Wr=1005;var on=1006,Po=1007;var mi=1008;var tn=1009,Dc=1010,Nc=1011,Ys=1012,Io=1013,gn=1014,zn=1015,xn=1016,Lo=1017,Do=1018,cs=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,kn=1023,di=1026,gi=1027,zc=1028,No=1029,Bi=1030,Uo=1031;var Fo=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Vo=36196,Go=37492,Ho=37496,Wo=37488,Xo=37489,Jr=37490,qo=37491,Yo=37808,Zo=37809,Jo=37810,Ko=37811,$o=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Kr=36285,dl=36286;var xr=2300,Ja=2301,za=2302,cc=2303,hc=2400,uc=2401,dc=2402;var Uu=3200;var fl=0,Fu=1,vn="",Fe="srgb",vr="srgb-linear",_r="linear",xe="srgb";var ka=7680;var Ou=519,Bu=512,zu=513,ku=514,kc=515,Vu=516,Gu=517,Vc=518,Gc=519,Hc=35044;var Wc="300 es",wn=2e3,Ds=2001;function Mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=Ns("canvas");return i.style.display="block",i}var Ah={},Us=null;function yr(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function Wu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Wu(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Wu(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dr(...i){let t=i.join(" ");t in Ah||(Ah[t]=!0,$t(...i))}function Xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qu={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[Ls]:qa,[Ha]:Ha,[Ya]:Wa,[Za]:Za,[qa]:Ls},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=1234567,fr=Math.PI/180,$i=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wf(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function Tf(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function Af(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function Ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pf(i,t){return i+Math.random()*(t-i)}function If(i){return i*(.5-Math.random())}function Lf(i){i!==void 0&&(Eh=i);let t=Eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Df(i){return i*fr}function Nf(i){return i*$i}function Uf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Of(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yc(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zc(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ne={DEG2RAD:fr,RAD2DEG:$i,generateUUID:zi,clamp:he,euclideanModulo:Xc,mapLinear:bf,inverseLerp:wf,lerp:pr,damp:Tf,pingpong:Af,smoothstep:Ef,smootherstep:Cf,randInt:Rf,randFloat:Pf,randFloatSpread:If,seededRandom:Lf,degToRad:Df,radToDeg:Nf,isPowerOfTwo:Uf,ceilPowerOfTwo:Ff,floorPowerOfTwo:qc,setQuaternionFromProperEuler:Of,normalize:Zc,denormalize:Yc},Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*v;m<0&&(u=-u,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),P=Math.sin(_);p=Math.sin(p*_)/P,o=Math.sin(o*_)/P,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new Z,Ch=new Yn,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],P=s[4],b=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*m+o*P+l*S,r[6]=a*p+o*b+l*x,r[1]=c*v+h*_+f*A,r[4]=c*m+h*P+f*S,r[7]=c*p+h*b+f*x,r[2]=u*v+d*_+g*A,r[5]=u*m+d*P+g*S,r[8]=u*p+d*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new ne,Rh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var fe=Bf();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Ns("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ns("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zf=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var kf=0,Vl=new Z,Qe=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=on,a=mi,o=kn,l=tn,c=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=zi(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case ui:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case ui:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Lc;Qe.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,b=(d+1)/2,A=(p+1)/2,S=(h+u)/4,x=(f+v)/4,y=(g+m)/4;return P>b&&P>A?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=S/n,r=x/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Gf)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ei.crossVectors(n,dn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ei.crossVectors(n,dn)),Ei.normalize(),da.crossVectors(dn,Ei),s[0]=Ei.x,s[4]=da.x,s[8]=dn.x,s[1]=Ei.y,s[5]=da.y,s[9]=dn.y,s[2]=Ei.z,s[6]=da.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],P=n[7],b=n[11],A=n[15],S=s[0],x=s[4],y=s[8],H=s[12],C=s[1],F=s[5],U=s[9],O=s[13],E=s[2],k=s[6],W=s[10],z=s[14],B=s[3],w=s[7],I=s[11],N=s[15];return r[0]=a*S+o*C+l*E+c*B,r[4]=a*x+o*F+l*k+c*w,r[8]=a*y+o*U+l*W+c*I,r[12]=a*H+o*O+l*z+c*N,r[1]=h*S+f*C+u*E+d*B,r[5]=h*x+f*F+u*k+d*w,r[9]=h*y+f*U+u*W+d*I,r[13]=h*H+f*O+u*z+d*N,r[2]=g*S+v*C+m*E+p*B,r[6]=g*x+v*F+m*k+p*w,r[10]=g*y+v*U+m*W+p*I,r[14]=g*H+v*O+m*z+p*N,r[3]=_*S+P*C+b*E+A*B,r[7]=_*x+P*F+b*k+A*w,r[11]=_*y+P*U+b*W+A*I,r[15]=_*H+P*O+b*z+A*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15],_=l*d-c*u,P=o*d-c*f,b=o*u-l*f,A=a*d-c*h,S=a*u-l*h,x=a*f-o*h;return e*(v*_-m*P+p*b)-n*(g*_-m*A+p*S)+s*(g*P-v*A+p*x)-r*(g*b-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=e*o-n*a,P=e*l-s*a,b=e*c-r*a,A=n*l-s*o,S=n*c-r*o,x=s*c-r*l,y=h*v-f*g,H=h*m-u*g,C=h*p-d*g,F=f*m-u*v,U=f*p-d*v,O=u*p-d*m,E=_*O-P*U+b*F+A*C-S*H+x*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/E;return t[0]=(o*O-l*U+c*F)*k,t[1]=(s*U-n*O-r*F)*k,t[2]=(v*x-m*S+p*A)*k,t[3]=(u*S-f*x-d*A)*k,t[4]=(l*C-a*O-c*H)*k,t[5]=(e*O-s*C+r*H)*k,t[6]=(m*b-g*x-p*P)*k,t[7]=(h*x-u*b+d*P)*k,t[8]=(a*U-o*C+c*y)*k,t[9]=(n*C-e*U-r*y)*k,t[10]=(g*S-v*b+p*_)*k,t[11]=(f*b-h*S-d*_)*k,t[12]=(o*H-a*F-l*y)*k,t[13]=(e*F-n*H+s*y)*k,t[14]=(v*P-g*A-m*_)*k,t[15]=(h*A-f*P+u*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,_=l*c,P=l*h,b=l*f,A=n.x,S=n.y,x=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+b)*A,s[2]=(g-P)*A,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+P)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,f=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ds)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===wn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ds)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new Z,Ln=new me,Vf=new Z(0,0,0),Gf=new Z(1,1,1),Ei=new Z,da=new Z,dn=new Z,Ih=new me,Lh=new Yn,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,Dh=new Z,ms=new Yn,ri=new me,fa=new Z,sr=new Z,Wf=new Z,Xf=new Yn,Nh=new Z(1,0,0),Uh=new Z(0,1,0),Fh=new Z(0,0,1),Oh={type:"added"},qf={type:"removed"},gs={type:"childadded",child:null},Gl={type:"childremoved",child:null},we=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new pn,n=new Yn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ne}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fa.copy(t):fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(sr,fa,this.up):ri.lookAt(fa,sr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ri),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),gs.child=t,this.dispatchEvent(gs),gs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new Z(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Xc(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return fe.workingToColorSpace(je.copy(this),t),Math.round(he(je.r*255,0,255))*65536+Math.round(he(je.g*255,0,255))*256+Math.round(he(je.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Fe){fe.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(pa);let n=pr(Ci.h,pa.h,e),s=pr(Ci.s,pa.s,e),r=pr(Ci.l,pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new te;te.NAMES=Yu;var ji=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new Z,ai=new Z,Wl=new Z,oi=new Z,xs=new Z,vs=new Z,Bh=new Z,Xl=new Z,ql=new Z,Yl=new Z,Zl=new ve,Jl=new ve,Kl=new ve,Fn=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ai.subVectors(n,e),Wl.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ai),l=Dn.dot(Wl),c=ai.dot(ai),h=ai.dot(Wl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ai.subVectors(t,e),Dn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Dn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),vs.subVectors(r,n),Xl.subVectors(t,n);let l=xs.dot(Xl),c=vs.dot(Xl);if(l<=0&&c<=0)return e.copy(n);ql.subVectors(t,s);let h=xs.dot(ql),f=vs.dot(ql);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(xs,a);Yl.subVectors(t,r);let d=xs.dot(Yl),g=vs.dot(Yl);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(vs,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Bh.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Bh,o);let p=1/(m+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),ga.subVectors(this.max,rr),_s.subVectors(t.a,rr),ys.subVectors(t.b,rr),Ms.subVectors(t.c,rr),Ri.subVectors(ys,_s),Pi.subVectors(Ms,ys),Yi.subVectors(_s,Ms);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Yi.y,Yi.x,0];return!$l(e,_s,ys,Ms,ga)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,_s,ys,Ms,ga))?!1:(xa.crossVectors(Ri,Pi),e=[xa.x,xa.y,xa.z],$l(e,_s,ys,Ms,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Nn=new Z,ma=new Li,_s=new Z,ys=new Z,Ms=new Z,Ri=new Z,Pi=new Z,Yi=new Z,rr=new Z,ga=new Z,xa=new Z,Zi=new Z;function $l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new Z,va=new Ct,Zf=0,Pe=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zc(t,this.array)}};var Sr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jf=new Li,ar=new Z,jl=new Z,Zn=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(jl)),this.expandByPoint(ar.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kf=0,Sn=new me,Ql=new we,Ss=new Z,fn=new Li,or=new Li,ke=new Z,ce=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mf(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(fn.min,or.min),fn.expandByPoint(ke),ke.addVectors(fn.max,or.max),fn.expandByPoint(ke)):(fn.expandByPoint(or.min),fn.expandByPoint(or.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),ke.add(Ss)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new Z,l[H]=new Z;let h=new Z,f=new Z,u=new Z,d=new Ct,g=new Ct,v=new Ct,m=new Z,p=new Z;function _(H,C,F){c[H]=c[C]=c[F]=1,h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,H),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),f.sub(h),u.sub(h),g.sub(d),v.sub(d);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(U),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(U),o[H].add(m),o[C].add(m),o[F].add(m),l[H].add(p),l[C].add(p),l[F].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let H=0,C=P.length;H<C;++H){let F=P[H],U=F.start,O=F.count;for(let E=U,k=U+O;E<k;E+=3)_(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let b=new Z,A=new Z,S=new Z,x=new Z;function y(H){S.fromBufferAttribute(s,H),x.copy(S);let C=o[H];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),A.crossVectors(x,C);let U=A.dot(l[H])<0?-1:1;a.setXYZW(H,b.x,b.y,b.z,U)}for(let H=0,C=n.count;H<C;++H)c[H]&&y(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Pe(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new Z,wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zc(t,this.data.array)}},tc=new Z,$f=new Z,jf=new ne,Un=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jf.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qf=0,On=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Xs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zs=class extends On{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bs,lr=new Z,ws=new Z,Ts=new Z,As=new Ct,cr=new Ct,Zu=new me,_a=new Z,hr=new Z,ya=new Z,kh=new Ct,ec=new Ct,Vh=new Ct,Tr=class extends we{constructor(t=new zs){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qa(e,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new wr(n,3,0,!1)),bs.setAttribute("uv",new wr(n,2,3,!1))}this.geometry=bs,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),Zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ma(_a.set(-.5,-.5,0),Ts,a,ws,s,r),Ma(hr.set(.5,-.5,0),Ts,a,ws,s,r),Ma(ya.set(.5,.5,0),Ts,a,ws,s,r),kh.set(0,0),ec.set(1,0),Vh.set(1,1);let o=t.ray.intersectTriangle(_a,hr,ya,!1,lr);if(o===null&&(Ma(hr.set(-.5,.5,0),Ts,a,ws,s,r),ec.set(0,1),o=t.ray.intersectTriangle(_a,ya,hr,!1,lr),o===null))return;let l=t.ray.origin.distanceTo(lr);l<t.near||l>t.far||e.push({distance:l,point:lr.clone(),uv:Fn.getInterpolation(lr,_a,hr,ya,kh,ec,Vh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ma(i,t,e,n,s,r){As.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cr.x=r*As.x-s*As.y,cr.y=s*As.x+r*As.y):cr.copy(As),i.copy(t),i.x+=cr.x,i.y+=cr.y,i.applyMatrix4(Zu)}var ci=new Z,nc=new Z,Sa=new Z,ba=new Z,Qi=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nc).addScaledVector(Sa,u),d}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,p=n.x-a.x,_=n.y-a.y,P=n.z-a.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,y,H,C,F,U,O,E,k,W,z,B;if(b>=A&&b>=S?(H=l,U=f,k=g,B=p,l>=0?(x=c,y=h,C=u,F=d,O=v,E=m,W=_,z=P):(x=h,y=c,C=d,F=u,O=m,E=v,W=P,z=_)):A>=S?(H=c,U=u,k=v,B=_,c>=0?(x=h,y=l,C=d,F=f,O=m,E=g,W=P,z=p):(x=l,y=h,C=f,F=d,O=g,E=m,W=p,z=P)):(H=h,U=d,k=m,B=P,h>=0?(x=l,y=c,C=f,F=u,O=g,E=v,W=p,z=_):(x=c,y=l,C=u,F=f,O=v,E=g,W=_,z=p)),H===0)return null;let w=x/H,I=y/H,N=1/H,$=C-w*U,K=F-I*U,D=O-w*k,et=E-I*k,J=W-w*B,lt=z-I*B,rt=J*et-lt*D,pt=$*lt-K*J,_t=D*K-et*$;if(s){if(rt<0||pt<0||_t<0)return null}else if((rt<0||pt<0||_t<0)&&(rt>0||pt>0||_t>0))return null;let St=rt+pt+_t;if(St===0)return null;let Et=N*(rt*U+pt*k+_t*B);return(St>0?Et<0:Et>0)?null:this.at(Et/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gh=new me,Ji=new Qi,wa=new Zn,Hh=new Z,Ta=new Z,Aa=new Z,Ea=new Z,ic=new Z,Ca=new Z,Wh=new Z,Ra=new Z,Ce=class extends we{constructor(t=new ce,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ic.fromBufferAttribute(f,t),a?Ca.addScaledVector(ic,h):Ca.addScaledVector(ic.sub(e),h))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(wa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(wa,Hh)===null||Ji.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),P=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=P;b<A;b+=3){let S=o.getX(b),x=o.getX(b+1),y=o.getX(b+2);s=Pa(this,p,t,n,c,h,f,S,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),P=o.getX(m+1),b=o.getX(m+2);s=Pa(this,a,t,n,c,h,f,_,P,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),P=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=P;b<A;b+=3){let S=b,x=b+1,y=b+2;s=Pa(this,p,t,n,c,h,f,S,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,P=m+1,b=m+2;s=Pa(this,a,t,n,c,h,f,_,P,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function tp(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:i}}function Pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ea);let h=tp(i,t,e,n,Ta,Aa,Ea,Wh);if(h){let f=new Z;Fn.getBarycoord(Wh,Ta,Aa,Ea,f),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,l,c,f,new Ct)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,l,c,f,new Ct)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,f,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Z,materialIndex:0};Fn.getNormal(Ta,Aa,Ea,u.normal),h.face=u,h.barycoord=f}return h}var to=class extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ve,h=Ve,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new Zn,ep=new Ct(.5,.5),Ia=new Z,Di=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],P=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,p-g,A-_).normalize(),s[1].setComponents(c+a,d+h,p+g,A+_).normalize(),s[2].setComponents(c+o,d+f,p+v,A+P).normalize(),s[3].setComponents(c-o,d-f,p-v,A-P).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,p-m,A-b).normalize();else if(s[4].setComponents(c-l,d-u,p-m,A-b).normalize(),e===wn)s[5].setComponents(c+l,d+u,p+m,A+b).normalize();else if(e===Ds)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=ep.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new me,eo=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ks=class extends On{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},no=new Z,io=new Z,qh=new me,ur=new Qi,La=new Zn,sc=new Z,Yh=new Z,so=class extends we{constructor(t=new ce,e=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)no.fromBufferAttribute(e,s-1),io.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=no.distanceTo(io);t.setAttribute("lineDistance",new Zt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;qh.copy(s).invert(),ur.copy(t.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),P=Da(this,t,ur,l,p,_,v);P&&e.push(P)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=Da(this,t,ur,l,v,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=Da(this,t,ur,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=Da(this,t,ur,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(no.fromBufferAttribute(o,s),io.fromBufferAttribute(o,r),e.distanceSqToSegment(no,io,sc,Yh)>n)return;sc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sc);if(!(c<t.near||c>t.far))return{distance:c,point:Yh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zh=new Z,Jh=new Z,Ar=class extends so{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zh.fromBufferAttribute(e,s),Jh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);t.setAttribute("lineDistance",new Zt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ro=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new me,fc=new Qi,Na=new Zn,Ua=new Z,Er=class extends we{constructor(t=new ce,e=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Kh.copy(s).invert(),fc.copy(t.ray).applyMatrix4(Kh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let m=c.getX(g);Ua.fromBufferAttribute(f,m),$h(Ua,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Ua.fromBufferAttribute(f,g),$h(Ua,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $h(i,t,e,n,s,r,a){let o=fc.distanceSqToPoint(i);if(o<e){let l=new Z;fc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends Qe{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Qe{constructor(t,e,n=gn,s,r,a,o=Ve,l=Ve,c,h=di,f=1){if(h!==di&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Bn{constructor(t,e=gn,n=ls,s,r,a=Ve,o=Ve,l,c=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function g(v,m,p,_,P,b,A,S,x,y,H){let C=b/x,F=A/y,U=b/2,O=A/2,E=S/2,k=x+1,W=y+1,z=0,B=0,w=new Z;for(let I=0;I<W;I++){let N=I*F-O;for(let $=0;$<k;$++){let K=$*C-U;w[v]=K*_,w[m]=N*P,w[p]=E,c.push(w.x,w.y,w.z),w[v]=0,w[m]=0,w[p]=S>0?1:-1,h.push(w.x,w.y,w.z),f.push($/x),f.push(1-I/y),z+=1}}for(let I=0;I<y;I++)for(let N=0;N<x;N++){let $=u+N+k*I,K=u+N+k*(I+1),D=u+(N+1)+k*(I+1),et=u+(N+1)+k*I;l.push($,K,et),l.push(K,D,et),B+=6}o.addGroup(d,B,H),d+=B,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ir=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function _(){let b=new Z,A=new Z,S=0,x=(e-t)/n;for(let y=0;y<=r;y++){let H=[],C=y/r,F=C*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,E=O*l+o,k=Math.sin(E),W=Math.cos(E);A.x=F*k,A.y=-C*n+m,A.z=F*W,f.push(A.x,A.y,A.z),b.set(k,x,W).normalize(),u.push(b.x,b.y,b.z),d.push(O,1-C),H.push(g++)}v.push(H)}for(let y=0;y<s;y++)for(let H=0;H<r;H++){let C=v[H][y],F=v[H+1][y],U=v[H+1][y+1],O=v[H][y+1];(t>0||H!==0)&&(h.push(C,F,O),S+=3),(e>0||H!==r-1)&&(h.push(F,U,O),S+=3)}c.addGroup(p,S,0),p+=S}function P(b){let A=g,S=new Ct,x=new Z,y=0,H=b===!0?t:e,C=b===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),g++;let F=g;for(let U=0;U<=s;U++){let E=U/s*l+o,k=Math.cos(E),W=Math.sin(E);x.x=H*W,x.y=m*C,x.z=H*k,f.push(x.x,x.y,x.z),u.push(0,C,0),S.x=k*.5+.5,S.y=W*.5*C+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){let O=A+U,E=F+U;b===!0?h.push(E,E+1,O):h.push(E+1,E,O),y+=3}c.addGroup(p,y,b===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new me;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new Z)}r[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jh=new Z,Qh=new Z,rc=new Jc,ac=new Jc,oc=new Jc,An=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qh.subVectors(s[0],s[1]).add(s[0]),c=Qh);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),rc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,m),ac.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,m),oc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ac.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),oc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(rc.calc(l),ac.calc(l),oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function np(i,t){let e=1-i;return e*e*t}function ip(i,t){return 2*(1-i)*i*t}function sp(i,t){return i*i*t}function mr(i,t,e,n){return np(i,t)+ip(i,e)+sp(i,n)}function rp(i,t){let e=1-i;return e*e*e*t}function ap(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function lp(i,t){return i*i*i*t}function gr(i,t,e,n,s){return rp(i,t)+ap(i,e)+op(i,n)+lp(i,s)}var oo=class extends Tn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends Tn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Tn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Tn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Tn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Tn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(tu(o,l.x,c.x,h.x,f.x),tu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},cp=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:An,CubicBezierCurve:oo,CubicBezierCurve3:lo,EllipseCurve:Lr,LineCurve:co,LineCurve3:ho,QuadraticBezierCurve:uo,QuadraticBezierCurve3:Dr,SplineCurve:fo});var Nr=class i extends ce{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new Z,u=new Ct,d=new Z,g=new Z,v=new Z,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){let P=n+_*h*s,b=Math.sin(P),A=Math.cos(P);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*b,f.y=t[S].y,f.z=t[S].x*A,a.push(f.x,f.y,f.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*b,y=l[3*S+1],H=l[3*S+0]*A;c.push(x,y,H)}}for(let _=0;_<e;_++)for(let P=0;P<t.length-1;P++){let b=P+_*t.length,A=b,S=b+t.length,x=b+t.length+1,y=b+1;r.push(A,S,y),r.push(x,y,S)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qe=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*u-a;for(let P=0;P<c;P++){let b=P*f-r;g.push(b,-_,0),v.push(0,0,1),m.push(P/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let P=_+c*p,b=_+c*(p+1),A=_+1+c*(p+1),S=_+1+c*p;d.push(P,b,S),d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ur=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Z,u=new Z,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],P=p/n,b=a+P*o,A=t*Math.cos(b),S=Math.sqrt(t*t-A*A),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let H=y/e,C=s+H*r;f.x=-S*Math.cos(C),f.y=A,f.z=S*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(H+x,1-P),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let P=h[p][_+1],b=h[p][_],A=h[p+1][_],S=h[p+1][_+1];(p!==0||a>0)&&d.push(P,b,S),(p!==n-1||l<Math.PI)&&d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fr=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Z,d=new Z,g=new Z;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,P=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(p,_,b),l.push(_,P,b)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ts=class i extends ce{constructor(t=new Dr(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,l=new Z,c=new Ct,h=new Z,f=[],u=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function v(){for(let P=0;P<e;P++)m(P);m(r===!1?e:0),_(),p()}function m(P){h=t.getPointAt(P/e,h);let b=a.normals[P],A=a.binormals[P];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,y=Math.sin(x),H=-Math.cos(x);l.x=H*b.x+y*A.x,l.y=H*b.y+y*A.y,l.z=H*b.z+y*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let P=1;P<=e;P++)for(let b=1;b<=s;b++){let A=(s+1)*(P-1)+(b-1),S=(s+1)*P+(b-1),x=(s+1)*P+b,y=(s+1)*(P-1)+b;g.push(A,S,y),g.push(S,x,y)}}function _(){for(let P=0;P<=e;P++)for(let b=0;b<=s;b++)c.x=P/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(eu(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Ju={clone:hs,merge:en},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pi=class extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-n;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*n-e;break;case dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,P=(-1-d)*m+(1.5+d)*v+.5*g,b=d*m-d*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+_*a[c+A]+P*a[l+A]+b*a[f+A];return r}},vo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},_o=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=d*u+g*2,_=f[p],P=f[p+1],b=t*u+g*2,A=h[b],S=h[b+1],x=pp(n,e,_,A,s);r[g]=Ku(x,v,P,S,m)}return r}};function Ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ku(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(nu(this.settings.inTangents,t),nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ja;var Ui=class extends mn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=xr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="color";var So=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="number";var bo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends mn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=xr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(su(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!su(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function su(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var To=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new To,Vs=class{constructor(t){this.manager=t!==void 0?t:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=new WeakMap,Ao=class extends Vs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Va.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Cs.get(a);f===void 0&&(f=[],Cs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Ns("img");function l(){h(),e&&e(this);let f=Cs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Cs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Va.remove(`image:${t}`);let u=Cs.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var es=class extends Vs{constructor(t){super(t)}load(t,e,n,s){let r=new Qe,a=new Ao(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ns=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Br=class extends ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lc=new me,ru=new Z,au=new Z,Gs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new Z,Ba=new Yn,Wn=new Z,zr=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oa,Ba,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new Z,ou=new Ct,lu=new Ct,He=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,ou,lu),e.subVectors(lu,ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pc=class extends Gs{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$i*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},kr=class extends ns{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},mc=class extends Gs{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0}},Jn=class extends ns{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},is=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends Gs{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rs=-90,Ps=1,Hs=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Rs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new He(Rs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new He(Rs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new He(Rs,Ps,t,e);o.layers=this.layers,this.add(o);let l=new He(Rs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new He(Rs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",mp=new RegExp("["+$c+"]","g"),jc="[^"+$c+"]",gp="[^"+$c.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",jc),vp=/(WCOD+)?/.source.replace("WCOD",gp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Mp=new RegExp("^"+xp+vp+_p+yp+"$"),Sp=["material","materials","bones","map"],xc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(t){let e=Mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=xc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);var cu=new me,Gr=class{constructor(t,e,n=0,s=1/0){this.ray=new Qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(t,e=!0,n=[]){return vc(t,this,n,e),n.sort(hu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vc(t[s],this,n,e);return n.sort(hu),n}};function hu(i,t){return i.distance-t.distance}function vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vc(r[a],t,e,!0)}}var _c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Qc(i,t,e,n){let s=bp(n);switch(e){case Oc:return i*t;case zc:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Bi:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case Bc:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Jr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case tn:case Dc:return{byteLength:1,components:1};case Ys:case Nc:case xn:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case gn:case Io:case zn:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _d(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Ap,alphahash_pars_fragment:Ep,alphamap_fragment:Cp,alphamap_pars_fragment:Rp,alphatest_fragment:Pp,alphatest_pars_fragment:Ip,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Np,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:$p,displacementmap_vertex:jp,emissivemap_fragment:Qp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:_m,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:$m,iridescence_pars_fragment:jm,opaque_fragment:Qm,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:v0,transmission_fragment:_0,transmission_pars_fragment:y0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:w0,background_vert:T0,background_frag:A0,backgroundCube_vert:E0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:P0,depth_vert:I0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:H0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:j0,points_vert:Q0,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},Ut={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},jn={basic:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:en([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:en([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:en([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:en([Ut.points,Ut.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:en([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:en([Ut.common,Ut.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:en([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:en([Ut.sprite,Ut.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:en([Ut.common,Ut.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:en([Ut.lights,Ut.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ml={r:0,b:0,g:0},rg=new me,yd=new ne;yd.set(-1,0,0,0,1,0,0,0,1);function ag(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let P=_.isScene===!0?_.background:null;if(P&&P.isTexture){let b=_.backgroundBlurriness>0;P=t.get(P,b)}return P}function g(_){let P=!1,b=d(_);b===null?m(a,o):b&&b.isColor&&(m(b,1),P=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,P){let b=d(P);b&&b.isCubeTexture?(c===void 0&&(c=new Ce(new cn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:hs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(P.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=fe.getTransfer(b.colorSpace)!==xe,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ce(new qe(2,2),new Ye({name:"BackgroundMaterial",uniforms:hs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=fe.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,P){_.getRGB(ml,Kc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,P,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,P=1){a.set(_),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:v,dispose:p}}function og(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,U,O,E,k){let W=!1,z=f(F,E,O,U);r!==z&&(r=z,c(r.object)),W=d(F,E,O,k),W&&g(F,E,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(F,U,O,E),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,U,O,E){let k=E.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let z=F.isInstancedMesh===!0?F.id:0,B=W[z];B===void 0&&(B={},W[z]=B);let w=B[O.id];w===void 0&&(w={},B[O.id]=w);let I=w[k];return I===void 0&&(I=u(l()),w[k]=I),I}function u(F){let U=[],O=[],E=[];for(let k=0;k<e;k++)U[k]=0,O[k]=0,E[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:E,object:F,attributes:{},index:null}}function d(F,U,O,E){let k=r.attributes,W=U.attributes,z=0,B=O.getAttributes();for(let w in B)if(B[w].location>=0){let N=k[w],$=W[w];if($===void 0&&(w==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),w==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),N===void 0||N.attribute!==$||$&&N.data!==$.data)return!0;z++}return r.attributesNum!==z||r.index!==E}function g(F,U,O,E){let k={},W=U.attributes,z=0,B=O.getAttributes();for(let w in B)if(B[w].location>=0){let N=W[w];N===void 0&&(w==="instanceMatrix"&&F.instanceMatrix&&(N=F.instanceMatrix),w==="instanceColor"&&F.instanceColor&&(N=F.instanceColor));let $={};$.attribute=N,N&&N.data&&($.data=N.data),k[w]=$,z++}r.attributes=k,r.attributesNum=z,r.index=E}function v(){let F=r.newAttributes;for(let U=0,O=F.length;U<O;U++)F[U]=0}function m(F){p(F,0)}function p(F,U){let O=r.newAttributes,E=r.enabledAttributes,k=r.attributeDivisors;O[F]=1,E[F]===0&&(i.enableVertexAttribArray(F),E[F]=1),k[F]!==U&&(i.vertexAttribDivisor(F,U),k[F]=U)}function _(){let F=r.newAttributes,U=r.enabledAttributes;for(let O=0,E=U.length;O<E;O++)U[O]!==F[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function P(F,U,O,E,k,W,z){z===!0?i.vertexAttribIPointer(F,U,O,k,W):i.vertexAttribPointer(F,U,O,E,k,W)}function b(F,U,O,E){v();let k=E.attributes,W=O.getAttributes(),z=U.defaultAttributeValues;for(let B in W){let w=W[B];if(w.location>=0){let I=k[B];if(I===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(I=F.instanceColor)),I!==void 0){let N=I.normalized,$=I.itemSize,K=t.get(I);if(K===void 0)continue;let D=K.buffer,et=K.type,J=K.bytesPerElement,lt=et===i.INT||et===i.UNSIGNED_INT||I.gpuType===Io;if(I.isInterleavedBufferAttribute){let rt=I.data,pt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,_t=I.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let St=0;St<w.locationSize;St++)p(w.location+St,rt.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let St=0;St<w.locationSize;St++)m(w.location+St);i.bindBuffer(i.ARRAY_BUFFER,D);for(let St=0;St<w.locationSize;St++)P(w.location+St,$/w.locationSize,et,N,pt*J,(_t+$/w.locationSize*St)*J,lt)}else{if(I.isInstancedBufferAttribute){for(let rt=0;rt<w.locationSize;rt++)p(w.location+rt,I.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let rt=0;rt<w.locationSize;rt++)m(w.location+rt);i.bindBuffer(i.ARRAY_BUFFER,D);for(let rt=0;rt<w.locationSize;rt++)P(w.location+rt,$/w.locationSize,et,N,$*J,$/w.locationSize*rt*J,lt)}}else if(z!==void 0){let N=z[B];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(w.location,N);break;case 3:i.vertexAttrib3fv(w.location,N);break;case 4:i.vertexAttrib4fv(w.location,N);break;default:i.vertexAttrib1fv(w.location,N)}}}}_()}function A(){H();for(let F in n){let U=n[F];for(let O in U){let E=U[O];for(let k in E){let W=E[k];for(let z in W)h(W[z].object),delete W[z];delete E[k]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let U=n[F.id];for(let O in U){let E=U[O];for(let k in E){let W=E[k];for(let z in W)h(W[z].object),delete W[z];delete E[k]}}delete n[F.id]}function x(F){for(let U in n){let O=n[U];for(let E in O){let k=O[E];if(k[F.id]===void 0)continue;let W=k[F.id];for(let z in W)h(W[z].object),delete W[z];delete k[F.id]}}}function y(F){for(let U in n){let O=n[U],E=F.isInstancedMesh===!0?F.id:0,k=O[E];if(k!==void 0){for(let W in k){let z=k[W];for(let B in z)h(z[B].object),delete z[B];delete k[W]}delete O[E],Object.keys(O).length===0&&delete n[U]}}}function H(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function lg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==zn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:P,maxFragmentUniforms:b,maxSamples:A,samples:S}}function hg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,P=_*4,b=p.clippingState||null;l.value=b,b=h(g,u,P,d);for(let A=0;A!==P;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,b=d;P!==v;++P,b+=4)a.copy(f[P]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Qr=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:rs});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=on),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ju=256,ug=3,dg=20,Md=256,Sd=16,fg=3,pg=new Z,mg=new te,xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Ce(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=pg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mg));let m=new Hs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,qc(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===qs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-ug;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-fg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qu(i,t,e){return new Qr(i,{minFilter:mi,generateMipmaps:t,type:xn,colorSpace:vr,depthBuffer:e})}function ta(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Ze,blending:rs,depthTest:!1,depthWrite:!1})}function gg(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function xg(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function vg(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function _g(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Co||d===Ro)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Qr(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Co||d===Ro,v=d===ls||d===qs;if(g||v){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new xl(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new xl(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Co?u.mapping=ls:d===Ro&&(u.mapping=qs),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,P=m.count>=65535?br:Sr,b=new P(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let x=v.array;p=v.version;for(let y=0,H=0;y<_;y+=3){let C=x[y+0],F=x[y+1],U=x[y+2];A[H++]=C,A[H++]=F,A[H++]=F,A[H++]=U,A[H++]=U,A[H++]=C}}else{p=m.version;for(let x=0,y=0;x<_;x+=3){let H=x+0,C=x+1,F=x+2;A[y++]=H,A[y++]=C,A[y++]=C,A[y++]=F,A[y++]=F,A[y++]=H}}b.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Sg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wg(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let H=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],P=0;d===!0&&(P=1),g===!0&&(P=2),v===!0&&(P=3);let b=o.attributes.position.count*P,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*A*4*f),x=new Mr(S,b,A,f);x.type=zn,x.needsUpdate=!0;let y=P*4;for(let C=0;C<f;C++){let F=m[C],U=p[C],O=_[C],E=b*A*4*C;for(let k=0;k<F.count;k++){let W=k*y;d===!0&&(s.fromBufferAttribute(F,k),S[E+W+0]=s.x,S[E+W+1]=s.y,S[E+W+2]=s.z,S[E+W+3]=0),g===!0&&(s.fromBufferAttribute(U,k),S[E+W+4]=s.x,S[E+W+5]=s.y,S[E+W+6]=s.z,S[E+W+7]=0),v===!0&&(s.fromBufferAttribute(O,k),S[E+W+8]=s.x,S[E+W+9]=s.y,S[E+W+10]=s.z,S[E+W+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Ct(b,A)},n.set(o,u),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Tg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ag={[Ac]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Eg(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ce;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(h,f),d=new is(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,_=null,P=[],b=!1;this.setSize=function(A,S){a.setSize(A,S),o!==null&&o.setSize(A,S),l!==null&&l.setSize(A,S);for(let x=0;x<P.length;x++){let y=P[x];y.setSize&&y.setSize(A,S)}},this.setEffects=function(A){P=A,b=P.length>0&&P[0].isRenderPass===!0;let S=a.width,x=a.height;P.length>0&&o===null&&(o=new Xe(S,x,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(S,x,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&P.some(H=>H.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Bn(S,x),r===!0&&(c.format=gi,c.type=cs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let H=0;H<P.length;H++){let C=P[H];C.setSize&&C.setSize(S,x),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,S){if(m||A.toneMapping===Kn&&P.length===0)return!1;if(_=S,S!==null){let x=S.width,y=S.height;(a.width!==x||a.height!==y)&&this.setSize(x,y)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Kn,!0},this.hasRenderPass=function(){return b},this.end=function(A,S){A.toneMapping=p,m=!0;let x=a,y=o;for(let H=0;H<P.length;H++){let C=P[H];C.enabled!==!1&&(C.render(A,y,x,S),C.needsSwap!==!1&&(x=y,y=y===o?l:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,f.defines={},fe.getTransfer(g)===xe&&(f.defines.SRGB_TRANSFER="");let H=Ag[v];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var bd=new Qe,wd=new Bn(1,1),Td=new Rr(1),Ad=new Mr,Ed=new ja,Cd=new Cr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _l(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),Be(e,n)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),Be(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Be(e,n)}}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function yl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(wd):r=bd,e.setTexture2D(t||r,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(Td):r=Cd,e.setTextureCube(t||r,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Zg(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function Kg(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function $g(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function jg(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qg(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tx(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ex(i,t){i.uniform1iv(this.addr,t)}function nx(i,t){i.uniform2iv(this.addr,t)}function ix(i,t){i.uniform3iv(this.addr,t)}function sx(i,t){i.uniform4iv(this.addr,t)}function rx(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function lx(i,t){i.uniform4uiv(this.addr,t)}function cx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yl(wd):a=bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function ux(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yl(Td):a=Cd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function fx(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return Kg;case 35666:return $g;case 35674:return jg;case 35675:return Qg;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function px(i,t,e){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),a=th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new nh(o,i,t):new ih(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new sh(o),od(e,f)),e=f}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);px(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mx=37297,gx=0;function xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new ne;function vx(i){fe._getMatrix(cd,fe.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(t),o)}else return r}function _x(i,t){let e=vx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Ac]:"Linear",[Ec]:"Reinhard",[Cc]:"Cineon",[Hr]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function Mx(i,t){let e=yx[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new Z;function Sx(){fe.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function wx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(Ax,Ex)}function Ex(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Cx,Rx)}function Rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Px={[ss]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function Ix(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[qs]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(e),f=Ux(e),u=bx(e),d=wx(r),g=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(v=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=rh(a),a=ud(a,e),a=dd(a,e),o=rh(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+v+a,P=p+m+o,b=ld(s,s.VERTEX_SHADER,_),A=ld(s,s.FRAGMENT_SHADER,P);s.attachShader(g,b),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(A)||"",E=F.trim(),k=U.trim(),W=O.trim(),z=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,A);else{let w=hd(s,b,"vertex"),I=hd(s,A,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+w+`
`+I)}else E!==""?$t("WebGLProgram: Program Info Log:",E):(k===""||W==="")&&(B=!1);B&&(C.diagnostics={runnable:z,programLog:E,vertexShader:{log:k,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(b),s.deleteShader(A),x=new Zs(s,g),y=Tx(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(g,mx)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var Ox=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function Bx(i){return i===Bi||i===Jr||i===Kr}function zx(i,t,e,n,s,r){let a=new Os,o=new ah,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,H,C,F,U){let O=C.fog,E=F.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||k,W),B=u[x.type],w=n.precision;x.precision!==null&&(w=n.getMaxPrecision(x.precision),w!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",w,"instead."));let I=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,N=I!==void 0?I.length:0,$=0;E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3);let K,D,et,J;if(B){let vt=jn[B];K=vt.vertexShader,D=vt.fragmentShader}else{K=x.vertexShader,D=x.fragmentShader;let vt=o.getVertexShaderStage(x),Mt=o.getFragmentShaderStage(x);o.update(x,vt,Mt),et=vt.id,J=Mt.id}let lt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),pt=F.isInstancedMesh===!0,_t=F.isBatchedMesh===!0,St=!!x.map,Et=!!x.matcap,wt=!!z,bt=wt&&z.isPMREMTexture===!0,Lt=!!x.aoMap,Rt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,kt=!!x.normalMap,ie=!!x.displacementMap,Yt=!!x.emissiveMap,qt=!!x.metalnessMap,Jt=!!x.roughnessMap,se=x.anisotropy>0,j=x.clearcoat>0,le=x.diffuseRoughness>0,jt=x.dispersion>0,Kt=x.retroreflectivity>0,At=x.iridescence>0,ee=x.sheen>0,Ot=x.transmission>0,zt=se&&!!x.anisotropyMap,L=j&&!!x.clearcoatMap,M=j&&!!x.clearcoatNormalMap,ct=j&&!!x.clearcoatRoughnessMap,Tt=le&&!!x.diffuseRoughnessMap,yt=At&&!!x.iridescenceMap,X=At&&!!x.iridescenceThicknessMap,tt=ee&&!!x.sheenColorMap,V=ee&&!!x.sheenRoughnessMap,G=!!x.specularMap,st=!!x.specularColorMap,R=!!x.specularIntensityMap,it=Ot&&!!x.transmissionMap,Q=Ot&&!!x.thicknessMap,dt=!!x.gradientMap,ot=!!x.alphaMap,at=x.alphaTest>0,ut=!!x.alphaHash,Y=!!x.extensions,q=Kn;x.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(q=i.toneMapping);let ht=bt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,gt={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:D,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:w,batching:_t,batchingColor:_t&&F._colorsTexture!==null,instancing:pt,instancingColor:pt&&F.instanceColor!==null,instancingMorph:pt&&F.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:St,matcap:Et,envMap:wt,envMapMode:wt&&z.mapping,envMapPMREM:bt,envMapMaxLod:bt?ht.length-1:null,envMapSize:bt?ht[0].width:null,aoMap:Lt,lightMap:Rt,bumpMap:Dt,normalMap:kt,displacementMap:ie,emissiveMap:Yt,normalMapObjectSpace:kt&&x.normalMapType===Fu,normalMapTangentSpace:kt&&x.normalMapType===fl,packedNormalMap:kt&&x.normalMapType===fl&&Bx(x.normalMap.format),metalnessMap:qt,roughnessMap:Jt,anisotropy:se,anisotropyMap:zt,clearcoat:j,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:ct,diffuseRoughness:le,diffuseRoughnessMap:Tt,dispersion:jt,retroreflection:Kt,iridescence:At,iridescenceMap:yt,iridescenceThicknessMap:X,sheen:ee,sheenColorMap:tt,sheenRoughnessMap:V,specularMap:G,specularColorMap:st,specularIntensityMap:R,transmission:Ot,transmissionMap:it,thicknessMap:Q,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Xs&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:at,alphaHash:ut,combine:x.combine,mapUv:St&&d(x.map.channel),aoMapUv:Lt&&d(x.aoMap.channel),lightMapUv:Rt&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:kt&&d(x.normalMap.channel),displacementMapUv:ie&&d(x.displacementMap.channel),emissiveMapUv:Yt&&d(x.emissiveMap.channel),metalnessMapUv:qt&&d(x.metalnessMap.channel),roughnessMapUv:Jt&&d(x.roughnessMap.channel),anisotropyMapUv:zt&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:X&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&d(x.sheenRoughnessMap.channel),specularMapUv:G&&d(x.specularMap.channel),specularColorMapUv:st&&d(x.specularColorMap.channel),specularIntensityMapUv:R&&d(x.specularIntensityMap.channel),transmissionMapUv:it&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:ot&&d(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(kt||se),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!E.attributes.uv&&(St||ot),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&kt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:$,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:St&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:Yt&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Me,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Y&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let H in x.defines)y.push(H),y.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(m(y,x),p(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function p(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let y=u[x.type],H;if(y){let C=jn[y];H=Ju.clone(C.uniforms)}else H=x.uniforms;return H}function P(x,y){let H=h.get(y);return H!==void 0?++H.usedTimes:(H=new Fx(i,y,x,s),c.push(H),h.set(y,H)),H}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:P,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,v,m,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=p),t++,_}function l(u,d,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);let P=o(u,d,g,v,m,p);g.transmission>0?n.push(P):g.transparent===!0?s.push(P):e.push(P)}function c(u,d,g,v,m,p){let _=o(u,d,g,v,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Vx),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new te};break;case"SpotLight":e={position:new Z,direction:new Z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yx(i){let t=new Hx,e=Wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let s=new Z,r=new me,a=new me;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,P=0,b=0,A=0,S=0,x=0,y=0,H=0,C=0;c.sort(qx);for(let U=0,O=c.length;U<O;U++){let E=c[U],k=E.color,W=E.intensity,z=E.distance,B=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Bi?B=E.shadow.map.texture:B=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=k.r*W,f+=k.g*W,u+=k.b*W;else if(E.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(E.sh.coefficients[w],W);C++}else if(E.isSunLight){let w=t.get(E);if(w.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,N=e.get(E);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[g]=N,n.sunShadowMap[g]=B;let $=I.getViewportCount();for(let K=0;K<$;K++)n.sunShadowMatrix[v+K]=I.getMatrix(K),n.sunShadowCascade[v+K]=I._cascadeData[K];v+=$,g++}n.sun[d]=w,d++}else if(E.isDirectionalLight){let w=t.get(E);if(w.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,N=e.get(E);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=E.shadow.matrix,A++}n.directional[m]=w,m++}else if(E.isSpotLight){let w=t.get(E);w.position.setFromMatrixPosition(E.matrixWorld),w.color.copy(k).multiplyScalar(W),w.distance=z,w.coneCos=Math.cos(E.angle),w.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),w.decay=E.decay,n.spot[_]=w;let I=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,I.updateMatrices(E),E.castShadow&&H++),n.spotLightMatrix[_]=I.matrix,E.castShadow){let N=e.get(E);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=B,x++}_++}else if(E.isRectAreaLight){let w=t.get(E);w.color.copy(k).multiplyScalar(W),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),n.rectArea[P]=w,P++}else if(E.isPointLight){let w=t.get(E);if(w.color.copy(E.color).multiplyScalar(E.intensity),w.distance=E.distance,w.decay=E.decay,E.castShadow){let I=E.shadow,N=e.get(E);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,N.shadowCameraNear=I.camera.near,N.shadowCameraFar=I.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=E.shadow.matrix,S++}n.point[p]=w,p++}else if(E.isHemisphereLight){let w=t.get(E);w.skyColor.copy(E.color).multiplyScalar(W),w.groundColor.copy(E.groundColor).multiplyScalar(W),n.hemi[b]=w,b++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let F=n.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==_||F.rectAreaLength!==P||F.hemiLength!==b||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==S||F.numSpotShadows!==x||F.numSpotMaps!==y||F.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=P,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-H,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=C,F.sunLength=d,F.directionalLength=m,F.pointLength=p,F.spotLength=_,F.rectAreaLength=P,F.hemiLength=b,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=S,F.numSpotShadows=x,F.numSpotMaps=y,F.numLightProbes=C,n.version=Xx++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let _=0,P=c.length;_<P;_++){let b=c[_];if(b.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(b.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function xd(i){let t=new Yx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,$x=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],jx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],vd=new me,$r=new Z,eh=new Z;function Qx(i,t,e){let n=new Di,s=new Ct,r=new Ct,a=new ve,o=new mo,l=new go,c={},h=e.maxTextureSize,f={[Oi]:Ze,[Ze]:Oi,[Me]:Me},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Jx,fragmentShader:Kx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let p=this.type;this.render=function(S,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===fu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);let H=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),U=i.state;U.setBlending(rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(k=>k.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,k=S.length;E<k;E++){let W=S[E],z=W.shadow;if(z===void 0){$t("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();s.multiply(B),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,z.mapSize.y=r.y));let w=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=w,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ws){if(W.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Xe(s.x,s.y,{format:Bi,type:xn,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Bn(s.x,s.y,zn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=di,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve}else W.isPointLight?(z.map=new Qr(s.x),z.map.depthTexture=new Rr(s.x,gn)):(z.map=new Xe(s.x,s.y),z.map.depthTexture=new Bn(s.x,s.y,gn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=di,this.type===ss?(z.map.depthTexture.compareFunction=w?Vc:kc,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let I=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);let N=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let $=0;$<I;$++){let K=z.getCamera($);if(W.isPointLight){let D=z.camera,et=z.matrix,J=W.distance||D.far;J!==D.far&&(D.far=J,D.updateProjectionMatrix()),$r.setFromMatrixPosition(W.matrixWorld),D.position.copy($r),eh.copy(D.position),eh.add($x[$]),D.up.copy(jx[$]),D.lookAt(eh),D.updateMatrixWorld(),et.makeTranslation(-$r.x,-$r.y,-$r.z),vd.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),z._frustum.setFromProjectionMatrix(vd,D.coordinateSystem,D.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,$),i.clear();else{$===0&&(i.setRenderTarget(z.map),i.clear());let D=z.getViewport($);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),U.viewport(a)}n=z.getFrustum($),b(x,y,K,W,N,this.type)}z.isPointLightShadow!==!0&&this.type===Ws&&_(z,y),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(H,C,F)};function _(S,x){let y=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xe(s.x,s.y,{format:Bi,type:xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,y,d,v,null)}function P(S,x,y,H){let C=null,F=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,O=x.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let k=E[O];k===void 0&&(k=C.clone(),E[O]=k,x.addEventListener("dispose",A)),C=k}if(C.visible=x.visible,C.wireframe=x.wireframe,H===Ws?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=y}return C}function b(S,x,y,H,C,F){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Ws)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let E=t.update(S),k=S.material;if(Array.isArray(k)){let W=E.groups;for(let z=0,B=W.length;z<B;z++){let w=W[z],I=k[w.materialIndex];if(I&&I.visible){let N=P(S,I,H,F);S.onBeforeShadow(i,S,x,y,E,N,w),i.renderBufferDirect(y,null,E,N,S,w),S.onAfterShadow(i,S,x,y,E,N,w)}}}else if(k.visible){let W=P(S,k,H,F);S.onBeforeShadow(i,S,x,y,E,W,null),i.renderBufferDirect(y,null,E,W,S,null),S.onAfterShadow(i,S,x,y,E,W,null)}}let O=S.children;for(let E=0,k=O.length;E<k;E++)b(O[E],x,y,H,C,F)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let H=c[y],C=S.target.uuid;C in H&&(H[C].dispose(),delete H[C])}}}function tv(i,t){function e(){let R=!1,it=new ve,Q=null,dt=new ve(0,0,0,0);return{setMask:function(ot){Q!==ot&&!R&&(i.colorMask(ot,ot,ot,ot),Q=ot)},setLocked:function(ot){R=ot},setClear:function(ot,at,ut,Y,q){q===!0&&(ot*=Y,at*=Y,ut*=Y),it.set(ot,at,ut,Y),dt.equals(it)===!1&&(i.clearColor(ot,at,ut,Y),dt.copy(it))},reset:function(){R=!1,Q=null,dt.set(-1,0,0,0)}}}function n(){let R=!1,it=!1,Q=null,dt=null,ot=null;return{setReversed:function(at){if(it!==at){let ut=t.get("EXT_clip_control");at?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),it=at;let Y=ot;ot=null,this.setClear(Y)}},getReversed:function(){return it},setTest:function(at){at?rt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(at){Q!==at&&!R&&(i.depthMask(at),Q=at)},setFunc:function(at){if(it&&(at=qu[at]),dt!==at){switch(at){case Ga:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=at}},setLocked:function(at){R=at},setClear:function(at){ot!==at&&(ot=at,it&&(at=1-at),i.clearDepth(at))},reset:function(){R=!1,Q=null,dt=null,ot=null,it=!1}}}function s(){let R=!1,it=null,Q=null,dt=null,ot=null,at=null,ut=null,Y=null,q=null;return{setTest:function(ht){R||(ht?rt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(ht){it!==ht&&!R&&(i.stencilMask(ht),it=ht)},setFunc:function(ht,gt,vt){(Q!==ht||dt!==gt||ot!==vt)&&(i.stencilFunc(ht,gt,vt),Q=ht,dt=gt,ot=vt)},setOp:function(ht,gt,vt){(at!==ht||ut!==gt||Y!==vt)&&(i.stencilOp(ht,gt,vt),at=ht,ut=gt,Y=vt)},setLocked:function(ht){R=ht},setClear:function(ht){q!==ht&&(i.clearStencil(ht),q=ht)},reset:function(){R=!1,it=null,Q=null,dt=null,ot=null,at=null,ut=null,Y=null,q=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],v=null,m=!1,p=null,_=null,P=null,b=null,A=null,S=null,x=null,y=new te(0,0,0),H=0,C=!1,F=null,U=null,O=null,E=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(w)[1]),z=B>=1):w.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),z=B>=2);let I=null,N={},$=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),D=new ve().fromArray($),et=new ve().fromArray(K);function J(R,it,Q,dt){let ot=new Uint8Array(4),at=i.createTexture();i.bindTexture(R,at),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<Q;ut++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(it+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return at}let lt={};lt[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Ls),Dt(!1),kt(yc),rt(i.CULL_FACE),Lt(rs);function rt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function pt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function _t(R,it){return u[R]!==it?(i.bindFramebuffer(R,it),u[R]=it,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function St(R,it){let Q=g,dt=!1;if(R){Q=d.get(it),Q===void 0&&(Q=[],d.set(it,Q));let ot=R.textures;if(Q.length!==ot.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let at=0,ut=ot.length;at<ut;at++)Q[at]=i.COLOR_ATTACHMENT0+at;Q.length=ot.length,dt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Q)}function Et(R){return v!==R?(i.useProgram(R),v=R,!0):!1}let wt={[os]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};wt[xu]=i.MIN,wt[vu]=i.MAX;let bt={[_u]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(R,it,Q,dt,ot,at,ut,Y,q,ht){if(R===rs){m===!0&&(pt(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),R!==pu){if(R!==p||ht!==C){if((_!==os||A!==os)&&(i.blendEquation(i.FUNC_ADD),_=os,A=os),ht)switch(R){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",R);break}else switch(R){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",R);break}P=null,b=null,S=null,x=null,y.set(0,0,0),H=0,p=R,C=ht}return}ot=ot||it,at=at||Q,ut=ut||dt,(it!==_||ot!==A)&&(i.blendEquationSeparate(wt[it],wt[ot]),_=it,A=ot),(Q!==P||dt!==b||at!==S||ut!==x)&&(i.blendFuncSeparate(bt[Q],bt[dt],bt[at],bt[ut]),P=Q,b=dt,S=at,x=ut),(Y.equals(y)===!1||q!==H)&&(i.blendColor(Y.r,Y.g,Y.b,q),y.copy(Y),H=q),p=R,C=!1}function Rt(R,it){R.side===Me?pt(i.CULL_FACE):rt(i.CULL_FACE);let Q=R.side===Ze;it&&(Q=!Q),Dt(Q),R.blending===Xs&&R.transparent===!1?Lt(rs):Lt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let dt=R.stencilWrite;o.setTest(dt),dt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Yt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function kt(R){R!==uu?(rt(i.CULL_FACE),R!==U&&(R===yc?i.cullFace(i.BACK):R===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),U=R}function ie(R){R!==O&&(z&&i.lineWidth(R),O=R)}function Yt(R,it,Q){R?(rt(i.POLYGON_OFFSET_FILL),(E!==it||k!==Q)&&(E=it,k=Q,a.getReversed()&&(it=-it,Q=-Q),i.polygonOffset(it,Q))):pt(i.POLYGON_OFFSET_FILL)}function qt(R){R?rt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Jt(R){R===void 0&&(R=i.TEXTURE0+W-1),I!==R&&(i.activeTexture(R),I=R)}function se(R,it,Q){Q===void 0&&(I===null?Q=i.TEXTURE0+W-1:Q=I);let dt=N[Q];dt===void 0&&(dt={type:void 0,texture:void 0},N[Q]=dt),(dt.type!==R||dt.texture!==it)&&(I!==Q&&(i.activeTexture(Q),I=Q),i.bindTexture(R,it||lt[R]),dt.type=R,dt.texture=it)}function j(){let R=N[I];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function Kt(){try{i.texSubImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function At(){try{i.texSubImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function zt(){try{i.texStorage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function L(){try{i.texStorage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function M(){try{i.texImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function ct(){try{i.texImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function Tt(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function yt(R,it){f[R]!==it&&(i.pixelStorei(R,it),f[R]=it)}function X(R){D.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),D.copy(R))}function tt(R){et.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),et.copy(R))}function V(R,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let dt=Q.get(R);dt===void 0&&(dt=i.getUniformBlockIndex(it,R.name),i.uniformBlockBinding(it,dt,dt),Q.set(R,dt))}function G(R,it,Q){let ot=c.get(it).get(R);l[ot]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,Q),l[ot]=Q)}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},I=null,N={},u={},l={},d=new WeakMap,g=[],v=null,m=!1,p=null,_=null,P=null,b=null,A=null,S=null,x=null,y=new te(0,0,0),H=0,C=!1,F=null,U=null,O=null,E=null,k=null,D.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:pt,bindFramebuffer:_t,drawBuffers:St,useProgram:Et,setBlending:Lt,setMaterial:Rt,setFlipSided:Dt,setCullFace:kt,setLineWidth:ie,setPolygonOffset:Yt,setScissorTest:qt,activeTexture:Jt,bindTexture:se,unbindTexture:j,compressedTexImage2D:le,compressedTexImage3D:jt,texImage2D:M,texImage3D:ct,pixelStorei:yt,getParameter:Tt,updateUBOMapping:V,uniformBlockBinding:G,texStorage2D:zt,texStorage3D:L,texSubImage2D:Kt,texSubImage3D:At,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ot,scissor:X,viewport:tt,reset:st}}function ev(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,M){return m?new OffscreenCanvas(L,M):Ns("canvas")}function _(L,M,ct){let Tt=1,yt=zt(L);if((yt.width>ct||yt.height>ct)&&(Tt=ct/Math.max(yt.width,yt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let X=Math.floor(Tt*yt.width),tt=Math.floor(Tt*yt.height);u===void 0&&(u=p(X,tt));let V=M?p(X,tt):u;return V.width=X,V.height=tt,V.getContext("2d").drawImage(L,0,0,X,tt),$t("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+X+"x"+tt+")."),V}else return"data"in L&&$t("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),L;return L}function P(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,M,ct,Tt,yt,X=!1){if(L!==null){if(i[L]!==void 0)return i[L];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let tt;Tt&&(tt=t.get("EXT_texture_norm16"),tt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=M;if(M===i.RED&&(ct===i.FLOAT&&(V=i.R32F),ct===i.HALF_FLOAT&&(V=i.R16F),ct===i.UNSIGNED_BYTE&&(V=i.R8),ct===i.UNSIGNED_SHORT&&tt&&(V=tt.R16_EXT),ct===i.SHORT&&tt&&(V=tt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(V=i.R8UI),ct===i.UNSIGNED_SHORT&&(V=i.R16UI),ct===i.UNSIGNED_INT&&(V=i.R32UI),ct===i.BYTE&&(V=i.R8I),ct===i.SHORT&&(V=i.R16I),ct===i.INT&&(V=i.R32I)),M===i.RG&&(ct===i.FLOAT&&(V=i.RG32F),ct===i.HALF_FLOAT&&(V=i.RG16F),ct===i.UNSIGNED_BYTE&&(V=i.RG8),ct===i.UNSIGNED_SHORT&&tt&&(V=tt.RG16_EXT),ct===i.SHORT&&tt&&(V=tt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(V=i.RG8UI),ct===i.UNSIGNED_SHORT&&(V=i.RG16UI),ct===i.UNSIGNED_INT&&(V=i.RG32UI),ct===i.BYTE&&(V=i.RG8I),ct===i.SHORT&&(V=i.RG16I),ct===i.INT&&(V=i.RG32I)),M===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(V=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(V=i.RGB16UI),ct===i.UNSIGNED_INT&&(V=i.RGB32UI),ct===i.BYTE&&(V=i.RGB8I),ct===i.SHORT&&(V=i.RGB16I),ct===i.INT&&(V=i.RGB32I)),M===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),ct===i.UNSIGNED_INT&&(V=i.RGBA32UI),ct===i.BYTE&&(V=i.RGBA8I),ct===i.SHORT&&(V=i.RGBA16I),ct===i.INT&&(V=i.RGBA32I)),M===i.RGB&&(ct===i.UNSIGNED_SHORT&&tt&&(V=tt.RGB16_EXT),ct===i.SHORT&&tt&&(V=tt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),M===i.RGBA){let G=X?_r:fe.getTransfer(yt);ct===i.FLOAT&&(V=i.RGBA32F),ct===i.HALF_FLOAT&&(V=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(V=G===xe?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&tt&&(V=tt.RGBA16_EXT),ct===i.SHORT&&tt&&(V=tt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function x(L,M){let ct;return L?M===null||M===gn||M===cs?ct=i.DEPTH24_STENCIL8:M===zn?ct=i.DEPTH32F_STENCIL8:M===Ys&&(ct=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gn||M===cs?ct=i.DEPTH_COMPONENT24:M===zn?ct=i.DEPTH_COMPONENT32F:M===Ys&&(ct=i.DEPTH_COMPONENT16),ct}function y(L,M){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ve&&L.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function H(L){let M=new WeakRef(L);n.get(L).__ref=M,g.add(M),v.register(L,M,M)}function C(L){let M=n.get(L).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function F(L){O(L.target)}function U(L){E(L.target)}function O(L){L.removeEventListener("dispose",F),C(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function E(L){L.removeEventListener("dispose",U),C(L),B(L)}function k(){for(let L of g){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):O(M))}g.clear(),f.clear()}function W(L){let M=n.get(L);if(M.__webglInit===void 0)return;let ct=L.source,Tt=d.get(ct);if(Tt){let yt=Tt[M.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&z(L),Object.keys(Tt).length===0&&d.delete(ct)}n.remove(L)}function z(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let ct=L.source,Tt=d.get(ct);delete Tt[M.__cacheKey],a.memory.textures--}function B(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ct=L.depthTexture;if(ct&&ct.renderTarget===L&&O(ct),L.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(M.__webglFramebuffer[yt]))for(let X=0;X<M.__webglFramebuffer[yt].length;X++)i.deleteFramebuffer(M.__webglFramebuffer[yt][X]);else i.deleteFramebuffer(M.__webglFramebuffer[yt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[yt])}else{if(Array.isArray(M.__webglFramebuffer))for(let yt=0;yt<M.__webglFramebuffer.length;yt++)i.deleteFramebuffer(M.__webglFramebuffer[yt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let yt=0;yt<M.__webglColorRenderbuffer.length;yt++)M.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[yt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Tt=L.textures;for(let yt=0,X=Tt.length;yt<X;yt++){let tt=n.get(Tt[yt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(Tt[yt])}n.remove(L)}let w=0;function I(){w=0}function N(){return w}function $(L){w=L}function K(){let L=w;return L>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,L}function D(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function et(L,M){let ct=n.get(L);if(L.isVideoTexture&&ee(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ct.__version!==L.version){let Tt=L.image;if(Tt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(ct,L,M);return}}else L.isExternalTexture&&(ct.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+M)}function J(L,M){let ct=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ct.__version!==L.version){Rt(ct,L,M);return}else L.isExternalTexture&&(ct.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+M)}function lt(L,M){let ct=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ct.__version!==L.version){Rt(ct,L,M);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+M)}function rt(L,M){let ct=n.get(L);if(L.version>0&&ct.__version!==L.version){Dt(ct,L,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+M)}let pt={[Xn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[ui]:i.MIRRORED_REPEAT},_t={[Ve]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},St={[Bu]:i.NEVER,[Gc]:i.ALWAYS,[zu]:i.LESS,[kc]:i.LEQUAL,[ku]:i.EQUAL,[Vc]:i.GEQUAL,[Vu]:i.GREATER,[Gu]:i.NOTEQUAL};function Et(L,M){if(M.type===zn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===Po||M.magFilter===Wr||M.magFilter===mi||M.minFilter===on||M.minFilter===Po||M.minFilter===Wr||M.minFilter===mi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,pt[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,pt[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,pt[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,_t[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,_t[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ve||M.minFilter!==Wr&&M.minFilter!==mi||M.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function wt(L,M){let ct=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",F),H(M));let Tt=M.source,yt=d.get(Tt);yt===void 0&&(yt={},d.set(Tt,yt));let X=D(M);if(X!==L.__cacheKey){yt[X]===void 0&&(yt[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ct=!0),yt[X].usedTimes++;let tt=yt[L.__cacheKey];tt!==void 0&&(yt[L.__cacheKey].usedTimes--,tt.usedTimes===0&&z(M)),L.__cacheKey=X,L.__webglTexture=yt[X].texture}return ct}function bt(L,M,ct){return Math.floor(Math.floor(L/ct)/M)}function Lt(L,M,ct,Tt){let X=L.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ct,Tt,M.data);else{X.sort((R,it)=>R.start-it.start);let tt=0;for(let R=1;R<X.length;R++){let it=X[tt],Q=X[R],dt=it.start+it.count,ot=bt(Q.start,M.width,4),at=bt(it.start,M.width,4);Q.start<=dt+1&&ot===at&&bt(Q.start+Q.count-1,M.width,4)===ot?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++tt,X[tt]=Q)}X.length=tt+1;let V=e.getParameter(i.UNPACK_ROW_LENGTH),G=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let R=0,it=X.length;R<it;R++){let Q=X[R],dt=Math.floor(Q.start/4),ot=Math.ceil(Q.count/4),at=dt%M.width,ut=Math.floor(dt/M.width),Y=ot,q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,at,ut,Y,q,ct,Tt,M.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Rt(L,M,ct){let Tt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Tt=i.TEXTURE_3D);let yt=wt(L,M),X=M.source;e.bindTexture(Tt,L.__webglTexture,i.TEXTURE0+ct);let tt=n.get(X);if(X.version!==tt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let q=fe.getPrimaries(fe.workingColorSpace),ht=M.colorSpace===vn?null:fe.getPrimaries(M.colorSpace),gt=M.colorSpace===vn||q===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let G=_(M.image,!1,s.maxTextureSize);G=Ot(M,G);let st=r.convert(M.format,M.colorSpace),R=r.convert(M.type),it=S(M.internalFormat,st,R,M.normalized,M.colorSpace,M.isVideoTexture);Et(Tt,M);let Q,dt=M.mipmaps,ot=M.isVideoTexture!==!0,at=tt.__version===void 0||yt===!0,ut=X.dataReady,Y=y(M,G);if(M.isDepthTexture)it=x(M.format===gi,M.type),at&&(ot?e.texStorage2D(i.TEXTURE_2D,1,it,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,it,G.width,G.height,0,st,R,null));else if(M.isDataTexture)if(dt.length>0){ot&&at&&e.texStorage2D(i.TEXTURE_2D,Y,it,dt[0].width,dt[0].height);for(let q=0,ht=dt.length;q<ht;q++)Q=dt[q],ot?ut&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Q.width,Q.height,st,R,Q.data):e.texImage2D(i.TEXTURE_2D,q,it,Q.width,Q.height,0,st,R,Q.data);M.generateMipmaps=!1}else ot?(at&&e.texStorage2D(i.TEXTURE_2D,Y,it,G.width,G.height),ut&&Lt(M,G,st,R)):e.texImage2D(i.TEXTURE_2D,0,it,G.width,G.height,0,st,R,G.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ot&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,it,dt[0].width,dt[0].height,G.depth);for(let q=0,ht=dt.length;q<ht;q++)if(Q=dt[q],M.format!==kn)if(st!==null)if(ot){if(ut)if(M.layerUpdates.size>0){let gt=Qc(Q.width,Q.height,M.format,M.type);for(let vt of M.layerUpdates){let Mt=Q.data.subarray(vt*gt/Q.data.BYTES_PER_ELEMENT,(vt+1)*gt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,vt,Q.width,Q.height,1,st,Mt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Q.width,Q.height,G.depth,st,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,it,Q.width,Q.height,G.depth,0,Q.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Q.width,Q.height,G.depth,st,R,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,it,Q.width,Q.height,G.depth,0,st,R,Q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ot&&at&&e.texStorage2D(i.TEXTURE_2D,Y,it,dt[0].width,dt[0].height);for(let q=0,ht=dt.length;q<ht;q++)Q=dt[q],M.format!==kn?st!==null?ot?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Q.width,Q.height,st,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,q,it,Q.width,Q.height,0,Q.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?ut&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Q.width,Q.height,st,R,Q.data):e.texImage2D(i.TEXTURE_2D,q,it,Q.width,Q.height,0,st,R,Q.data)}else if(M.isDataArrayTexture)if(ot){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,it,G.width,G.height,G.depth),ut)if(M.layerUpdates.size>0){let q=Qc(G.width,G.height,M.format,M.type);for(let ht of M.layerUpdates){let gt=G.data.subarray(ht*q/G.data.BYTES_PER_ELEMENT,(ht+1)*q/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,G.width,G.height,1,st,R,gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,st,R,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,G.width,G.height,G.depth,0,st,R,G.data);else if(M.isData3DTexture)ot?(at&&e.texStorage3D(i.TEXTURE_3D,Y,it,G.width,G.height,G.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,st,R,G.data)):e.texImage3D(i.TEXTURE_3D,0,it,G.width,G.height,G.depth,0,st,R,G.data);else if(M.isFramebufferTexture){if(at)if(ot)e.texStorage2D(i.TEXTURE_2D,Y,it,G.width,G.height);else{let q=G.width,ht=G.height;for(let gt=0;gt<Y;gt++)e.texImage2D(i.TEXTURE_2D,gt,it,q,ht,0,st,R,null),q>>=1,ht>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),G.parentNode!==q){q.appendChild(G),f.add(M),q.onpaint=ht=>{let gt=ht.changedElements;for(let vt of f)gt.includes(vt.image)&&(vt.needsUpdate=!0)},q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,G);else{let gt=i.RGBA,vt=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,vt,Mt,G)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ot&&at){let q=zt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Y,it,q.width,q.height)}for(let q=0,ht=dt.length;q<ht;q++)Q=dt[q],ot?ut&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,st,R,Q):e.texImage2D(i.TEXTURE_2D,q,it,st,R,Q);M.generateMipmaps=!1}else if(ot){if(at){let q=zt(G);e.texStorage2D(i.TEXTURE_2D,Y,it,q.width,q.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,R,G)}else e.texImage2D(i.TEXTURE_2D,0,it,st,R,G);P(M)&&M.mipmapsAutoUpdate===!0&&b(Tt),tt.__version=X.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Dt(L,M,ct){if(M.image.length!==6)return;let Tt=wt(L,M),yt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ct);let X=n.get(yt);if(yt.version!==X.__version||Tt===!0){e.activeTexture(i.TEXTURE0+ct);let tt=fe.getPrimaries(fe.workingColorSpace),V=M.colorSpace===vn?null:fe.getPrimaries(M.colorSpace),G=M.colorSpace===vn||tt===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let st=M.isCompressedTexture||M.image[0].isCompressedTexture,R=M.image[0]&&M.image[0].isDataTexture,it=[];for(let vt=0;vt<6;vt++)!st&&!R?it[vt]=_(M.image[vt],!0,s.maxCubemapSize):it[vt]=R?M.image[vt].image:M.image[vt],it[vt]=Ot(M,it[vt]);let Q=it[0],dt=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),at=S(M.internalFormat,dt,ot,M.normalized,M.colorSpace),ut=M.isVideoTexture!==!0,Y=X.__version===void 0||Tt===!0,q=yt.dataReady,ht=y(M,Q);Et(i.TEXTURE_CUBE_MAP,M);let gt;if(M.isDepthTexture){if(at=x(M.format===gi,M.type),Y)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,Q.width,Q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,at,Q.width,Q.height,0,dt,ot,null)}else if(st){ut&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,at,Q.width,Q.height);for(let vt=0;vt<6;vt++){gt=it[vt].mipmaps;for(let Mt=0;Mt<gt.length;Mt++){let Nt=gt[Mt];M.format!==kn?dt!==null?ut?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt,0,0,Nt.width,Nt.height,dt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt,at,Nt.width,Nt.height,0,Nt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt,0,0,Nt.width,Nt.height,dt,ot,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt,at,Nt.width,Nt.height,0,dt,ot,Nt.data)}}}else{if(gt=M.mipmaps,ut&&Y){gt.length>0&&ht++;let vt=zt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,at,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(R){ut?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it[vt].width,it[vt].height,dt,ot,it[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,at,it[vt].width,it[vt].height,0,dt,ot,it[vt].data);for(let Mt=0;Mt<gt.length;Mt++){let re=gt[Mt].image[vt].image;ut?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt+1,0,0,re.width,re.height,dt,ot,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt+1,at,re.width,re.height,0,dt,ot,re.data)}}else{ut?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,ot,it[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,at,dt,ot,it[vt]);for(let Mt=0;Mt<gt.length;Mt++){let Nt=gt[Mt];ut?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt+1,0,0,dt,ot,Nt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt+1,at,dt,ot,Nt.image[vt])}}}P(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),X.__version=yt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function kt(L,M,ct,Tt,yt,X){let tt=r.convert(ct.format,ct.colorSpace),V=r.convert(ct.type),G=S(ct.internalFormat,tt,V,ct.normalized,ct.colorSpace),st=n.get(M),R=n.get(ct);if(R.__renderTarget=M,!st.__hasExternalTextures){let it=Math.max(1,M.width>>X),Q=Math.max(1,M.height>>X);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,X,G,it,Q,M.depth,0,tt,V,null):e.texImage2D(yt,X,G,it,Q,0,tt,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),At(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,yt,R.__webglTexture,0,Kt(M)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,yt,R.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(L,M,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let Tt=M.depthTexture,yt=Tt&&Tt.isDepthTexture?Tt.type:null,X=x(M.stencilBuffer,yt),tt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),X,M.width,M.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,L)}else{let Tt=M.textures;for(let yt=0;yt<Tt.length;yt++){let X=Tt[yt],tt=r.convert(X.format,X.colorSpace),V=r.convert(X.type),G=S(X.internalFormat,tt,V,X.normalized,X.colorSpace);At(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),G,M.width,M.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),G,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,G,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(L,M,ct){let Tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(M.depthTexture);yt.__renderTarget=M;let X=Tt?M.depthTexture.image[0]:M.depthTexture.image;(!yt.__webglTexture||X.width!==M.width||X.height!==M.height)&&(X.width=M.width,X.height=M.height,M.depthTexture.needsUpdate=!0),Tt?rt(M.depthTexture,0):et(M.depthTexture,0);let tt=yt.__webglTexture,V=Kt(M),G=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,st=M.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===di)At(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,G,tt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,st,G,tt,0);else if(M.depthTexture.format===gi)At(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,G,tt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,st,G,tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(L){let M=n.get(L),ct=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Tt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Tt){let yt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Tt.removeEventListener("dispose",yt)};Tt.addEventListener("dispose",yt),M.__depthDisposeCallback=yt}M.__boundDepthTexture=Tt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(ct)for(let Tt=0;Tt<6;Tt++)Yt(M.__webglFramebuffer[Tt],L,Tt);else L.texture.mipmaps.length>0?Yt(M.__webglFramebuffer[0],L,0):Yt(M.__webglFramebuffer,L,0);else if(ct){M.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Tt]),M.__webglDepthbuffer[Tt]===void 0)M.__webglDepthbuffer[Tt]=i.createRenderbuffer(),ie(M.__webglDepthbuffer[Tt],L,!1);else{let yt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,X)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ie(M.__webglDepthbuffer,L,!1);else{let yt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(L,M,ct){let Tt=n.get(L);M!==void 0&&kt(Tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&qt(L)}function se(L){let M=L.texture,ct=n.get(L),Tt=n.get(M);L.addEventListener("dispose",U),H(L);let yt=L.textures,X=L.isWebGLCubeRenderTarget===!0,tt=yt.length>1;if(tt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=M.version,a.memory.textures++),X){ct.__webglFramebuffer=[];for(let V=0;V<6;V++)if(M.mipmaps.length>0){ct.__webglFramebuffer[V]=[];for(let G=0;G<M.mipmaps.length;G++)ct.__webglFramebuffer[V][G]=i.createFramebuffer()}else ct.__webglFramebuffer[V]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ct.__webglFramebuffer=[];for(let V=0;V<M.mipmaps.length;V++)ct.__webglFramebuffer[V]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(tt)for(let V=0,G=yt.length;V<G;V++){let st=n.get(yt[V]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&At(L)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let V=0;V<yt.length;V++){let G=yt[V];ct.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[V]);let st=r.convert(G.format,G.colorSpace),R=r.convert(G.type),it=S(G.internalFormat,st,R,G.normalized,G.colorSpace,L.isXRRenderTarget===!0),Q=Kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,it,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,ct.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(ct.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),Et(i.TEXTURE_CUBE_MAP,M);for(let V=0;V<6;V++)if(M.mipmaps.length>0)for(let G=0;G<M.mipmaps.length;G++)kt(ct.__webglFramebuffer[V][G],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,G);else kt(ct.__webglFramebuffer[V],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);P(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(tt){for(let V=0,G=yt.length;V<G;V++){let st=yt[V],R=n.get(st),it=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,R.__webglTexture),Et(it,st),kt(ct.__webglFramebuffer,L,st,i.COLOR_ATTACHMENT0+V,it,0),P(st)&&b(it)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Tt.__webglTexture),Et(V,M),M.mipmaps.length>0)for(let G=0;G<M.mipmaps.length;G++)kt(ct.__webglFramebuffer[G],L,M,i.COLOR_ATTACHMENT0,V,G);else kt(ct.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,V,0);P(M)?b(V):M.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&qt(L)}function j(L){let M=L.textures;for(let ct=0,Tt=M.length;ct<Tt;ct++){let yt=M[ct];if(P(yt)&&yt.mipmapsAutoUpdate===!0){let X=A(L),tt=n.get(yt).__webglTexture;e.bindTexture(X,tt),b(X),e.unbindTexture()}}}let le=[];function jt(L){if(L.samples>0){if(At(L)===!1){let M=L.textures,ct=L.width,Tt=L.height,yt=i.COLOR_BUFFER_BIT,X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(L),V=M.length>1;if(V)for(let st=0;st<M.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let st=0;st<M.length;st++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[st]);let R=n.get(M[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,ct,Tt,0,0,ct,Tt,yt,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+st),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&le.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let st=0;st<M.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,tt.__webglColorRenderbuffer[st]);let R=n.get(M[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function At(L){let M=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ee(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function Ot(L,M){let ct=L.colorSpace,Tt=L.format,yt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ct!==vr&&ct!==vn&&(fe.getTransfer(ct)===xe?(Tt!==kn||yt!==tn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",ct)),M}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=I,this.getTextureUnits=N,this.setTextureUnits=$,this.setTexture2D=et,this.setTexture2DArray=J,this.setTexture3D=lt,this.setTextureCube=rt,this.rebindTextures=Jt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=At,this.dispose=k}function nv(i,t){function e(n,s=vn){let r,a=fe.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===kn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===Jr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Go)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Kr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new lh,p={},_=e.getContextAttributes(),P=null,b=null,A=[],S=[],x=new Ct,y=null,H=null,C=new He;C.viewport=new ve;let F=new He;F.viewport=new ve;let U=[C,F],O=new Eo,E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let et=A[D];return et===void 0&&(et=new Bs,A[D]=et),et.getTargetRaySpace()},this.getControllerGrip=function(D){let et=A[D];return et===void 0&&(et=new Bs,A[D]=et),et.getGripSpace()},this.getHand=function(D){let et=A[D];return et===void 0&&(et=new Bs,A[D]=et),et.getHandSpace()};function W(D){let et=S.indexOf(D.inputSource);if(et===-1)return;let J=A[et];J!==void 0&&(J.update(D.inputSource,D.frame,c||a),J.dispatchEvent({type:D.type,data:D.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let D=0;D<A.length;D++){let et=S[D];et!==null&&(S[D]=null,A[D].disconnect(et))}E=null,k=null,m.reset();for(let D in p)delete p[D];if(t.setRenderTarget(P),d=null,u=null,f=null,s=null,b=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),H!==null){let D=H.camera;D.fov=H.fov,D.zoom=H.zoom,D.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,lt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=_.stencil?gi:di,lt=_.stencil?cs:gn);let pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Xe(u.textureWidth,u.textureHeight,{format:kn,type:tn,depthTexture:new Bn(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Xe(d.framebufferWidth,d.framebufferHeight,{format:kn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(D){for(let et=0;et<D.removed.length;et++){let J=D.removed[et],lt=S.indexOf(J);lt>=0&&(S[lt]=null,A[lt].disconnect(J))}for(let et=0;et<D.added.length;et++){let J=D.added[et],lt=S.indexOf(J);if(lt===-1){for(let pt=0;pt<A.length;pt++)if(pt>=S.length){S.push(J),lt=pt;break}else if(S[pt]===null){S[pt]=J,lt=pt;break}if(lt===-1)break}let rt=A[lt];rt&&rt.connect(J)}}function w(D,et){et===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(et.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let et=D.near,J=D.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(J=m.depthFar)),O.near=F.near=C.near=et,O.far=F.far=C.far=J,(E!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),E=O.near,k=O.far),O.layers.mask=D.layers.mask|6,C.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let lt=D.parent,rt=O.cameras;w(O,lt);for(let pt=0;pt<rt.length;pt++)w(rt[pt],lt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),H===null&&D.isPerspectiveCamera&&(H={camera:D,fov:D.fov,zoom:D.zoom}),I(D,O,lt)};function I(D,et,J){J===null?D.matrix.copy(et.matrixWorld):(D.matrix.copy(J.matrixWorld),D.matrix.invert(),D.matrix.multiply(et.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(et.projectionMatrix),D.projectionMatrixInverse.copy(et.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=$i*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(D){l=D,u!==null&&(u.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(D){return p[D]};let N=null;function $(D,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let J=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let lt=!1;J.length!==O.cameras.length&&(O.cameras.length=0,lt=!0);for(let St=0;St<J.length;St++){let Et=J[St],wt=null;if(d!==null)wt=d.getViewport(Et);else{let Lt=f.getViewSubImage(u,Et);wt=Lt.viewport,St===0&&(t.setRenderTargetTextures(b,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(b))}let bt=U[St];bt===void 0&&(bt=new He,bt.layers.enable(St),bt.viewport=new ve,U[St]=bt),bt.matrix.fromArray(Et.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Et.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(wt.x,wt.y,wt.width,wt.height),St===0&&(O.matrix.copy(bt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),lt===!0&&O.cameras.push(bt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let St=f.getDepthInformation(J[0]);St&&St.isValid&&St.texture&&m.init(St,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let St=0;St<J.length;St++){let Et=J[St].camera;if(Et){let wt=p[Et];wt||(wt=new Pr,p[Et]=wt);let bt=f.getCameraImage(Et);wt.sourceTexture=bt}}}}for(let J=0;J<A.length;J++){let lt=S[J],rt=A[J];lt!==null&&rt!==void 0&&rt.update(lt,et,c||a)}N&&N(D,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let K=new _d;K.setAnimationLoop($),this.setAnimationLoop=function(D){N=D},this.dispose=function(){}}},rv=new me,Rd=new ne;Rd.set(-1,0,0,0,1,0,0,0,1);function av(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,P,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,P):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),P=_.envMap,b=_.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(b)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=P*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={};function a(_,P){let b=P.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,P){let b=s[_.id];b===void 0&&(g(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let A=P.program;n.updateUBOMapping(_,A);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let P=i.createBuffer(),b=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(_){let P=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let S=0,x=b.length;S<x;S++){let y=b[S];if(Array.isArray(y))for(let H=0,C=y.length;H<C;H++)h(y[H],S,H,A);else h(y,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,P,b,A){if(u(_,P,b,A)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let H=0;H<x.length;H++){let C=x[H],F=v(C,!0);f(C,_.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,P,b){typeof _=="number"||typeof _=="boolean"?P[b]=_:_.isMatrix3?(P[b]=_.elements[0],P[b+1]=_.elements[1],P[b+2]=_.elements[2],P[b+3]=0,P[b+4]=_.elements[3],P[b+5]=_.elements[4],P[b+6]=_.elements[5],P[b+7]=0,P[b+8]=_.elements[6],P[b+9]=_.elements[7],P[b+10]=_.elements[8],P[b+11]=0):ArrayBuffer.isView(_)?P.set(_.subarray(0,P.length-b),b):_.toArray(P,b)}function u(_,P,b,A){let S=_.value,x=P+"_"+b;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let y=A[x],H=!1;for(let C=0;C<S.length;C++)d(S[C],y,C)===!0&&(H=!0);return H}return d(S,A,x)}function d(_,P,b){if(P[b]===void 0)return typeof _=="number"||typeof _=="boolean"?P[b]=_:ArrayBuffer.isView(_)?P[b]=_.slice():P[b]=_.clone(),!0;{let A=P[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return P[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let P=_.uniforms,b=0,A=16;for(let x=0,y=P.length;x<y;x++){let H=Array.isArray(P[x])?P[x]:[P[x]];for(let C=0,F=H.length;C<F;C++){let U=H[C],O=Array.isArray(U.value)?U.value:[U.value],E=Array.isArray(P[x])||Array.isArray(U.value),k=b;for(let z=0,B=O.length;z<B;z++){let w=O[z],I=v(w,E),N=b%A,$=N%I.boundary,K=N+$;b+=$,K!==0&&A-K<I.storage&&(b+=A-K),z===0&&(k=b),b+=I.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((b-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let S=b%A;return S>0&&(b+=A-S),_.__size=b,_.__cache={},this}function v(_,P){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),P===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let P=_.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function cv(){return $n===null&&($n=new to(lv,16,16,Bi,xn),$n.name="DFG_LUT",$n.minFilter=on,$n.magFilter=on,$n.wrapS=bn,$n.wrapT=bn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var vl=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([Fo,Uo,No]),p=new Set([tn,gn,Ys,cs,Lo,Do]),_=new Uint32Array(4),P=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,S=null,x=[],y=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,U=null,O=null,E=null,k=null;this._outputColorSpace=Fe;let W=0,z=0,B=null,w=-1,I=null,N=new ve,$=new ve,K=null,D=new te(0),et=0,J=e.width,lt=e.height,rt=1,pt=null,_t=null,St=new ve(0,0,J,lt),Et=new ve(0,0,J,lt),wt=!1,bt=new Di,Lt=new eo,Rt=!1,Dt=!1,kt=new me,ie=new Z,Yt=new ve,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function se(){return B===null?rt:1}let j=n;function le(T,nt){return e.getContext(T,nt)}let jt,Kt,At,ee,Ot,zt,L,M,ct,Tt,yt,X,tt,V,G,st,R,it,Q,dt,ot,at,ut;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),j===null){let nt="webgl2";if(j=le(nt,T),j===null)throw le(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(T){throw e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Qt("WebGLRenderer: "+T.message),T}function Y(){jt=new yg(j),jt.init(),ot=new nv(j,jt),Kt=new cg(j,jt,t,ot),At=new tv(j,jt),Kt.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),O=j.createFramebuffer(),E=j.createFramebuffer(),k=j.createFramebuffer(),ee=new bg(j),Ot=new kx,zt=new ev(j,jt,At,Ot,Kt,ot,ee),L=new _g(C),M=new Tp(j),at=new og(j,M),ct=new Mg(j,M,ee,at),Tt=new Tg(j,ct,M,at,ee),it=new wg(j,Kt,zt),G=new hg(Ot),yt=new zx(C,L,jt,Kt,at,G),X=new av(C,Ot),tt=new Gx,V=new Zx(jt),R=new ag(C,L,At,Tt,g,l),st=new Qx(C,Tt,Kt),ut=new ov(j,ee,Kt,At),Q=new lg(j,jt,ee),dt=new Sg(j,jt,ee),ee.programs=yt.programs,C.capabilities=Kt,C.extensions=jt,C.properties=Ot,C.renderLists=tt,C.shadowMap=st,C.state=At,C.info=ee}v!==tn&&(H=new Eg(v,e.width,e.height,o,s,r));let q=new ch(C,j);this.xr=q,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let T=jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(J,lt,!1))},this.getSize=function(T){return T.set(J,lt)},this.setSize=function(T,nt,xt=!0){if(q.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,lt=nt,e.width=Math.floor(T*rt),e.height=Math.floor(nt*rt),xt===!0&&(e.style.width=T+"px",e.style.height=nt+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,T,nt)},this.getDrawingBufferSize=function(T){return T.set(J*rt,lt*rt).floor()},this.setDrawingBufferSize=function(T,nt,xt){J=T,lt=nt,rt=xt,e.width=Math.floor(T*xt),e.height=Math.floor(nt*xt),this.setViewport(0,0,T,nt)},this.setEffects=function(T){if(v===tn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let nt=0;nt<T.length;nt++)if(T[nt].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,nt,xt,ft){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,nt,xt,ft),At.viewport(N.copy(St).multiplyScalar(se()).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,nt,xt,ft){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,nt,xt,ft),At.scissor($.copy(Et).multiplyScalar(se()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){At.setScissorTest(wt=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(T=!0,nt=!0,xt=!0){let ft=0;if(T){let mt=!1;if(B!==null){let It=B.texture.format;mt=m.has(It)}if(mt){let It=B.texture.type,Gt=p.has(It),Pt=R.getClearColor(),Ft=R.getClearAlpha(),Xt=Pt.r,ae=Pt.g,ue=Pt.b;Gt?(_[0]=Xt,_[1]=ae,_[2]=ue,_[3]=Ft,j.clearBufferuiv(j.COLOR,0,_)):(P[0]=Xt,P[1]=ae,P[2]=ue,P[3]=Ft,j.clearBufferiv(j.COLOR,0,P))}else ft|=j.COLOR_BUFFER_BIT}nt&&(ft|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(ft|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&j.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R.dispose(),tt.dispose(),V.dispose(),zt.dispose(),Ot.dispose(),L.dispose(),Tt.dispose(),ct.dispose(),at.dispose(),ut.dispose(),yt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ae),q.removeEventListener("sessionend",Mn),Ee.stop()};function ht(T){T.preventDefault(),yr("WebGLRenderer: Context Lost."),F=!0}function gt(){yr("WebGLRenderer: Context Restored."),F=!1;let T=ee.autoReset,nt=st.enabled,xt=st.autoUpdate,ft=st.needsUpdate,mt=st.type;Y(),ee.autoReset=T,st.enabled=nt,st.autoUpdate=xt,st.needsUpdate=ft,st.type=mt}function vt(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Mt(T){let nt=T.target;nt.removeEventListener("dispose",Mt),Nt(nt)}function Nt(T){re(T),Ot.remove(T)}function re(T){let nt=Ot.get(T).programs;nt!==void 0&&(nt.forEach(function(xt){yt.releaseProgram(xt)}),T.isShaderMaterial&&yt.releaseShaderCache(T))}this.renderBufferDirect=function(T,nt,xt,ft,mt,It){nt===null&&(nt=qt);let Gt=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Pt=ir(T,nt,xt,ft,mt);At.setMaterial(ft,Gt);let Ft=xt.index,Xt=1;if(ft.wireframe===!0){if(Ft=ct.getWireframeAttribute(xt),Ft===void 0)return;Xt=2}let ae=xt.drawRange,ue=xt.attributes.position,Ht=ae.start*Xt,de=(ae.start+ae.count)*Xt;It!==null&&(Ht=Math.max(Ht,It.start*Xt),de=Math.min(de,(It.start+It.count)*Xt)),Ft!==null?(Ht=Math.max(Ht,0),de=Math.min(de,Ft.count)):ue!=null&&(Ht=Math.max(Ht,0),de=Math.min(de,ue.count));let Le=de-Ht;if(Le<0||Le===1/0)return;at.setup(mt,ft,Pt,xt,Ft);let ye,_e=Q;if(Ft!==null&&(ye=M.get(Ft),_e=dt,_e.setIndex(ye)),mt.isMesh)ft.wireframe===!0?(At.setLineWidth(ft.wireframeLinewidth*se()),_e.setMode(j.LINES)):_e.setMode(j.TRIANGLES);else if(mt.isLine){let Je=ft.linewidth;Je===void 0&&(Je=1),At.setLineWidth(Je*se()),mt.isLineSegments?_e.setMode(j.LINES):mt.isLineLoop?_e.setMode(j.LINE_LOOP):_e.setMode(j.LINE_STRIP)}else mt.isPoints?_e.setMode(j.POINTS):mt.isSprite&&_e.setMode(j.TRIANGLES);if(mt.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))_e.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let Je=mt._multiDrawStarts,Wt=mt._multiDrawCounts,rn=mt._multiDrawCount,ge=Ft?M.get(Ft).bytesPerElement:1,Xi=Ot.get(ft).currentProgram.getUniforms();for(let Ke=0;Ke<rn;Ke++)Xi.setValue(j,"_gl_DrawID",Ke),_e.render(Je[Ke]/ge,Wt[Ke])}else if(mt.isInstancedMesh)_e.renderInstances(Ht,Le,mt.count);else if(xt.isInstancedBufferGeometry){let Je=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Wt=Math.min(xt.instanceCount,Je);_e.renderInstances(Ht,Le,Wt)}else _e.render(Ht,Le)};function Re(T,nt,xt,ft){U!==null&&T.isNodeMaterial&&U.setObject(ft,T),Rt===!0&&G.setState(T,xt,!1),T.transparent===!0&&T.side===Me&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,sn(T,nt,ft),T.side=Oi,T.needsUpdate=!0,sn(T,nt,ft),T.side=Me):sn(T,nt,ft)}this.compile=function(T,nt,xt=null){xt===null&&(xt=T),U!==null&&U.renderStart(T,nt,xt),S=V.get(xt),S.init(nt),y.push(S),xt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(nt.layers)&&(S.pushLight(mt),mt.castShadow&&S.pushShadow(mt))}),T!==xt&&T.traverseVisible(function(mt){mt.isLight&&mt.layers.test(nt.layers)&&(S.pushLight(mt),mt.castShadow&&S.pushShadow(mt))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Dt=this.localClippingEnabled,Rt=G.init(this.clippingPlanes,Dt),Rt===!0&&G.setGlobalState(this.clippingPlanes,nt),U!==null&&st.render(S.state.shadowsArray,xt,nt);let ft=new Set;return T.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let It=mt.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Pt=It[Gt];Re(Pt,xt,nt,mt),ft.add(Pt)}else Re(It,xt,nt,mt),ft.add(It)}),S=y.pop(),U!==null&&U.renderEnd(),ft},this.compileAsync=function(T,nt,xt=null){let ft=this.compile(T,nt,xt);return new Promise(mt=>{function It(){if(ft.forEach(function(Gt){let Ft=Ot.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&ft.delete(Gt)}),ft.size===0){mt(T);return}setTimeout(It,10)}jt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ie=null;function nn(T){Ie&&Ie(T)}function Ae(){Ee.stop()}function Mn(){Ee.start()}let Ee=new _d;Ee.setAnimationLoop(nn),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(T){Ie=T,q.setAnimationLoop(T),T===null?Ee.stop():Ee.start()},q.addEventListener("sessionstart",Ae),q.addEventListener("sessionend",Mn),this.render=function(T,nt){if(nt!==void 0&&nt.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(T,nt);let xt=q.enabled===!0&&q.isPresenting===!0,ft=H!==null&&(B===null||xt)&&H.begin(C,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(nt),nt=q.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,nt,B),S=V.get(T,y.length),S.init(nt),S.state.textureUnits=zt.getTextureUnits(),y.push(S),kt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?Lt.setFromArrayCamera(nt):bt.setFromProjectionMatrix(kt,wn,nt.reversedDepth),Dt=this.localClippingEnabled,Rt=G.init(this.clippingPlanes,Dt),A=tt.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let Gt=C.xr.getDepthSensingMesh();Gt!==null&&Ue(Gt,nt,-1/0,C.sortObjects)}Ue(T,nt,0,C.sortObjects),A.finish(),U!==null&&U.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(pt,_t),Jt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Jt&&R.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&G.beginShadows();let mt=S.state.shadowsArray;if(st.render(mt,T,nt),Rt===!0&&G.endShadows(),(ft&&H.hasRenderPass())===!1){let Gt=A.opaque,Pt=A.transmissive;if(S.setupLights(),nt.isArrayCamera){let Ft=nt.cameras;if(Pt.length>0)for(let Xt=0,ae=Ft.length;Xt<ae;Xt++){let ue=Ft[Xt];Hi(Gt,Pt,T,ue)}Jt&&R.render(T);for(let Xt=0,ae=Ft.length;Xt<ae;Xt++){let ue=Ft[Xt];Ti(A,T,ue,ue.viewport)}}else Pt.length>0&&Hi(Gt,Pt,T,nt),Jt&&R.render(T),Ti(A,T,nt)}B!==null&&z===0&&(zt.updateMultisampleRenderTarget(B),zt.updateRenderTargetMipmap(B)),ft&&H.end(C),T.isScene===!0&&T.onAfterRender(C,T,nt),at.resetDefaultState(),w=-1,I=null,y.pop(),y.length>0?(S=y[y.length-1],zt.setTextureUnits(S.state.textureUnits),Rt===!0&&G.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,U!==null&&U.renderEnd()};function Ue(T,nt,xt,ft){if(T.visible===!1)return;if(T.layers.test(nt.layers)){if(T.isGroup)xt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(nt);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Gt=nt.isArrayCamera?Lt:bt;if(!T.frustumCulled||T.intersectsFrustum(Gt)){ft&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let Pt=Tt.update(T),Ft=T.material;Ft.visible&&A.push(T,Pt,Ft,xt,Yt.z,null,nt)}}else if(T.isMesh||T.isLine||T.isPoints){let Gt=nt.isArrayCamera?Lt:bt;if(!T.frustumCulled||T.intersectsFrustum(Gt)){let Pt=Tt.update(T),Ft=T.material;if(ft&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Yt.copy(Pt.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(Ft)){let Xt=Pt.groups;for(let ae=0,ue=Xt.length;ae<ue;ae++){let Ht=Xt[ae],de=Ft[Ht.materialIndex];de&&de.visible&&A.push(T,Pt,de,xt,Yt.z,Ht,nt)}}else Ft.visible&&A.push(T,Pt,Ft,xt,Yt.z,null,nt)}}}let It=T.children;for(let Gt=0,Pt=It.length;Gt<Pt;Gt++)Ue(It[Gt],nt,xt,ft)}function Ti(T,nt,xt,ft){let{opaque:mt,transmissive:It,transparent:Gt}=T;S.setupLightsView(xt),Rt===!0&&G.setGlobalState(C.clippingPlanes,xt),ft&&At.viewport(N.copy(ft)),mt.length>0&&Gn(mt,nt,xt),It.length>0&&Gn(It,nt,xt),Gt.length>0&&Gn(Gt,nt,xt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Hi(T,nt,xt,ft){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ft.id]===void 0){let Ht=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ft.id]=new Xe(1,1,{generateMipmaps:!0,type:Ht?xn:tn,minFilter:mi,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let It=S.state.transmissionRenderTarget[ft.id],Gt=ft.viewport||N;It.setSize(Gt.z*C.transmissionResolutionScale,Gt.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),Ft=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(It),C.getClearColor(D),et=C.getClearAlpha(),et<1&&C.setClearColor(16777215,.5),C.clear(),Jt&&R.render(xt);let ae=C.toneMapping;C.toneMapping=Kn;let ue=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),S.setupLightsView(ft),Rt===!0&&G.setGlobalState(C.clippingPlanes,ft),Gn(T,xt,ft),zt.updateMultisampleRenderTarget(It),zt.updateRenderTargetMipmap(It),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let de=0,Le=nt.length;de<Le;de++){let ye=nt[de],{object:_e,geometry:Je,material:Wt,group:rn}=ye;if(Wt.side===Me&&_e.layers.test(ft.layers)){let ge=Wt.side;Wt.side=Ze,Wt.needsUpdate=!0,ni(_e,xt,ft,Je,Wt,rn),Wt.side=ge,Wt.needsUpdate=!0,Ht=!0}}Ht===!0&&(zt.updateMultisampleRenderTarget(It),zt.updateRenderTargetMipmap(It))}C.setRenderTarget(Pt,Ft,Xt),C.setClearColor(D,et),ue!==void 0&&(ft.viewport=ue),C.toneMapping=ae}function Gn(T,nt,xt){let ft=nt.isScene===!0?nt.overrideMaterial:null;for(let mt=0,It=T.length;mt<It;mt++){let Gt=T[mt],{object:Pt,geometry:Ft,group:Xt}=Gt,ae=Gt.material;ae.allowOverride===!0&&ft!==null&&(ae=ft),Pt.layers.test(xt.layers)&&ni(Pt,nt,xt,Ft,ae,Xt)}}function ni(T,nt,xt,ft,mt,It){U!==null&&mt.isNodeMaterial&&U.setObject(T,mt),T.onBeforeRender(C,nt,xt,ft,mt,It),T.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),mt.onBeforeRender(C,nt,xt,ft,T,It),mt.transparent===!0&&mt.side===Me&&mt.forceSinglePass===!1?(mt.side=Ze,mt.needsUpdate=!0,C.renderBufferDirect(xt,nt,ft,mt,T,It),mt.side=Oi,mt.needsUpdate=!0,C.renderBufferDirect(xt,nt,ft,mt,T,It),mt.side=Me):C.renderBufferDirect(xt,nt,ft,mt,T,It),T.onAfterRender(C,nt,xt,ft,mt,It)}function Hn(T){let nt=0;for(let xt of T)xt.texture!==null&&nt++;return nt}function sn(T,nt,xt){nt.isScene!==!0&&(nt=qt);let ft=Ot.get(T),mt=S.state.lights,It=S.state.shadowsArray,Gt=mt.state.version,Pt=yt.getParameters(T,mt.state,It,nt,xt,S.state.lightProbeGridArray),Ft=yt.getProgramCacheKey(Pt),Xt=ft.programs;ft.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?nt.environment:null,ft.fog=nt.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ft.envMap=L.get(T.envMap||ft.environment,ae),ft.envMapRotation=ft.environment!==null&&T.envMap===null?nt.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",Mt),Xt=new Map,ft.programs=Xt,ft.programVariants=new Map);let ue=Xt.get(Ft);if(ue!==void 0){if(ft.currentProgram===ue&&ft.lightsStateVersion===Gt)return Wi(T,Pt),ue}else Pt.uniforms=yt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,xt,Pt),T.onBeforeCompile(Pt,C),ue=yt.acquireProgram(Pt,Ft),Xt.set(Ft,ue),ft.uniforms=Pt.uniforms;let Ht=ft.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=G.uniform),Wi(T,Pt),ft.needsLights=Ol(T),ft.lightsStateVersion=Gt,ft.needsLights&&(Ht.ambientLightColor.value=mt.state.ambient,Ht.lightProbe.value=mt.state.probe,Ht.sunLights.value=mt.state.sun,Ht.sunLightShadows.value=mt.state.sunShadow,Ht.directionalLights.value=mt.state.directional,Ht.directionalLightShadows.value=mt.state.directionalShadow,Ht.spotLights.value=mt.state.spot,Ht.spotLightShadows.value=mt.state.spotShadow,Ht.rectAreaLights.value=mt.state.rectArea,Ht.ltc_1.value=mt.state.rectAreaLTC1,Ht.ltc_2.value=mt.state.rectAreaLTC2,Ht.pointLights.value=mt.state.point,Ht.pointLightShadows.value=mt.state.pointShadow,Ht.hemisphereLights.value=mt.state.hemi,Ht.sunShadowMatrix.value=mt.state.sunShadowMatrix,Ht.sunShadowCascade.value=mt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=mt.state.spotLightMatrix,Ht.spotLightMap.value=mt.state.spotLightMap,Ht.pointShadowMatrix.value=mt.state.pointShadowMatrix),ft.numLightProbeGrids=Hn(S.state.lightProbeGridArray),ft.currentProgram=ue,ft.uniformsList=null,ue}function nr(T,nt,xt,ft,mt){let It=Ot.get(T),Gt=It.currentProgram.id+","+ft+","+mt,Pt=It.programVariants.get(Gt);return Pt===void 0?(Pt=sn(T,nt,xt),It.programVariants.set(Gt,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=ft,It.toneMapping=mt),Pt}function ii(T){if(T.uniformsList===null){let nt=T.currentProgram.getUniforms();T.uniformsList=Zs.seqWithValue(nt.seq,T.uniforms)}return T.uniformsList}function Wi(T,nt){let xt=Ot.get(T);xt.outputColorSpace=nt.outputColorSpace,xt.batching=nt.batching,xt.batchingColor=nt.batchingColor,xt.instancing=nt.instancing,xt.instancingColor=nt.instancingColor,xt.instancingMorph=nt.instancingMorph,xt.skinning=nt.skinning,xt.morphTargets=nt.morphTargets,xt.morphNormals=nt.morphNormals,xt.morphColors=nt.morphColors,xt.morphTargetsCount=nt.morphTargetsCount,xt.numClippingPlanes=nt.numClippingPlanes,xt.numIntersection=nt.numClipIntersection,xt.vertexAlphas=nt.vertexAlphas,xt.vertexTangents=nt.vertexTangents,xt.toneMapping=nt.toneMapping}function ir(T,nt,xt,ft,mt){nt.isScene!==!0&&(nt=qt),zt.resetTextureUnits();let It=nt.fog,Gt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?nt.environment:null,Pt=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:fe.workingColorSpace,Ft=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,Xt=L.get(ft.envMap||Gt,Ft),ae=ft.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,ue=!!xt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Ht=!!xt.morphAttributes.position,de=!!xt.morphAttributes.normal,Le=!!xt.morphAttributes.color,ye=Kn;ft.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ye=C.toneMapping);let _e=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,Je=_e!==void 0?_e.length:0,Wt=Ot.get(ft),rn=S.state.lights;if(Rt===!0&&(Dt===!0||T!==I)){let be=T===I&&ft.id===w;G.setState(ft,T,be)}let ge=!1,Xi=!1;ft.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==rn.state.version||mt.isBatchedMesh&&Wt.batching===!1||!mt.isBatchedMesh&&Wt.batching===!0||mt.isBatchedMesh&&Wt.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&Wt.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&Wt.instancing===!1||!mt.isInstancedMesh&&Wt.instancing===!0||mt.isSkinnedMesh&&Wt.skinning===!1||!mt.isSkinnedMesh&&Wt.skinning===!0||mt.isInstancedMesh&&Wt.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&Wt.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&Wt.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&Wt.instancingMorph===!1&&mt.morphTexture!==null||Wt.envMap!==Xt||ft.fog===!0&&Wt.fog!==It||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==G.numPlanes||Wt.numIntersection!==G.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==ue||Wt.morphTargets!==Ht||Wt.morphNormals!==de||Wt.morphColors!==Le||Wt.morphTargetsCount!==Je||Wt.numLightProbeGrids!==Hn(S.state.lightProbeGridArray)?ge=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==ye)&&(Xi=!0):(ge=!0,Wt.__version=ft.version);let Ke=Wt.currentProgram;(ge===!0||Xi===!0)&&(Ke=Xi===!0?nr(ft,nt,mt,Pt,ye):sn(ft,nt,mt),U&&ft.isNodeMaterial&&U.onUpdateProgram(ft,Ke,Wt));let ua=!1,Ai=!1,qi=!1,pe=Ke.getUniforms(),Ge=Wt.uniforms;if(At.useProgram(Ke.program)&&(ua=!0,Ai=!0,qi=!0),ft.id!==w&&(w=ft.id,Ai=!0),ua||I!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(j,"projectionMatrix",T.projectionMatrix),pe.setValue(j,"viewMatrix",T.matrixWorldInverse);let ze=pe.map.cameraPosition;ze!==void 0&&ze.setValue(j,ie.setFromMatrixPosition(T.matrixWorld)),Kt.logarithmicDepthBuffer&&pe.setValue(j,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&pe.setValue(j,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Ai=!0,qi=!0)}if(Wt.needsLights&&(rn.state.sunShadowMap.length>0&&pe.setValue(j,"sunShadowMap",rn.state.sunShadowMap,zt),rn.state.directionalShadowMap.length>0&&pe.setValue(j,"directionalShadowMap",rn.state.directionalShadowMap,zt),rn.state.spotShadowMap.length>0&&pe.setValue(j,"spotShadowMap",rn.state.spotShadowMap,zt),rn.state.pointShadowMap.length>0&&pe.setValue(j,"pointShadowMap",rn.state.pointShadowMap,zt)),mt.isSkinnedMesh){pe.setOptional(j,mt,"bindMatrix"),pe.setOptional(j,mt,"bindMatrixInverse");let be=mt.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),pe.setValue(j,"boneTexture",be.boneTexture,zt))}mt.isBatchedMesh&&(pe.setOptional(j,mt,"batchingTexture"),pe.setValue(j,"batchingTexture",mt._matricesTexture,zt),pe.setOptional(j,mt,"batchingIdTexture"),pe.setValue(j,"batchingIdTexture",mt._indirectTexture,zt),pe.setOptional(j,mt,"batchingColorTexture"),mt._colorsTexture!==null&&pe.setValue(j,"batchingColorTexture",mt._colorsTexture,zt));let In=xt.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&it.update(mt,xt,Ke),(Ai||Wt.receiveShadow!==mt.receiveShadow)&&(Wt.receiveShadow=mt.receiveShadow,pe.setValue(j,"receiveShadow",mt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&nt.environment!==null&&(Ge.envMapIntensity.value=nt.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=cv()),Ai){if(pe.setValue(j,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&Fl(Ge,qi),It&&ft.fog===!0&&X.refreshFogUniforms(Ge,It),X.refreshMaterialUniforms(Ge,ft,rt,lt,S.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let be=b,ze=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(be.textures[ze]=si.texture,be.min[ze]=si.boundingBox.min,be.max[ze]=si.boundingBox.max,be.resolution[ze]=si.resolution,ze++);for(let si in be)be[si].length=ze;Ge.probesSH.value=be.textures,Ge.probesMin.value=be.min,Ge.probesMax.value=be.max,Ge.probesResolution.value=be.resolution}Zs.upload(j,ii(Wt),Ge,zt)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Zs.upload(j,ii(Wt),Ge,zt),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&pe.setValue(j,"center",mt.center),pe.setValue(j,"modelViewMatrix",mt.modelViewMatrix),pe.setValue(j,"normalMatrix",mt.normalMatrix),pe.setValue(j,"modelMatrix",mt.matrixWorld),ft.uniformsGroups!==void 0){let be=ft.uniformsGroups;for(let ze=0,si=be.length;ze<si;ze++){let Th=be[ze];ut.update(Th,Ke),ut.bind(Th,Ke)}}return Ke}function Fl(T,nt){T.ambientLightColor.needsUpdate=nt,T.lightProbe.needsUpdate=nt,T.sunLights.needsUpdate=nt,T.sunLightShadows.needsUpdate=nt,T.directionalLights.needsUpdate=nt,T.directionalLightShadows.needsUpdate=nt,T.pointLights.needsUpdate=nt,T.pointLightShadows.needsUpdate=nt,T.spotLights.needsUpdate=nt,T.spotLightShadows.needsUpdate=nt,T.rectAreaLights.needsUpdate=nt,T.hemisphereLights.needsUpdate=nt}function Ol(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,nt,xt){let ft=Ot.get(T);ft.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=nt,Ot.get(T.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:xt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,nt){let xt=Ot.get(T);xt.__webglFramebuffer=nt,xt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(T,nt=0,xt=0){B=T,W=nt,z=xt;let ft=null,mt=!1,It=!1;if(T){let Pt=Ot.get(T);if(Pt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(j.FRAMEBUFFER,Pt.__webglFramebuffer),N.copy(T.viewport),$.copy(T.scissor),K=T.scissorTest,At.viewport(N),At.scissor($),At.setScissorTest(K),w=-1;return}else if(Pt.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(Pt.__hasExternalTextures)zt.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&Ot.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let Xt=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[nt])?ft=Xt[nt][xt]:ft=Xt[nt],mt=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?ft=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?ft=Xt[xt]:ft=Xt,N.copy(T.viewport),$.copy(T.scissor),K=T.scissorTest}else N.copy(St).multiplyScalar(rt).floor(),$.copy(Et).multiplyScalar(rt).floor(),K=wt;if(xt!==0&&(ft=O),At.bindFramebuffer(j.FRAMEBUFFER,ft)&&At.drawBuffers(T,ft),At.viewport(N),At.scissor($),At.setScissorTest(K),mt){let Pt=Ot.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt.__webglTexture,xt)}else if(It){let Pt=nt;for(let Ft=0;Ft<T.textures.length;Ft++){let Xt=Ot.get(T.textures[Ft]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Ft,Xt.__webglTexture,xt,Pt)}}else if(T!==null&&xt!==0){let Pt=Ot.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Pt.__webglTexture,xt)}w=-1};function wh(T){let nt=Ot.get(T);return(nt.__readFormat!==T.format||nt.__readType!==T.type)&&(nt.__readFormat=T.format,nt.__readType=T.type,nt.__formatReadable=Kt.textureFormatReadable(T.format),nt.__typeReadable=Kt.textureTypeReadable(T.type)),nt}this.readRenderTargetPixels=function(T,nt,xt,ft,mt,It,Gt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){At.bindFramebuffer(j.FRAMEBUFFER,Ft);try{let Xt=T.textures[Pt],ae=Xt.format,ue=Xt.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Pt);let Ht=wh(Xt);if(Ht.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=T.width-ft&&xt>=0&&xt<=T.height-mt&&j.readPixels(nt,xt,ft,mt,ot.convert(ae),ot.convert(ue),It)}finally{let Xt=B!==null?Ot.get(B).__webglFramebuffer:null;At.bindFramebuffer(j.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,nt,xt,ft,mt,It,Gt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(nt>=0&&nt<=T.width-ft&&xt>=0&&xt<=T.height-mt){At.bindFramebuffer(j.FRAMEBUFFER,Ft);let Xt=T.textures[Pt],ae=Xt.format,ue=Xt.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Pt);let Ht=wh(Xt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,de),j.bufferData(j.PIXEL_PACK_BUFFER,It.byteLength,j.STREAM_READ),j.readPixels(nt,xt,ft,mt,ot.convert(ae),ot.convert(ue),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let Le=B!==null?Ot.get(B).__webglFramebuffer:null;At.bindFramebuffer(j.FRAMEBUFFER,Le);let ye=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Xu(j,ye,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,de),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,It),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(de),j.deleteSync(ye),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,nt=null,xt=0){let ft=Math.pow(2,-xt),mt=Math.floor(T.image.width*ft),It=Math.floor(T.image.height*ft),Gt=nt!==null?nt.x:0,Pt=nt!==null?nt.y:0;zt.setTexture2D(T,0),j.copyTexSubImage2D(j.TEXTURE_2D,xt,0,0,Gt,Pt,mt,It),At.unbindTexture()},this.copyTextureToTexture=function(T,nt,xt=null,ft=null,mt=0,It=0){let Gt,Pt,Ft,Xt,ae,ue,Ht,de,Le,ye=T.isCompressedTexture?T.mipmaps[It]:T.image;if(xt!==null)Gt=xt.max.x-xt.min.x,Pt=xt.max.y-xt.min.y,Ft=xt.isBox3?xt.max.z-xt.min.z:1,Xt=xt.min.x,ae=xt.min.y,ue=xt.isBox3?xt.min.z:0;else{let pe=Math.pow(2,-mt);Gt=Math.floor(ye.width*pe),Pt=Math.floor(ye.height*pe),T.isDataArrayTexture?Ft=ye.depth:T.isData3DTexture?Ft=Math.floor(ye.depth*pe):Ft=1,Xt=0,ae=0,ue=0}ft!==null?(Ht=ft.x,de=ft.y,Le=ft.z):(Ht=0,de=0,Le=0);let _e=ot.convert(nt.format),Je=ot.convert(nt.type),Wt;nt.isData3DTexture?(zt.setTexture3D(nt,0),Wt=j.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(zt.setTexture2DArray(nt,0),Wt=j.TEXTURE_2D_ARRAY):(zt.setTexture2D(nt,0),Wt=j.TEXTURE_2D),At.activeTexture(j.TEXTURE0),At.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,nt.flipY),At.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),At.pixelStorei(j.UNPACK_ALIGNMENT,nt.unpackAlignment);let rn=At.getParameter(j.UNPACK_ROW_LENGTH),ge=At.getParameter(j.UNPACK_IMAGE_HEIGHT),Xi=At.getParameter(j.UNPACK_SKIP_PIXELS),Ke=At.getParameter(j.UNPACK_SKIP_ROWS),ua=At.getParameter(j.UNPACK_SKIP_IMAGES);At.pixelStorei(j.UNPACK_ROW_LENGTH,ye.width),At.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ye.height),At.pixelStorei(j.UNPACK_SKIP_PIXELS,Xt),At.pixelStorei(j.UNPACK_SKIP_ROWS,ae),At.pixelStorei(j.UNPACK_SKIP_IMAGES,ue);let Ai=T.isDataArrayTexture||T.isData3DTexture,qi=nt.isDataArrayTexture||nt.isData3DTexture;if(T.isDepthTexture){let pe=Ot.get(T),Ge=Ot.get(nt),In=Ot.get(pe.__renderTarget),be=Ot.get(Ge.__renderTarget);At.bindFramebuffer(j.READ_FRAMEBUFFER,In.__webglFramebuffer),At.bindFramebuffer(j.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ze=0;ze<Ft;ze++)Ai&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,mt,ue+ze),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ot.get(nt).__webglTexture,It,Le+ze)),j.blitFramebuffer(Xt,ae,Xt+Gt,ae+Pt,Ht,de,Ht+Gt,de+Pt,j.DEPTH_BUFFER_BIT,j.NEAREST);At.bindFramebuffer(j.READ_FRAMEBUFFER,null),At.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(mt!==0||T.isRenderTargetTexture||Ot.has(T)){let pe=Ot.get(T),Ge=Ot.get(nt);At.bindFramebuffer(j.READ_FRAMEBUFFER,E),At.bindFramebuffer(j.DRAW_FRAMEBUFFER,k);for(let In=0;In<Ft;In++)Ai?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,pe.__webglTexture,mt,ue+In):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,pe.__webglTexture,mt),qi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ge.__webglTexture,It,Le+In):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ge.__webglTexture,It),mt!==0?j.blitFramebuffer(Xt,ae,Xt+Gt,ae+Pt,Ht,de,Ht+Gt,de+Pt,j.COLOR_BUFFER_BIT,j.NEAREST):qi?j.copyTexSubImage3D(Wt,It,Ht,de,Le+In,Xt,ae,Gt,Pt):j.copyTexSubImage2D(Wt,It,Ht,de,Xt,ae,Gt,Pt);At.bindFramebuffer(j.READ_FRAMEBUFFER,null),At.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?j.texSubImage3D(Wt,It,Ht,de,Le,Gt,Pt,Ft,_e,Je,ye.data):nt.isCompressedArrayTexture?j.compressedTexSubImage3D(Wt,It,Ht,de,Le,Gt,Pt,Ft,_e,ye.data):j.texSubImage3D(Wt,It,Ht,de,Le,Gt,Pt,Ft,_e,Je,ye):T.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,It,Ht,de,Gt,Pt,_e,Je,ye.data):T.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,It,Ht,de,ye.width,ye.height,_e,ye.data):j.texSubImage2D(j.TEXTURE_2D,It,Ht,de,Gt,Pt,_e,Je,ye);At.pixelStorei(j.UNPACK_ROW_LENGTH,rn),At.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ge),At.pixelStorei(j.UNPACK_SKIP_PIXELS,Xi),At.pixelStorei(j.UNPACK_SKIP_ROWS,Ke),At.pixelStorei(j.UNPACK_SKIP_IMAGES,ua),It===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&j.generateMipmap(Wt),At.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){W=0,z=0,B=null,At.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function Qn(i,[t,e,n],[s,r,a],o){return[i,t,e,n,Math.atan2(t-s,n-a),Math.atan2(r-e,Math.hypot(s-t,a-n)),o]}var us=[Qn("\u0414\u0432\u043E\u0440 \u0441 \u0442\u043E\u043F\u0447\u0430\u043D\u043E\u043C",[.06,1.26,4.29],[-.016,1.021,0],47),Qn("\u0427\u0430\u0439 \u0432 \u043F\u0438\u0430\u043B\u0430\u0445",[-.41,.907,2.85],[-1.013,.511,1.72],33),Qn("\u0421\u044E\u0437\u0430\u043D\u0435",[-.41,1.18,2.48],[-1.576,.92,.62],50),Qn("\u041F\u043E\u0434 \u043B\u043E\u0437\u043E\u0439",[.82,1.33,1.64],[1.16,1.13,-2.33],53),Qn("\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0442",[1.08,.67,2.21],[.74,.34,.81],39),Qn("\u0410\u0431\u0430\u0436\u0443\u0440",[-.054,1.55,2.57],[-.76,1.73,1.22],37),Qn("\u0423 \u0430\u0440\u044B\u043A\u0430",[1.6,.81,.32],[.56,.69,-3.68],48),Qn("\u0421\u0438\u043D\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",[1.74,1.23,-1.28],[4.57,1.3,-8.5],36),Qn("\u041D\u0430 \u0442\u043E\u043F\u0447\u0430\u043D\u0435",[-1.71,.97,2.47],[.74,1.08,.27],52),Qn("\u041B\u0443\u043D\u043D\u0430\u044F \u043D\u043E\u0447\u044C",[.29,1.1,3.04],[1.18,1.53,-1.3],43)],hh=us.map(i=>[...i.slice(1,6),Math.min(89,i[6]*1.65)]);hh[0]=[-.15,1.29,4.42,-.082,-.071,83];function Pd(i,t){let{sin:e,cos:n,PI:s}=Math,r=i.maps.lime,a=i.mat(14537403,{roughness:1,map:r,normalMap:i.maps.lime_n,normalScale:new Ct(.65,.65),roughnessMap:i.maps.lime_r,aoMap:i.maps.lime_r,aoMapIntensity:.72});a.customProgramCacheKey=()=>"whitewash-tatami",a.onBeforeCompile=l=>{l.uniforms.phaseLight={value:i.illumination},l.fragmentShader=`uniform vec2 phaseLight;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 pW=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 vec3 nW=inverseTransformDirection(normal,viewMatrix);
 vec3 pore=texture2D(roughnessMap,vMapUv).rgb;
 float mineral=texture2D(map,vMapUv).r+.135*(pore.b-.5);
 float chalk=.61+.73*mineral+.24*texture2D(map,vMapUv*2.39).r;
 chalk*=clamp(.61+.39*pore.r+.31*(pore.b-.5),.72,1.13);
 float lift=smoothstep(.04,1.58,pW.y);
 float west=smoothstep(2.99,3.19,pW.x)*smoothstep(-6.,-2.,pW.z);
 float pool=exp(-.49*pow(abs(pW.z+1.09),2.)-.63*pow(abs(pW.y-1.51),2.));
 float sideLit=west*pool*(.16+.84*lift)*max(.12,dot(nW,normalize(vec3(-.78,.53,-.42))));
 float crest=pow(max(0.,dot(nW,normalize(vec3(-.17,.82,.55)))),6.);
 float glow=exp(-abs(pW.x-3.85)*.41)*smoothstep(1.86,2.1,pW.y);
 vec3 blueWash=vec3(.029,.044,.094)*(.21+.79*lift)*(.74+.26*sin(pW.x*2.31+pW.y*1.9));
 outgoingLight=outgoingLight*.37+phaseLight.y*chalk*(blueWash+vec3(.29,.475,.5)*sideLit+vec3(.23,.58,.91)*(.59+.34*sin(pW.x*8.3)+.07*sin(33.*pW.x))*glow*crest);
 #include <opaque_fragment>`)};function o(l,c,h,f,u,d=!1,g=.34){let v=h-l,m=f-c,p=Math.hypot(v,m),_=-m/p,P=v/p,b=new ce,A=[],S=[],x=[],y=Math.ceil(p*19),H=[[0,-.17],[0,.16],[0,.51],[0,.95],[0,1.48],[0,u-.12],[.006,u-.067],[.027,u-.028],[.062,u-.006],[g*.49,u],[g-.045,u-.016],[g,u-.087],[g,-.17]],C=H.length;for(let F=0;F<=y;F++){let U=F/y,O=p*U,E=(.022*e(O*3.1+l)+.009*n(O*8.6+c)+.005*e(21*O)+.052*e(O*1.32+c))*(d?.33:1);for(let k=0;k<C;k++){let[W,z]=H[k];z+=E*Math.min(1,Math.max(0,z-.8)),W+=d?0:.013*e(O*4.4+z*7.4)+.007*n(O*11.9-z*3.2),A.push(l+v*U-_*W,z,c+m*U-P*W),S.push(O/2.1,(z+W)/2.1);let B=F*C+k;F&&k&&x.push(B-C-1,B-1,B,B-C-1,B,B-C)}}b.setAttribute("position",new Zt(A,3)),b.setAttribute("uv",new Zt(S,2)),b.setIndex(x),b.computeVertexNormals(),i.mesh(b,a,0,0,0,t)}o(-2.74,-8.34,3.81,-8.34,2.087),o(5.79,-8.34,8.2,-8.34,2.09),o(8.15,-8.37,3.2,-1.84,2.12),o(3.2,-1.85,3.2,3.39,2.15,!0),o(-2.56,1,-2.56,-8.46,2.08),t.userData.lintel||(t.userData.lintel=!0,i.box(4.8,2.039,-8.443,2.14,.161,.365,a,.056,t));for(let l of[3.79,5.81]){let c=i.box(l,1.04,-8.448,.314,2.341,.49,a,.112,t),h=c.geometry.attributes.position;for(let f=0;f<h.count;f++)h.setX(f,h.getX(f)+.016*e(h.getY(f)*3.1+l));c.geometry.computeVertexNormals()}}function Id(i,t=3.2){let{sin:e,cos:n,PI:s}=Math,r=812,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new We;i.scene.add(o);let l=i.mat(5784362,{roughness:.92}),c=[],h=[],f=[],u=[[0,-.24],[.24,-.54],[.28,-.48],[.54,-.54],[.55,-.41],[.76,-.35],[.66,-.28],[.72,-.15],[.41,-.078],[.72,-.04],[.69,.06],[.91,.23],[.81,.26],[.84,.39],[.68,.37],[.61,.53],[.37,.37],[.29,.34],[.39,.58],[.28,.6],[.26,.78],[.18,.74],[0,1.08]],d=[...u,...u.slice(1,-1).reverse().map(([U,O])=>[-U,O])],g=-1.75,v=2.9,m=2.143,p=document.createElement("canvas");p.width=1536,p.height=720;let _=p.getContext("2d");function P(U,O=0){_.beginPath();for(let[E,k,W]of U){let z=t-E;_.lineTo((W+.78*z-g)*p.width/(v-g),(1-(k-.84*z)/m)*p.height)}O?(_.lineWidth=O*680,_.stroke()):_.fill()}function b(U,O){let E=new An(U.map(W=>new Z(...W))),k=new ts(E,U.length===3?3:U.length,O,O<.003?3:5,!1);i.mesh(k,l,0,0,0,o).castShadow=!1,P(U,O)}function A(U,O,E){let[k,W,z]=U,B=O*(.29+a()*.84),w=(a()-.5)*1.6,I=new pn(B,w,.25+a()*.66,"XZY"),N=new Z(k-.045,W-.059,z+O*E*.57),$=new te([5011757,3432754,2644027,5798451,5799490][Math.floor(a()*5)]),K=c.length/3;function D(J,lt){c.push(J.x,J.y,J.z),h.push($.r*lt,$.g*lt,$.b*lt)}b([U,[k-.019,W-.017,z+O*E*.37],N.toArray()],.0023),D(N,1.43);let et=[];for(let J=0;J<d.length;J++){let[lt,rt]=d[J],pt=a()*.13-.065,_t=.26*Math.abs(lt)+.31*rt*rt+.077*e(9*lt+3*rt),St=new Z(_t,-rt,lt).multiplyScalar(E*(1+pt)).applyEuler(I).add(N);St.x=Math.min(t-.035,St.x),D(St,.8+.21*n(5*Math.atan2(lt,rt))+.1*a()),et.push(St.toArray()),f.push(K,K+J+1,K+1+(J+1)%d.length)}P(et)}function S(U,O,E,k,W,z){let B=w=>[t-W-.054*e(5*w+z),2.29-O*w+.028*e(10*w),U+E*w+.079*e(8*w+z)];b(Array.from({length:18},(w,I)=>B(I/17)),.0068);for(let w=0;w<k;w++){let I=(w+a()*.48)/k,N=w%2?1:-1;if(A(B(I),N,(.081+.068*a())*(1-.39*I*I)),w%4===2){let[$,K,D]=B(I);b(Array.from({length:22},(et,J)=>{let lt=J/21;return[$+.042*lt,K-.09*lt+.03*e(lt*12),D-N*(.13*Math.min(lt*2.35,1)+.022*(1-n(lt*12)))]}),.00155)}}}S(1.69,1.56,-.49,13,.29,1.3),S(1.24,1.11,.48,10,.21,2.1),S(1.29,.72,-.69,9,.35,1.9),S(2.4,.95,-.37,8,.23,.7),S(-1.36,.97,.36,9,.29,.45),S(-1.28,.58,.66,7,.21,2.4),S(-.29,.43,.72,8,.24,.8),S(.58,1.31,-.44,12,.31,.12),S(-.07,.86,.27,9,.24,2.4);let x=new ce;x.setAttribute("position",new Zt(c,3)),x.setAttribute("color",new Zt(h,3)),x.setIndex(f),x.computeVertexNormals();let y=i.mat(16777215,{vertexColors:!0,side:Me,roughness:.84,emissive:398857});i.mesh(x,y,0,0,0,o).castShadow=!1,i.combine(o);let H=i.paint(1536,720,(U,O,E)=>{for(let[W,z]of[[12,.61],[3,.83]])U.filter="blur("+W+"px)",U.globalAlpha=z,U.drawImage(p,0,0);U.filter="none",U.globalAlpha=1,U.globalCompositeOperation="destination-in";let k=U.createLinearGradient(0,0,O,0);for(let[W,z]of[[0,"transparent"],[.04,"black"],[.92,"black"],[1,"transparent"]])k.addColorStop(W,z);U.fillStyle=k,U.fillRect(0,0,O,E)});H.wrapS=H.wrapT=bn;let C=new ln({map:H,opacity:.84,transparent:!0,depthWrite:!1}),F=i.mesh(new qe(v-g,m),C,t-.007,m/2,(g+v)/2,o);F.rotation.y=-s/2,F.castShadow=F.receiveShadow=!1,o.name="\u0412\u0438\u043D\u043E\u0433\u0440\u0430\u0434 \u043D\u0430 \u0441\u0430\u0434\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u0435"}function Ld(i,t,e,n,s,r,a,o,l){let{mat:c,paint:h,rand:f,box:u,ball:d,cyl:g,thread:v,smudge:m,add:p,turned:_,ring:P,scene:b}=i,A=h(512,512,(O,E,k)=>{O.fillStyle="#b8af97",O.fillRect(0,0,E,k);for(let W=0;W<3200;W++){let z=f()*E,B=f()*k,w=f()**3*44+1;O.fillStyle=f()<.52?"rgba(152,94,58,.028)":"rgba(105,135,156,.032)",O.beginPath(),O.ellipse(z,B,w,.71*w,f()*3,0,Math.PI*2),O.fill()}for(let W=0;W<11e3;W++)O.fillStyle=f()<.4?"rgba(92,54,23,.18)":"rgba(245,231,201,.24)",O.fillRect(f()*E,f()*k,f()*2.2+.45,f()*1.14+.52)});for(let O of[n,s,l,...r]){let E=O.onBeforeCompile,k=O.customProgramCacheKey();O.customProgramCacheKey=()=>k+"-supa-clay",O.onBeforeCompile=function(W,z){E.call(this,W,z),W.uniforms.clayField={value:A},W.fragmentShader=`uniform sampler2D clayField;
`+W.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 cc=texture2D(clayField,vMapUv*1.35).rgb;diffuseColor.rgb*=clamp(vec3(1.)+1.35*(cc-vec3(.39,.34,.25)),.68,1.22);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.34*(cc.g-.355),.2,1.);`)}}let S=c(5520687),x=c(6440759),y=(O,E,k)=>d(O,E,k,.006,.006,.008,o,t);for(let O of[.22,2.1])for(let E of[.139,2.26])y(E,O,.143);for(let O of[.139,2.26]){for(let E of[-1,1]){let k=u(O+.169*E,2.19,.079,.063,.436,.089,a,.008,t);k.rotation.z=-E*.84}for(let E=0;E<6;E++)P(O,.92+E*.016,.062,.105,.006,x,t)}let H=c(6834745,{transparent:!0,opacity:.32,depthWrite:!1});for(let[O,E,k,W]of[[-.19,.677,.028,.24],[-.65,.674,.031,.13],[-.88,.521,.032,.124]]){let z=[];for(let B=0;B<13;B++)z.push([O-.078*B/12+f()*.025,E-B/12*W,k+f()*.001]);v(z,.0017,H,e)}for(let O of[3.7,5.9])m(t,O,.001,-8.22,.84,1.05,.74);let C=c(2697776);u(5.83,1.05,-15,6,2.24,1.7,C,0,t),u(5.83,2.13,-14.075,6.27,.108,.54,a,.02,t);let F=c(16764056,{emissive:16755803,emissiveIntensity:.225});for(let O of[4.67,6.97]){u(O,.897,-14.043,.92,.07,.238,a,.008,t),u(O,1.43,-14.13,.73,1.11,.07,a,.01,t);for(let E of[-.15,.15])for(let k of[-.21,.21])u(O+E,1.43+k,-14.076,.259,.387,.01,F,0,t)}let U=c(8411965);u(-1.682,1.018,.341,.046,.105,.126,U,.008,e),g(-1.645,1.029,.34,.027,.027,.039,i.ivory,e).rotation.z=Math.PI/2,v([[-1.679,1.065,.34],[-1.689,1.36,.34],[-1.686,1.86,.34],[-1.69,2.22,.34],[-1.67,2.447,.34]],.004,S,e)}var hv=`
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
`,uv=`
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
`,dv=`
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
`;function Dd(i,t){let e=i.normalMap?.name,n=e==="celadon_n"||e==="enamel_n",s=e==="tatami_n"?hv:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(e)?uv:null;if(!n&&!s)return;let r=i.onBeforeCompile,a=i.customProgramCacheKey()+"-detail-"+e;i.customProgramCacheKey=()=>a,i.userData.glaze=n,i.onBeforeCompile=function(o,l){r.call(this,o,l),n?(o.uniforms.roomLight={value:t},o.fragmentShader=`uniform vec2 roomLight;
`+o.fragmentShader.replace("#include <opaque_fragment>",dv+`
#include <opaque_fragment>`)):o.fragmentShader=o.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",s+`
#include <clearcoat_normal_fragment_begin>`)}}var ea=new Z;function En(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ea.copy(t),ea[n]=0,ea.normalize();let c=.5*a/(a+o),h=1-ea.angleTo(i)/l;return Math.sign(ea[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ml=class i extends cn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new Z,c=new Z,h=new Z(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new Z,m=.5/a;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[_+0]=En(v,c,"z","y",r,n),d[_+1]=1-En(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-En(v,c,"z","y",r,n),d[_+1]=1-En(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-En(v,c,"x","z",r,t),d[_+1]=En(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-En(v,c,"x","z",r,t),d[_+1]=1-En(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-En(v,c,"x","y",r,t),d[_+1]=1-En(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=En(v,c,"x","y",r,t),d[_+1]=1-En(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Nd=["loam","lime","urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function Ud(i,t){let e={},s=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(a=>[a+"_n",a+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",...Nd.flatMap(a=>[a,a+"_n",a+"_r"])],r=0;return await Promise.all(s.map(async(a,o,l)=>{let c=await i.loadAsync(t("room/"+a+".webp")),h=a.split("_")[0];c.name=a,c.anisotropy=6,c.wrapS=c.wrapT=Nd.includes(h)||a==="weft"?Xn:ui,c.colorSpace=/_([nr])$/.test(a)||a==="weft"?vn:Fe,a==="weft"&&c.repeat.set(.5,.5),e[a]=c,window.roomProgress(Math.round(19+57*++r/l.length))})),e}function ki(i,t,e,n){return{map:i[t],normalMap:i[t+"_n"],normalScale:new Ct(e,e),roughnessMap:i[t+"_r"],roughness:n,...["kuri","straight","sugi","tsuchi"].includes(t)?{aoMap:i[t+"_r"],aoMapIntensity:.74}:{}}}function uh(i,t,e,n,s,r,a=!1,o=0,l=0){let c=i.geometry.attributes.uv,h=["sugi","hinoki","kuri"].includes(i.material.map?.name);for(let f=0;f<c.count;f++){let u=Math.floor(3*f/c.count),d=c.getX(f)*(u===0?n:t),g=c.getY(f)*(u===1?n:e),v=a&&u!==1||h&&u===1&&n>t;c.setXY(f,o+(v?g:d)/s,l+(v?d:g)/r)}return i}async function Fd(i,t,e,n){let s=Math.PI,r=Ne.clamp,a={value:0};i.shadowMap.enabled=!0,i.shadowMap.type=ss,i.toneMapping=Hr,i.toneMappingExposure=.96,t.background=new te(1057602);let o=213,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=new Ct(1,1);function h(z,B={}){let w=new pi({color:z,roughness:.73,...B});return B.normalMap?.wrapS===ui&&(w.onBeforeCompile=I=>{let N=oe.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");I.fragmentShader=I.fragmentShader.replace("#include <normal_fragment_maps>",N)}),Dd(w,c),w}let f="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",u=0;function d(z,B,w,I,N=t){return z.position.set(B,w,I),z.name=f+"_"+ ++u,N.add(z),z}function g(z,B,w,I,N,$){let K=d(new Ce(z,B),w,I,N,$);return K.castShadow=K.receiveShadow=!0,K}let v=(z,B,w,I,N,$,K,D=0,et)=>g(D?new Ml(I,N,$,2,D):new cn(I,N,$),K,z,B,w,et),m=(z,B,w,I,N,$,K,D)=>g(new Ir(I,N,$,24),K,z,B,w,D),p=(z,B,w,I,N,$,K,D)=>{let et=g(new Ur(1,16,10),K,z,B,w,D);return et.scale.set(I,N,$),et},_=(z,B,w,I,N,$,K)=>{let D=g(new Fr(I,N,8,56),$,z,B,w,K);return D.rotation.x=s/2,D};function P(z,B,w,I,N){let $=new Z(...z),K=new Z(...B),D=K.clone().sub($),et=m(...$.lerp(K,.5).toArray(),w,w,D.length(),I,N);return et.quaternion.setFromUnitVectors(new Z(0,1,0),D.normalize()),et}function b(z,B,w){let I=document.createElement("canvas");I.width=z,I.height=B,w(I.getContext("2d"),z,B);let N=new fi(I);return N.colorSpace=Fe,N.anisotropy=8,N.wrapS=N.wrapT=ui,N}let A=new es,S=await Ud(A,n),x=h(16775406,ki(S,"enamel",.084,.58)),y=h(16774365,{...ki(S,"brass",.11,.436),metalness:.54}),H=h(11974847,ki(S,"bakelite",.091,.57)),C=h(16776436,ki(S,"enamel",.079,.49)),F=h(16775666,ki(S,"plafond",.049,1.15));function U(z,B,w,I,N,$,K=48){if(B.userData.glaze){K=96;for(let et=0;et<2;et++){let J=[z[0]];for(let lt=1;lt<z.length;lt++){let[rt,pt]=z[lt-1],[_t,St]=z[lt];for(let Et of[.18,.82])J.push([rt+(_t-rt)*Et,pt+(St-pt)*Et])}J.push(z.at(-1)),z=J}}let D=new Nr(z.map(([et,J])=>new Ct(et,J)),K);return g(D,B,w,I,N,$)}function O(z,B,w,I,N=!1){let $=new An(z.map(K=>new Z(...K)),N);return g(new ts($,Math.max(28,z.length*2),B,6,N),w,0,0,0,I)}let E=b(256,256,z=>{let B=z.createRadialGradient(128,128,0,128,128,128);B.addColorStop(0,"#000e"),B.addColorStop(1,"#0000"),z.fillStyle=B,z.fillRect(0,0,256,256)});function k(z,B,w,I,N,$,K=.78,D=0){let et=g(new qe(N,$),new ln({map:E,transparent:!0,opacity:K,depthWrite:!1}),B,w,I,z);return et.rotation.set(-s/2,D,0,"YXZ"),et.castShadow=et.receiveShadow=!1,et.renderOrder=1,et}function W(z){let B=new Map;for(let w of z.children){if(!w.isMesh||!w.geometry.attributes.uv||w.material.transparent||w.material.vertexColors)continue;let I=w.material.uuid+"_"+w.castShadow+"_"+w.receiveShadow;B.has(I)||B.set(I,[]),B.get(I).push(w)}for(let w of B.values()){if(w.length<3)continue;let I=w.reduce((J,lt)=>J+lt.geometry.attributes.position.count,0),N=new ce,$=[];for(let[J,lt]of[["position",3],["normal",3],["uv",2]])N.setAttribute(J,new Pe(new Float32Array(I*lt),lt));let K=0;for(let J of w){J.updateMatrix();let lt=J.geometry;lt.applyMatrix4(J.matrix);for(let _t in N.attributes)N.attributes[_t].array.set(lt.attributes[_t].array,K*N.attributes[_t].itemSize);let rt=lt.attributes.position.count,pt=lt.index?.array;for(let _t=0;_t<(pt?.length||rt);_t++)$.push(K+(pt?pt[_t]:_t));K+=rt,J.removeFromParent(),lt.dispose()}N.setIndex($);let D=w[0],et=new Ce(N,D.material);et.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+D.name,et.castShadow=D.castShadow,et.receiveShadow=D.receiveShadow,z.add(et)}}return{illumination:c,scene:t,maps:S,rand:l,paint:b,mat:h,add:d,box:v,mesh:g,cyl:m,ring:_,ball:p,rod:P,thread:O,turned:U,ambient:E,smudge:k,combine:W,ivory:x,brass:y,black:H,porcelain:C,ceiling:F}}var Te=new Fn,Sl=new Z,Od=new Ct,Bd=new Ct,zd=new Ct,bl=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,s=t?t.count/3:e.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,f=3*l+1,u=3*l+2;t&&(h=t.getX(h),f=t.getX(f),u=t.getX(u)),n&&(c=n.getX(h)+n.getX(f)+n.getX(u)),Te.a.fromBufferAttribute(e,h),Te.b.fromBufferAttribute(e,f),Te.c.fromBufferAttribute(e,u),c*=Te.getArea(),r[l]=c}let a=new Float32Array(s),o=0;for(let l=0;l<s;l++)o+=r[l],a[l]=o;return this.distribution=a,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,s){let r=this._sampleFaceIndex();return this._sampleFace(r,t,e,n,s)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let e=this.distribution,n=0,s=e.length-1,r=-1;for(;n<=s;){let a=Math.ceil((n+s)/2);if(a===0||e[a-1]<=t&&e[a]>t){r=a;break}else t<e[a]?s=a-1:n=a+1}return r}_sampleFace(t,e,n,s,r){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let l=this.indexAttribute,c=t*3,h=t*3+1,f=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),f=l.getX(f)),Te.a.fromBufferAttribute(this.positionAttribute,c),Te.b.fromBufferAttribute(this.positionAttribute,h),Te.c.fromBufferAttribute(this.positionAttribute,f),e.set(0,0,0).addScaledVector(Te.a,a).addScaledVector(Te.b,o).addScaledVector(Te.c,1-(a+o)),n!==void 0&&(this.normalAttribute!==void 0?(Te.a.fromBufferAttribute(this.normalAttribute,c),Te.b.fromBufferAttribute(this.normalAttribute,h),Te.c.fromBufferAttribute(this.normalAttribute,f),n.set(0,0,0).addScaledVector(Te.a,a).addScaledVector(Te.b,o).addScaledVector(Te.c,1-(a+o)).normalize()):Te.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(Te.a.fromBufferAttribute(this.colorAttribute,c),Te.b.fromBufferAttribute(this.colorAttribute,h),Te.c.fromBufferAttribute(this.colorAttribute,f),Sl.set(0,0,0).addScaledVector(Te.a,a).addScaledVector(Te.b,o).addScaledVector(Te.c,1-(a+o)),s.r=Sl.x,s.g=Sl.y,s.b=Sl.z),r!==void 0&&this.uvAttribute!==void 0&&(Od.fromBufferAttribute(this.uvAttribute,c),Bd.fromBufferAttribute(this.uvAttribute,h),zd.fromBufferAttribute(this.uvAttribute,f),r.set(0,0).addScaledVector(Od,a).addScaledVector(Bd,o).addScaledVector(zd,1-(a+o))),this}};function kd(i,t,e){let n=i.getObjectByProperty("isMesh",!0),s={value:0},r={value:new Z().copy(t.position).normalize()},a={value:new Z().copy(e.position).normalize()},o=n.material;o.onBeforeCompile=S=>{Object.assign(S.uniforms,{mode:s,moon:r,sun:a}),S.fragmentShader=`uniform float mode;uniform vec3 moon,sun;
`+S.fragmentShader.replace("#include <opaque_fragment>",`
 if(mode>.5){
 vec3 smoothN=normalize(vNormal);
 vec3 vn=normalize(mix(smoothN,normal,.22));
 vec3 view=normalize(vViewPosition);
 float fuzz=pow(1.-clamp(dot(vn,view),0.,1.),2.5);
 float blue=smoothstep(-.26,.68,dot(vn,mat3(viewMatrix)*moon));
 float gold=smoothstep(.04,.87,dot(vn,mat3(viewMatrix)*sun));
 outgoingLight+=sqrt(diffuseColor.rgb)*fuzz*(vec3(.22,.62,1.04)*blue+vec3(.52,.28,.13)*gold);
 }
 #include <opaque_fragment>`)};let l=93121,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,h=new bl(n).setRandomGenerator(c).build(),f=[],u=[],d=[],g=[],v=[],m=new Z,p=new Z,_=new Z;for(let S=0;S<14900;S++){if(h.sample(m,p),m.y<.024&&m.x<.32||m.y>.709||m.y>.55&&m.z>.184)continue;let x=m.x>.32,y=m.y<.289&&!x;_.set((c()-.5)*.51,-1,x?.58:-.32+c()*.45),_.addScaledVector(p,-_.dot(p)).normalize().multiplyScalar(.74).addScaledVector(p,.84).normalize();let H=(.009+c()**2*.017)*(x?.86:y?.48:1);for(let[C,F]of[[-1,0],[1,0],[c()-.5,1]])f.push(...m.toArray()),u.push(...p.toArray()),d.push(..._.toArray()),g.push(H),v.push(C,F)}let P=new ce;for(let[S,x,y]of[["position",f,3],["normal",u,3],["direction",d,3],["len",g,1],["uv",v,2]])P.setAttribute(S,new Zt(x,y));let b=new Ye({transparent:!0,side:Me,depthWrite:!1,forceSinglePass:!0,uniforms:{moon:r,sun:a},vertexShader:`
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
 }`}),A=new Ce(P,b);return A.visible=!1,n.add(A),S=>{s.value=S,A.visible=S===2}}var Vd=`uniform vec4 pose,life,ears,lean;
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
`;async function Gd(){let[i,t]=await Promise.all([fetch(window.localAsset("cat.bin")).then(pt=>pt.arrayBuffer()),new es().loadAsync(window.localAsset("snow.webp"))]),e=Z,n=new We,s=new ce,r=!1,a=!1;n.name="\u0421\u043D\u0435\u0436\u043E\u043A";let o=r?.54:a?.51:.548,l=27805,c=new Float32Array(i,288444,l*3),h=new Int16Array(i,288444+l*16,l*3),f=new Float32Array(l*3),u=new e,d=new e,g=new e(0,1,0);for(let pt=0;pt<l;pt++){let _t=pt*3;u.fromArray(c,_t),d.fromArray(h,_t).normalize();let St=u.x+.088,Et=u.y-.294,wt=u.z-.376,bt=.49757*St-.86742*wt,Lt=.86742*St+.49757*wt,Rt=bt-(bt<0?-.034:.052),Dt=.99453*Et-.10443*Lt+.051-Math.sign(bt)*Rt*.36;f.set([Rt,Dt,Lt],_t);let kt=.10443*Lt-.99453*Et,ie=Ne.smoothstep(kt,.052,.127)*Ne.smoothstep(Lt,.013,.095),Yt=.01*ie;if(u.x-=.86742*Yt,u.z-=.49757*Yt,u.y+=.0065*ie,u.applyAxisAngle(g,-1.32).add(new e(.122,.395,.165)),d.applyAxisAngle(g,-1.32),r&&u.x>.31&&u.z>.293){let Jt=u.z-.293,se=Math.min(Jt/.119,Math.PI/2),j=.119+u.y-.055;u.y=.055-.119+Math.cos(se)*j-Math.max(0,Jt-.119*Math.PI/2),u.z=.293+Math.sin(se)*j,d.applyAxisAngle(new e(1,0,0),se)}if(a&&u.x>.34){let qt=Math.atan2(u.z-.245,u.x-.41),Jt=Ne.smoothstep(qt,-1.62,1.35),se=Ne.smoothstep(u.x,.34,.414),j=qt>0?1:se,le=.196+.019*Math.sin(qt),jt=.17+.025*Ne.smoothstep(qt,-1.38,-.16)+.014*Ne.smoothstep(qt,.24,1.05),Kt=qt+.18*Ne.smoothstep(qt,.42,1.84),At=Math.hypot(u.x-.41,u.z-.245)+le-jt,ee=j*Ne.smoothstep(qt,-1.86,-.68);u.x+=ee*(.41+At*Math.cos(Kt)-u.x),u.z+=ee*(.245+At*Math.sin(Kt)+.038*Jt-u.z),u.y-=j*(.046*Ne.smoothstep(qt,-.91,1.04)+.009*Math.exp(-4*(qt+.24)**2)),d.applyAxisAngle(g,-ee*(Kt-qt))}u.toArray(c,_t),d.multiplyScalar(32767).toArray(h,_t)}s.setIndex(new Pe(new Uint16Array(i,0,144222),1)),s.setAttribute("position",new Pe(c,3)),s.setAttribute("normal",new Pe(h,3,!0)),s.setAttribute("uv",new Pe(new Uint16Array(i,288444+l*12,l*2),2,!0)),s.setAttribute("eye",new Pe(f,3)),t.flipY=!1,t.colorSpace=Fe,t.anisotropy=4;let v=new pi({map:t,roughness:.82}),m=new Ce(s,v);m.scale.setScalar(o),m.castShadow=!0,m.receiveShadow=!0,n.add(m);let p={value:1},_={value:new ve},P={value:new ve},b={value:new ve},A={value:new ve},S={pose:_,life:P,ears:b,lamp:p,lean:A};kd(n,{position:new e(.82,.74,-1)},{position:new e(-1,1,.6)})(2);let y=m.children[0];Object.assign(y.material.uniforms,S),y.material.vertexShader=Vd+`
`+y.material.vertexShader.replace("vec3 N=normalize(normalMatrix*normal);","vec3 nn=normal;vec3 pp=animateCat(position,nn);vec3 N=normalize(normalMatrix*nn);").replace("vec4(position,1.)","vec4(pp,1.)").replace("vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*direction);","vec3 strand=direction;animateCat(position,strand);vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*strand);");let H=document.createElement("canvas");H.width=H.height=256;let C=H.getContext("2d");function F(pt,_t,St,Et,wt){C.save(),C.translate((pt+.48)*200,(_t+.64)*200),C.scale(St*200,Et*200);let bt=C.createRadialGradient(0,0,0,0,0,1);for(let Lt of[0,.38,.76,1])bt.addColorStop(Lt,"rgba(4,5,16,"+wt*Math.pow(1-Lt*Lt,3)+")");C.fillStyle=bt,C.fillRect(-1,-1,2,2),C.restore()}F(.03,.01,.46,.36,.78),F(-.256,.055,.101,.091,.87),F(-.19,.166,.11,.081,.87),F(.065,.015,.296,.26,.88);for(let[pt,_t]of[[.33,.048],[.445,.081],[.546,.122],[.599,.204],[.602,.282],[.568,.362],[.477,.411],[.39,.42]])(!r&&!a||_t<.24)&&F(pt,_t,.143,.096,.52);let U=new Ce(new qe(1.28,1.28),new ln({map:new fi(H),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));U.raycast=()=>{},U.rotation.x=-Math.PI/2,U.position.set(.16*o,.002,0),U.scale.setScalar(o),n.add(U);let O=v.onBeforeCompile;v.onBeforeCompile=(pt,_t)=>{O.call(v,pt,_t),Object.assign(pt.uniforms,S),pt.vertexShader=Vd+`
attribute vec3 eye;varying vec3 vEye;
`+pt.vertexShader.replace("#include <beginnormal_vertex>",`
 #include <beginnormal_vertex>
 vEye=eye;
 float eyelid=(1.-smoothstep(.018,.031,abs(eye.x)))*(1.-smoothstep(.011,.026,abs(eye.y)))*smoothstep(.052,.073,eye.z);
 vec3 q=position;
 q.y-=eyelid*ears.z*eye.y*.24;
 vec3 moved=animateCat(q,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=moved;"),pt.fragmentShader=`uniform vec4 ears;uniform float lamp;varying vec3 vEye;
`+pt.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float lidMask=(1.-smoothstep(.017,.026,abs(vEye.x)))*(1.-smoothstep(.009,.020,abs(vEye.y)))*smoothstep(.061,.079,vEye.z)*(1.-smoothstep(.098,.108,vEye.z));
 float lineY=vEye.y+.004-8.*vEye.x*vEye.x;
 float aa=clamp(fwidth(lineY)*.63,.0005,.003);
 float crease=(1.-smoothstep(.0012-aa,.0018+aa,abs(lineY)))*(1.-smoothstep(.012,.023,abs(vEye.x)));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.58,.55,.53),vec3(.037,.026,.032),crease),lidMask*smoothstep(.12,1.,ears.z));
 `).replace("if(mode>.5){","outgoingLight=outgoingLight*CATPOWER+diffuseColor.rgb*(vec3(.039,.061,.118)+vec3(.063,.037,.011)*lamp);if(mode>.5){").replace("CATPOWER",r?"0.31":"0.63").replace("*gold);","*gold*lamp);")};let E=0,k=20,W=0,z=0,B=0,w=1,I=0,N=0,$=(pt,_t,St)=>{let Et=Math.max(0,Math.min(1,(pt-_t)/(St-_t)));return Et*Et*Et*(10+Et*(6*Et-15))},K=(pt,_t,St,Et,wt)=>$(pt,_t,St)*(1-$(pt,Et,wt)),D=(pt,_t)=>K(pt,_t,_t+.135,_t+.16,_t+.44)-.19*K(pt,_t+.32,_t+.49,_t+.52,_t+.76);function et(pt,_t,St=0,Et=0,wt=!1,bt=1){p.value=bt,_t=Math.max(0,Math.min(.13,_t));let Lt=(st,R,it)=>st+(R-st)*-Math.expm1(-_t*it);z=Lt(z,wt?1:0,6),B=Lt(B,Math.min(1,Number(Et)||0),1.6),wt||(E+=_t),St>.83&&(W<.83||St>W+.003)&&(k>3.7&&(k=0,w*=-1),I=0),W=St,I+=_t,k+=_t,I<.22&&k>1.18&&k<2.1&&(k=1.18);let Rt=k,Dt=E%28,kt=1-z,ie=kt*(1-B),Yt=K(Dt,.91,2.24,3.8,5.62),qt=K(Dt,9.3,10.22,12.4,14.18),Jt=K(Dt,16.3,18.3,20,22.64),se=K(Dt,23.42,24.76,25.55,27.75),j=E%8.4,jt=(K(j,0,1.56,1.61,4.07)+.86*K(j,4.08,5.53,5.6,8.4)-.42)*kt*(1-.28*B),Kt=K(Rt,.04,.64,1.93,3.65),At=K(Rt,.26,1.12,1.46,2.74),ee=K(Rt,0,.24,.25,.62),Ot=K(Rt,1.38,1.94,2.1,3.2),zt=kt*(1-.35*B);N=Lt(N,Kt,7);let L=ie*(1-.96*Kt),M=w*zt,ct=(a?-.03:.014)+L*(-.063*Yt+.038*qt+.126*Jt-.04*se),Tt=-.075+L*(-.234*Yt+.285*qt-.074*Jt+.091*se),yt=L*(.032*Yt-.094*qt+.048*Jt);ct+=zt*(.048*ee-.161*Kt+.058*Ot)+.135*B-.012*jt,Tt+=M*(.157*At-.04*Ot),yt+=M*(.189*At+.05*Kt-.061*Ot),_.value.set(ct,Tt,yt,zt*(.01*Kt-.005*ee)-.015*B),A.value.set(-.024*L*Yt-.031*zt*Kt,.042*M*N,-.009*M*At,.015*zt*N);let X=Math.max(K(Dt,3.2,3.36,3.54,3.98),K(Dt,7.56,7.72,7.79,8.07),K(Dt,13,13.2,13.49,14.07),K(Dt,17.82,18.32,19.97,21.1),K(Dt,25.4,25.57,25.74,26.24)),tt=Math.max(X*ie,B,K(Rt,.055,.34,1.93,2.96));b.value.set(L*(.144*D(Dt,.56)+.1*D(Dt,15.2))+zt*(.113*D(Rt,.08)+.058*Kt),L*(.142*D(Dt,8.94)+.108*D(Dt,22.2))+zt*(.095*D(Rt,.35)+.051*Kt),.06+.94*tt,0);let V=L*(K(Dt,1.71,3.42,3.53,5.86)-.73*K(Dt,11.01,12.91,13.3,15.29)+.5*K(Dt,22.3,23.88,24.2,26.43)),G=zt*(K(Rt,.42,1.59,1.66,3.19)-.35*K(Rt,2.44,3.13,3.2,4.05));P.value.set(jt,(r||a?.03:.079)*(V+G),(.108*V+.203*G)*(r?.42:a?.56:1),.012*Math.abs(G)+.004*Math.abs(V))}et(0,0);let J=new Zn,lt=new e;function rt(pt,_t,St){for(let[Et,wt,bt,Lt]of[[-.26,.63,.17,.159],[-.148,.399,.036,.196],[.035,.373,.002,.164],[.13,.205,-.015,.212],[.458,.071,.15,.077]])if(J.center.set(Et,wt,bt).applyMatrix4(m.matrixWorld),J.radius=Lt*o*n.scale.x+Math.min(.046,10*_t*pt.origin.distanceTo(J.center)),pt.intersectSphere(J,lt)&&lt.distanceTo(pt.origin)<St)return lt.clone()}return{group:n,update:et,touch:rt}}var Hd=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,.1,1.18,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Wd(i,t,e,n,s,r,a){let o=!!i.extensions.has("EXT_color_buffer_float"),l=o?xn:tn,c=new Xe(1,1,{type:l,depthTexture:new Bn(1,1,gn)}),h=i.getContext(),f=D=>Array.from(h.getInternalformatParameter(h.RENDERBUFFER,D,h.SAMPLES)||[]),u=f(o?h.RGBA16F:h.RGBA8),d=f(h.DEPTH_COMPONENT24),g=matchMedia("(pointer:coarse)").matches;function v(D){let et=g?54e5:168e5;return(g?[4,2]:[4,2]).find(J=>D*J<=et&&u.includes(J)&&d.includes(J))||0}let m=()=>new Xe(1,1,{type:l,depthBuffer:!1}),p=Array.from({length:5},()=>[m(),m()]),_=new ji,P=new is(-1,1,1,-1,0,1),b=new Ce(new qe(2,2),new ln);b.frustumCulled=!1,_.add(b);let A=D=>({value:D}),S={wiped:A(a),useDrops:A(0),waterField:A(r?.map||s),paneMap:A(s),base:A(c.texture),depthMap:A(c.depthTexture),source:A(null),delta:A(new Ct),stepMode:A(0),time:A(0),gate:A(0),lamp:A(1),rain:A(0),strength:A(1),resolution:A(new Ct),inverseP:A(e.projectionMatrixInverse),world:A(e.matrixWorld),pet:A(0)};p.forEach(([D],et)=>S["b"+et]=A(D.texture));let x=D=>new Ye({depthTest:!1,depthWrite:!1,uniforms:S,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+D}),y=x(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),H=()=>new Xe(1,1,{type:l,depthBuffer:!1}),C=H(),F=H(),U=!1,O=0;Object.assign(S,{prev:A(null),prevVP:A(new me),invVP:A(new me),confidence:A(0),trees:A(null)});let E=x(`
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
 }`),k=x(`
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
c+=vec3(.058,.136,.168)*yard*strip*(1.-.63*rain)*(.68+.32*cos(S.z*1.7));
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
 }`.replace("varying_unused","")),W=new ce,z=[],B=[];for(let D=0;D<636;D++){let et=D<75,J=D>607;z.push(et?-.65+(n()-.5)*1.58:n()*5.6-2.8,n()*2.9,J?-n()*2.3-.24:et?.74+n()*1.64:n()*4.86+.04),B.push(n()*6.28,n(),J?1:0)}W.setAttribute("position",new Zt(z,3)),W.setAttribute("seed",new Zt(B,3));let w=new Er(W,new Ye({uniforms:S,depthWrite:!1,transparent:!0,blending:as,vertexShader:`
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
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));w.frustumCulled=!1,w.renderOrder=5,t.add(w);function I(D,et){b.material=D,i.setRenderTarget(et),i.render(_,P)}function N(D,et,J,lt=!1){S.source.value=D.texture,S.delta.value.set(J?1.12/et.width:0,J?0:1.12/et.height),S.stepMode.value=+lt,I(y,et)}let $=0,K=0;return function(et,J,lt,rt,pt,_t,St=0){let Et=i.domElement.width,wt=i.domElement.height;if((Et!==$||wt!==K)&&($=Et,K=wt,U=!1,C.setSize(Et,wt),F.setSize(Et,wt),c.samples=v(Et*wt),c.setSize(Et,wt),S.resolution.value.set(Et,wt),p.forEach((Lt,Rt)=>Lt.forEach(Dt=>Dt.setSize(Math.max(1,Et>>Rt+1),Math.max(1,wt>>Rt+1))))),S.useDrops.value=!_t&&pt>0&&r?.draw(et,lt)?1:0,S.gate.value=St,S.lamp.value=J,S.time.value=et,S.rain.value=lt,S.pet.value=rt,S.strength.value=pt,w.visible=!_t&&pt>0,_t||pt===0){U=!1,i.setRenderTarget(null),i.render(t,e);return}i.setRenderTarget(c),i.render(t,e),S.invVP.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),S.prev.value=C.texture,S.confidence.value=U&&et>O&&et-O<.115?Math.min(1,.044/(et-O)):0,I(E,F),S.trees.value=F.texture,S.prevVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),[C,F]=[F,C],O=et,U=!0;let bt=c;for(let[Lt,Rt]of p)N(bt,Rt,!0,bt===c),N(Rt,Lt,!1),bt=Lt;I(k,null)}}function fv(i){return()=>{let t=i=i+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Xd=.42;function pv({albedo:i,orm:t,height:e,n},s,r,a,o){let l=n/2,c=2*Xd;for(let h=0;h<l;h++)for(let f=h*n+l;f<(h+1)*n;f++)i[f*4+3]=0,e[f]=0;return function(f,u,d,g,v=!1,m=0){let p=Math.hypot(d,g);if(!p)return;let _=v?Math.max(.6/l,r*.018):p*(m?.5:s),P=v?.68:.78+.36*a(),b=H=>Math.floor((.5+H/c)*l),A=Math.max(1,b(f+Math.min(0,d)-_)),S=Math.min(l-2,b(f+Math.max(0,d)+_)),x=Math.max(o&&v?0:1,Math.floor((u-_)*l)),y=Math.min(l-2,Math.ceil((u+g+_)*l));for(let H=x;H<=y;H++){let C=(H+.5)/l-u;for(let F=A;F<=S;F++){let U=((F+.5)/l-.5)*c-f,O=(U*d+C*g)/(p*p),E=.5+(U*g-C*d)/(2*p*_);if(O<0||O>=1||E<0||E>=1||v&&o&&_*(1-.46*O)>.6/l&&Math.abs(E-.5)>.5-.23*O)continue;let k=(Math.floor(O*l)+(m>>1)*l)*n+Math.floor(E*l)+m%2*l,W=v?255:i[4*k+3];if(!W)continue;let z=H*n+l+F;for(let B=0;B<3;B++)i[4*z+B]=(v&&o?o[B]:i[4*k+B])*P,t[4*z+B]=v&&o?[230,190,0][B]:t[4*k+B];i[4*z+3]=W,e[z]=v?.04:e[k]*r}}}}function qd(i,t,e,n){let s=fv(i.seed+73129),r=!1,a=t.branchlet||t.spruce||t.pine,o=a?.42:Math.min(.65,(t.width??.36)*(r?1.55:1)),l=i.cardLeaves,c=Math.min(.36,(r||a?1.43:.93)/Math.sqrt(l))*(o<.18?1.12:1),h=[1,3,5].map(m=>parseInt(i.youngBark.slice(m,m+2),16)),f=pv(e,o,c,s,h),u=.98-c,d=(s()-.5)*.12,g=Math.min(10,Math.ceil((l-1)/(r?2:3))),v=[];f(0,0,d,u,!0);for(let m=0;m<g;m++){let p=m%2?1:-1,_=.1+.78*(m+s()*.5)/g,P=d*_,b=u*_,A=p*(.21-.13*_)*(.78+s()*.28)*(r||a?.75:1),S=Math.min(.18,(u-b)*.76);f(P,b,A,S,!0);let x=Math.ceil((l-1-m)/g);for(let y=0;y<x;y++){let H=(y+1)/x,C=p*((y%2?.06:.91)+.52*(s()-.5)),F=P+A*H,U=b+S*H,O=Math.min(c*(.78+s()*.3),.98-U,(Xd-Math.abs(F)-.01)/Math.hypot(Math.sin(C),o));v.push([F,U,O*Math.sin(C),O*Math.cos(C)])}}for(let[m,p,_,P]of v)f(m,p,_*.19,P*.19,!0);for(let m of v)f(...m);if(f(d,u,-d,c),n){let m=i.organ!=="native"?i.organDensity:i.season?.45*Math.max(i.season.flowerOpen,i.season.seedFrac):t.bloom??.14,p=i.organ==="native"?.7:Math.min(1,i.organSize*.7);for(let[_,P,b,A]of v)s()<m&&f(_,P,b*p,A*p,!1,2+(s()<.5?0:1))}}function Yd({low:i,shader:t,add:e,finish:n,texture:s}){let r=814225;function a(){return(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}let o=(B,w)=>B+(w-B)*a(),{sin:l,cos:c,sqrt:h,exp:f,PI:u}=Math,d=u*2,g=(B,w)=>[B[0]*w,B[1]*w,B[2]*w],v=t(`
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
   }`,{side:Me});function m(){let B=[],w=[],I=[],N=[];function $(J,lt,rt,pt,_t,St){return B.push(J,lt,rt),w.push(pt[0]*_t,pt[1]*_t,pt[2]*_t),I.push(St),I.length-1}function K(J,lt,rt){N.push(J,lt,rt)}function D(J,lt){N.push(J,J+1,lt,lt,J+1,lt+1)}function et(J){let lt=new ce;for(let[rt,pt,_t]of[["position",B,3],["pigment",w,3],["flex",I,1]])lt.setAttribute(rt,new Zt(pt,_t));lt.setIndex(N),lt.computeBoundingSphere(),lt.boundingSphere.radius+=.05,e(J,lt,v,1),B.length=w.length=I.length=N.length=0}return{v:$,face:K,strip:D,put:et}}let p=m(),_=m(),P=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function b(B,w,I,N,$,K,D,et,J,lt,rt){let pt=c(N),_t=l(N),St=o(-.63,.63),Et=p.v;function wt(bt,Lt,Rt){let Dt=K*(et*bt+.41*bt*(1-bt)+Lt*St*.46-.12*Math.abs(Lt));return Et(B+pt*K*bt-_t*D*Lt,w+Dt,I+_t*K*bt+pt*D*Lt,J,Rt,lt*(1+.14*bt))}if(rt){let bt=wt(.32,0,.91);for(let[Lt,Rt]of P)wt(Lt,Rt,.68+.48*Lt+.12*Rt+.11*$);for(let Lt=0;Lt<12;Lt++)p.face(bt,bt+Lt+1,bt+(Lt+1)%12+1)}else{let bt=wt(0,0,.54);wt(.43,-.62,.77),wt(.45,0,1.05),wt(.45,.62,.87),wt(1,0,1.17),p.face(bt,bt+1,bt+2),p.face(bt,bt+2,bt+3),p.face(bt+1,bt+4,bt+2),p.face(bt+2,bt+4,bt+3)}}let A=[],S=[],x=[],y=[],H=s(512,512,B=>{function w(N,$,K,D,et){let J=N+D*c(K),lt=$+D*l(K);if(B.beginPath(),B.moveTo(N,$),B.lineTo(J,lt),B.lineWidth=et*.81,B.strokeStyle="rgba(36,36,36,.87)",B.stroke(),et>0)for(let rt=-1;rt<=1;rt++){let pt=rt===0?1:o(.57,.98);w(N+(J-N)*pt,$+(lt-$)*pt,K+rt*o(.44,.9)+o(-.17,.17),D*o(.46,.79),et-1)}if(et<2)for(let rt=0;rt<12;rt++){let pt=d*a(),_t=o(3,24),St=J+c(pt)*_t,Et=lt+l(pt)*_t*.69,wt=Math.floor(o(119,193)*(.55+.47*(1-Et/512)));B.fillStyle="rgb("+wt+","+wt+","+wt+")",B.beginPath(),B.ellipse(St,Et,o(7,15),o(4.1,8.2),pt*.72,0,d),B.fill()}}for(let N=0;N<13;N++)w(256,338,o(-u-.32,.36),o(53,99),3);B.globalCompositeOperation="destination-in",B.translate(256,256),B.scale(1,.95);let I=B.createRadialGradient(0,0,172,0,0,249);I.addColorStop(0,"white"),I.addColorStop(.77,"rgba(255,255,255,.82)"),I.addColorStop(1,"#ffffff00"),B.fillStyle=I,B.fillRect(-256,-270,512,540)}),C=t(`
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
      float crown=texture2D(arbor,st,2.1).g;
      float sunPatch=.5+.5*sin(wp.x*4.+wp.y*6.+wp.z*3.);
      float fringe=smoothstep(.35,.76,st.y)*(.24+.76*sunPatch);
      vec3 leaf=c*(.43+.86*b.r+.47*crown)*(.92+.09*sin(wp.x*2.7+wp.y*2.3+wp.z))*vec3(.77,.83,.88);
      leaf+=vec3(.007,.028,.041)*fringe*(.29+crown)*smoothstep(.2,1.3,wp.y);gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),b.a*smoothstep(-.068,.135,wp.y));
      ${n}
    }`,{side:Me,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:H}}});C.forceSinglePass=!0;function F(B,w,I,N,$,K,D,et){let J=I<-8;!J&&w<1&&($*=.84,w-=.06,K=Math.min(K,.72)),J&&w<1.9&&(w-=.16,$*=.83);let rt=a()*d;for(let pt=0;pt<(J||i?2:3);pt++){let _t=pt===0?Math.atan2(et,N):rt+pt*2.39,St=c(_t),Et=l(_t),wt=pt===0?0:o(.07,.21),bt=pt===0?1.18:o(.67,.97),Lt=B+wt*Et*N,Rt=w+o(-.075,.134)*$,Dt=I-wt*St*K,kt=o(-.27,.27);for(let ie=0;ie<=2;ie++)for(let Yt=0;Yt<=2;Yt++){let qt=A.length/3,Jt=(Yt-1)*.5*bt,se=(ie-1)*.5*bt,j=.34*(1-2.8*Jt*Jt-2.8*se*se);A.push(Lt+N*(Jt*St-Et*j),Rt+$*(se+kt*Jt+.105*j),Dt+K*(Jt*Et+St*j)),S.push(Yt*.5,ie*.5);let le=(.81+.42*se+.13*Jt)*(.71+pt*.114);x.push(D[0]*le,D[1]*le,D[2]*le),Yt&&ie&&y.push(qt-4,qt-3,qt,qt-4,qt,qt-1)}}}function U(){let B=new ce;for(let[w,I,N]of[["position",A,3],["pigment",x,3],["uv",S,2]])B.setAttribute(w,new Zt(I,N));B.setIndex(y),e("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",B,C,0),A.length=S.length=x.length=y.length=0}function O(B,w,I,N,$,K,D,et){let J=D===.026,lt=I<-8,rt=I>-4.7;B+=D*.45;let pt=N*.74+Math.abs(et)*.48,_t=.5+.5*l(B*3.8+I*2+w*4.3),St=(lt?.21:rt?1:.56)*(.81+.24*_t),Et=J?.91+_t*.09+.06*c(3*w+I*4):.97,wt=[K[0]*Et*.86,K[1]*Et,K[2]*Et*(.89+.14*_t)];if(J){let Rt=.72+.13*c(w*6.6+B*2.7+I*2.9)+.12*l(B*5.2-w*3.1+I*.44);wt[0]=.6*wt[0]+.4*Rt*.026,wt[1]=.54*wt[1]+.46*Rt*.11,wt[2]=.57*wt[2]+.43*Rt*.114}if(!J){let Rt=r;r=Math.abs(Math.floor(I*41235+B*71276+w*419))%4294967296,F(B,w,I,N,$,pt,wt,et),r=Rt;return}let bt=i?12:19,Lt=a()*d;for(let Rt=0;Rt<bt;Rt++){let Dt=Lt+2.39996*Rt+o(-.34,.34),kt=c(Dt),ie=l(Dt),Yt=o(.035,.321),qt=o(-.19,.25)-.51*(Yt-.19),Jt=Math.min(.103,N*o(.19,.331)),se=.74+.49*qt+.12*kt-.054*ie,j=o(.82,1.12),le=g(wt,Math.max(.4,se)*o(.94,1.13));le[2]*=j,le[0]*=1.99-j,b(B+kt*N*Yt,w+$*qt,I+ie*pt*Yt,Dt+o(-.67,.67),kt,Jt,Jt*o(.55,.78),o(-.71,.15),le,St,!i||Rt%3===0)}}function E(){U(),p.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function k(B,w,I,N,$,K,D,et,J,lt,rt,pt){let _t=c(N),St=l(N),Et=o(-.94,.94),wt=o(-.38,.38),bt=_.v,Lt;for(let Rt=0;Rt<=rt;Rt++){let Dt=Rt/rt,kt=K*(.36*Dt+.64*Dt*Dt),ie=$*Dt*(1+et*(1-Dt)),Yt=B+_t*kt,qt=I+St*kt,Jt=w+ie,se=N+Et*Dt+wt,j=D*(.69+.75*Dt)*(1-Dt*Dt),le=-l(se)*j,jt=c(se)*j,Kt=lt*(.23+.82*Dt+.16*l(u*Dt)),At=-pt*Dt*Dt;if(Rt===rt){let ee=bt(Yt,Jt,qt,J,Kt,At);_.face(Lt,Lt+1,ee)}else{let ee=bt(Yt-le,Jt,qt-jt,J,Kt*.86,At);bt(Yt+le,Jt+.29*j,qt+jt,J,Kt*1.12,At),Rt&&_.strip(Lt,ee),Lt=ee}}}function W(B){r=51610;for(let w=0;w<(i?805:1350);w++){let I=a()*d,N=o(1.035,1.96),{x:$,y:K,z:D}=B(I,N);if(D>-1.26||D<-6.94||$>4.95)continue;let et=D>-4.1&&$<2.1,J=.5+.5*l(2.61*$+2.17*D+.35*c(D*5.7)),lt=o(.126,.237)*(.81+.62*J),rt=a()*d,pt=.5+.5*c($*4.5-2*D),_t=g([.014+.012*pt,.088+.018*pt,.104-.027*pt],o(.59,1.09)),St=et?i?7:11:7,Et=o(.007,.015)*(i?1.22:1);for(let wt=0;wt<St;wt++){let bt=rt+2.4*wt+o(-.27,.27),Lt=(wt+1)/St,Rt=lt*(.21+Lt*.67),Dt=lt*(1.12-.57*Lt)*o(.8,1.24),kt=c(bt),ie=l(bt);k($+kt*.028,K-.033,D+ie*.028,bt,Dt,Rt,Et*o(.6,1.1),.15+Lt*1.67,_t,o(.72,1.14)*(.86+.14*kt),et?6:4,2.1*Dt)}}_.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function z(B){if(B.z<-6.8)return;let w=_.v;for(let I=0;I<(i?5:8);I++){let N=I*2.39996+B.x,$=c(N),K=l(N),D=o(.27,.48),et=g([.029,.11,.08],o(.54,.97)),J=i?7:10,lt;for(let rt=0;rt<=J;rt++){let pt=rt/J,_t=D*pt,St=D*(.51*l(2.71*pt)+.11*pt),Et=B.x+$*_t,wt=B.z+K*_t,bt=B.y+St-.013,Lt=.0037*(1-pt*.77),Rt=-.54*pt*pt,Dt=.36+.64*l(pt*2.12),kt=w(Et-K*Lt,bt,wt+$*Lt,et,Dt,Rt);if(w(Et+K*Lt,bt,wt-$*Lt,et,Dt,Rt),rt&&_.strip(lt,kt),lt=kt,rt!==0)for(let ie of[-1,1]){let Yt=ie*D*(.047+.17*l(pt*u))*o(.83,1.1),qt=(.165-.061*pt)*D,Jt=Et+$*qt-K*Yt,se=wt+K*qt+$*Yt,j=bt+.039*D+.37*(1-pt)*qt,le=Dt*o(.87,1.14),jt=D*.044,Kt=kt;for(let At=1;At<=3;At++){let ee=At*.25,Ot=jt*l(ee*u)*(.78+.36*ee),zt=Et+(Jt-Et)*ee,L=bt+(j-bt)*ee+Ot*.68,M=wt+(se-wt)*ee,ct=w(zt-$*Ot,L,M-K*Ot,et,le*(.61+.28*ee),Rt);w(zt+$*Ot,L-Ot*.45,M+K*Ot,et,le*(.82+.26*ee),Rt),At===1?_.face(Kt,ct,ct+1):_.strip(Kt,ct),Kt=ct}_.face(Kt,Kt+1,w(Jt,j,se,et,le*.88,Rt))}}}}return{cluster:O,canopy:E,bank:W,fern:z}}function Zd(i){let t=i.maps,e=new We;e.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let n=Z,s=(...X)=>new n(...X),r=Math.PI,a=19770624,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=(X,tt)=>X+(tt-X)*o(),c=X=>X[Math.floor(o()*X.length)],h=matchMedia("(pointer:coarse)").matches,f=[],u=[],d=[];function g(X,tt,V,G=!1){let st=document.createElement("canvas");st.width=X,st.height=tt,V(st.getContext("2d"),X,tt);let R=new fi(st);return G&&(R.wrapS=R.wrapT=Xn),f.push(R),R}let v=g(256,256,(X,tt,V)=>{let G=X.createImageData(tt,V);for(let st=0;st<G.data.length;st+=4)G.data[st]=o()*256,G.data[st+1]=o()*256,G.data[st+2]=o()*256,G.data[st+3]=255;X.putImageData(G,0,0)},!0),m={value:0},p={value:0},_={value:0},P={t:m,rain:p,noiseTex:{value:v}},b=`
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
 `,A=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function S(X,tt,V={}){let G=new Ye({...V,uniforms:{...P,...V.uniforms},vertexShader:X,fragmentShader:b+tt});return d.push(G),G}function x(X,tt,V,G=0){let st=new Ce(tt,V);return st.name=X,st.renderOrder=G,st.receiveShadow=st.castShadow=!1,e.add(st),u.push(tt),st}let y=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,C={value:g(512,512,(X,tt,V)=>{let G=X.createImageData(tt,V),st=G.data,R=7429,it=Float32Array.from({length:65536},()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296-.5);function Q(dt,ot,at){dt*=at,ot*=at;let ut=Math.floor(dt),Y=Math.floor(ot),q=ut&at-1,ht=ut+1&at-1,gt=(Y&at-1)*256,vt=(Y+1&at-1)*256;return dt-=ut,ot-=Y,dt*=dt*(3-2*dt),ot*=ot*(3-2*ot),(it[gt+q]*(1-dt)+it[gt+ht]*dt)*(1-ot)+(it[vt+q]*(1-dt)+it[vt+ht]*dt)*ot}for(let dt=0;dt<V;dt++)for(let ot=0;ot<tt;ot++){let at=ot/tt,ut=dt/V,Y=4*(ot+dt*tt),q=Q(at,ut,8)*.051+Q(at,ut,32)*.013,ht=Q(ut,at,8)*.055+Q(ut,at,32)*.012;at+=q,ut+=ht;let gt=Q(at,ut,8)*.78+.49*Q(at,ut,16)+.28*Q(at,ut,32)+.17*Q(at,ut,64)+.095*Q(at,ut,128)+.055*Q(at,ut,256);st[Y]=st[Y+1]=st[Y+2]=128+208*gt,st[Y+3]=255}X.putImageData(G,0,0)},!0)},F=S(`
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
     ${A}
   }`,{side:Ze,depthWrite:!1,depthTest:!0,uniforms:{vapor:C}}),U=x("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new cn(2,2,2),F,98);U.position.y=-250,U.frustumCulled=!1,U.raycast=()=>{};let E=S(`
   attribute float kind; varying float surface;
   attribute vec3 tint; centroid varying vec3 vTint; centroid varying vec3 wp;
   uniform float t;
   void main(){
     wp=position;surface=kind;
     vTint=tint;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,`
   varying float surface;uniform sampler2D cedar,granite,rockR;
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
        vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));
        float ridge=texture2D(cedar,vec2(wp.y*.46,st.x*3.9+.047*knots)).g;
        c*=.39+.74*split+.41*knots+ridge*1.72;
        c+=vec3(.008,.025,.048)*pow(1.-abs(dot(nn,normalize(cameraPosition-wp))),2.)*(.44+split);
        c+=vec3(.008,.015,.013)*mossPatch*(1.-smoothstep(.2,1.8,wp.y));
       }else if(surface<1.5){
        vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
        vec3 wt=pow(abs(n),vec3(3.));wt/=max(.001,wt.x+wt.y+wt.z);
        vec3 salt=texture2D(granite,wp.zy*1.52).rgb*wt.x+
                  texture2D(granite,wp.xz*1.52).rgb*wt.y+
                  texture2D(granite,wp.xy*1.52).rgb*wt.z;
        c*=clamp(salt*vec3(2.42,2.42,2.83),vec3(.39),vec3(1.87));
        vec3 halfV=normalize(normalize(cameraPosition-wp)+normalize(vec3(-.2,.72,-.9)));
        vec3 pores=texture2D(rockR,(wp.xz+wp.y*vec2(.31,.77))*1.52).rgb;
        float slick=clamp(1.-pores.g+.28*rain+.19*(1.-smoothstep(-.05,.08,wp.y)),.06,.79);
        c*=.64+.36*pores.r+.21*(pores.b-.5);
        c+=vec3(.032,.068,.096)*pow(max(.0,dot(n,halfV)),8.+slick*29.)*(.41+slick*2.)*salt.g;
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
     ${A}
   }`,{side:Me,uniforms:{cedar:{value:t.sugi},granite:{value:t.andesite},rockR:{value:t.andesite_r}}});function k(X=0){let tt=[],V=[],G=[],st=[],R=[];function it(at,ut=[1,1,1],Y=0,q=0,ht=X){return tt.push(ht),V.push(at.x,at.y,at.z),G.push(...ut),st.push(Y,q),V.length/3-1}function Q(at,ut,Y){R.push(at,ut,Y)}function dt(at,ut,Y,q,ht,gt=ht){let vt=it(at,ht);it(ut,ht,1),it(Y,gt,1,1),it(q,gt,0,1),Q(vt,vt+1,vt+2),Q(vt,vt+2,vt+3)}function ot(at,ut,Y=1){let q=new ce;return q.setAttribute("position",new Zt(V,3)),q.setAttribute("tint",new Zt(G,3)),ut===E?q.setAttribute("kind",new Zt(tt,1)):q.setAttribute("uv",new Zt(st,2)),q.setIndex(R),x(at,q,ut,Y)}return{tri:Q,quad:dt,v:it,put:ot}}let W=(X,tt)=>X.map(V=>V*tt),z=k(),B=k(2),w=k(2),I=k(3);function N(X,tt,V,G,st,R=6){if(V>.038&&X.distanceTo(tt)>.28){let at=new An([0,.31,.64,1].map((ht,gt)=>{let vt=X.clone().lerp(tt,ht),Mt=gt===1||gt===2?Math.min(.064,V*.35):0;return vt.x+=Mt*Math.sin(X.x*12+gt*1.32+tt.z),vt.z+=Mt*Math.sin(X.z*11+gt*1.76),vt})),ut=8,Y=at.computeFrenetFrames(ut,!1),q=[];for(let ht=0;ht<=ut;ht++){let gt=[],vt=at.getPointAt(ht/ut);for(let Mt=0;Mt<14;Mt++){let Nt=Mt*2*r/14,re=Y.normals[ht].clone().multiplyScalar(Math.cos(Nt)).addScaledVector(Y.binormals[ht],Math.sin(Nt)),Re=(V+(G-V)*ht/ut)*(1+.058*Math.sin(5*Nt+ht*.36)+.24*Math.exp(-Math.max(0,vt.y)*5)),Ie=.61+Math.max(0,-re.z)*1.01+.36*Math.abs(re.x)+.16*Math.sin(Nt*4+ht*.44);gt.push(B.v(vt.clone().addScaledVector(at.getTangentAt(ht/ut),ht===0?-V*.38:ht===ut?G*.42:0).addScaledVector(re,Re),W(st,Ie),0,0,4))}if(q.push(gt),ht)for(let Mt=0;Mt<14;Mt++){let Nt=(Mt+1)%14,re=q[ht-1];B.tri(re[Mt],gt[Mt],gt[Nt]),B.tri(re[Mt],gt[Nt],re[Nt])}}for(let ht=0;ht<R;ht++)o();return}let it=new n().subVectors(tt,X).normalize(),Q=new n().crossVectors(it,Math.abs(it.z)>.94?s(1,0,0):s(0,0,1)).normalize(),dt=new n().crossVectors(it,Q),ot;for(let at=0;at<R;at++){let ut=Q.clone().multiplyScalar(Math.cos(2*r*at/R)).addScaledVector(dt,Math.sin(2*r*at/R)),Y=W(st,.67+Math.abs(ut.y)*.13+Math.max(0,-ut.z)*1.5+o()*.16),q=pt.clone().sub(X),ht=Math.max(0,ut.dot(q.normalize()))*Math.exp(-.76*pt.distanceToSquared(X));Y[0]+=ht*.136,Y[1]+=ht*.062,Y[2]+=ht*.021;let gt=B.v(X.clone().addScaledVector(ut,V),Y);B.v(tt.clone().addScaledVector(ut,G),Y),at||(ot=gt);let vt=at===R-1?ot:gt+2;B.tri(gt,vt,gt+1),B.tri(gt+1,vt,vt+1)}}let $=Yd({low:h,shader:S,add:x,finish:A,texture:g});function K(X,tt,V,G,st,R,it=0){let Q=l(-.63,.63)*G;$.cluster(X,tt,V,G,st,R,it,Q)}let D=[],et=[.018,.027,.039];function J(X,tt,V,G,st){a=Math.abs(Math.floor(tt*271353));let R=Math.sign(X),it=ut=>(X>3&&tt>-2&&(ut.x=Math.max(ut.x,3.19)),X<-4&&tt>0&&(ut.x=Math.min(ut.x,-3.96)),ut);function Q(ut,Y,q,ht,gt){let vt=s(Math.sin(Y),Math.cos(Y),l(-.34,.34)).normalize(),Mt=it(ut.clone().addScaledVector(vt,q));if(gt>1){let Nt=ut.clone().lerp(Mt,.52);Nt.x+=Math.cos(Mt.y*17.13)*q*.047,Nt.z-=Math.sin(Mt.x*11.37)*q*.067,N(ut,Nt,ht,ht*.79,et,6),N(Nt,Mt,ht*.79,ht*.66,et,6)}else N(ut,Mt,ht,ht*(gt?.66:.18),et,4);if(gt>0)for(let Nt=-1;Nt<=1;Nt++){let re=ut.clone().lerp(Mt,Nt===0?1:l(.63,.99));Q(re,Y*.74+l(-.35,.35)+Nt*l(.26,.86),q*l(.58,.8),ht*l(.49,.71),gt-1)}if(gt===0||gt===1){D.push([ut,Mt,gt,X===1]);let Nt=l(.44,1.51),re=W([.005,.046,.054],Nt),Re=l(.61,1.23)*V/6*(h?1.18:1);if(K(Mt.x,Mt.y+.08,Mt.z,Re*(X===1?1.02:1.23),Re*(X===1?.79:.99),re,o()*.12),X===-.55&&gt===0&&Mt.z>-2.88&&Mt.y>1.43&&Mt.y<3.12&&o()<.46&&_t++<14){let Ie=.041+.013*o();N(Mt,Mt.clone().add(s(0,-.116,0)),.0033,.0021,et,4),Lt(Mt.x,Mt.y-.132,Mt.z,Ie,Ie*1.05,Ie,[.21,.072,.018],!0)}}}let dt=s(X,-.4,tt),ot=s(X+st*.53,V*.35,tt+.09),at=dt.clone().lerp(ot,.68);at.x+=.052,at.z-=.12,N(dt,at,G,G*.84,et,9),N(at,ot,G*.84,G*.74,et,9);for(let ut=-1;ut<2;ut++){let Y=at.clone().lerp(ot,ut===0?1:l(.3,1));Q(Y,st*.38+ut*l(.31,.77),V*l(.19,.285),G*.59,h?2:3)}}let{sin:lt,cos:rt}=Math,pt=s(-1.07,2.1,1.3),_t=0;J(-.55,-2.6,2.85,.15,-.31),J(5.85,-1.89,4.23,.154,.22),J(1,-6.23,2.97,.086,-.24),J(6.87,-8.93,3.55,.14,.12);let St=S(y,`
 varying vec3 wp;varying vec2 st;
 uniform sampler2D gravel,loam,loamN,loamR,gravelN;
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
    vec2 groundUV=p*.593+vec2(.047,-.053)*(noise-.5);
  vec3 sand=texture2D(loam,groundUV).rgb;
  vec3 slope=texture2D(loamN,groundUV).xyz*2.-1.;
  vec3 soil=texture2D(loamR,groundUV).rgb;
  float rough=soil.g;
  vec3 stones=texture2D(gravelN,p*1.78).xyz*2.-1.;
  float packed=1.-smoothstep(.15,.83,s);
  float moisture=1.-smoothstep(.14,.37,ditch+.074*(dirt-.5));
  float gloss=clamp(rough*.78+.32-.13*packed-.25*moisture-.30*rain,.29,.97);
  vec2 tilt=slope.xy*.86+stones.xy*(.78-.31*packed);
  vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
  vec3 L=normalize(vec3(.32,.44,-.85)),V=normalize(cameraPosition-wp);
  float sparkle=pow(max(0.,dot(N,normalize(L+V))),mix(58.,8.,gloss));
  float porous=clamp(.65+sand.r*.77+clay.b*.36,.68,1.31);
  earth*=clamp(.42+.58*soil.r+.37*(soil.b-.5),.67,1.15);
  earth*=porous*(.67+.78*max(.03,dot(N,L)))*(.67+.65*noiseAt(p*5.4));
  earth*=mix(vec3(1.12,1.,.945),vec3(.74,.87,.96),moisture);
  earth+=vec3(.039,.099,.14)*sparkle*(1.-gloss)*(.41+moisture+rain)*(1.-edge*.91);
  earth*=1.-.26*exp(-abs(s-.68)*8.);

  if(ditch<.142){
   float ripple=noiseAt(vec2(p.x*19.,p.y*46.+.71*t))-.5;
   float light=.25+pow(.5+.5*cos(p.y*6.37+.6*t+5.*ripple),6.);
   earth=vec3(.006,.029,.06)+vec3(.015,.181,.35)*light*smoothstep(.01,.105,.142-ditch);
  }
  gl_FragColor=vec4(aerial(earth,wp)*(1.-rain*.18),1.);
  ${A}
 }`,{uniforms:{gravel:{value:t.andesite},loam:{value:t.loam},loamN:{value:t.loam_n},loamR:{value:t.loam_r},gravelN:{value:t.andesite_n}}}),Et=x("\u0421\u0430\u0434\u043E\u0432\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430",new qe(24,9.29),St);Et.rotation.x=-r/2,Et.position.set(1,-.068,-4.55);for(let[X,tt,V,G]of[[-.31,2.38,-2.14,1],[-.83,2.26,-2.34,-1],[-1.28,2.79,-2.53,-1]]){let st=s(X,tt,V),R=s(X+G*.37,tt+.026,V+.25),it=s(X+G*.61,tt-.109,V+.36);N(st,R,.024,.014,et),N(R,it,.013,.003,et),K(it.x,it.y+.137,it.z,.61,.41,[.011,.061,.063],.02);for(let Q=0;Q<(X<-1?1:2);Q++){let dt=it.clone().lerp(R,.52*Q),ot=l(.045,.054),at=dt.clone().add(s(.015*Q,-.056-.073*Q,.061));N(dt,at,.004,.002,et,4),Lt(at.x,at.y-.026,at.z,ot,ot*1.04,ot,[.244,.086,.016],!0)}}let wt=X=>1.1-.4353*X+.165*lt(X*1.46),bt=X=>.18-.297*X+.042*lt(2.1*X);function Lt(X,tt,V,G,st,R,it,Q=!1){let dt=Q?10:7,ot=Q?7:4,at=o()*6.28,ut;for(let Y=0;Y<=ot;Y++){let q=[],ht=r*(Y/ot-.5);for(let gt=0;gt<dt;gt++){let vt=r*2*gt/dt,Mt=rt(ht)*(Q?1:l(.82,1.12)),Nt=.59+.43*lt(ht)+.23*rt(vt-1.6)*Mt,re=W(it,Nt);Q&&(re[1]*=.87+.23*rt(vt),re[2]+=.012),q.push(z.v(s(X+G*Mt*lt(vt+at),tt+st*lt(ht),V+R*Mt*rt(vt+at)),re,0,0,Q?0:1)),Y&&gt&&(z.tri(ut[gt-1],ut[gt],q[gt]),z.tri(ut[gt-1],q[gt],q[gt-1]))}Y&&(z.tri(ut[dt-1],ut[0],q[0]),z.tri(ut[dt-1],q[0],q[dt-1])),ut=q}}for(let X of[-1,1])for(let tt=-.05;tt>-8.45;){let V=l(.073,.131);Lt(bt(tt)+X*(.14+V*.63),-.051,tt,V,V*.66,V*1.27,W([.038,.073,.105],l(.76,1.19))),tt-=V*2.14}for(let X=0;X<60;X++){let tt=l(-7.9,-.08),V=wt(tt)+c([-1,1])*l(.46,.79),G=l(.017,.046);Lt(V,-.063,tt,G,G*.5,G,[.052,.085,.107])}for(let X=0;X<90;X++){let tt=l(-8.2,-.18),V=o()>.51?wt(tt)+l(1.08,3.8):bt(tt)-l(.51,4),G=l(.37,1.14);K(V,-.08+G*.21,tt,G,G*.77,W([.008,.048,.045],l(.45,1.15)))}for(let X=0;X<17;X++){let tt=l(-5.4,-.17),V=o()>.52?wt(tt)+l(.76,1.2):bt(tt)-l(.34,.83);$.fern(s(V,-.062,tt))}$.bank((X,tt)=>{let V=-.06-6.92*(tt-1.035)/.925,G=X<3.14?wt(V)+.69+1.42*(X/3.14)**2:bt(V)-.26-1.86*((X-3.14)/3.14)**2;return s(G,-.054,V)});let Rt=a;a=31577;for(let[X,tt,V,G,st]of[[-2,-12,2,4.1,2.1],[.5,-13,2.15,3.8,1.66],[1.94,-10.65,2.51,2.3,1.6],[8.68,-11.8,2.26,3.18,2.22],[10.75,-14.7,2.12,3,1.35],[12.87,-10.9,2.53,3.77,2.76],[13.93,-4.7,3.17,4.1,3.4]])for(let R=0;R<10;R++){let it=R*2.4,Q=Math.sqrt(R/10),dt=Q*rt(it),ot=Q*lt(it);K(X+dt*G*.39,V+ot*st*.38,tt+l(-.51,.51),G*l(.43,.75),st*l(.47,.81),W([.005,.023,.05],.87+.28*ot))}let Dt=[[.98,-7.84,.77,1.93],[2.12,-7.77,1.03,1.31],[3.04,-7.72,.59,.79],[6.38,-7.72,.67,.87],[7.09,-7.66,1.05,1.17],[8.65,-7.11,.58,1.51],[10.6,-7.71,1.48,1.74],[3.45,-3.07,1.04,1.24],[2.96,-1.21,.77,1.14],[11.59,-2.16,1.13,1.05],[11.62,-.69,.55,.88],[5.3,-4.93,.64,1.03],[-1.85,-7.2,2.31,1.63],[-1.04,-7.45,1.64,1.63],[-.18,-7.65,1.21,1.7],[-1.75,-5.45,1.15,1.24],[-1.62,-3.85,.94,1.1],[6.76,-7.78,1.6,1.5]];for(let[X,tt,V,G]of Dt){let st=X>11;for(let R=0;R<11;R++){let it=l(-.43,.43),Q=l(-.18,.18),dt=V*(.89-.78*Math.abs(it))*l(.61,1.14),ot=X+(st?Q:it*G),at=tt+(st?it*G:Q);K(ot,dt*.41,at,G*l(.51,.91),dt*1.52,[.004,.032,.039]),K(ot,dt*.84,at,G*l(.23,.51),dt*.62,W([.008,.057,.063],l(.7,1.18)))}}for(let X=0;X<25;X++){let tt=1.57+X*.329,V=-12.04+.21*rt(X*1.76),G=.36+.23*(.5+.5*lt(X*1.24))+.17*rt(X*.53);K(tt,G*.48-.04,V,.59,G+.19,[.014,.055,.073])}a=Rt,$.canopy();let kt=k(),ie=g(128,256,(X,tt,V)=>{let G=X.createImageData(tt,V);for(let st=0;st<V;st++)for(let R=0;R<tt;R++){let it=R/tt,Q=1-st/V,dt=6.4*Q-1.11*it+.58*it*it,ot=Math.exp(-150*(dt-Math.floor(dt)-.5)**2)+Math.exp(-it*41),at=.53*lt(37*Q+4*lt(5*it))+.34*rt(22*it+13*Q)+.13*lt(785*it+48*Q),ut=(R+st*tt)*4;G.data.set([Math.min(255,132+41*at+46*ot),Math.min(241,151+24*at+38*ot+21*it),Math.min(255,123+65*ot+23*at),255],ut)}X.putImageData(G,0,0)}),Yt=S(`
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
    centroid varying vec2 st;uniform sampler2D cuticle;
    void main(){
      float f=abs(st.x);
      float vein=st.y*6.4-1.11*f+.58*f*f;
      float footprint=length(fwidth(st));
      float rib=(1.-smoothstep(.006,.036+footprint,f))*(1.-smoothstep(.028,.16,footprint));
      float thin=(1.-smoothstep(.011,.116,abs(fract(vein)-.5)))*(1.-smoothstep(.012,.063,footprint));
      float fleck=noiseAt(wp.xz*78.+wp.yy*63.)-.5;
      float shade=noiseAt(wp.xy*20.+wp.zz*15.)-.5;
      vec2 uvLeaf=vec2(f,st.y);
      vec3 wax=texture2D(cuticle,uvLeaf,.27).rgb;
      float micro=1.-smoothstep(.021,.107,footprint);
      float rough=clamp(mix(.71,wax.g,micro)-.15*rain,.37,.93);
      vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
      vec3 slopeX=dFdx(wp),slopeY=dFdy(wp);
      vec3 grad=cross(slopeY,N)*dFdx(wax.b)+cross(N,slopeX)*dFdy(wax.b);
      N=normalize(N-.00028*micro*grad/max(.0000001,length(cross(slopeX,slopeY))));
      vec3 L=normalize(vec3(.34,.71,-.79)),V=normalize(cameraPosition-wp);
      float rim=pow(1.-clamp(dot(N,V),0.,1.),2.);
      float light=.48+.68*abs(dot(N,L));
      float sheen=pow(max(0.,dot(N,normalize(L+V))),mix(43.,7.,rough));
      float fade=1.-smoothstep(.06,.32,footprint);
      vec3 c=pigment*(.97+fleck*.085*micro+shade*.26+.31*rib+.14*thin+.29*(wax.r-.5))*light;
      c+=vec3(.048,.128,.16)*(1.-rough)*(.73*sheen+.23*rim)*(.43+.57*fade);
      c+=vec3(.009,.021,.022)*smoothstep(.63,1.,f)*st.y;

      gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.18),.0);
      ${A}
    }`,{side:Me,uniforms:{cuticle:{value:ie}}});function qt(X,tt,V,G,st,R,it=!1){let Q=Math.sin(R*86.31),dt=Math.cos(R*21.43),ot=it?3:h||X.z<-3.4?7:11,at;for(let ut=0;ut<=ot;ut++){let Y=ut/ot,q=Math.sin(Y*r),ht=Math.pow(Math.max(0,q),.79)*G*(.324-.076*Y)*(ut%2?.97:1.015),gt=G*(.22*q-Y*(.124+.32*Q)),vt=X.clone().add(s(tt*Y*G,gt,V*Y*G)),Mt=.56+.57*Y+.11*q,Nt=kt.v(vt,W(st,Mt*1.14),0,Y);for(let re of[-1,1]){let Re=re*ht,Ie=vt.clone().add(s(-V*Re,ht*(.19+dt*re*.44),tt*Re));kt.v(Ie,W(st,Mt*(.89+re*dt*.21)),re,Y)}if(ut)for(let re of[1,2])kt.tri(Nt,Nt+re,at),kt.tri(Nt+re,at,at+re);at=Nt}}let Jt=k();function se(X,tt,V,G,st,R=null){let it=s(X,tt,V),Q=R||s(X+.055,-.068,V+.037),dt=Q.clone().lerp(it,.63);R?(dt.y+=.105,N(Q,dt,.012,.005,[.009,.046,.039]),N(dt,it,.005,.0027,[.009,.058,.044])):N(Q,it,.0042,.0027,[.009,.066,.044]);for(let gt=0;gt<8;gt++){let vt=gt/9,Mt=gt*2.39+V,Nt=vt<.63?Q.clone().lerp(dt,vt/.63):dt.clone().lerp(it,(vt-.63)/.37);qt(Nt,rt(Mt),lt(Mt),l(.091,.152)*(R?1.38:1.1),R?[.009,.053,.052]:[.019,.096,.065],Mt)}let ot=R?12:14;G*=.91;let at=s(.33*lt(3*X+V),.82,.34+.43*rt(6*X-V)).normalize(),ut=s(0,0,1).cross(at).normalize(),Y=at.clone().cross(ut),q=h||V<-5?3:4,ht=h||V<-5?4:6;for(let gt=0;gt<ot;gt++){let vt=gt*2.39996+X*17,Mt=(gt+.5)/ot,Nt=ut.clone().multiplyScalar(rt(vt)).addScaledVector(Y,lt(vt)),re=at.clone().cross(Nt),Re=.84+.23*re.z-.16*re.x+.12*lt(gt*27),Ie;for(let nn=0;nn<=q;nn++){let Ae=nn/q,Mn=[];for(let Ee=0;Ee<=ht;Ee++){let Ue=Ee*2/ht-1,Ti=Math.sqrt(Math.max(0,1-Ue*Ue)),Hi=(.21+.667*Mt)*(.05+.95*lt(2.12*Ae)),Gn=(.14+.88*Mt)*(.015+.94*Ae+.04*Ae**4)-.265*Ue*Ue*Mt*Ae,ni=-.48+Ae*(1.29-.35*Mt+.085*lt(vt*5))+.31*Ti*Ae-.24*Mt*Ae**4+.046*lt(8*Ue+gt)*Ae**2,Hn=it.clone().addScaledVector(Nt,G*Hi*Ue).addScaledVector(re,G*Gn).addScaledVector(at,G*ni),sn=(.285+.64*Ae+.23*Mt+.21*Ae**5)*Re*(1-.18*Ue*Ue);Mn.push(Jt.v(Hn,[st[0]*sn,st[1]*sn+.008*Ae**4,st[2]*sn+.014*Ae**3])),nn&&Ee&&(Jt.tri(Ie[Ee-1],Ie[Ee],Mn[Ee]),Jt.tri(Mn[Ee-1],Ie[Ee-1],Mn[Ee]))}Ie=Mn}}}for(let[X,tt,V,G]of[[2.24,-.61,5,[.28,.157,.18]],[2.98,-1.54,4,[.205,.021,.047]],[.16,-1.74,5,[.227,.026,.057]],[-.59,-.34,4,[.21,.041,.086]],[4.32,-5.22,4,[.222,.124,.166]]])for(let st=0;st<V;st++)se(X+l(-.18,.19),l(.18,.56),tt+l(-.15,.15),l(.041,.06),G);a=78143;for(let[X,tt,V,G]of[[1.82,-7.46,1.08,4],[6.81,-7.27,.92,5],[10.33,-7.23,1.49,4],[3.38,-3.04,1.01,7],[2.86,-1.68,.85,7],[2.84,-.63,.69,6],[5.01,-4.64,.8,4],[-1.13,-6.62,1.6,9],[.16,-6.72,1.04,7],[-1.43,-4.48,1.1,5],[6.42,-7.11,1.61,8],[2.65,-7.02,.71,5]]){let st=s(X,-.06,tt);for(let R=0;R<G;R++){let it=Math.sin(R*2.4)*.43,Q=l(-.18,.18),dt=V*(R===0?1:l(.48,.91)),ot=X<6&&R%3===0?[.26,.162,.183]:[.295,.016,.047];se(X+(X>11?Q:it),dt,tt+(X>11?it:Q),l(.054,.084),ot,st)}}let j=a;a=804219;let le=[],jt=[],Kt=[],At=[],ee=[],Ot=s(.338,.144,-.93).normalize();function zt(X,tt,V,G,st){let R=tt.clone().sub(X).normalize(),it=s(-lt(V),0,rt(V)),Q=X.distanceTo(tt)+G*1.14;for(let dt=0;dt<(h?1:2);dt++){let ot=it.clone().applyAxisAngle(R,V*13.4+dt*1.57),at=ot.clone().cross(R),ut=At.length/24%4,Y=le.length/3;for(let q=0;q<=2;q++)for(let ht=-1;ht<=1;ht++){let gt=q/2,vt=X.clone().addScaledVector(R,Q*gt).addScaledVector(ot,Q*ht*.42).addScaledVector(at,-Q*ht*ht*.11);vt.y+=.043*q*(2-q)-.037*gt*gt,le.push(...vt.toArray()),jt.push((ut%2+.5+.49*ht)/2,((ut>>1)+.012+.976*gt)/2),ee.push(ot.dot(Ot),R.dot(Ot)),Kt.push(gt,3*X.x+1.6*X.z+X.y,st*(1+.28*ot.y),ht);let Mt=Y+3*q+ht+1;ht>-1&&q>0&&At.push(Mt-4,Mt-3,Mt,Mt-4,Mt,Mt-1)}}}function L(){let X=g(512,512,G=>{let it=new Uint8ClampedArray(1048576),Q=new Float32Array(512*512),dt=new Uint8Array(512*512*4);for(let ot=0;ot<256;ot++)for(let at=0;at<256;at++){let ut=ot/256,Y=at/256*2-1,q=Math.pow(Math.max(0,Math.sin(Math.PI*(ut-.085)/.91)),.68)*(1.26-.6*ut);if(ut<.085||ut>.995||Math.abs(Y)>q)continue;let ht=.64+.29*ut+.13*Y+.14*Math.exp(-Math.abs(Y)*35)+.12*(Math.abs(Y)/q)**5+.04*Math.cos(38*(ut-Math.abs(Y)*.23));it.set([68*ht,190*ht,164*ht,255],4*(ot*512+at))}for(let ot=0;ot<4;ot++){qd({seed:734+ot*23,cardLeaves:12+ot*2,youngBark:"#364545"},{width:.33},{n:512,albedo:it,height:Q,orm:dt},!1);let at=G.createImageData(256,256);for(let q=0;q<256;q++)at.data.set(it.subarray((q*512+256)*4,(q*512+512)*4),(255-q)*256*4);let ut=at.data,Y=(q,ht)=>q<0||q>=256||ht<0||ht>=256?0:ut[(ht*256+q)*4+3]/255;for(let q=0;q<256;q++)for(let ht=0;ht<256;ht++){let gt=4*(q*256+ht);if(!ut[gt+3])continue;let vt=0,Mt=0;for(let Nt=1;Nt<=5;Nt++)vt+=Y(ht-Nt,q)-Y(ht+Nt,q),Mt+=Y(ht,q+Nt)-Y(ht,q-Nt);ut[gt]=128+25*vt,ut[gt+2]=128+25*Mt}G.putImageData(at,ot%2*256,(1-(ot>>1))*256)}}),tt=new ce;for(let[G,st,R]of[["position",le,3],["uv",jt,2],["twig",Kt,4],["sunUV",ee,2]])tt.setAttribute(G,new Zt(st,R));tt.setIndex(At);let V=S(`
   uniform float t,rain;attribute vec4 twig;attribute vec2 sunUV;varying vec3 wp;varying vec2 st;varying float light;varying vec2 ray;
   void main(){
    wp=position;st=uv;ray=sunUV;
    float wave=sin(.91*t+twig.y)+.41*sin(1.81*t+twig.y*1.23);
    wp.xz+=vec2(.012,.006)*wave*twig.x*twig.x*(1.+rain);
    wp.y+=.005*twig.x*sin(t*1.32+twig.y);
    light=twig.z*(.66+.6*twig.x+.15*twig.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
   }`,`
   varying vec3 wp;varying vec2 st;varying float light;varying vec2 ray;uniform sampler2D atlas;
   void main(){
    vec4 leaf=texture2D(atlas,st);
    if(leaf.a<.02)discard;
    
    vec3 c=leaf.g*vec3(.01575,.109,.1183)*light;
    float waxiness=clamp(.65-.31*leaf.g+.18*rain,.28,.8);
    float rim=max(0.,dot(2.*leaf.rb-vec2(1.004*leaf.a),ray))*(.62+.69*waxiness);
    float exposure=smoothstep(1.96,3.05,wp.y+.29*(wp.x-.74));
    c+=vec3(.055,.122,.184)*rim*light*(.12+.88*exposure)*(1.-rain*.6);
    c+=vec3(.005,.009,.023)*leaf.g*light*exposure;
    gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.18),leaf.a*.93);
    ${A}
   }`,{side:Me,transparent:!0,depthWrite:!1,uniforms:{atlas:{value:X}}});V.forceSinglePass=!0,x("\u0412\u0435\u0442\u043E\u0447\u043A\u0438 \u0430\u0431\u0440\u0438\u043A\u043E\u0441\u0430",tt,V,2)}function M(X,tt,V,G,st,R=!1){let it=X.clone().add(s(rt(tt)*V,V*l(-.59,.66),lt(tt)*V)),Q=X.clone().lerp(it,.5);if(Q.y+=.043,R){zt(X,it,tt,G,st);for(let dt=0;dt<25;dt++)o();return}N(X,Q,.004,.0029,[.009,.035,.038],4),N(Q,it,.003,.0013,[.01,.042,.044],4);for(let dt=0;dt<6;dt++){let ot=(dt+1)/6,at=ot<.5?X.clone().lerp(Q,ot*2):Q.clone().lerp(it,2*ot-1),ut=tt+(dt===5?0:(dt%2?1:-1)*l(.68,1.35)),Y=W([.015,.104,.091],st*l(.51,1.13)*(.76+.41*ot));qt(at,rt(ut),lt(ut),G*l(.67,1.12),Y,ut,!0)}}for(let[X,tt,V]of D)if(!(X.z<-8||X.y<.8||X.x>6.6||X.x<-1.45)&&!(V===0&&o()<.56))for(let G=0;G<(V?3:2);G++){let st=X.clone().lerp(tt,l(.19,1));M(st,l(0,6.28),l(.14,.29),l(.104,.169),.53+.25*o(),!0)}let ct=a;a=79123;for(let[X,tt,V,G]of D){if(!G||V||tt.y<(h?1.64:1.97))continue;let st=h?3:2;for(let R=0;R<st;R++){let it=l(-.76,.76)+(R%2?Math.PI:0),Q=l(.09,.225),dt=tt.clone().add(s(rt(it)*Q,l(.083,.254),lt(it)*Q+.048));zt(tt,dt,it,l(.09,.146),l(.42,.82))}}a=ct,L();for(let[X,tt,V,G]of Dt)if(!(X>7.5||X<-2))for(let st=0;st<(h?6:11);st++){let R=st*2.4,it=s(X+rt(R)*G*.29,V*l(.24,.81),tt+lt(R)*G*.28);N(s(X,-.06,tt),it,.005,.002,[.012,.037,.036],4),M(it,R,l(.13,.25),l(.084,.153),.42+.36*o())}for(let X=0;X<(h?170:340);X++){let tt=l(-7.93,-.23),V=o()<.52?1:-1,G=wt(tt)+V*(.21+.53*Math.sqrt(o()));if(Math.abs(G-bt(tt))<.32)continue;let st=l(.004,.024),R=o()*6.28,it=W(c([[.037,.056,.073],[.094,.109,.126],[.074,.089,.092]]),l(.62,1.27)),Q=z.v(s(G,-.067+st*.36,tt),it),dt=[];for(let ot=0;ot<5;ot++){let at=R+ot*1.257,ut=st*l(.76,1.37);dt.push(z.v(s(G+ut*rt(at),-.067,tt+.69*ut*lt(at)),W(it,.57-.27*lt(at))))}for(let ot=0;ot<5;ot++)z.tri(Q,dt[ot],dt[(ot+1)%5])}for(let X=0;X<56;X++){let tt=l(-7.4,-.17),V=wt(tt)+(X%2?1:-1)*l(.4,.8);if(Math.abs(V-bt(tt))<.34)continue;let G=o()*6.28,st=l(.029,.086),R=W(c([[.103,.069,.032],[.033,.061,.039],[.074,.05,.024]]),l(.53,1.29)),it=s(V,-.065,tt),Q=s(rt(G),0,lt(G)),dt=s(-lt(G),0,rt(G)),ot;for(let at=0;at<5;at++){let ut=lt(at*.7854)*st*.23,Y=it.clone().addScaledVector(Q,st*at*.25);Y.y+=ut*.29;let q=z.v(Y,W(R,1.24));for(let ht of[-1,1])z.v(Y.clone().addScaledVector(dt,ht*ut).add(s(0,ut*.16,0)),W(R,.86+.22*ht));if(at)for(let ht of[1,2])z.tri(q,q+ht,ot),z.tri(q+ht,ot,ot+ht);ot=q}}a=j,kt.put("\u0420\u043E\u0437\u043E\u0432\u044B\u0435 \u043A\u0443\u0441\u0442\u044B",Yt),Jt.put("\u0427\u0430\u0439\u043D\u044B\u0435 \u0440\u043E\u0437\u044B",E),B.put("\u0410\u0431\u0440\u0438\u043A\u043E\u0441\u044B",E),z.put("\u0420\u0435\u0447\u043D\u044B\u0435 \u043A\u0430\u043C\u043D\u0438 \u0438 \u043F\u043B\u043E\u0434\u044B",E),a=93501;let Tt=k();for(let X=0;X<39;X++){let tt=l(-2.2,3.8),V=l(-.14,1.65),G=l(-6.48,-1.2),st=l(.016,.029),R=[o(),o(),o()];Tt.quad(s(tt-st,V-st,G),s(tt+st,V-st,G),s(tt+st,V+st,G),s(tt-st,V+st,G),R)}for(let X=0;X<15;X++){let tt=l(.47,2.81),V=l(-5.41,-2.31),G=l(.01,.48),st=l(.008,.015),R=[o(),o(),o()];Tt.quad(s(tt-st,G-st,V),s(tt+st,G-st,V),s(tt+st,G+st,V),s(tt-st,G+st,V),R)}let yt=S(`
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
      ${A}
    }`,{transparent:!0,blending:as,depthWrite:!1,side:Me});return Tt.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",yt,2),i.scene.add(e),{group:e,update(X,tt,V,G,st){G||(m.value=X),p.value=V}}}function Jd(i){let{mat:t,paint:e,maps:n}=i,{PI:s,sin:r,cos:a}=Math,o=784132,l,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,h="#a73939",f="#cb6351",u="#782437",d="#30243a",g="#253b50",v="#3d6773",m="#779180",p="#e9cd98",_="#c99055",P="#723d37",b="#ceb082";function A(w,I,N,$,K){l.save(),l.translate(w,I),l.rotate($),l.scale(N,N),K(),l.restore()}function S(w,I,N,$,K){l.fillStyle=K,l.fillRect(w,I,N,$)}function x(w,I,N,$=1){l.beginPath();for(let K=0;K<I.length;K+=2)l.lineTo(I[K],I[K+1]);l.closePath(),w&&(l.fillStyle=w,l.fill()),N&&(l.lineWidth=$,l.strokeStyle=N,l.stroke())}function y(w,I,N=8,$,K=1,D=1){let et=[];for(let J=0;J<N;J++){let lt=2*s*J/N,rt=w*(J%2?D:1);et.push(a(lt)*rt,r(lt)*rt)}x(I,et,$,K)}function H(w,I,N){for(let $=0;$<w;$++)A(0,0,1,($+I)*s*2/w,()=>N($))}function C(w,I,N,$,K){A(w,I,N/100,0,()=>{y(99,$,16,d,4,.85),y(89,K,16,b,3,.8),y(79,$,16,d,2,.77),H(8,0,D=>{x(D%2?_:p,[31,0,56,-12,74,0,56,12],d,2),F(57,0,8,D%2?h:v)}),y(36,K,8,b,4),y(29,g,8,d,3),y(26,f,12,p,2,.48),y(10,_,6,d,2)})}function F(w,I,N,$){A(w,I,N,0,()=>y(1,$,4))}function U(w,I,N,$,K,D,et){for(let J=0;J<4;J++){let lt=(J%2?I:w)-2*N,rt=Math.max(2,Math.round((lt-$)/(1.11*$))),pt=(lt-$)/rt;A([N,w-N,w-N,N][J],[N,N,I-N,I-N][J],1,s*J/2,()=>{S(0,0,lt,$,K),S(0,0,lt,$*.075,D),S(0,$*.91,lt,$*.07,D);for(let _t=0;_t<rt;_t++)A($*.5+pt*_t,$*.49,$/20,0,()=>{y(8,_t%2?et:D,4,d,1),y(5,_t%2?d:u,4),y(2,D,4),S(9,-1.5,3,3,et)})})}}function O(w,I,N){A(w,I,N/100,s/4,()=>{let $=[0,-100,30,-100,30,-80,54,-80,54,-54,80,-54,80,-30,100,-30,100,0],K=[];H(4,0,D=>{for(let et=0;et<$.length;et+=2){let J=s*.5*D,lt=$[et],rt=$[et+1];K.push(lt*a(J)-rt*r(J),lt*r(J)+rt*a(J))}}),x(g,K,d,7),x(null,K,_,3),A(0,0,.92,0,()=>x(u,K,p,2)),H(4,0,()=>{x(g,[0,40,22,66,21,78,8,78,8,69,15,69,0,57,-15,69,-8,69,-8,78,-21,78,-22,66],b,2),F(0,74,8,_),F(0,74,4,d)}),C(0,0,57,v,h)})}function E(w,I,N){S(0,0,w,I,N?u:h);for(let $=0;$<I/46;$++)for(let K=0;K<w/46;K++){let D=(K+.5*($%2))*46,et=$*46;A(D,et,1,s/4,()=>{y(19,null,4,N?"#913641":"#ba5144",2),y(9,N?h:u,8,P,1,.48),y(3,_,4)})}for(let[$,K,D]of[[0,0,0],[w,0,s/2],[w,I,s],[0,I,-s/2]])A($,K,1,D,()=>{x(g,[0,0,284,0,0,284],_,7),x(v,[0,0,238,0,0,238],h,7),C(96,96,39,u,f),C(161,99,16,g,_),C(99,161,16,g,_)});if(N){O(288,384,163);for(let $ of[-1,1]){C(288,384+$*240,61,g,_);for(let K of[-1,1])C(288+136*K,384+$*154,38,v,h)}}else{for(let $ of[247,512,777]){O($,256,$===512?135:107);for(let K of[-1,1])C($,256+K*149,24,g,h)}for(let $ of[380,644])for(let K of[-1,1])C($,256+K*102,40,d,_),A($,256+K*40,1,0,()=>y(26,v,8,b,2,.5))}S(0,0,w,9,d),S(0,I-9,w,9,d),S(0,0,9,I,d),S(w-9,0,9,I,d),U(w,I,8,13,u,b,f),U(w,I,23,37,g,_,f),U(w,I,62,14,P,p,v)}function k(){S(0,0,512,512,"#385870"),A(256,256,1,0,()=>{y(219,null,84,m,6),y(145,null,72,_,4),H(8,.5,w=>{A(0,171,1,0,()=>{for(let I of[-1,1])l.save(),l.scale(I,1),x(m,[0,33,24,39,47,19,51,-6,32,1,22,22],d,3),x(_,[4,30,31,20,45,2,33,24]),l.restore();C(0,-29,46,w%2?u:h,w%2?_:f)})}),C(0,0,96,u,f)});for(let w of[72,440])for(let I of[72,440])C(w,I,46,u,b);U(512,512,2,23,u,_,m)}function W(){S(0,0,512,512,"#b06746");for(let w=-1;w<=3;w++)for(let I=-1;I<3;I++)A(86+w*171,134+I*246+w%2*123,1,0,()=>{for(let[N,$]of[[1,b],[.9,u],[.74,v],[.59,g],[.49,h],[.37,_],[.26,d],[.15,m]])A(0,0,N,0,()=>x($,[0,-153,24,-65,39,-88,42,-40,72,-23,84,0,54,23,38,79,22,65,0,137,-22,65,-38,79,-54,23,-84,0,-72,-23,-42,-40,-39,-88,-24,-65]))})}function z(){S(0,0,512,512,u);let w=0;for(let I=0;I<3;I++)for(let[N,$]of[[27,h],[4,_],[6,d],[9,p],[29,v],[4,d],[9,f],[13,_],[3,p],[11,P],[3,p],[5,h],[18,g],[6,m],[20,u],[4,_]]){if(S(0,w,512,N,$),N>14)for(let K=0;K<32;K++)F(K*16,w+N*.5,4,$===h?u:_);w+=N}}function B(w,I,N,$=!1){let K=e(w,I,J=>{let lt=document.createElement("canvas");lt.width=w,lt.height=I,l=lt.getContext("2d",{willReadFrequently:!0}),l.lineJoin="round",N();let rt=l.getImageData(0,0,w,I),pt=rt.data.slice(),_t=rt.data,St=Int32Array.from({length:w},(wt,bt)=>Math.round((c()-.5)*($?18:1.55)+1.4*r(bt*.054)+r(bt*.18))),Et=Float32Array.from({length:4096},()=>c()-.5);for(let wt=0;wt<I;wt++){let bt=Math.round(1.3*r(wt*.048)+.55*r(wt*.18)+c()*1.7-.85),Lt=c()*11-5+(wt%3===0?-8:3),Rt=wt>>4,Dt=wt%16/16,kt=Rt*64,ie=kt+64;for(let Yt=0;Yt<w;Yt++){let qt=(Yt+wt*w)*4,Jt=Yt>>4,se=Yt%16/16,j=((1-se)*Et[kt+Jt]+se*Et[kt+Jt+1])*(1-Dt)+((1-se)*Et[ie+Jt]+se*Et[ie+Jt+1])*Dt,le=(Math.max(0,Math.min(w-1,Yt+bt))+w*Math.max(0,Math.min(I-1,wt+St[Yt])))*4,jt=Lt+c()*22-10+((Yt+(wt>>1&1))%3===0?-8:4);_t[qt]=pt[le]+jt+j*33,_t[qt+1]=pt[le+1]+jt+j*20,_t[qt+2]=pt[le+2]+jt+j*9}}J.putImageData(rt,0,0)}),D=t(16777215,{map:K,roughness:.99,normalMap:n.linen_n,roughnessMap:n.linen_r});D.normalScale.set(.43,.43),D.aoMap=n.linen_r,D.aoMapIntensity=.66;let et=D.onBeforeCompile;return D.customProgramCacheKey=()=>"woven-linen-v1",D.onBeforeCompile=(J,lt)=>{et.call(D,J,lt),J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`
      float nap=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=reflectedLight.indirectDiffuse*nap*.32;
      #include <opaque_fragment>`)},D}return{rug:B(1024,512,()=>E(1024,512,!1)),wall:B(576,768,()=>E(576,768,!0)),suzani:B(512,512,k),ikat:B(512,512,W,!0),bolster:B(512,512,z)}}function Kd(i,t){let{mat:e,mesh:n,paint:s,maps:r,turned:a,ring:o,ball:l,smudge:c,add:h,combine:f}=i,u=Math.PI,d=h(new We,0,0,0,t),g="#173568",v="#f7f0d7",m="#daad60",p=s(1024,256,(w,I,N)=>{let $=w.createLinearGradient(0,0,0,N);for(let[et,J]of[[0,"#112440"],[.25,"#173970"],[.64,"#204881"],[1,"#0e2451"]])$.addColorStop(et,J);w.fillStyle=$,w.fillRect(0,0,I,N);for(let et of[28,219])w.fillStyle=v,w.fillRect(0,et,1024,6),w.fillStyle=m,w.fillRect(0,et+10,1024,3);function K(et,J=v,lt=4){w.strokeStyle=J,w.lineWidth=lt,w.stroke(new Path2D(et))}function D(et,J=v){w.fillStyle=J,w.fill(new Path2D(et))}w.lineCap=w.lineJoin="round";for(let et=0;et<4;et++){w.save(),w.translate(128+et*256,130);for(let J of[-1,1])w.save(),w.scale(J,1),K("M 0 77 C 23 30 85 81 110 26 Q 118 3 98 -9 T 80 13 Q 85 22 94 12"),D("M 5 46 Q 24 33 37 15 Q 56 -11 73 -4 Q 54 3 51 20 Q 49 39 5 46"),D("M 53 46 Q 69 44 82 31 Q 76 48 53 46"),K("M 46 -40 Q 72 -69 91 -46 C 120 -13 128 -50 128 -69",v,4.6),D("M 18 -59 Q 36 -82 65 -77 Q 49 -59 18 -59",m),w.restore();D("M 0 34 C -9 23 -34 26 -41 7 C -74 -11 -43 -47 -20 -41 Q 0 -81 20 -41 C 44 -49 72 -11 41 7 C 36 26 9 23 0 34"),K("M 0 27 Q 5 -11 -21 -36 M 0 20 Q 4 -14 21 -36 M 0 21 Q -20 -3 -42 6 M 0 21 Q 20 -3 42 6",g,3.8),K("M 0 53 Q 0 24 0 16",m,5),w.fillStyle=v;for(let J of[-110,110])w.beginPath(),w.arc(J,57,4,0,2*u),w.fill();w.restore()}});p.wrapS=Xn;let _={normalMap:r.enamel_n,normalScale:new Ct(.055,.055),roughness:.31,roughnessMap:r.enamel_r},P=e(1653106,_),b=e(16777215,{..._,map:p}),A=e(16445913,_),S=e(15842415,{roughness:.29,metalness:.45,roughnessMap:r.brass_r}),x=e(14068871,{map:r.brass,normalMap:r.brass_n,normalScale:new Ct(.15,.15),roughness:.59,metalness:.32,roughnessMap:r.brass_r}),y=e(7813401,{roughness:.154,metalness:.05}),H=e(11493415,{roughness:.22});function C(w,I,N,$,K,D,et){let J=a(w,I,N,$,K,d,72),{uv:lt,position:rt}=J.geometry.attributes;if(I===b)for(let pt=0;pt<lt.count;pt++)lt.setY(pt,Ne.clamp((rt.getY(pt)-D)/(et-D),.005,.995));return J}C([[0,0],[.249,0],[.265,.002],[.285,.016],[.289,.022],[.288,.025],[.283,.026],[.28,.019],[.269,.012],[.253,.006],[0,.006]],x,0,0,0);for(let[w,I,N]of[[.285,.024,.0021],[.255,.008,.0013],[.242,.0062,7e-4],[.236,.0062,65e-5]])o(0,I,0,w,N,S,d);let F=.022,U=-.084,O=.0065,E=(w,I)=>C(w,I,F,O,U,.009,.166);E([[0,0],[.046,0],[.05,.006],[.049,.011],[.073,.022],[.09,.043],[.099,.071],[.098,.097],[.086,.12],[.065,.139],[.058,.151],[.059,.157],[.063,.16],[.056,.161],[.05,.152],[0,.15]],b),E([[0,.155],[.054,.155],[.064,.161],[.063,.166],[.046,.173],[.028,.187],[.012,.192],[.009,.199],[0,.198]],P);for(let[w,I,N]of[[.006,.049,.0017],[.158,.061,.0014],[.166,.0618,.0016],[.189,.021,.0011],[.198,.011,.0014]])o(F,O+w,U,I,N,S,d);l(F,O+.207,U,.014,.013,.014,P,d),l(F,O+.218,U,.006,.003,.006,S,d);function k(w,I,N){let $=new An(w.map(([_t,St,Et])=>new Z(_t,St,Et))),K=38,D=18,et=$.computeFrenetFrames(K,!1),J=[],lt=[],rt=[];for(let _t=0;_t<=K+(N?3:0);_t++){let St=Math.min(K,_t),Et=$.getPointAt(St/K),wt=St/K*(I.length-1),bt=Math.min(Math.floor(wt),I.length-2),Lt=Ne.lerp(I[bt],I[bt+1],wt-bt);_t>K&&(Lt-=[0,7e-4,.003,.004][_t-K],Et.addScaledVector(et.tangents[K],[0,.001,0,-.021][_t-K]));for(let Rt=0;Rt<=D;Rt++){let Dt=Rt/D*2*u,kt=Et.clone().addScaledVector(et.normals[St],Math.cos(Dt)*Lt).addScaledVector(et.binormals[St],Math.sin(Dt)*Lt);if(J.push(kt.x,kt.y,kt.z),rt.push(Rt/D,_t/K),Rt*_t){let ie=_t*(D+1)+Rt;lt.push(ie-D-2,ie-D-1,ie,ie-D-2,ie,ie-1)}}}let pt=new ce;if(pt.setAttribute("position",new Zt(J,3)),pt.setAttribute("uv",new Zt(rt,2)),pt.setIndex(lt),pt.computeVertexNormals(),n(pt,P,F,O,U,d),N){let _t=$.getPointAt(1),St=et.tangents[K];o(F+_t.x,O+_t.y,U+_t.z,I.at(-1),.0014,S,d).quaternion.setFromUnitVectors(new Z(0,0,1),St)}}k([[-.068,.127,0],[-.125,.149,0],[-.155,.124,0],[-.146,.083,0],[-.077,.036,0]],[.015,.0105,.0108,.0103,.014],!1),k([[.075,.064,0],[.109,.083,0],[.128,.123,0],[.146,.162,0],[.168,.171,0]],[.028,.021,.013,.011,.014],!0),c(d,F,.0069,U,.27,.25,.92);let W=[[-.152,.019],[-.018,.148],[.149,.058]];for(let[w,I]of W){C([[0,0],[.024,0],[.025,.002],[.024,.008],[.033,.012],[.047,.023],[.055,.038],[.061,.055],[.062,.056],[.061,.057],[.059,.057]],b,w,.0064,I,.005,.06),C([[.06,.057],[.058,.056],[.051,.039],[.044,.027],[.032,.017],[0,.012]],A,w,.0064,I);for(let[$,K]of[[.061,.0565],[.024,.003]])o(w,.0064+K,I,$,.001,S,d);C([[.0536,.045],[.051,.044],[0,.044]],y,w,.0064,I),o(w,.0064+.0444,I,.0524,68e-5,H,d),c(d,w,.0064+3e-4,I,.127,.121,.86)}f(d);let z=s(64,64,w=>{let I=w.createRadialGradient(32,32,0,32,32,31);I.addColorStop(0,"#fff"),I.addColorStop(1,"#fff0"),w.fillStyle=I,w.fillRect(0,0,64,64)}),B=Array.from({length:18},()=>{let w=new zs({map:z,color:16771010,depthWrite:!1,transparent:!0,opacity:0});return h(new Tr(w),0,0,0,d)});return function(I){B.forEach((N,$)=>{let K=(I*.31+$/18)%1;N.position.set(-.018+.016*Math.sin(6*K+I*1.35)*K+.009*K,.056+K*.167,.148+.011*K*Math.cos(8*K+I)),N.scale.set(.021+.068*K,.036+.071*K,1),N.material.opacity=.026*Math.sin(K*u)})}}function $d(i,t){let{rand:e,rod:n,thread:s,mat:r,mesh:a,ball:o,combine:l}=i,c=Math.PI,{cos:h,sin:f}=Math,u=r(5650209),d=r(6509352);for(let y of[-.64,-1.28])n([-.92,2.38,y],[3.6,2.38,y],.024,u,t);for(let y=-.82;y<3.6;y+=.6)n([y,2.36,.1],[y,2.36,-1.38],.021,u,t);let g=[],v=[],m=[],p=[],_=[],P=r(3943513,{roughness:.43});for(let y of[.139,2.26]){s(Array.from({length:42},(H,C)=>[y+.114*f(C*.36),C*.057,.058+.094*h(C*.36)]),.024,u,t);for(let H of[-1,1])for(let C=0;C<3;C++){let F=y,U=-C*.73-.17,O=[];for(let E=0;E<20;E++){let k=E/20,W=y+H*1.52*k,z=2.321+.048*f(E*.73)-.12*f(c*k),B=U-.33*k+.088*f(E*1.7),w=Math.max(0,1-Math.abs(W-.39*(4.1-B))/.91);if(z+=.265*w,O.push([W,z,B]),!(w>.56)){if(E%3===0&&e()<.187)for(let I=0;I<26;I++){let N=.043*(1-I/32);o(W+h(I*2.4)*N,z-.056-I*.006,B+f(I*2.4)*N,.018,.021,.018,P,t)}for(let I of[-1,1]){let N=.052+.065*e(),$=e()*6.28,K=.34+e()*1.23,D=new Z(W,z,B),et=new Z(W+h($)*N,z-N*(.36+e()),B+f($)*N),J=v.length/3,lt=new te([6979892,3500850,6590264,8231232,4356405][Math.floor(e()*5)]);g.push(.5,.5),v.push(...et.toArray()),p.push(...lt.clone().multiplyScalar(1.31).toArray());let rt=new pn(K,$,e()*1.62);for(let pt=0;pt<25;pt++){let _t=pt/24*2*c,St=N*(.87+.134*h(_t*5)+.061*h(_t*11)-.35*Math.pow(Math.max(0,-h(_t)),12)),Et=new Z(St*f(_t),-.138*St-.011*h(_t*3),St*h(_t)).applyEuler(rt).add(et);g.push(.5+.39*f(_t)*St/N,.5+.39*h(_t)*St/N),v.push(...Et.toArray()),p.push(...lt.clone().multiplyScalar(.83+.14*h(_t*5)).toArray()),pt&&_.push(J,J+pt,J+pt+1)}}}}s(O,.007,d,t)}}let b=new ce;b.setIndex(_),b.setAttribute("position",new Zt(v,3)),b.setAttribute("color",new Zt(p,3)),b.setAttribute("uv",new Zt(g,2)),b.computeVertexNormals();let A=i.paint(256,256,(y,H,C)=>{let F=y.createImageData(H,C);for(let U=0;U<C;U++)for(let O=0;O<H;O++){let E=O-128,k=U-128,W=Math.hypot(E,k),z=Math.atan2(E,k),B=f(z*2.5)*W,w=Math.exp(-.32*B*B)+.48*Math.pow(.5+.5*h(W*.48-.19*Math.abs(B)),9),I=4*(O+U*H);F.data[I]=Math.min(246,95+68*w+8*f(O*.32+U*.48)),F.data[I+1]=Math.min(242,136+28*W/110+55*w+13*h(4*z+W*.16)),F.data[I+2]=0,F.data[I+3]=255}y.putImageData(F,0,0)});A.colorSpace=vn;let S={value:0},x=new pi({vertexColors:!0,side:Me,roughness:.97,roughnessMap:A,bumpMap:A,bumpScale:.0018});return x.onBeforeCompile=y=>{y.uniforms.vineTime=S,y.vertexShader=`uniform float vineTime;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=sin(vineTime*.83+position.x*2.+position.z);transformed.x+=.014*wave;transformed.y+=.008*sin(vineTime*1.3+position.x*2.7+position.z);`)},a(b,x,0,0,0,t),y=>S.value=y}async function jd(i,t,e,n){let s=await Fd(i,t,e,n),{maps:r,rand:a,paint:o,mat:l,add:c,box:h,mesh:f,cyl:u,ring:d,ball:g,rod:v,thread:m,turned:p,smudge:_,combine:P,ivory:b,brass:A,black:S,porcelain:x}=s,{PI:y,sin:H,cos:C}=Math,F=new Map;function U(Y,q,ht,gt,vt=t){let Mt=c(new We,Y,q,ht,vt);return gt&&F.set(Mt,gt),Mt}let O=Jd(s),E=await Zd(s),k=(Y,q,ht=.48,gt=1.01)=>l(Y,ki(r,q,ht,gt)),W=k(11436127,"kuri"),z=k(8805187,"sugi"),B=k(14988161,"straight"),w=k(16773080,"tsuchi",.38,1.05),I=k(16774120,"plafond",.23,.99),N=k(13151888,"tsuchi",.42,1.1),$=k(4489659,"straight",.35,.76),K=k(4546672,"sugi"),D=(Y,q,ht,gt,vt,Mt,Nt,re,Re=.004)=>uh(h(q,ht,gt,vt,Mt,Nt,re,Re,Y),vt,Mt,Nt,1.62,.49,Mt>Math.max(vt,Nt),a(),a()),et=(Y,q,ht,gt,vt,Mt,Nt,re=I,Re=.019)=>uh(h(q,ht,gt,vt,Mt,Nt,re,Re,Y),vt,Mt,Nt,1.26,1.26,!1,a(),a()),J=U(0,0,0),lt=[13544079,14926248,14726549,13477263,13873308,13281419].map(Y=>k(Y,"enamel",.2,.68));h(0,-.091,2.4,8,.13,4.86,w,0,J);for(let Y=-9;Y<9;Y++)for(let q=0;q<11;q++){let ht=h((Y+.5)*.436,-.025+a()*.0015,(q+.5)*.436,.433,.049,.433,lt[Math.floor(a()*6)],.004,J);ht.rotation.y=Math.floor(a()*4)*y/2}for(let Y=-9;Y<9;Y++)D(J,(Y+.5)*.436,-.082,-.036,.434,.132,.066,W);let rt=U(.158,0,.2);rt.rotation.y=-.408,et(rt,-1.82,1.23,1.96,.21,2.62,4.39,I,.024),et(rt,-.85,.313,-.06,1.78,.76,.17,I,.045),et(rt,-.006,.316,-.035,.13,.71,.177,I,.034),D(rt,-.85,.166,1.69,1.7,.247,3.38,W,.008);for(let Y=0;Y<3;Y++){D(rt,.003,.164,.575+Y*1.1,.035,.16,1.028,z);for(let q of[.088,.242])D(rt,.024,q,.575+Y*1.1,.025,.014,1.031,W);for(let q of[-.47,.47])g(.025,.16,.575+Y*1.1+q,.005,.009,.009,A,rt)}for(let Y of[.056,.273,.295])D(rt,.01,Y,1.694,.063,.029,3.395,Y===.273?B:z);let pt=l(8732718,{roughness:.97}),_t=l(12288849);function St(Y,q,ht,gt,vt,Mt,Nt,re,Re,Ie=.055){let nn=h(q,ht,gt,vt,Mt,Nt,re,Math.min(.075,Math.min(vt,Mt,Nt)*.38),Y),Ae=nn.geometry,Mn=Ae.attributes.position,Ee=Ae.attributes,Ue=new cn(vt,Mt,Nt,26,Mt<.15?6:20,Nt>.4?22:8),Ti=Ue.attributes.position,Hi=new Z(vt/2,Mt/2,Nt/2),Gn=Math.min(.058,vt*.18,Mt*.35,Nt*.35);for(let ni=0;ni<Ti.count;ni++){let Hn=new Z().fromBufferAttribute(Ti,ni),sn=Hn.clone().clamp(Hi.clone().multiplyScalar(-1).addScalar(Gn),Hi.clone().addScalar(-Gn)),nr=Hn.clone().sub(sn).normalize(),ii=Hn.x*2/vt,Wi=Hn.y*2/Mt,ir=Hn.z*2/Nt,Fl=.0034*H(27*ii+3*Wi)*Math.pow(Math.abs(ii),3)+.0027*H(15*Wi+6*ir),Ol=Ie*(Math.abs(nr.z)*(1-ii*ii)*(1-Wi*Wi)+Math.abs(nr.y)*(1-ii*ii)*(1-ir*ir));sn.addScaledVector(nr,Gn+Ol+Fl),Ti.setXYZ(ni,sn.x,sn.y,sn.z)}return Ue.computeVertexNormals(),nn.geometry.dispose(),nn.geometry=Ue,nn.rotation.set(...Re),nn}let wt=St(rt,-.85,.342,1.68,1.67,.089,3.31,O.rug,[0,0,0],.006).geometry.attributes.uv;for(let Y=0;Y<wt.count;Y++)wt.setXY(Y,wt.getY(Y),1-wt.getX(Y));for(let Y of[.63,1.85,2.85])_(rt,-.83,.394,Y,2.4,.74,.15);function bt(Y,q,ht,gt,vt,Mt,Nt,re){let Re=U(Y,q,ht,null,rt);Re.rotation.y=re;let Ie=St(Re,0,0,0,gt,vt,Mt,Nt,[-.21,0,.035],.059),nn=[];for(let Ae=0;Ae<72;Ae++){let Mn=Ae*y/36,Ee=Ue=>Math.sign(Ue)*Math.pow(Math.abs(Ue),.28);nn.push([gt*.504*Ee(C(Mn)),vt*.504*Ee(H(Mn)),0])}m(nn,.004,_t,Ie,!0),_(rt,Y,.396,ht,gt*1.58,Mt*2.7,.84)}bt(-1.39,.589,.77,.57,.415,.19,O.suzani,1.18),bt(-1.2,.56,.196,.5,.36,.175,O.ikat,.18),bt(-.43,.454,.43,.59,.133,.45,O.suzani,-.24);let Lt=St(rt,-.77,.462,1.29,.57,.132,.49,O.ikat,[.018,-.22,.025],.025);_(rt,-.76,.398,1.29,1.06,1.01,.85);let Rt=u(-1.47,.548,1.702,.157,.157,.96,O.bolster,rt);Rt.rotation.x=y/2;for(let Y of[1.223,2.181])g(-1.47,.55,Y,.15,.15,.03,pt,rt),d(-1.47,.55,Y,.154,.006,_t,rt).rotation.x=0;let Dt=f(new qe(1.05,1.246,58,50),O.wall,-1.674,1.26,1.13,rt);Dt.rotation.y=y/2;let kt=Dt.geometry.attributes.position;for(let Y=0;Y<kt.count;Y++){let q=kt.getX(Y),ht=kt.getY(Y);kt.setZ(Y,.014*H(22*q+ht)+.008*H(41*q-2*ht)+.027*ht*ht),kt.setY(Y,ht+.067*q*q)}Dt.geometry.computeVertexNormals();for(let Y=0;Y<68;Y++){let q=Y/67-.5;v([-1.65,.646+q*q*.067,1.13+q],[-1.645,.59+a()*.019+q*q*.067,1.13+q],.0035,_t,rt)}D(rt,-1.66,1.92,1.13,.027,.037,1.19,z);let ie=U(-.47,.404,1.87,"tea",rt),Yt=Kd(s,ie);_(rt,-.47,.399,1.87,.96,.93,.92),_(rt,.024,.004,1.55,.64,4,.93);for(let Y=-2;Y<22;Y++)D(J,0,2.563,Y*.24,7,.068,.24,W);for(let Y=-4;Y<=4;Y++)D(J,Y*.802,2.474,2.22,.115,.149,5.3,z);for(let Y of[.02,2.64,4.56])D(J,0,2.414,Y,7,.192,.168,W);for(let Y of[.139,2.26,-1.46]){D(J,Y,1.169,.063,.135,2.38,.142,z,.009);for(let q of[.15,.21,2.08,2.16,2.226])D(J,Y,q,.063,.171,.035,.178,W);et(J,Y,.084,.063,.201,.18,.194,w),_(J,Y,.004,.099,.65,.6)}et(J,2.79,.28,.08,1.25,.65,.25),et(J,3.35,1.28,4.1,.2,2.68,1.53),et(J,-.2,1.28,4.91,7.36,2.64,.18);for(let Y of[-2.42,-.75,.92,2.59]){D(J,Y,1.04,4.787,1.49,2.08,.08,$);for(let q of[-.685,0,.685])D(J,Y+q,1.06,4.73,.085,2.1,.05,z);for(let q of[.12,.76,1.92])D(J,Y,q,4.73,1.46,.079,.049,W)}let qt=new ln({color:new te(.55,1.35,2.1)}),Jt=[];for(let Y of[-1,1]){let q=4.8+1.01*Y,ht=U(q,0,-8.445,"tv");Jt.push(ht);for(let gt=0;gt<9;gt++)D(ht,-Y*(.139+.101*gt),1,-.002,.099,1.92,.066,$);for(let gt of[.16,1,1.876])D(ht,-Y*.54,gt,.05,.916,.073,.052,K);for(let gt of[.128,.952])D(ht,-Y*gt,1,.05,.066,1.94,.054,K);D(ht,-Y*1.004,.62,.006,.012,1.16,.038,qt),d(-Y*.813,.976,.097,.052,.009,A,ht).rotation.x=0,P(ht)}D(J,4.8,2.041,-8.45,2.145,.128,.3,K),et(J,4.2,.56,-13.1,18,1.31,.45,N),h(4.5,-.145,-11.45,16,.14,6.12,w,0,J),Pd(s,J),Id(s);for(let Y of[.36,1.07])for(let q of[2.41,3.13])D(J,q,.257,Y,.067,.52,.067,W);for(let Y=0;Y<5;Y++)D(J,2.827,.513,.389+.158*Y,.994,.052,.154,W);for(let Y of[.345,1.065])D(J,2.812,.446,Y,.92,.119,.039,z);let se=k(3767682,"celadon",.09,.34);p([[0,0],[.09,0],[.116,.02],[.162,.134],[.159,.205],[.137,.275],[.067,.328],[.057,.423],[.084,.443],[.085,.459],[.072,.455],[.054,.375]],se,2.663,.542,.544,J),m([[2.71,.935,.544],[2.823,.959,.544],[2.878,.85,.544],[2.798,.757,.544]],.018,se,J),d(2.663,.981,.544,.078,.007,A,J),_(J,2.663,.542,.544,.55,.44,.7);let j=l(14381861,{roughness:.72});p([[0,0],[.094,.008],[.16,.061],[.165,.079],[.151,.079],[.086,.026],[0,.016]],x,2.59,.541,.95,J);for(let Y=0;Y<8;Y++){let q=2.59+C(Y*2.39)*.087,ht=.95+.078*H(Y*2.39);g(q,.602+(Y>5?.067:0),ht,.041,.039,.037,j,J)}for(let Y of[3.95]){D(J,3.2,1.456,Y,.095,1.37,.96,W);for(let q of[-.213,.213])D(J,3.142,1.456,Y+q,.045,1.193,.385,$);for(let q of[1.1,1.48,1.88])D(J,3.09,q,Y,.04,.034,.84,K)}let le=$d(s,J);Ld(s,J,rt,I,N,lt,W,A,$),P(rt),P(J);let jt=U(-.743,1.765,1.262,"lamp"),Kt=l(16768928,{map:r.washi,side:Me,roughness:.81,emissive:16767628,emissiveMap:r.washi}),At=l(11496240,{emissive:11489824});m([[0,.77,0],[0,.487,0],[0,.168,0]],.004,S,jt),u(0,.15,0,.041,.046,.054,A,jt);let ee=[[.052,.137],[.081,.119],[.118,.077],[.149,.019],[.167,-.047],[.174,-.103]];p(ee,Kt,0,0,0,jt);for(let Y=0;Y<14;Y++){let q=Y*y/7;m(ee.map(([ht,gt])=>[(ht+.002)*C(q),gt,(ht+.002)*H(q)]),.0025,At,jt)}for(let[Y,q]of[ee[0],ee.at(-1)])d(0,q,0,Y,.005,A,jt);let Ot=l(16764531,{emissive:16763766});g(0,-.046,0,.048,.057,.048,Ot,jt),jt.traverse(Y=>Y.castShadow=!1),P(jt);let zt=await Gd(r,s.illumination);zt.group.position.set(.69,.007,.714),zt.group.scale.setScalar(1.43),t.add(zt.group),_(t,.81,.007,.772,1.17,.54,.91),_(t,.676,.009,.802,.58,.4,.7),c(new Jn(7707391,7.6,6.8),4.47,2.56,-6.27),c(new Jn(16772557,2.1,3.4),.6,.96,1.81),c(new Jn(16761484,.12,3.8),2.46,1.52,1.36);let L=c(new Vr(8895231,1.6),2.8,4.8,-7.2);L.shadow.radius=3.1,L.castShadow=!0,Object.assign(L.shadow.camera,{left:-7,right:7,bottom:-4.6,top:5.7,near:.1,far:23}),L.shadow.camera.updateProjectionMatrix(),L.shadow.mapSize.set(2048,2048),L.shadow.normalBias=.006,L.shadow.bias=-2e-4;let M=c(new Jn(16763786,1,2.4),-.69,1.02,.54),ct=c(new kr(16764559,3.4,4,1.11,.82,2),-.743,1.67,1.262);ct.target=c(new we,-.81,.42,1.11),ct.castShadow=!0,ct.shadow.mapSize.set(1024,1024),ct.shadow.bias=-28e-5,ct.shadow.normalBias=.005;let Tt=c(new Jn(16755297,1.1,3.9),-.75,1.53,1.26);c(new Br(7506670,5522282,.48),0,1,0),c(new Jn(9628159,4.44,4.05),1.24,1.52,-.65);let yt=new Float32Array(2800*3);for(let Y=0;Y<yt.length;Y+=6)yt[Y]=a()*10-3,yt[Y+1]=a()*5,yt[Y+2]=-a()*7;let X=new ce,tt=new Pe(yt,3);X.setAttribute("position",tt);let V=new Ar(X,new ks({transparent:!0,opacity:.08,color:10406388,depthWrite:!1}));t.add(V);let G=o(2,2,Y=>{Y.fillStyle="#808080",Y.fillRect(0,0,2,2)}),st=Wd(i,t,e,a,G,null,G),R=new Gr,it=[];for(let Y of[J,rt,jt,...Jt])Y.traverse(q=>{q.isMesh&&!q.material.transparent&&it.push(q)});i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let Q=0,dt=0,ot=1,at=0,ut=0;return{pick(Y,q,ht){R.setFromCamera(new Ct(Y*2-1,1-q*2),e);let gt=R.intersectObjects(it,!1)[0],vt=2*Math.tan(e.fov*y/360)/Math.max(1,i.domElement.clientHeight);if(zt.touch(R.ray,vt*(ht?1:.35),gt?.distance??1/0))return{key:"cat"};for(let Mt=gt?.object;Mt;Mt=Mt.parent)if(F.has(Mt))return{key:F.get(Mt)}},pet(){dt=1},draw(Y,q){q.still||(Q+=Y),ot+=(+q.lamp-ot)*(1-Math.exp(-Y*3.4)),at+=(q.rain/3-at)*(1-Math.exp(-Y*1.67)),qt.color.setRGB(.55,1.35,2.1).multiplyScalar(Math.exp(-ut*32)*(1-.68*at));let ht=ut;if(ut+=(+q.tv-ut)*(1-Math.exp(-Y*1.8)),Jt[0].rotation.y=-ut*1.23,Jt[1].rotation.y=ut*1.23,Math.abs(ht-ut)>.001&&(i.shadowMap.needsUpdate=!0),L.intensity=1.6-.81*at,M.intensity=ot*.82,ct.intensity=ot*6.66,Tt.intensity=ot*.27,Kt.emissiveIntensity=ot*4.6,Ot.emissiveIntensity=ot*6.4,At.emissiveIntensity=ot*.98,s.illumination.set(ot,1-at*.51),Yt?.(Q),le(Q,at),E.update(Q,Y,at,q.still,ot),V.visible=at>.018,V.visible){V.material.opacity=at*.14;for(let gt=0;gt<yt.length;gt+=6){let vt=(yt[gt+1]-Y*(q.still?0:4.7)+5)%5;yt[gt+1]=vt,yt[gt+3]=yt[gt]+.012,yt[gt+4]=vt+.125,yt[gt+5]=yt[gt+2]}tt.needsUpdate=!0}zt.update(Q,Y,dt,q.sleep,q.still,ot),dt=Math.max(0,dt-Y*.25),st(Q,ot,at,dt,q.fx,!1,ut)}}}function Qd(i,t,e){let n,s,r,a,o,l=0,c=0,h,f=!1,u,d=new Map,g=new Map,v=new Map;function m(C,F=0){let U=n.createGain();return U.gain.value=F,U.connect(C),U}function p(C,F,U=.14){let O=n.currentTime,E=C.gain;if(E.cancelAndHoldAtTime)E.cancelAndHoldAtTime(O);else{let k=E.value;E.cancelScheduledValues(O),E.setValueAtTime(k,O)}E.linearRampToValueAtTime(F,O+U)}function _(C,F){if(l=C,c=F,!s)return;let U=s.gain,O=n.currentTime,E=(C-Date.now())/1e3;if(U.cancelAndHoldAtTime)U.cancelAndHoldAtTime(O);else{let z=U.value;U.cancelScheduledValues(O),U.setValueAtTime(z,O)}if(!C){U.linearRampToValueAtTime(1,O+1.6);return}if(E<=0){U.setValueAtTime(0,O);return}let k=Math.min(1.25,E*.05),W=Math.max(0,E-F/1e3);U.linearRampToValueAtTime(Math.min(1,(E-k)*1e3/F),O+k),W>k&&U.setValueAtTime(1,O+W),U.linearRampToValueAtTime(0,O+E)}function P(){if(!n){n=new AudioContext({latencyHint:"playback",sampleRate:32e3});let C=n.createDynamicsCompressor();C.threshold.value=-12,C.knee.value=6,C.ratio.value=5,C.attack.value=.012,C.release.value=.64,C.connect(n.destination),s=m(C,1),r=m(s),a=m(s);let F=n.createBiquadFilter();F.type="lowpass",F.frequency.value=2650,F.Q.value=-.1,F.connect(r),o=m(F);let U=n.createBuffer(1,n.sampleRate*3,n.sampleRate),O=U.getChannelData(0);for(let k=0;k<O.length;k++)O[k]=Math.random()-.5;let E=n.createBufferSource();E.buffer=U,E.loop=!0,E.connect(o),E.start(),_(l,c)}n.state!=="running"&&n.resume().catch(()=>e("device"))}async function b(C,F,U){let O=C==="purr"?.65:1.75,E=d.get(C);if(E&&F){E.level=F,E.gain&&p(E.gain,F,.75);return}if(!F){if(!E)return;if(d.delete(C),E.node){let W=n.currentTime;v.set(C,(W-E.began)%E.node.buffer.duration),p(E.gain,0,O),E.node.stop(W+O+.01),E.node.onended=()=>{E.node.disconnect(),E.gain.disconnect()}}return}let k={level:F};d.set(C,k);try{if(!g.has(C)){let w=fetch(i("room/"+C+".mp3")).then(I=>I.arrayBuffer()).then(I=>n.decodeAudioData(I));g.set(C,w)}let W=await g.get(C);if(C!=="music"&&!W.faded){let w=Math.floor(W.sampleRate*.012);for(let I=0;I<W.numberOfChannels;I++){let N=W.getChannelData(I);for(let $=0;$<w;$++){let K=.5-.5*Math.cos(Math.PI*$/w);N[$]*=K,N[N.length-$-1]*=K}}W.faded=!0}if(d.get(C)!==k)return;let z=n.createBufferSource();z.buffer=W,z.loop=!0,k.gain=m(U),z.connect(k.gain),k.node=z;let B=v.get(C)||0;k.began=n.currentTime-B,z.start(0,B),p(k.gain,k.level,O)}catch{g.delete(C),d.get(C)===k&&(d.delete(C),e(C))}}function A(){n&&(p(r,t.sound?t.ambience*.007:0,.32),p(a,t.music?t.volume*.0075:0,.55))}function S(){if(n){A(),clearTimeout(u),!t.sound&&!t.music&&(u=setTimeout(()=>{!t.sound&&!t.music&&n.state==="running"&&n.suspend().catch(()=>{})},2150)),b("music",t.music?1:0,a),b("night1",t.sound?t.rain?.13:.32:0,r),b("purr",t.sound&&f?.96:0,r);for(let C=1;C<=3;C++)b("rain"+C,t.sound&&C===t.rain?[0,.86,1.51,1.22][C]:0,r);b("frogs",t.sound?t.tv?.063:.21:0,r)}}function x(C,F,U,O){if(!n||!t.sound)return;let E=m(r),k=n.createOscillator(),W=n.currentTime;k.frequency.setValueAtTime(C,W),k.frequency.exponentialRampToValueAtTime(F,W+U),E.gain.setValueAtTime(1e-5,W),E.gain.linearRampToValueAtTime(O,W+.011),E.gain.exponentialRampToValueAtTime(1e-5,W+U),k.connect(E),k.start(),k.stop(W+U+.01),k.onended=()=>{E.disconnect(),k.disconnect()}}let y=-10;async function H(){if(!(!t.sound||n.currentTime-y<.83)){y=n.currentTime;try{g.has("chime")||g.set("chime",fetch(i("room/chime.mp3")).then(O=>O.arrayBuffer()).then(O=>n.decodeAudioData(O)));let C=await g.get("chime");if(!t.sound)return;let F=n.createBufferSource(),U=m(r,.24);F.buffer=C,F.connect(U),F.onended=()=>{F.disconnect(),U.disconnect()},F.start()}catch{g.delete("chime"),x(1216,1215,.76,.024)}}}return{init:P,sync:S,levels:A,schedule:_,chime:H,pet(){t.sound&&(f||(f=!0,S()),clearTimeout(h),h=setTimeout(()=>{f=!1,S()},4300))},plop(){x(309,805,.28,.046),x(215,370,.25,.034)},click(){x(845,477,.038,.019),x(285,115,.084,.043)},finish(){clearTimeout(h),f=!1,l=0,c=0,n&&(s.gain.cancelScheduledValues(n.currentTime),s.gain.setValueAtTime(0,n.currentTime),S(),v.clear())},wake(){_(l,c)}}}var Bt=i=>document.querySelector(i),Pn=i=>Array.from(document.querySelectorAll(i)),Cl=window.localAsset||(i=>i),Rn=Bt("#world"),Rl=Ne.clamp,_i=parent!==window&&new URLSearchParams(location.search).get("preview")==="1",$s=0,dh=0,af=_i?0:performance.now()+6200,fh=!1;function of(){af=performance.now()+6200}if(_i)addEventListener("message",i=>{i.origin!==location.origin||i.source!==parent||(i.data==="tn:pause"&&(fh=!0,Ul()),i.data==="tn:resume"&&(fh=!1,yn()))});else for(let i of["pointermove","pointerdown","wheel","keydown"])addEventListener(i,of,{passive:!0,capture:!0});var ia=matchMedia("(pointer:coarse)"),tr=matchMedia("(prefers-reduced-motion: reduce)"),js={};try{js=JSON.parse(localStorage.getItem("supa01"))||{}}catch{}var Vt={brightness:92,ambience:39,volume:44,still:tr.matches,savePower:!1,keepPanel:!1,fx:1},lf=Object.keys(Vt);for(let i of lf)typeof js[i]==typeof Vt[i]&&(i==="fx"&&![0,.57,1].includes(js[i])||(Vt[i]=typeof js[i]=="number"?Rl(js[i],i==="brightness"?10:0,100):js[i]));Object.assign(Vt,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function vh(){try{localStorage.setItem("supa01",JSON.stringify(Object.fromEntries(lf.map(i=>[i,Vt[i]]))))}catch{}}function sa(i,t){i.querySelector("svg")||i.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),i.querySelector("use").setAttribute("href","#i-"+t)}Pn("[data-i]").forEach(i=>sa(i,i.dataset.i));var Si=document.body,ca=document.createElement("div");ca.id="dimmer";Si.appendChild(ca);ia.matches&&(Bt("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0430\u0431\u0430\u0436\u0443\u0440\u0430, \u043A\u043E\u0442\u0430, \u043F\u043E\u0434\u043D\u043E\u0441\u0430 \u0438\u043B\u0438 \u0432\u043E\u0440\u043E\u0442.");var tf,hn=!1,Tl=!1,ef,ph=!1,_h=!1,un=null,bi=new Set,wl=-50,ti=()=>Bt("dialog[open]");function Gi(i,t=2500){clearTimeout(ef);let e=Bt("#notice");e.textContent=i,e.style.opacity=1,ef=setTimeout(()=>{e.style.opacity=0},t)}function wi(i=6800){clearTimeout(tf),Si.classList.remove("idle"),!Vt.keepPanel&&(tf=setTimeout(()=>{!ti()&&!un&&!Bt("button:focus-visible")&&!hn&&(Si.classList.add("idle"),Bt("#tip").hidden=!0)},i))}function Pl(i){if(i==="gallery")for(let t of document.querySelectorAll(".views img[data-src]"))t.src=t.dataset.src,delete t.dataset.src;hn||ti()||(un=null,bi.clear(),Bt("#tip").hidden=!0,Bt("#"+i).showModal(),wi())}Pn("dialog").forEach(i=>{i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-close]"))&&i.close()}),i.addEventListener("close",()=>{wi(),i.id==="air"&&clearInterval(df)})});Bt("#adjust").onclick=()=>Pl("mix");Bt("#views").onclick=()=>Pl("gallery");Bt("#full").hidden=!document.fullscreenEnabled;Bt("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Gi("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;sa(Bt("#full"),i?"small":"full"),Bt("#full").ariaLabel=i?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});Vt.flowers=!0;var Vn=Qd(Cl,Vt,i=>{(i==="music"||i==="device")&&(Vt.music=!1),i!=="music"&&(Vt.sound=!1),Il(),Vn.sync(),Gi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),cf=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function Il(){for(let i of["lamp","tv","rain","sound","music"])Bt("#"+i).setAttribute("aria-pressed",!!Vt[i]);Bt("#rain").dataset.level=Vt.rain,Bt("#rain").ariaLabel=cf[Vt.rain],sa(Bt("#sound"),Vt.sound?"audio":"quiet");for(let i of Pn("[data-bus]")){let t=i.dataset.bus;sa(i,t==="music"?Vt.music?"stop":"play":Vt.sound?"audio":"quiet"),i.setAttribute("aria-pressed",Vt[t])}Bt("#sound").ariaLabel=Vt.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",Bt("#record").textContent=Vt.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",sa(Bt(".disc"),Vt.music?"stop":"play"),Bt("#music").ariaLabel="\u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u043A\u0430\u0442\u0430 \xB7 "+(Vt.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function yh(i){if(!hn){if(i==="rain"?(Vt.rain=(Vt.rain+1)%4,Gi(cf[Vt.rain])):Vt[i]=!Vt[i],i==="music"||i==="sound"){if(Vt[i])try{Vn.init()}catch{Vt[i]=!1,Gi("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}i==="sound"&&Gi(Vt.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(i==="lamp"||i==="tv")&&Vn.click(),Il(),Vn.sync(),yn()}}for(let i of["lamp","tv","sound","rain","music"])Bt("#"+i).onclick=()=>yh(i);Pn("[data-bus]").forEach(i=>i.onclick=()=>yh(i.dataset.bus));Il();function ha(){Bt("#shade").style.opacity=1-Vt.brightness/100,Si.style.setProperty("--ui-bright",Math.min(1,.54+Vt.brightness/174)),Si.classList.toggle("still",Vt.still),Bt("#keepPanel").checked=Vt.keepPanel,Bt("#still").checked=Vt.still,Bt("#savePower").checked=Vt.savePower;for(let i of Pn("[data-fx]"))i.setAttribute("aria-pressed",Number(i.dataset.fx)===Vt.fx)}for(let i of Pn(".levels input")){i.value=Vt[i.id];let t=i.nextElementSibling;t.value=i.value+"%",i.oninput=()=>{Vt[i.id]=+i.value,t.value=i.value+"%",ha(),Vn.levels(),vh()}}for(let i of Pn("[data-fx]"))i.onclick=()=>{Vt.fx=Number(i.dataset.fx),ha(),vh(),yn()};for(let i of["still","savePower","keepPanel"])Bt("#"+i).onchange=t=>{Vt[i]=t.target.checked,ha(),vh(),wi(),i==="savePower"&&Sh(),yn()};tr.addEventListener("change",()=>{Vt.still=tr.matches,ha(),yn()});ha();var Mi=0,oa=0,hf=0,uf=0,df=0;function ff(){ti()?.close(),hn=!0,bi.clear(),un=null,Bt("#tip").hidden=!0,Bt("#wake").hidden=!1,Bt("#wake").focus({preventScroll:!0}),Bt("#stage").inert=!0,Pn(".chrome").forEach(i=>i.inert=!0),Ul()}function pf(){hn&&(hn=!1,Bt("#wake").hidden=!0,Bt("#stage").inert=!1,Pn(".chrome").forEach(i=>i.inert=!1),Tl&&(Tl=!1,Vn.wake(),Vt.sleep=0,ca.style.opacity=0),wi(),yn())}Bt("#dark").onclick=ff;Bt("#wake").onclick=pf;function er(){let i=Mi-Date.now(),t=Mi>0;if(t&&i<=0){mf();return}let e=Math.max(0,Math.ceil(i/1e3)),n=Math.floor(e/60)+":"+String(e%60).padStart(2,"0");Bt("#timer span").textContent=t?n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",Bt("#timer").ariaLabel=t?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",Bt("#timer").classList.toggle("selected",t),Bt("#timeinfo").textContent=t?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",Bt("#cancel").hidden=!t,Bt("#choose button").textContent=t?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",Vt.sleep=t?Rl(1-i/oa,0,1):0,Tl||(ca.style.opacity=Vt.sleep),ti()&&(ti().style.opacity=1-Vt.sleep*.78)}function Mh(){clearTimeout(hf),clearInterval(uf),Mi=oa=0;for(let i of Pn("dialog"))i.style.opacity=""}function mf(){Mi&&(Mh(),Tl=!0,Vt.music=Vt.sound=!1,Vn.finish(),Il(),ca.style.opacity=1,ff(),er())}function gf(i){Mh();let t=Math.round(i*6e4);Mi=Date.now()+t,oa=Math.min(6e4,t*.65),Vn.schedule(Mi,oa),hf=setTimeout(mf,t),uf=setInterval(er,500),er(),Bt("#timing").close(),Gi("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+i+" \u043C\u0438\u043D")}Bt("#timer").onclick=()=>{er(),Pl("timing")};for(let i of Pn("#minutes button"))i.ariaLabel=i.textContent+" \u043C\u0438\u043D\u0443\u0442",i.onclick=()=>{Bt("#amount").value=i.textContent,gf(+i.textContent)};Bt("#choose").onsubmit=i=>{i.preventDefault(),gf(+Bt("#amount").value)};Bt("#cancel").onclick=()=>{Mh(),er(),Vn.schedule(0,0),Bt("#timing").close(),Gi("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};Bt("#breath").onclick=()=>{Pl("air");let i=performance.now(),t="",e=()=>{let n=(performance.now()-i)/1e3%10,s=n<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";s!==t&&(t=s,Bt("#phase").textContent=s);let r=n<4?n/4:(10-n)/6;Bt("#halo").style.transform="scale("+(Vt.still?.82:.61+.37*(.5-.5*Math.cos(r*Math.PI)))+")"};e(),df=setInterval(e,50)};var ra,ei,nf,Cn,xi=0,Qs=0,xf=0,Vi=0,yi=0,Ll=0,mh=44,sf,la=1;function mv(i){let[t,e,n,s,r,a,o]=us[i];return la<1&&([e,n,s,r,a,o]=hh[i]),[e,n,s,r,a,o]}var Dl=!0;function gv(){let i=document.getElementById("tilt3"),t=document.getElementById("still"),e={apply(){},reset(){},active:!1};if(_i||!navigator.maxTouchPoints||!window.isSecureContext)return e;let n=window.DeviceMotionEvent||window.DeviceOrientationEvent;if(!n)return e;let s=i.parentElement,r=document.getElementById("tiltHint");s.parentElement.hidden=!1;let a={ru:["\u041D\u0430\u043A\u043B\u043E\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u0414\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u043F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],uk:["\u041D\u0430\u0445\u0438\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u041F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u0445\u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043A\u0430\u043C\u0435\u0440\u0443.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],en:["Phone tilt","Tilt your phone gently to look around.","Sensor unavailable. Swipe to look around."],es:["Inclinaci\xF3n del m\xF3vil","Inclina el m\xF3vil para mirar alrededor.","Sensor no disponible. Desliza el dedo."],pt:["Inclina\xE7\xE3o do celular","Incline o celular para olhar ao redor.","Sensor indispon\xEDvel. Deslize o dedo."],de:["Handy neigen","Neige das Handy, um dich umzusehen.","Sensor nicht verf\xFCgbar. Wische stattdessen."],fr:["Inclinaison du t\xE9l\xE9phone","Incline le t\xE9l\xE9phone pour regarder autour de toi.","Capteur indisponible. Glisse le doigt."],ja:["\u7AEF\u672B\u306E\u50BE\u304D","\u30B9\u30DE\u30DB\u3092\u3086\u3063\u304F\u308A\u50BE\u3051\u3066\u898B\u56DE\u305B\u307E\u3059\u3002","\u30BB\u30F3\u30B5\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],ko:["\uD734\uB300\uD3F0 \uAE30\uC6B8\uC774\uAE30","\uD734\uB300\uD3F0\uC744 \uCC9C\uCC9C\uD788 \uAE30\uC6B8\uC5EC \uB458\uB7EC\uBCF4\uC138\uC694.","\uC13C\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uC4F8\uC5B4\uBCF4\uC138\uC694."],zh:["\u503E\u659C\u624B\u673A","\u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5373\u53EF\u73AF\u987E\u56DB\u5468\u3002","\u4F20\u611F\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6ED1\u52A8\u5C4F\u5E55\u3002"]},o=new URLSearchParams(location.search).get("lang")||document.documentElement.lang,l=a[o]||a.en;s.querySelector("label").textContent=l[0],r.textContent=l[1];let c=null,h=0,f=0,u=0,d=0,g,v=0,m=0,p,_=!1,P=Math.PI/180;function b(){c=null,h=f=0}function A(y=!1){m++,_=i.checked=!1,clearTimeout(p),b(),removeEventListener("devicemotion",S),removeEventListener("deviceorientation",S),r.textContent=l[y?2:1],u=d=0}function S(y){if(!_||document.hidden||hn||Vt.still||Vt.sleep)return;let H,C,F;if(y.type==="devicemotion"){let B=y.accelerationIncludingGravity;if(!B||![B.x,B.y,B.z].every(Number.isFinite))return;let w=/Android/i.test(navigator.userAgent)?-1:1;H=B.x*w,C=B.y*w,F=B.z*w}else{if(!Number.isFinite(y.beta)||!Number.isFinite(y.gamma))return;let B=y.beta*P,w=y.gamma*P;H=Math.sin(w)*Math.cos(B),C=-Math.sin(B),F=-Math.cos(w)*Math.cos(B)}let U=Math.hypot(H,C,F);if(U<.7||U>13)return;clearTimeout(p);let O=(screen.orientation?.angle??window.orientation??0)*P,E=(H*Math.cos(O)-C*Math.sin(O))/U,k=(H*Math.sin(O)+C*Math.cos(O))/U,W=performance.now();(!c||g!==O||W-v>1250)&&(c=[E,k,F/U],g=O),v=W;let z=B=>Math.sign(B)*Math.max(0,Math.abs(B)-.019);h=-.25*Math.tanh(2.3*z(E-c[0])),f=.16*Math.tanh(2.5*z((k-c[1])*c[2]-(F/U-c[2])*c[1]))}i.onchange=async()=>{if(!i.checked)return A();let y=++m;try{if(typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted"){y===m&&A(!0);return}if(y!==m||Vt.still)return;_=!0,b(),r.textContent=l[1],addEventListener(window.DeviceMotionEvent?"devicemotion":"deviceorientation",S,{passive:!0}),p=setTimeout(()=>{!document.hidden&&!c&&A(!0)},5e3)}catch{y===m&&A(!0)}};function x(){i.disabled=Vt.still,Vt.still&&A(),s.style.opacity=Vt.still?".55":"1"}return x(),t.addEventListener("change",()=>queueMicrotask(x)),tr.addEventListener("change",()=>queueMicrotask(x)),addEventListener("pagehide",()=>A()),document.addEventListener("visibilitychange",b),{reset:b,get active(){return _},apply(y,H){if(!_)return;if(Vt.still||Vt.sleep){A();return}if(un||ti())return;let C=1-Math.exp(-H*5.2);u+=(h-u)*C,d+=(f-d)*C,y.rotation.y+=u,y.rotation.x+=d}}}var gh=gv();function Al(i){gh.reset(),$s=0,_i||of(),xi=i,Dl=!0,[Qs,xf,Vi,yi,Ll,mh]=mv(i);for(let[t,e]of Pn(".views button").entries())e.setAttribute("aria-current",+e.dataset.view===i);Cn&&(Cn.fov=vf(),Cn.updateProjectionMatrix()),yn()}function vf(){if(la<1)return mh;let i=Math.max(1,Math.min(1.33,1.67/la));return Ne.radToDeg(2*Math.atan(Math.tan(Ne.degToRad(mh/2))*i))}function ds(i){if(!(!ei||!us[i])){if(bi.clear(),un=null,Bt("#tip").hidden=!0,ti()?.close(),clearTimeout(sf),Vt.still){Al(i),Bt("#curtain").style.opacity=0;return}Bt("#curtain").style.opacity=1,sf=setTimeout(()=>{Al(i),requestAnimationFrame(()=>requestAnimationFrame(()=>Bt("#curtain").style.opacity=0))},395)}}for(let[i,[t]]of us.entries()){let e=document.createElement("button"),n=new Image;n.alt="",n.decoding="async",n.dataset.src=Cl("room/v"+i+".jpg"),e.append(n,t),e.title=i>18?t:t+" \xB7 "+(i<10?(i+1)%10:["P","I","U","Y","K","H","J","N","L"][i-10]),e.dataset.view=i,e.onclick=()=>ds(i),Bt(".views").append(e)}function Sh(){if(la=innerWidth/innerHeight,!ra||!Cn)return;Dl&&Al(xi),Cn.aspect=la,Cn.fov=vf(),Cn.updateProjectionMatrix();let i=_i?96e4:Vt.savePower?89e4:ia.matches?13e5:31e5,t=Math.min(Vt.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(i/(innerWidth*innerHeight)));ra.setPixelRatio(t),ra.setSize(innerWidth,innerHeight,!1),yn()}addEventListener("resize",Sh);function _f(i,t){Dl=!1;let e=Qs-Math.sin(yi)*i+Math.cos(yi)*t,n=Vi-Math.cos(yi)*i-Math.sin(yi)*t;if(xi===16||xi===18||xi>=19){Math.hypot(e-us[xi][1],n-us[xi][3])<.43&&(Qs=e,Vi=n);return}let s=(r,a)=>r>-1.8&&r<3.1&&a<4.55&&a>-2.6&&(a<0||r>.23-a*.42)&&!(r>2.12&&a<.35&&a>0);s(e,Vi)&&(Qs=e),(s(Qs,n)||Vi<=-.88&&n>Vi)&&(Vi=n)}function El(i){return ei?.pick(i.clientX/innerWidth,i.clientY/innerHeight,i.pointerType==="touch"||i.pointerType==="pen")}var xv={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0410\u0431\u0430\u0436\u0443\u0440",tea:"\u041A \u0447\u0430\u044E",tv:"\u0412\u043E\u0440\u043E\u0442\u0430",flowers:"\u0413\u0435\u0440\u0430\u043D\u044C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435",gardenLamp:"\u0422\u0435\u043F\u043B\u0438\u0446\u0430"};function Nl(i){if(!i)return;let t=i.key;if(t==="cat"){ei.pet(),Vn.pet(),yn();return}if(t==="clock"){Bt("#timer").click();return}let e={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[t];if(e!=null){ds(xi===e?0:e);return}["lamp","tv","music","blind"].includes(t)&&yh(t)}Rn.onpointerdown=i=>{if(un||!ei||i.button!==0||hn||i.defaultPrevented)return;Bt("#tip").hidden=!0,Rn.setPointerCapture(i.pointerId);let t=El(i);un={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:yi,pitch:Ll,hit:t,moved:!1},t?.key==="cat"&&Nl(t)};Rn.onpointermove=i=>{let t=un;if(!t){if(i.pointerType!=="mouse"||i.timeStamp-wl<64)return;wl=i.timeStamp;let s=El(i)?.key;Rn.style.cursor=s?"pointer":"grab";let r=Bt("#tip");if(r.hidden=!s,!s)return;r.textContent=xv[s],r.style.left=Math.min(i.clientX+16,innerWidth-r.offsetWidth-12)+"px",r.style.top=Math.max(9,i.clientY-47)+"px";return}if(i.pointerId!==t.id)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(Math.hypot(e,n)>6&&(t.moved=!0),t.hit?.key==="cat"){i.timeStamp-wl>80&&El(i)?.key==="cat"&&(wl=i.timeStamp,Nl(t.hit));return}t.moved&&(Dl=!1,yi=t.yaw+e*Math.min(.005,2.8/innerHeight),Ll=Rl(t.pitch+n*Math.min(.004,2/innerHeight),-1.27,1.22),yn())};Rn.onpointerleave=()=>{Bt("#tip").hidden=!0};Rn.onpointercancel=Rn.onlostpointercapture=i=>{un?.id===i.pointerId&&(un=null)};Rn.onpointerup=i=>{let t=un;i.pointerId===t?.id&&(un=null,!t.moved&&t.hit&&t.hit.key!=="cat"&&Math.hypot(i.clientX-t.x,i.clientY-t.y)<9&&El(i)?.key===t.hit.key&&Nl(t.hit))};Rn.onwheel=i=>{ei&&!i.ctrlKey&&(_f(Rl(-i.deltaY*.0012,-.18,.18),0),yn())};for(let i of["pointermove","pointerdown","wheel","focusin"])addEventListener(i,t=>{hn||(i==="pointerdown"&&Si.classList.contains("idle")&&t.preventDefault(),wi())},{passive:i!=="pointerdown",capture:!0});addEventListener("keydown",i=>{if(hn){i.preventDefault(),i.repeat||pf();return}if(wi(),i.metaKey||i.altKey||i.ctrlKey||ti()||i.repeat)return;if(i.code==="Escape"){Bt("#tip").hidden=!0,Si.classList.add("idle");return}if(i.code==="Space"&&i.target.closest("button"))return;let t={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[i.code];if(t){i.preventDefault();let e=Bt("#"+t);e.hidden||e.click();return}if(/^Digit[0-9]$/.test(i.code)){ds((+i.code.slice(-1)+9)%10);return}if(["KeyJ","KeyN","KeyL"].includes(i.code)){ds(16+["KeyJ","KeyN","KeyL"].indexOf(i.code));return}if(i.code==="KeyK"||i.code==="KeyH"){ds(i.code==="KeyK"?14:15);return}if(i.code==="KeyU"||i.code==="KeyY"){ds(i.code==="KeyU"?12:13);return}if(i.code==="KeyP"||i.code==="KeyI"){ds(i.code==="KeyP"?10:11);return}if(i.code==="KeyC"&&ei){Nl({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(bi.add(i.code),i.preventDefault(),yn())});addEventListener("keyup",i=>bi.delete(i.code));addEventListener("blur",()=>{bi.clear(),un=null});var Ks=(...i)=>Number(i.some(t=>bi.has(t))),vi=0,na=0,xh=0,bh=0;function yn(){xh=performance.now()+5300,ei&&!hn&&!document.hidden&&!vi&&!_h&&(clearTimeout(bh),vi=requestAnimationFrame(aa))}function Ul(){cancelAnimationFrame(vi),vi=0,na=0,clearTimeout(bh)}function aa(i){if(vi=0,fh||hn||!ei||document.hidden||_h)return;let t=na?(i-na)*.001:.05,e=Si.classList.contains("idle")||!!ti();if(na&&t<.96/(_i?20:Vt.savePower?e?12:18:e?24:ia.matches?30:48)){vi=requestAnimationFrame(aa);return}na=i;let n=Ks("KeyW","ArrowUp")-Ks("KeyS","ArrowDown"),s=Ks("KeyD")-Ks("KeyA"),r=Ks("ArrowLeft")-Ks("ArrowRight"),a=Math.min(.09,t);(n||s||r)&&(yi+=r*a*1.14,_f(n*a*1.03,s*a*1.03),xh=i+1500),Cn.position.set(Qs,xf,Vi);let o=!gh.active&&!Vt.still&&!tr.matches&&!Vt.sleep&&(_i||!ia.matches&&!un&&!ti()&&!bi.size&&i>af);$s+=(Number(o)-$s)*(1-Math.exp(-a*(o?.54:1.55))),(Vt.still||tr.matches)&&($s=0),dh+=a*(_i?.214:.163)*$s;let l=$s*(_i?1.38:1)*(xi===0?1:.48);if(Cn.rotation.set(Ll+l*.009*Math.sin(.71*dh+.35),yi+l*.022*Math.sin(dh),0,"YXZ"),gh.apply(Cn,a),ei.draw(Math.min(t,.13),Vt),ph||(yf(),requestAnimationFrame(()=>requestAnimationFrame(()=>wi(ia.matches?11800:8400)))),Vt.still&&i>xh&&ph){bh=setTimeout(()=>{!hn&&!document.hidden&&!vi&&(vi=requestAnimationFrame(aa))},Math.min(6e4,60030-Date.now()%6e4));return}vi=requestAnimationFrame(aa)}document.addEventListener("visibilitychange",()=>{if(document.hidden){Ul(),bi.clear();return}Mi&&(er(),Mi&&Vn.schedule(Mi,oa)),hn||(wi(),yn())});function yf(){ph=!0,Si.classList.add("ready"),setTimeout(()=>Bt("#load").hidden=!0,875)}function rf(){_h=!0,Ul(),Rn.hidden=!0,Bt("#stage").style.backgroundImage='url("'+Cl("room/poster.jpg")+'")';for(let i of["views","lamp","tv","rain","looks","still","savePower"]){let t=Bt("#"+i);t.matches("input")?t.parentNode.hidden=!0:t.hidden=!0}Bt(".caption").hidden=!0,yf(),wi(),Gi("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function vv(){window.roomProgress(15);try{Cn=new He(44,1,.025,80),nf=new ji,ra=new vl({canvas:Rn,antialias:!0,powerPreference:"default"}),Rn.addEventListener("webglcontextlost",i=>{i.preventDefault(),rf()}),Sh(),window.roomProgress(19),ei=await jd(ra,nf,Cn,Cl),window.roomProgress(89),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),Al(0),aa(performance.now())}catch(i){console.error(i),rf()}}vv();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
