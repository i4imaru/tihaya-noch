var fu=0,_c=1,du=2;var cs=1,pu=2,js=3,hi=0,hn=1,St=2,hs=0,Qs=1,us=2,yc=3,Mc=4,mu=5;var fs=100,gu=101,xu=102,vu=103,_u=104,yu=200,Mu=201,Su=202,bu=203,Sc=204,bc=205,wu=206,Tu=207,Au=208,Eu=209,Cu=210,Ru=211,Pu=212,Iu=213,Lu=214,Ho=0,Wo=1,Xo=2,zs=3,qo=4,Yo=5,Zo=6,Jo=7,wc=0,Du=1,Nu=2,ui=0,Tc=1,Ac=2,Ec=3,Xr=4,Cc=5,Rc=6,Pc=7;var Ic=300,ds=301,er=302,Aa=303,Ea=304,bi=1e3,ni=1001,wi=1002,en=1003,Uu=1004;var qr=1005;var tn=1006,Ca=1007;var Ei=1008,Lc=1008,rn=1009,Dc=1010,Nc=1011,tr=1012,Ra=1013,Cn=1014,Kn=1015,_n=1016,Pa=1017,Ia=1018,ps=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,$n=1023,Ti=1026,Ci=1027,zc=1028,La=1029,Yi=1030,Da=1031;var Na=1033,Yr=33776,Zr=33777,Jr=33778,Kr=33779,Ua=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,ka=37492,Va=37496,Ga=37488,Ha=37489,$r=37490,Wa=37491,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,Ka=37813,$a=37814,ja=37815,Qa=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,ll=36283,cl=36284,jr=36285,hl=36286;var Sr=2300,Ko=2301,ko=2302,cc=2303,hc=2400,uc=2401,fc=2402;var Fu=3200;var ul=0,Ou=1,Jt="",cn="srgb",br="srgb-linear",wr="linear",It="srgb";var Vo=7680;var Bu=519,zu=512,ku=513,Vu=514,kc=515,Gu=516,Hu=517,Vc=518,Gc=519,Hc=35044,Wc=35048;var Xc="300 es",Nn=2e3,ks=2001;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Md(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=Vs("canvas");return i.style.display="block",i}var Ih={},Gs=null;function Tr(...i){let e="THREE."+i.shift();Gs?Gs("log",e,...i):console.log(e,...i)}function Xu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=Xu(i);let e="THREE."+i.shift();if(Gs)Gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Xu(i);let e="THREE."+i.shift();if(Gs)Gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xr(...i){let e=i.join(" ");e in Ih||(Ih[e]=!0,ht(...i))}function qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yu={[Ho]:Ho,[Xo]:Zo,[qo]:qo,[zs]:Yo,[Wo]:Wo,[Zo]:Xo,[Jo]:Jo,[Yo]:zs},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,vr=Math.PI/180,Hs=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function qc(i,e){return(i%e+e)%e}function Sd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bd(i,e,t){return i!==e?(t-i)/(e-i):0}function _r(i,e,t){return(1-t)*i+t*e}function wd(i,e,t,n){return _r(i,e,1-Math.exp(-t*n))}function Td(i,e=1){return e-Math.abs(qc(i,e*2)-e)}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rd(i,e){return i+Math.random()*(e-i)}function Pd(i){return i*(.5-Math.random())}function Id(i){i!==void 0&&(Lh=i);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ld(i){return i*vr}function Dd(i){return i*Hs}function Nd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ud(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),u=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*u,a*h,a*c);break;default:ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zc(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jc(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ms={DEG2RAD:vr,RAD2DEG:Hs,generateUUID:Zi,clamp:yt,euclideanModulo:qc,mapLinear:Sd,inverseLerp:bd,lerp:_r,damp:wd,pingpong:Td,smoothstep:Ad,smootherstep:Ed,randInt:Cd,randFloat:Rd,randFloatSpread:Pd,seededRandom:Id,degToRad:Ld,radToDeg:Dd,isPowerOfTwo:Nd,ceilPowerOfTwo:Ud,floorPowerOfTwo:Yc,setQuaternionFromProperEuler:Fd,normalize:Jc,denormalize:Zc},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],x=r[o+2],b=r[o+3];if(d!==b||l!==f||c!==u||h!==x){let p=l*f+c*u+h*x+d*b;p<0&&(f=-f,u=-u,x=-x,b=-b,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),L=Math.sin(_);m=Math.sin(m*_)/L,a=Math.sin(a*_)/L,l=l*m+f*a,c=c*m+u*a,h=h*m+x*a,d=d*m+b*a}else{l=l*m+f*a,c=c*m+u*a,h=h*m+x*a,d=d*m+b*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],x=r[o+3];return e[t]=a*x+h*d+l*u-c*f,e[t+1]=l*x+h*f+c*d-a*u,e[t+2]=c*x+h*u+a*f-l*d,e[t+3]=h*x-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d-f*u*x;break;case"YXZ":this._x=f*h*d+c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d+f*u*x;break;case"ZXY":this._x=f*h*d-c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d-f*u*x;break;case"ZYX":this._x=f*h*d-c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d+f*u*x;break;case"YZX":this._x=f*h*d+c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d-f*u*x;break;case"XZY":this._x=f*h*d-c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d+f*u*x;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new q,Dh=new Un,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],x=n[8],b=s[0],p=s[3],m=s[6],_=s[1],L=s[4],S=s[7],C=s[2],w=s[5],g=s[8];return r[0]=o*b+a*_+l*C,r[3]=o*p+a*L+l*w,r[6]=o*m+a*S+l*g,r[1]=c*b+h*_+d*C,r[4]=c*p+h*L+d*w,r[7]=c*m+h*S+d*g,r[2]=f*b+u*_+x*C,r[5]=f*p+u*L+x*w,r[8]=f*m+u*S+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,x=t*d+n*f+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=u*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(e,t)),this}rotate(e){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new pt,Nh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let i={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jt?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[br]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Nh,fromXYZ:Uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Nh,fromXYZ:Uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var wt=Od();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Vs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vl(s[o].image)):r.push(Vl(s[o]))}else r=Vl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var zd=0,Gl=new q,mn=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=tn,o=Ei,a=$n,l=rn,c=i.DEFAULT_ANISOTROPY,h=Jt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Zi(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case wi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case wi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ic;mn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],x=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+b)<.1&&Math.abs(x+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(c+1)/2,S=(u+1)/2,C=(m+1)/2,w=(h+f)/4,g=(d+b)/4,y=(x+p)/4;return L>S&&L>C?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=w/n,r=g/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-x)*(p-x)+(d-b)*(d-b)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(d-b)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,f,u,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,u,x,b,p)}set(e,t,n,s,r,o,a,l,c,h,d,f,u,x,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=x,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,x=a*h,b=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+x*c,t[5]=f-b*c,t[9]=-a*l,t[2]=b-f*c,t[6]=x+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,x=c*h,b=c*d;t[0]=f+b*a,t[4]=x*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-x,t[6]=b+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,x=c*h,b=c*d;t[0]=f-b*a,t[4]=-o*d,t[8]=x+u*a,t[1]=u+x*a,t[5]=o*h,t[9]=b-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,x=a*h,b=a*d;t[0]=l*h,t[4]=x*c-u,t[8]=f*c+b,t[1]=l*d,t[5]=b*c+f,t[9]=u*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,x=a*l,b=a*c;t[0]=l*h,t[4]=b-f*d,t[8]=x*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+x,t[10]=f-b*d}else if(e.order==="XZY"){let f=o*l,u=o*c,x=a*l,b=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+b,t[5]=o*h,t[9]=u*d-x,t[2]=x*d-u,t[6]=a*h,t[10]=b*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kd,e,Vd)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Oi.crossVectors(n,Tn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Oi.crossVectors(n,Tn)),Oi.normalize(),mo.crossVectors(Tn,Oi),s[0]=Oi.x,s[4]=mo.x,s[8]=Tn.x,s[1]=Oi.y,s[5]=mo.y,s[9]=Tn.y,s[2]=Oi.z,s[6]=mo.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],x=n[2],b=n[6],p=n[10],m=n[14],_=n[3],L=n[7],S=n[11],C=n[15],w=s[0],g=s[4],y=s[8],k=s[12],T=s[1],B=s[5],F=s[9],X=s[13],D=s[2],J=s[6],re=s[10],$=s[14],z=s[3],P=s[7],G=s[11],W=s[15];return r[0]=o*w+a*T+l*D+c*z,r[4]=o*g+a*B+l*J+c*P,r[8]=o*y+a*F+l*re+c*G,r[12]=o*k+a*X+l*$+c*W,r[1]=h*w+d*T+f*D+u*z,r[5]=h*g+d*B+f*J+u*P,r[9]=h*y+d*F+f*re+u*G,r[13]=h*k+d*X+f*$+u*W,r[2]=x*w+b*T+p*D+m*z,r[6]=x*g+b*B+p*J+m*P,r[10]=x*y+b*F+p*re+m*G,r[14]=x*k+b*X+p*$+m*W,r[3]=_*w+L*T+S*D+C*z,r[7]=_*g+L*B+S*J+C*P,r[11]=_*y+L*F+S*re+C*G,r[15]=_*k+L*X+S*$+C*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],x=e[3],b=e[7],p=e[11],m=e[15],_=l*u-c*f,L=a*u-c*d,S=a*f-l*d,C=o*u-c*h,w=o*f-l*h,g=o*d-a*h;return t*(b*_-p*L+m*S)-n*(x*_-p*C+m*w)+s*(x*L-b*C+m*g)-r*(x*S-b*w+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],x=e[12],b=e[13],p=e[14],m=e[15],_=t*a-n*o,L=t*l-s*o,S=t*c-r*o,C=n*l-s*a,w=n*c-r*a,g=s*c-r*l,y=h*b-d*x,k=h*p-f*x,T=h*m-u*x,B=d*p-f*b,F=d*m-u*b,X=f*m-u*p,D=_*X-L*F+S*B+C*T-w*k+g*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/D;return e[0]=(a*X-l*F+c*B)*J,e[1]=(s*F-n*X-r*B)*J,e[2]=(b*g-p*w+m*C)*J,e[3]=(f*w-d*g-u*C)*J,e[4]=(l*T-o*X-c*k)*J,e[5]=(t*X-s*T+r*k)*J,e[6]=(p*S-x*g-m*L)*J,e[7]=(h*g-f*S+u*L)*J,e[8]=(o*F-a*T+c*y)*J,e[9]=(n*T-t*F-r*y)*J,e[10]=(x*w-b*S+m*_)*J,e[11]=(d*S-h*w-u*_)*J,e[12]=(a*k-o*B-l*y)*J,e[13]=(t*B-n*k+s*y)*J,e[14]=(b*L-x*C-p*_)*J,e[15]=(h*C-d*L+f*_)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,x=r*d,b=o*h,p=o*d,m=a*d,_=l*c,L=l*h,S=l*d,C=n.x,w=n.y,g=n.z;return s[0]=(1-(b+m))*C,s[1]=(u+S)*C,s[2]=(x-L)*C,s[3]=0,s[4]=(u-S)*w,s[5]=(1-(f+m))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(x+L)*g,s[9]=(p-_)*g,s[10]=(1-(f+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),x,b;if(l)x=r/(o-r),b=o*r/(o-r);else if(a===Nn)x=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===ks)x=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),x,b;if(l)x=1/(o-r),b=o/(o-r);else if(a===Nn)x=-2/(o-r),b=-(o+r)/(o-r);else if(a===ks)x=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new q,Wn=new Tt,kd=new q(0,0,0),Vd=new q(1,1,1),Oi=new q,mo=new q,Tn=new q,Fh=new Tt,Oh=new Un,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,Bh=new q,Ss=new Un,gi=new Tt,go=new q,hr=new q,Hd=new q,Wd=new Un,zh=new q(1,0,0),kh=new q(0,1,0),Vh=new q(0,0,1),Gh={type:"added"},Xd={type:"removed"},bs={type:"childadded",child:null},Hl={type:"childremoved",child:null},nn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Zn,n=new Un,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new pt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(hr,go,this.up):gi.lookAt(go,hr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(gi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),bs.child=e,this.dispatchEvent(bs),bs.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xd),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new q(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,x=.005;c.inputState.pinching&&f>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=qc(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return wt.workingToColorSpace(dn.copy(this),e),Math.round(yt(dn.r*255,0,255))*65536+Math.round(yt(dn.g*255,0,255))*256+Math.round(yt(dn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=cn){wt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(xo);let n=_r(Bi.h,xo.h,t),s=_r(Bi.s,xo.s,t),r=_r(Bi.l,xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new mt;mt.NAMES=Zu;var ss=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new q,xi=new q,Xl=new q,vi=new q,ws=new q,Ts=new q,Hh=new q,ql=new q,Yl=new q,Zl=new q,Jl=new Bt,Kl=new Bt,$l=new Bt,Mi=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),xi.subVectors(n,t),Xl.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(xi),l=Xn.dot(Xl),c=xi.dot(xi),h=xi.dot(Xl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-u-x,x,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jl.setScalar(0),Kl.setScalar(0),$l.setScalar(0),Jl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),xi.subVectors(e,t),Xn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Xn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Ts.subVectors(r,n),ql.subVectors(e,n);let l=ws.dot(ql),c=Ts.dot(ql);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,s);let h=ws.dot(Yl),d=Ts.dot(Yl);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ws,o);Zl.subVectors(e,r);let u=ws.dot(Zl),x=Ts.dot(Zl);if(x>=0&&u<=x)return t.copy(r);let b=u*c-l*x;if(b<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Ts,a);let p=h*x-u*d;if(p<=0&&d-h>=0&&u-x>=0)return Hh.subVectors(r,s),a=(d-h)/(d-h+(u-x)),t.copy(s).addScaledVector(Hh,a);let m=1/(p+b+f);return o=b*m,a=f*m,t.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),_o.subVectors(this.max,ur),As.subVectors(e.a,ur),Es.subVectors(e.b,ur),Cs.subVectors(e.c,ur),zi.subVectors(Es,As),ki.subVectors(Cs,Es),es.subVectors(As,Cs);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-es.z,es.y,zi.z,0,-zi.x,ki.z,0,-ki.x,es.z,0,-es.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-es.y,es.x,0];return!jl(t,As,Es,Cs,_o)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,As,Es,Cs,_o))?!1:(yo.crossVectors(zi,ki),t=[yo.x,yo.y,yo.z],jl(t,As,Es,Cs,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new q,new q,new q,new q,new q,new q,new q,new q],qn=new q,vo=new Fn,As=new q,Es=new q,Cs=new q,zi=new q,ki=new q,es=new q,ur=new q,_o=new q,yo=new q,ts=new q;function jl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qt=new q,Mo=new Ye,Yd=0,pn=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.array)}};var Er=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zd=new Fn,fr=new q,Ql=new q,si=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Ql)),this.expandByPoint(fr.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jd=0,Dn=new Tt,ec=new nn,Rs=new q,An=new Fn,dr=new Fn,jt=new q,Pt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?Cr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(An.min,dr.min),An.expandByPoint(jt),jt.addVectors(An.max,dr.max),An.expandByPoint(jt)):(An.expandByPoint(dr.min),An.expandByPoint(dr.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),jt.add(Rs)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new q,l[k]=new q;let h=new q,d=new q,f=new q,u=new Ye,x=new Ye,b=new Ye,p=new q,m=new q;function _(k,T,B){c[k]=c[T]=c[B]=1,h.fromBufferAttribute(n,k),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,B),u.fromBufferAttribute(r,k),x.fromBufferAttribute(r,T),b.fromBufferAttribute(r,B),d.sub(h),f.sub(h),x.sub(u),b.sub(u);let F=1/(x.x*b.y-b.x*x.y);isFinite(F)&&(p.copy(d).multiplyScalar(b.y).addScaledVector(f,-x.y).multiplyScalar(F),m.copy(f).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar(F),a[k].add(p),a[T].add(p),a[B].add(p),l[k].add(m),l[T].add(m),l[B].add(m))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let k=0,T=L.length;k<T;++k){let B=L[k],F=B.start,X=B.count;for(let D=F,J=F+X;D<J;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new q,C=new q,w=new q,g=new q;function y(k){w.fromBufferAttribute(s,k),g.copy(w);let T=a[k];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),C.crossVectors(g,T);let F=C.dot(l[k])<0?-1:1;o.setXYZW(k,S.x,S.y,S.z,F)}for(let k=0,T=n.count;k<T;++k)c[k]&&y(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,d=new q;if(e)for(let f=0,u=e.count;f<u;f+=3){let x=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,x=0;for(let b=0,p=l.length;b<p;b++){a.isInterleavedBufferAttribute?u=l[b]*a.data.stride+a.offset:u=l[b]*h;for(let m=0;m<h;m++)f[x++]=c[u++]}return new pn(f,h,d)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new q,Rr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.data.array)}},tc=new q,Kd=new q,$d=new pt,Yn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$d.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jd=0,ri=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Qs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=bc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ys=class extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ps,pr=new q,Is=new q,Ls=new q,Ds=new Ye,mr=new Ye,Ju=new Tt,So=new q,gr=new q,bo=new q,Xh=new Ye,nc=new Ye,qh=new Ye,Pr=class extends nn{constructor(e=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ea(t,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Rr(n,3,0,!1)),Ps.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Ps,this.material=e,this.center=new Ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Ju.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wo(So.set(-.5,-.5,0),Ls,o,Is,s,r),wo(gr.set(.5,-.5,0),Ls,o,Is,s,r),wo(bo.set(.5,.5,0),Ls,o,Is,s,r),Xh.set(0,0),nc.set(1,0),qh.set(1,1);let a=e.ray.intersectTriangle(So,gr,bo,!1,pr);if(a===null&&(wo(gr.set(-.5,.5,0),Ls,o,Is,s,r),nc.set(0,1),a=e.ray.intersectTriangle(So,bo,gr,!1,pr),a===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:Mi.getInterpolation(pr,So,gr,bo,Xh,nc,qh,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function wo(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(mr.x=r*Ds.x-s*Ds.y,mr.y=s*Ds.x+r*Ds.y):mr.copy(Ds),i.copy(e),i.x+=mr.x,i.y+=mr.y,i.applyMatrix4(Ju)}var yi=new q,ic=new q,To=new q,Ao=new q,Zs=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ic.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Ao.copy(this.origin).sub(ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(To),a=Ao.dot(this.direction),l=-Ao.dot(To),c=Ao.lengthSq(),h=Math.abs(1-o*o),d,f,u,x;if(h>0)if(d=o*l-a,f=o*a-l,x=r*h,d>=0)if(f>=-x)if(f<=x){let b=1/h;d*=b,f*=b,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ic).addScaledVector(To,f),u}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,x=t.x-o.x,b=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,L=n.z-o.z,S=Math.abs(l),C=Math.abs(c),w=Math.abs(h),g,y,k,T,B,F,X,D,J,re,$,z;if(S>=C&&S>=w?(k=l,F=d,J=x,z=m,l>=0?(g=c,y=h,T=f,B=u,X=b,D=p,re=_,$=L):(g=h,y=c,T=u,B=f,X=p,D=b,re=L,$=_)):C>=w?(k=c,F=f,J=b,z=_,c>=0?(g=h,y=l,T=u,B=d,X=p,D=x,re=L,$=m):(g=l,y=h,T=d,B=u,X=x,D=p,re=m,$=L)):(k=h,F=u,J=p,z=L,h>=0?(g=l,y=c,T=d,B=f,X=x,D=b,re=m,$=_):(g=c,y=l,T=f,B=d,X=b,D=x,re=_,$=m)),k===0)return null;let P=g/k,G=y/k,W=1/k,j=T-P*F,H=B-G*F,M=X-P*J,Z=D-G*J,te=re-P*z,ce=$-G*z,he=te*Z-ce*M,fe=j*ce-H*te,ie=M*H-Z*j;if(s){if(he<0||fe<0||ie<0)return null}else if((he<0||fe<0||ie<0)&&(he>0||fe>0||ie>0))return null;let Me=he+fe+ie;if(Me===0)return null;let Ue=W*(he*F+fe*J+ie*z);return(Me>0?Ue<0:Ue>0)?null:this.at(Ue/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yh=new Tt,ns=new Zs,Eo=new si,Zh=new q,Co=new q,Ro=new q,Po=new q,sc=new q,Io=new q,Jh=new q,Lo=new q,zt=class extends nn{constructor(e=new Pt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(sc.fromBufferAttribute(d,e),o?Io.addScaledVector(sc,h):Io.addScaledVector(sc.sub(t),h))}t.add(Io)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Eo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Eo,Zh)===null||ns.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Yh.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=f.length;x<b;x++){let p=f[x],m=o[p.materialIndex],_=Math.max(p.start,u.start),L=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let S=_,C=L;S<C;S+=3){let w=a.getX(S),g=a.getX(S+1),y=a.getX(S+2);s=Do(this,m,e,n,c,h,d,w,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let p=x,m=b;p<m;p+=3){let _=a.getX(p),L=a.getX(p+1),S=a.getX(p+2);s=Do(this,o,e,n,c,h,d,_,L,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,b=f.length;x<b;x++){let p=f[x],m=o[p.materialIndex],_=Math.max(p.start,u.start),L=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let S=_,C=L;S<C;S+=3){let w=S,g=S+1,y=S+2;s=Do(this,m,e,n,c,h,d,w,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let p=x,m=b;p<m;p+=3){let _=p,L=p+1,S=p+2;s=Do(this,o,e,n,c,h,d,_,L,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Qd(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===hi,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:i}}function Do(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Co),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Po);let h=Qd(i,e,t,n,Co,Ro,Po,Jh);if(h){let d=new q;Mi.getBarycoord(Jh,Co,Ro,Po,d),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,l,c,d,new Ye)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,l,c,d,new Ye)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,d,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new q,materialIndex:0};Mi.getNormal(Co,Ro,Po,f.normal),h.face=f,h.barycoord=d}return h}var ta=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=en,h=en,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=new si,ep=new Ye(.5,.5),No=new q,ai=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],x=r[8],b=r[9],p=r[10],m=r[11],_=r[12],L=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,u-h,m-x,C-_).normalize(),s[1].setComponents(c+o,u+h,m+x,C+_).normalize(),s[2].setComponents(c+a,u+d,m+b,C+L).normalize(),s[3].setComponents(c-a,u-d,m-b,C-L).normalize(),n)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,u-f,m-p,C-S).normalize();else if(s[4].setComponents(c-l,u-f,m-p,C-S).normalize(),t===Nn)s[5].setComponents(c+l,u+f,m+p,C+S).normalize();else if(t===ks)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=ep.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kh=new Tt,na=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ai),n[s].setFromProjectionMatrix(Kh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ai),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ia=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$h=new Tt,dc=new Zs,Uo=new si,Fo=new q,Ir=class extends nn{constructor(e=new Pt,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;$h.copy(s).invert(),dc.copy(e.ray).applyMatrix4($h);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let x=f,b=u;x<b;x++){let p=c.getX(x);Fo.fromBufferAttribute(d,p),jh(Fo,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let x=f,b=u;x<b;x++)Fo.fromBufferAttribute(d,x),jh(Fo,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jh(i,e,t,n,s,r,o){let a=dc.distanceSqToPoint(i);if(a<t){let l=new q;dc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Lr=class extends mn{constructor(e=[],t=ds,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gi=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends mn{constructor(e,t,n=Cn,s,r,o,a=en,l=en,c,h=Ti,d=1){if(h!==Ti&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dr=class extends Jn{constructor(e,t=Cn,n=ds,s,r,o=en,a=en,l,c=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},On=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function x(b,p,m,_,L,S,C,w,g,y,k){let T=S/g,B=C/y,F=S/2,X=C/2,D=w/2,J=g+1,re=y+1,$=0,z=0,P=new q;for(let G=0;G<re;G++){let W=G*B-X;for(let j=0;j<J;j++){let H=j*T-F;P[b]=H*_,P[p]=W*L,P[m]=D,c.push(P.x,P.y,P.z),P[b]=0,P[p]=0,P[m]=w>0?1:-1,h.push(P.x,P.y,P.z),d.push(j/g),d.push(1-G/y),$+=1}}for(let G=0;G<y;G++)for(let W=0;W<g;W++){let j=f+W+J*G,H=f+W+J*(G+1),M=f+(W+1)+J*(G+1),Z=f+(W+1)+J*G;l.push(j,H,Z),l.push(H,M,Z),z+=6}a.addGroup(u,z,k),u+=z,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ur=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new q,h=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],x=0,b=[],p=n/2,m=0;_(),o===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2));function _(){let S=new q,C=new q,w=0,g=(t-e)/n;for(let y=0;y<=r;y++){let k=[],T=y/r,B=T*(t-e)+e;for(let F=0;F<=s;F++){let X=F/s,D=X*l+a,J=Math.sin(D),re=Math.cos(D);C.x=B*J,C.y=-T*n+p,C.z=B*re,d.push(C.x,C.y,C.z),S.set(J,g,re).normalize(),f.push(S.x,S.y,S.z),u.push(X,1-T),k.push(x++)}b.push(k)}for(let y=0;y<s;y++)for(let k=0;k<r;k++){let T=b[k][y],B=b[k+1][y],F=b[k+1][y+1],X=b[k][y+1];(e>0||k!==0)&&(h.push(T,B,X),w+=3),(t>0||k!==r-1)&&(h.push(B,F,X),w+=3)}c.addGroup(m,w,0),m+=w}function L(S){let C=x,w=new Ye,g=new q,y=0,k=S===!0?e:t,T=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*T,0),f.push(0,T,0),u.push(.5,.5),x++;let B=x;for(let F=0;F<=s;F++){let D=F/s*l+a,J=Math.cos(D),re=Math.sin(D);g.x=k*re,g.y=p*T,g.z=k*J,d.push(g.x,g.y,g.z),f.push(0,T,0),w.x=J*.5+.5,w.y=re*.5*T+.5,u.push(w.x,w.y),x++}for(let F=0;F<s;F++){let X=C+F,D=B+F;S===!0?h.push(D,D+1,X):h.push(D+1,D,X),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let L=new q,S=new q,C=new q;for(let w=0;w<t.length;w+=3)u(t[w+0],L),u(t[w+1],S),u(t[w+2],C),l(L,S,C,_)}function l(_,L,S,C){let w=C+1,g=[];for(let y=0;y<=w;y++){g[y]=[];let k=_.clone().lerp(S,y/w),T=L.clone().lerp(S,y/w),B=w-y;for(let F=0;F<=B;F++)F===0&&y===w?g[y][F]=k:g[y][F]=k.clone().lerp(T,F/B)}for(let y=0;y<w;y++)for(let k=0;k<2*(w-y)-1;k++){let T=Math.floor(k/2);k%2===0?(f(g[y][T+1]),f(g[y+1][T]),f(g[y][T])):(f(g[y][T+1]),f(g[y+1][T+1]),f(g[y+1][T]))}}function c(_){let L=new q;for(let S=0;S<r.length;S+=3)L.x=r[S+0],L.y=r[S+1],L.z=r[S+2],L.normalize().multiplyScalar(_),r[S+0]=L.x,r[S+1]=L.y,r[S+2]=L.z}function h(){let _=new q;for(let L=0;L<r.length;L+=3){_.x=r[L+0],_.y=r[L+1],_.z=r[L+2];let S=p(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;o.push(S,1-C)}x(),d()}function d(){for(let _=0;_<o.length;_+=6){let L=o[_+0],S=o[_+2],C=o[_+4],w=Math.max(L,S,C),g=Math.min(L,S,C);w>.9&&g<.1&&(L<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),C<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,L){let S=_*3;L.x=e[S+0],L.y=e[S+1],L.z=e[S+2]}function x(){let _=new q,L=new q,S=new q,C=new q,w=new Ye,g=new Ye,y=new Ye;for(let k=0,T=0;k<r.length;k+=9,T+=6){_.set(r[k+0],r[k+1],r[k+2]),L.set(r[k+3],r[k+4],r[k+5]),S.set(r[k+6],r[k+7],r[k+8]),w.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),y.set(o[T+4],o[T+5]),C.copy(_).add(L).add(S).divideScalar(3);let B=p(C);b(w,T+0,_,B),b(g,T+2,L,B),b(y,T+4,S,B)}}function b(_,L,S,C){C<0&&_.x===1&&(o[L]=_.x-1),S.x===0&&S.z===0&&(o[L]=C/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ye:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,l=new Tt;for(let u=0;u<=e;u++){let x=u/e;s[u]=this.getTangentAt(x,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(yt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,x))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(yt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ra=class extends Fr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Qh=new q,eu=new q,rc=new Kc,oc=new Kc,ac=new Kc,sn=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(eu.subVectors(s[0],s[1]).add(s[0]),c=eu);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),u),b=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);b<1e-4&&(b=1),x<1e-4&&(x=b),p<1e-4&&(p=b),rc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,x,b,p),oc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,x,b,p),ac.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,x,b,p)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),oc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ac.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(rc.calc(l),oc.calc(l),ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function tp(i,e){let t=1-i;return t*t*e}function np(i,e){return 2*(1-i)*i*e}function ip(i,e){return i*i*e}function yr(i,e,t,n){return tp(i,e)+np(i,t)+ip(i,n)}function sp(i,e){let t=1-i;return t*t*t*e}function rp(i,e){let t=1-i;return 3*t*t*i*e}function op(i,e){return 3*(1-i)*i*i*e}function ap(i,e){return i*i*i*e}function Mr(i,e,t,n,s){return sp(i,e)+rp(i,t)+op(i,n)+ap(i,s)}var oa=class extends zn{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(e,s.x,r.x,o.x,a.x),Mr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends zn{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(e,s.x,r.x,o.x,a.x),Mr(e,s.y,r.y,o.y,a.y),Mr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends zn{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends zn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends zn{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(yr(e,s.x,r.x,o.x),yr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends zn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(yr(e,s.x,r.x,o.x),yr(e,s.y,r.y,o.y),yr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(tu(a,l.x,c.x,h.x,d.x),tu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},lp=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:sn,CubicBezierCurve:oa,CubicBezierCurve3:aa,EllipseCurve:Fr,LineCurve:la,LineCurve3:ca,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Or,SplineCurve:ua});var rs=class i extends sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},os=class i extends Pt{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new q,f=new Ye,u=new q,x=new q,b=new q,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,u.x=m*1,u.y=-p,u.z=m*0,b.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,u.x=m*1,u.y=-p,u.z=m*0,x.copy(u),u.x+=b.x,u.y+=b.y,u.z+=b.z,u.normalize(),l.push(u.x,u.y,u.z),b.copy(x)}for(let _=0;_<=t;_++){let L=n+_*h*s,S=Math.sin(L),C=Math.cos(L);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*S,d.y=e[w].y,d.z=e[w].x*C,o.push(d.x,d.y,d.z),f.x=_/t,f.y=w/(e.length-1),a.push(f.x,f.y);let g=l[3*w+0]*S,y=l[3*w+1],k=l[3*w+0]*C;c.push(g,y,k)}}for(let _=0;_<t;_++)for(let L=0;L<e.length-1;L++){let S=L+_*e.length,C=S,w=S+e.length,g=S+e.length+1,y=S+1;r.push(C,w,y),r.push(g,y,w)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Wt=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,u=[],x=[],b=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let L=0;L<c;L++){let S=L*d-r;x.push(S,-_,0),b.push(0,0,1),p.push(L/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let L=_+c*m,S=_+c*(m+1),C=_+1+c*(m+1),w=_+1+c*m;u.push(L,S,w),u.push(S,C,w)}this.setIndex(u),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var li=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new q,f=new q,u=[],x=[],b=[],p=[];for(let m=0;m<=n;m++){let _=[],L=m/n,S=o+L*a,C=e*Math.cos(S),w=Math.sqrt(e*e-C*C),g=0;m===0&&o===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let k=y/t,T=s+k*r;d.x=-w*Math.cos(T),d.y=C,d.z=w*Math.sin(T),x.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),p.push(k+g,1-L),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let L=h[m][_+1],S=h[m][_],C=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&u.push(L,S,w),(m!==n-1||l<Math.PI)&&u.push(S,C,w)}this.setIndex(u),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new q,u=new q,x=new q;for(let b=0;b<=n;b++){let p=o+b/n*a;for(let m=0;m<=s;m++){let _=m/s*r;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),x.subVectors(u,f).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,_=(s+1)*(b-1)+p-1,L=(s+1)*(b-1)+p,S=(s+1)*b+p;l.push(m,_,S),l.push(_,L,S)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ci=class i extends Pt{constructor(e=new Or(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new Ye,h=new q,d=[],f=[],u=[],x=[];b(),this.setIndex(x),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2));function b(){for(let L=0;L<t;L++)p(L);p(r===!1?t:0),_(),m()}function p(L){h=e.getPointAt(L/t,h);let S=o.normals[L],C=o.binormals[L];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,y=Math.sin(g),k=-Math.cos(g);l.x=k*S.x+y*C.x,l.y=k*S.y+y*C.y,l.z=k*S.z+y*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let L=1;L<=t;L++)for(let S=1;S<=s;S++){let C=(s+1)*(L-1)+(S-1),w=(s+1)*L+(S-1),g=(s+1)*L+S,y=(s+1)*(L-1)+S;x.push(C,w,y),x.push(w,g,y)}}function _(){for(let L=0;L<=t;L++)for(let S=0;S<=s;S++)c.x=L/t,c.y=S/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new lp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nu(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=gs(i[t]);for(let s in n)e[s]=n[s]}return e}function nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Ku={clone:gs,merge:gn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},as=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var da=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:r=e,a=2*t-n;break;case fc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:o=e,l=2*n-t;break;case fc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,x=(n-t)/(s-t),b=x*x,p=b*x,m=-f*p+2*f*b-f*x,_=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*x+1,L=(-1-u)*p+(1.5+u)*b+.5*x,S=u*p-u*b;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+_*o[c+C]+L*o[l+C]+S*o[d+C];return r}},ga=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},xa=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},va=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),b=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*b+o[l+p]*x;return r}let f=a*2,u=e-1;for(let x=0;x!==a;++x){let b=o[c+x],p=o[l+x],m=u*f+x*2,_=d[m],L=d[m+1],S=e*f+x*2,C=h[S],w=h[S+1],g=dp(n,t,_,C,s);r[x]=$u(g,b,L,w,p)}return r}};function $u(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$u(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=fp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new va(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Md(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[f+x]||b!==t[u+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ko;var Wi=class extends En{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Sr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var ya=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="number";var Ma=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},zr=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends En{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Sr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="vector";var Go={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ru(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ru(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ru(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ba=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],x=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new ba,Js=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,wa=class extends Js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Go.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Us.get(o);d===void 0&&(d=[],Us.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Vs("img");function l(){h(),t&&t(this);let d=Us.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Go.remove(`image:${e}`);let f=Us.get(this)||[];for(let u=0;u<f.length;u++){let x=f[u];x.onError&&x.onError(d)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Go.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var qi=class extends Js{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new wa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ks=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kr=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lc=new Tt,ou=new q,au=new q,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new q,zo=new Un,ti=new q,Gr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,zo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bo,zo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new q,lu=new Ye,cu=new Ye,Qt=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,lu,cu),t.subVectors(cu,lu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pc=class extends Vr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Ai=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ls=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Vr{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fs=-90,Os=1,$s=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Fs,Os,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Fs,Os,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Fs,Os,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Fs,Os,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Fs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ta=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",pp=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",mp="[^"+jc.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),xp=/(WCOD+)?/.source.replace("WCOD",mp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),yp=new RegExp("^"+gp+xp+vp+_p+"$"),Mp=["material","materials","bones","map"],gc=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=gc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var hu=new Tt,Wr=class{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(e,t=!0,n=[]){return xc(e,this,n,t),n.sort(uu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,n,t);return n.sort(uu),n}};function uu(i,e){return i.distance-e.distance}function xc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xc(r[o],e,t,!0)}}var vc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function eh(i,e,t,n){let s=Sp(n);switch(t){case Oc:return i*e;case zc:return i*e/s.components*s.byteLength;case La:return i*e/s.components*s.byteLength;case Yi:return i*e*2/s.components*s.byteLength;case Da:return i*e*2/s.components*s.byteLength;case Bc:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case Na:return i*e*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Ua:case Oa:return Math.max(i,8)*Math.max(e,8)/2;case za:case ka:case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case $r:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rl:case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jr:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sp(i){switch(i){case rn:case Dc:return{byteLength:1,components:1};case tr:case Nc:case _n:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case Cn:case Ra:case Kn:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,x)=>u.start-x.start);let f=0;for(let u=1;u<d.length;u++){let x=d[f],b=d[u];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++f,d[f]=b)}d.length=f+1;for(let u=0,x=d.length;u<x;u++){let b=d[u];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,Sm=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,$0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Tp,alphahash_pars_fragment:Ap,alphamap_fragment:Ep,alphamap_pars_fragment:Cp,alphatest_fragment:Rp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Np,begin_vertex:Up,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Hp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:$p,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:em,colorspace_pars_fragment:tm,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:vm,lights_phong_fragment:_m,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:Sm,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Tm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Nm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:km,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Hm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:$m,opaque_fragment:jm,packing:Qm,premultiplied_alpha_fragment:e0,project_vertex:t0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:f0,skinnormal_vertex:d0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:_0,uv_pars_fragment:y0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:b0,background_vert:w0,background_frag:T0,backgroundCube_vert:A0,backgroundCube_frag:E0,cube_vert:C0,cube_frag:R0,depth_vert:P0,depth_frag:I0,distance_vert:L0,distance_frag:D0,equirect_vert:N0,equirect_frag:U0,linedashed_vert:F0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:z0,meshlambert_vert:k0,meshlambert_frag:V0,meshmatcap_vert:G0,meshmatcap_frag:H0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:Z0,meshphysical_frag:J0,meshtoon_vert:K0,meshtoon_frag:$0,points_vert:j0,points_frag:Q0,shadow_vert:eg,shadow_frag:tg,sprite_vert:ng,sprite_frag:ig},Ke={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},di={basic:{uniforms:gn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:gn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:gn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:gn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:gn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new mt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:gn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:gn([Ke.points,Ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:gn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:gn([Ke.common,Ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:gn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:gn([Ke.sprite,Ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:gn([Ke.common,Ke.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:gn([Ke.lights,Ke.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};di.physical={uniforms:gn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var dl={r:0,b:0,g:0},sg=new Tt,Sf=new pt;Sf.set(-1,0,0,0,1,0,0,0,1);function rg(i,e,t,n,s,r){let o=new mt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(_){let L=_.isScene===!0?_.background:null;if(L&&L.isTexture){let S=_.backgroundBlurriness>0;L=e.get(L,S)}return L}function x(_){let L=!1,S=u(_);S===null?p(o,a):S&&S.isColor&&(p(S,1),L=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,L){let S=u(L);S&&S.isCubeTexture?(c===void 0&&(c=new zt(new On(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:gs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(L.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=wt.getTransfer(S.colorSpace)!==It,(h!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new zt(new Wt(2,2),new Gt({name:"BackgroundMaterial",uniforms:gs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=wt.getTransfer(S.colorSpace)!==It,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,L){_.getRGB(dl,$c(i)),t.buffers.color.setClear(dl.r,dl.g,dl.b,L,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,L=1){o.set(_),a=L,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:x,addToRenderList:b,dispose:m}}function og(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(B,F,X,D,J){let re=!1,$=d(B,D,X,F);r!==$&&(r=$,c(r.object)),re=u(B,D,X,J),re&&x(B,D,X,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,S(B,F,X,D),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function d(B,F,X,D){let J=D.wireframe===!0,re=n[F.id];re===void 0&&(re={},n[F.id]=re);let $=B.isInstancedMesh===!0?B.id:0,z=re[$];z===void 0&&(z={},re[$]=z);let P=z[X.id];P===void 0&&(P={},z[X.id]=P);let G=P[J];return G===void 0&&(G=f(l()),P[J]=G),G}function f(B){let F=[],X=[],D=[];for(let J=0;J<t;J++)F[J]=0,X[J]=0,D[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:D,object:B,attributes:{},index:null}}function u(B,F,X,D){let J=r.attributes,re=F.attributes,$=0,z=X.getAttributes();for(let P in z)if(z[P].location>=0){let W=J[P],j=re[P];if(j===void 0&&(P==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),P==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),W===void 0||W.attribute!==j||j&&W.data!==j.data)return!0;$++}return r.attributesNum!==$||r.index!==D}function x(B,F,X,D){let J={},re=F.attributes,$=0,z=X.getAttributes();for(let P in z)if(z[P].location>=0){let W=re[P];W===void 0&&(P==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),P==="instanceColor"&&B.instanceColor&&(W=B.instanceColor));let j={};j.attribute=W,W&&W.data&&(j.data=W.data),J[P]=j,$++}r.attributes=J,r.attributesNum=$,r.index=D}function b(){let B=r.newAttributes;for(let F=0,X=B.length;F<X;F++)B[F]=0}function p(B){m(B,0)}function m(B,F){let X=r.newAttributes,D=r.enabledAttributes,J=r.attributeDivisors;X[B]=1,D[B]===0&&(i.enableVertexAttribArray(B),D[B]=1),J[B]!==F&&(i.vertexAttribDivisor(B,F),J[B]=F)}function _(){let B=r.newAttributes,F=r.enabledAttributes;for(let X=0,D=F.length;X<D;X++)F[X]!==B[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function L(B,F,X,D,J,re,$){$===!0?i.vertexAttribIPointer(B,F,X,J,re):i.vertexAttribPointer(B,F,X,D,J,re)}function S(B,F,X,D){b();let J=D.attributes,re=X.getAttributes(),$=F.defaultAttributeValues;for(let z in re){let P=re[z];if(P.location>=0){let G=J[z];if(G===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(G=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(G=B.instanceColor)),G!==void 0){let W=G.normalized,j=G.itemSize,H=e.get(G);if(H===void 0)continue;let M=H.buffer,Z=H.type,te=H.bytesPerElement,ce=Z===i.INT||Z===i.UNSIGNED_INT||G.gpuType===Ra;if(G.isInterleavedBufferAttribute){let he=G.data,fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ie=G.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Me=0;Me<P.locationSize;Me++)m(P.location+Me,he.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<P.locationSize;Me++)p(P.location+Me);i.bindBuffer(i.ARRAY_BUFFER,M);for(let Me=0;Me<P.locationSize;Me++)L(P.location+Me,j/P.locationSize,Z,W,fe*te,(ie+j/P.locationSize*Me)*te,ce)}else{if(G.isInstancedBufferAttribute){for(let he=0;he<P.locationSize;he++)m(P.location+he,G.meshPerAttribute);B.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let he=0;he<P.locationSize;he++)p(P.location+he);i.bindBuffer(i.ARRAY_BUFFER,M);for(let he=0;he<P.locationSize;he++)L(P.location+he,j/P.locationSize,Z,W,j*te,j/P.locationSize*he*te,ce)}}else if($!==void 0){let W=$[z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(P.location,W);break;case 3:i.vertexAttrib3fv(P.location,W);break;case 4:i.vertexAttrib4fv(P.location,W);break;default:i.vertexAttrib1fv(P.location,W)}}}}_()}function C(){k();for(let B in n){let F=n[B];for(let X in F){let D=F[X];for(let J in D){let re=D[J];for(let $ in re)h(re[$].object),delete re[$];delete D[J]}}delete n[B]}}function w(B){if(n[B.id]===void 0)return;let F=n[B.id];for(let X in F){let D=F[X];for(let J in D){let re=D[J];for(let $ in re)h(re[$].object),delete re[$];delete D[J]}}delete n[B.id]}function g(B){for(let F in n){let X=n[F];for(let D in X){let J=X[D];if(J[B.id]===void 0)continue;let re=J[B.id];for(let $ in re)h(re[$].object),delete re[$];delete J[B.id]}}}function y(B){for(let F in n){let X=n[F],D=B.isInstancedMesh===!0?B.id:0,J=X[D];if(J!==void 0){for(let re in J){let $=J[re];for(let z in $)h($[z].object),delete $[z];delete J[re]}delete X[D],Object.keys(X).length===0&&delete n[F]}}}function k(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:p,disableUnusedAttributes:_}}function ag(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==$n&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let y=g===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==rn&&g!==Kn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:L,maxFragmentUniforms:S,maxSamples:C,samples:w}}function cg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let x=d.clippingPlanes,b=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,L=_*4,S=m.clippingState||null;l.value=S,S=h(x,f,L,u);for(let C=0;C!==L;++C)S[C]=t[C];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,x){let b=d!==null?d.length:0,p=null;if(b!==0){if(p=l.value,x!==!0||p===null){let m=u+b*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let L=0,S=u;L!==b;++L,S+=4)o.copy(d[L]).applyMatrix4(_,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var to=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:hs});r.uniforms.tEquirect.value=t;let o=new zt(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=tn),new $s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qu=256,hg=3,ug=20,bf=256,wf=16,fg=3,dg=new q,pg=new mt,ml=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new zt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=dg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,x=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(pg));let p=new $s(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,Yc(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===er?this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),n=Math.log2(e)-hg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mg(),this._integrationMaterial=gg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(bf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ef(i,e,t){return new to(i,{minFilter:Ei,generateMipmaps:e,type:_n,colorSpace:br,depthBuffer:t})}function no(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:hn,blending:hs,depthTest:!1,depthWrite:!1})}function mg(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function gg(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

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
	`)}function xg(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`)}function tf(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nf(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Aa||u===Ea)if(e.has(f)){let x=e.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let b=new to(x.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),a(b.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,x=u===Aa||u===Ea,b=u===ds||u===er;if(x||b){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ml(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return x&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new ml(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===Aa?f.mapping=ds:u===Ea&&(f.mapping=er),f}function l(f){let u=0,x=6;for(let b=0;b<x;b++)f[b]!==void 0&&u++;return u===x}function c(f){let u=f.target;u.removeEventListener("dispose",c);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _g(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xr("WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function d(x){let b=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let _=b!==null?b.array.length:p.array.length/3-1,L=p.count>=65535?Cr:Er,S=new L(Math.ceil(_/3)*6,1),C=S.array;if(b!==null){let g=b.array;m=b.version;for(let y=0,k=0;y<_;y+=3){let T=g[y+0],B=g[y+1],F=g[y+2];C[k++]=T,C[k++]=B,C[k++]=B,C[k++]=F,C[k++]=F,C[k++]=T}}else{m=p.version;for(let g=0,y=0;g<_;g+=3){let k=g+0,T=g+1,B=g+2;C[y++]=k,C[y++]=T,C[y++]=T,C[y++]=B,C[y++]=B,C[y++]=k}}S.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,S)}function f(x){let b=r.get(x);if(b){let p=x.index;p!==null&&b.version<p.version&&d(x)}else d(x);return r.get(x)}function u(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Mg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let b=0;for(let p=0;p<u;p++)b+=f[p];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bg(i,e,t){let n=new WeakMap,s=new Bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let k=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],L=0;u===!0&&(L=1),x===!0&&(L=2),b===!0&&(L=3);let S=a.attributes.position.count*L,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*C*4*d),g=new Ar(w,S,C,d);g.type=Kn,g.needsUpdate=!0;let y=L*4;for(let T=0;T<d;T++){let B=p[T],F=m[T],X=_[T],D=S*C*4*T;for(let J=0;J<B.count;J++){let re=J*y;u===!0&&(s.fromBufferAttribute(B,J),w[D+re+0]=s.x,w[D+re+1]=s.y,w[D+re+2]=s.z,w[D+re+3]=0),x===!0&&(s.fromBufferAttribute(F,J),w[D+re+4]=s.x,w[D+re+5]=s.y,w[D+re+6]=s.z,w[D+re+7]=0),b===!0&&(s.fromBufferAttribute(X,J),w[D+re+8]=s.x,w[D+re+9]=s.y,w[D+re+10]=s.z,w[D+re+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new Ye(S,C)},n.set(a,f),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let x=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Tg={[Tc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function Ag(i,e,t,n,s,r){let o=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(h,d),u=new ls(-1,1,1,-1,0,1),x=null,b=null,p=!1,m,_=null,L=[],S=!1;this.setSize=function(C,w){o.setSize(C,w),a!==null&&a.setSize(C,w),l!==null&&l.setSize(C,w);for(let g=0;g<L.length;g++){let y=L[g];y.setSize&&y.setSize(C,w)}},this.setEffects=function(C){L=C,S=L.length>0&&L[0].isRenderPass===!0;let w=o.width,g=o.height;L.length>0&&a===null&&(a=new Zt(w,g,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(w,g,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&L.some(k=>k.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Jn(w,g),r===!0&&(c.format=Ci,c.type=ps)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let k=0;k<L.length;k++){let T=L[k];T.setSize&&T.setSize(w,g),y&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(C,w){if(p||C.toneMapping===ui&&L.length===0)return!1;if(_=w,w!==null){let g=w.width,y=w.height;(o.width!==g||o.height!==y)&&this.setSize(g,y)}return S===!1&&C.setRenderTarget(o),m=C.toneMapping,C.toneMapping=ui,!0},this.hasRenderPass=function(){return S},this.end=function(C,w){C.toneMapping=m,p=!0;let g=o,y=a;for(let k=0;k<L.length;k++){let T=L[k];T.enabled!==!1&&(T.render(C,y,g,w),T.needsSwap!==!1&&(g=y,y=y===a?l:a))}if(x!==C.outputColorSpace||b!==C.toneMapping){x=C.outputColorSpace,b=C.toneMapping,d.defines={},wt.getTransfer(x)===It&&(d.defines.SRGB_TRANSFER="");let k=Tg[b];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(_),C.render(f,u),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Tf=new mn,Af=new Jn(1,1),Ef=new Dr(1),Cf=new Ar,Rf=new Qo,Pf=new Lr,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=rf[e];t===void 0&&(t=new Int32Array(e),rf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),$t(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),$t(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),$t(t,n)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(Af):r=Tf,t.setTexture2D(e||r,s)}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rf,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(Ef):r=Pf,t.setTextureCube(e||r,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function qg(i){switch(i){case 5126:return Eg;case 35664:return Cg;case 35665:return Rg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jg(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qg(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e1(i,e){i.uniform1iv(this.addr,e)}function t1(i,e){i.uniform2iv(this.addr,e)}function n1(i,e){i.uniform3iv(this.addr,e)}function i1(i,e){i.uniform4iv(this.addr,e)}function s1(i,e){i.uniform1uiv(this.addr,e)}function r1(i,e){i.uniform2uiv(this.addr,e)}function o1(i,e){i.uniform3uiv(this.addr,e)}function a1(i,e){i.uniform4uiv(this.addr,e)}function l1(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(Af):o=Tf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rf,r[o])}function h1(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(Ef):o=Pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function u1(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cf,r[o])}function f1(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return Kg;case 35674:return $g;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f1(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function cf(i,e){i.seq.push(e),i.map[e.id]=e}function d1(i,e,t){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),o=th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cf(t,c===void 0?new ih(a,i,e):new sh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new rh(a),cf(t,d)),t=d}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);d1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p1=37297,m1=0;function g1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var uf=new pt;function x1(i){wt._getMatrix(uf,wt.workingColorSpace,i);let e=`mat3( ${uf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ff(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+g1(i.getShaderSource(e),a)}else return r}function v1(i,e){let t=x1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _1={[Tc]:"Linear",[Ac]:"Reinhard",[Ec]:"Cineon",[Xr]:"ACESFilmic",[Rc]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function y1(i,e){let t=_1[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new q;function M1(){wt.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function b1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function eo(i){return i!==""}function df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(T1,A1)}function A1(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return oh(t)}var E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(E1,C1)}function C1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var R1={[cs]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function P1(i){return R1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I1={[er]:"ENVMAP_MODE_REFRACTION"};function L1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D1={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function N1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D1[i.combine]||"ENVMAP_BLENDING_NONE"}function U1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=P1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L1(t),d=N1(t),f=S1(t),u=b1(r),x=s.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(eo).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(b=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?xt.tonemapping_pars_fragment:"",t.toneMapping!==ui?y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,v1("linearToOutputTexel",t.outputColorSpace),M1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),o=oh(o),o=df(o,t),o=pf(o,t),a=oh(a),a=df(a,t),a=pf(a,t),o=mf(o),a=mf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+b+o,L=m+p+a,S=hf(s,s.VERTEX_SHADER,_),C=hf(s,s.FRAGMENT_SHADER,L);s.attachShader(x,S),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(T){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(C)||"",D=B.trim(),J=F.trim(),re=X.trim(),$=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,C);else{let P=ff(s,S,"vertex"),G=ff(s,C,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+P+`
`+G)}else D!==""?ht("WebGLProgram: Program Info Log:",D):(J===""||re==="")&&(z=!1);z&&(T.diagnostics={runnable:$,programLog:D,vertexShader:{log:J,prefix:b},fragmentShader:{log:re,prefix:p}})}s.deleteShader(S),s.deleteShader(C),g=new nr(s,x),y=w1(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(x,p1)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=C,this}var F1=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=F1++,this.code=e,this.usedTimes=0}};function O1(i){return i===Yi||i===$r||i===jr}function B1(i,e,t,n,s,r){let o=new Xs,a=new ah,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,k,T,B,F){let X=T.fog,D=B.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,re=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=e.get(g.envMap||J,re),z=f[g.type],P=n.precision;g.precision!==null&&(P=n.getMaxPrecision(g.precision),P!==g.precision&&ht("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=G!==void 0?G.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let H,M,Z,te;if(z){let Ie=di[z];H=Ie.vertexShader,M=Ie.fragmentShader}else{H=g.vertexShader,M=g.fragmentShader;let Ie=a.getVertexShaderStage(g),$e=a.getFragmentShaderStage(g);a.update(g,Ie,$e),Z=Ie.id,te=$e.id}let ce=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),fe=B.isInstancedMesh===!0,ie=B.isBatchedMesh===!0,Me=!!g.map,Ue=!!g.matcap,Fe=!!$,we=Fe&&$.isPMREMTexture===!0,Xe=!!g.aoMap,Je=!!g.lightMap,je=!!g.bumpMap&&g.wireframe===!1,rt=!!g.normalMap,ot=!!g.displacementMap,lt=!!g.emissiveMap,xe=!!g.metalnessMap,Te=!!g.roughnessMap,Le=g.anisotropy>0,U=g.clearcoat>0,Pe=g.diffuseRoughness>0,De=g.dispersion>0,Be=g.retroreflectivity>0,Ee=g.iridescence>0,Ze=g.sheen>0,Oe=g.transmission>0,Ne=Le&&!!g.anisotropyMap,R=U&&!!g.clearcoatMap,v=U&&!!g.clearcoatNormalMap,K=U&&!!g.clearcoatRoughnessMap,_e=Pe&&!!g.diffuseRoughnessMap,I=Ee&&!!g.iridescenceMap,O=Ee&&!!g.iridescenceThicknessMap,Y=Ze&&!!g.sheenColorMap,V=Ze&&!!g.sheenRoughnessMap,ee=!!g.specularMap,oe=!!g.specularColorMap,N=!!g.specularIntensityMap,se=Oe&&!!g.transmissionMap,Q=Oe&&!!g.thicknessMap,ge=!!g.gradientMap,me=!!g.alphaMap,ve=g.alphaTest>0,Ae=!!g.alphaHash,He=!!g.extensions,ae=ui;g.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ce=we?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ve={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:H,fragmentShader:M,defines:g.defines,customVertexShaderID:Z,customFragmentShaderID:te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:ie,batchingColor:ie&&B._colorsTexture!==null,instancing:fe,instancingColor:fe&&B.instanceColor!==null,instancingMorph:fe&&B.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Me,matcap:Ue,envMap:Fe,envMapMode:Fe&&$.mapping,envMapPMREM:we,envMapMaxLod:we?Ce.length-1:null,envMapSize:we?Ce[0].width:null,aoMap:Xe,lightMap:Je,bumpMap:je,normalMap:rt,displacementMap:ot,emissiveMap:lt,normalMapObjectSpace:rt&&g.normalMapType===Ou,normalMapTangentSpace:rt&&g.normalMapType===ul,packedNormalMap:rt&&g.normalMapType===ul&&O1(g.normalMap.format),metalnessMap:xe,roughnessMap:Te,anisotropy:Le,anisotropyMap:Ne,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:K,diffuseRoughness:Pe,diffuseRoughnessMap:_e,dispersion:De,retroreflection:Be,iridescence:Ee,iridescenceMap:I,iridescenceThicknessMap:O,sheen:Ze,sheenColorMap:Y,sheenRoughnessMap:V,specularMap:ee,specularColorMap:oe,specularIntensityMap:N,transmission:Oe,transmissionMap:se,thicknessMap:Q,gradientMap:ge,opaque:g.transparent===!1&&g.blending===Qs&&g.alphaToCoverage===!1,alphaMap:me,alphaTest:ve,alphaHash:Ae,combine:g.combine,mapUv:Me&&u(g.map.channel),aoMapUv:Xe&&u(g.aoMap.channel),lightMapUv:Je&&u(g.lightMap.channel),bumpMapUv:je&&u(g.bumpMap.channel),normalMapUv:rt&&u(g.normalMap.channel),displacementMapUv:ot&&u(g.displacementMap.channel),emissiveMapUv:lt&&u(g.emissiveMap.channel),metalnessMapUv:xe&&u(g.metalnessMap.channel),roughnessMapUv:Te&&u(g.roughnessMap.channel),anisotropyMapUv:Ne&&u(g.anisotropyMap.channel),clearcoatMapUv:R&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:I&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:O&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&u(g.sheenRoughnessMap.channel),specularMapUv:ee&&u(g.specularMap.channel),specularColorMapUv:oe&&u(g.specularColorMap.channel),specularIntensityMapUv:N&&u(g.specularIntensityMap.channel),transmissionMapUv:se&&u(g.transmissionMap.channel),thicknessMapUv:Q&&u(g.thicknessMap.channel),alphaMapUv:me&&u(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(rt||Le),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(Me||me),fog:!!X,useFog:g.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Me&&g.map.isVideoTexture===!0&&wt.getTransfer(g.map.colorSpace)===It,decodeVideoTextureEmissive:lt&&g.emissiveMap.isVideoTexture===!0&&wt.getTransfer(g.emissiveMap.colorSpace)===It,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===St,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:He&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&g.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function b(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let k in g.defines)y.push(k),y.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(p(y,g),m(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let y=f[g.type],k;if(y){let T=di[y];k=Ku.clone(T.uniforms)}else k=g.uniforms;return k}function L(g,y){let k=h.get(y);return k!==void 0?++k.usedTimes:(k=new U1(i,y,g,s),c.push(k),h.set(y,k)),k}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){a.remove(g)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:_,acquireProgram:L,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:w}}function z1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,x,b,p,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:u,material:x,materialVariant:o(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=x,_.materialVariant=o(f),_.groupOrder=b,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function l(f,u,x,b,p,m,_){_.reversedDepth===!0&&(p=-p);let L=a(f,u,x,b,p,m);x.transmission>0?n.push(L):x.transparent===!0?s.push(L):t.push(L)}function c(f,u,x,b,p,m){let _=a(f,u,x,b,p,m);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,u){t.length>1&&t.sort(f||k1),n.length>1&&n.sort(u||xf),s.length>1&&s.sort(u||xf)}function d(){for(let f=e,u=i.length;f<u;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function V1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new vf,i.set(n,[o])):s>=r.length?(o=new vf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new mt};break;case"SpotLight":t={position:new q,direction:new q,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function H1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W1=0;function X1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q1(i){let e=new G1,t=H1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new Tt,o=new Tt;function a(c){let h=0,d=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,x=0,b=0,p=0,m=0,_=0,L=0,S=0,C=0,w=0,g=0,y=0,k=0,T=0;c.sort(X1);for(let F=0,X=c.length;F<X;F++){let D=c[F],J=D.color,re=D.intensity,$=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=J.r*re,d+=J.g*re,f+=J.b*re;else if(D.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(D.sh.coefficients[P],re);T++}else if(D.isSunLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,W=t.get(D);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=W,n.sunShadowMap[x]=z;let j=G.getViewportCount();for(let H=0;H<j;H++)n.sunShadowMatrix[b+H]=G.getMatrix(H),n.sunShadowCascade[b+H]=G._cascadeData[H];b+=j,x++}n.sun[u]=P,u++}else if(D.isDirectionalLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,W=t.get(D);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,C++}n.directional[p]=P,p++}else if(D.isSpotLight){let P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(J).multiplyScalar(re),P.distance=$,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,n.spot[_]=P;let G=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,G.updateMatrices(D),D.castShadow&&k++),n.spotLightMatrix[_]=G.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=z,g++}_++}else if(D.isRectAreaLight){let P=e.get(D);P.color.copy(J).multiplyScalar(re),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),n.rectArea[L]=P,L++}else if(D.isPointLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){let G=D.shadow,W=t.get(D);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=P,m++}else if(D.isHemisphereLight){let P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(re),P.groundColor.copy(D.groundColor).multiplyScalar(re),n.hemi[S]=P,S++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let B=n.hash;(B.sunLength!==u||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==_||B.rectAreaLength!==L||B.hemiLength!==S||B.numSunShadows!==x||B.numDirectionalShadows!==C||B.numPointShadows!==w||B.numSpotShadows!==g||B.numSpotMaps!==y||B.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=p,n.spot.length=_,n.rectArea.length=L,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-k,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=T,B.sunLength=u,B.directionalLength=p,B.pointLength=m,B.spotLength=_,B.rectAreaLength=L,B.hemiLength=S,B.numSunShadows=x,B.numDirectionalShadows=C,B.numPointShadows=w,B.numSpotShadows=g,B.numSpotMaps=y,B.numLightProbes=T,n.version=W1++)}function l(c,h){let d=0,f=0,u=0,x=0,b=0,p=0,m=h.matrixWorldInverse;for(let _=0,L=c.length;_<L;_++){let S=c[_];if(S.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(S.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let C=n.point[u];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function _f(i){let e=new q1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Y1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _f(i),e.set(s,[a])):r>=o.length?(a=new _f(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`,K1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],$1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],yf=new Tt,Qr=new q,nh=new q;function j1(i,e,t){let n=new ai,s=new Ye,r=new Ye,o=new Bt,a=new da,l=new pa,c={},h=t.maxTextureSize,d={[hi]:hn,[hn]:hi,[St]:St},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Z1,fragmentShader:J1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let x=new Pt;x.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new zt(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let m=this.type;this.render=function(w,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===pu&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let k=i.getRenderTarget(),T=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=m!==this.type;X&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(J=>J.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,J=w.length;D<J;D++){let re=w[D],$=re.shadow;if($===void 0){ht("WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let z=$.getFrameExtents();s.multiply(z),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,$.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=P,$.map===null||X===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===js){if(re.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Zt(s.x,s.y,{format:Yi,type:_n,minFilter:tn,magFilter:tn,generateMipmaps:!1}),$.map.texture.name=re.name+".shadowMap",$.map.depthTexture=new Jn(s.x,s.y,Kn),$.map.depthTexture.name=re.name+".shadowMapDepth",$.map.depthTexture.format=Ti,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en}else re.isPointLight?($.map=new to(s.x),$.map.depthTexture=new Dr(s.x,Cn)):($.map=new Zt(s.x,s.y),$.map.depthTexture=new Jn(s.x,s.y,Cn)),$.map.depthTexture.name=re.name+".shadowMap",$.map.depthTexture.format=Ti,this.type===cs?($.map.depthTexture.compareFunction=P?Vc:kc,$.map.depthTexture.minFilter=tn,$.map.depthTexture.magFilter=tn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let G=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();re.isPointLight!==!0&&$.updateMatrices(re,y);let W=($.camera.layers.mask&4294967294)!==0?$.camera.layers:y.layers;for(let j=0;j<G;j++){let H=$.getCamera(j);if(re.isPointLight){let M=$.camera,Z=$.matrix,te=re.distance||M.far;te!==M.far&&(M.far=te,M.updateProjectionMatrix()),Qr.setFromMatrixPosition(re.matrixWorld),M.position.copy(Qr),nh.copy(M.position),nh.add(K1[j]),M.up.copy($1[j]),M.lookAt(nh),M.updateMatrixWorld(),Z.makeTranslation(-Qr.x,-Qr.y,-Qr.z),yf.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),$._frustum.setFromProjectionMatrix(yf,M.coordinateSystem,M.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,j),i.clear();else{j===0&&(i.setRenderTarget($.map),i.clear());let M=$.getViewport(j);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),F.viewport(o)}n=$.getFrustum(j),S(g,y,H,re,W,this.type)}$.isPointLightShadow!==!0&&this.type===js&&_($,y),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,T,B)};function _(w,g){let y=e.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zt(s.x,s.y,{format:Yi,type:_n}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,y,f,b,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,y,u,b,null)}function L(w,g,y,k){let T=null,B=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)T=B;else if(T=y.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=T.uuid,X=g.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let J=D[X];J===void 0&&(J=T.clone(),D[X]=J,g.addEventListener("dispose",C)),T=J}if(T.visible=g.visible,T.wireframe=g.wireframe,k===js?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=y}return T}function S(w,g,y,k,T,B){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===js)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let D=e.update(w),J=w.material;if(Array.isArray(J)){let re=D.groups;for(let $=0,z=re.length;$<z;$++){let P=re[$],G=J[P.materialIndex];if(G&&G.visible){let W=L(w,G,k,B);w.onBeforeShadow(i,w,g,y,D,W,P),i.renderBufferDirect(y,null,D,W,w,P),w.onAfterShadow(i,w,g,y,D,W,P)}}}else if(J.visible){let re=L(w,J,k,B);w.onBeforeShadow(i,w,g,y,D,re,null),i.renderBufferDirect(y,null,D,re,w,null),w.onAfterShadow(i,w,g,y,D,re,null)}}let X=w.children;for(let D=0,J=X.length;D<J;D++)S(X[D],g,y,k,T,B)}function C(w){w.target.removeEventListener("dispose",C);for(let y in c){let k=c[y],T=w.target.uuid;T in k&&(k[T].dispose(),delete k[T])}}}function Q1(i,e){function t(){let N=!1,se=new Bt,Q=null,ge=new Bt(0,0,0,0);return{setMask:function(me){Q!==me&&!N&&(i.colorMask(me,me,me,me),Q=me)},setLocked:function(me){N=me},setClear:function(me,ve,Ae,He,ae){ae===!0&&(me*=He,ve*=He,Ae*=He),se.set(me,ve,Ae,He),ge.equals(se)===!1&&(i.clearColor(me,ve,Ae,He),ge.copy(se))},reset:function(){N=!1,Q=null,ge.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,Q=null,ge=null,me=null;return{setReversed:function(ve){if(se!==ve){let Ae=e.get("EXT_clip_control");ve?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=ve;let He=me;me=null,this.setClear(He)}},getReversed:function(){return se},setTest:function(ve){ve?he(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ve){Q!==ve&&!N&&(i.depthMask(ve),Q=ve)},setFunc:function(ve){if(se&&(ve=Yu[ve]),ge!==ve){switch(ve){case Ho:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=ve}},setLocked:function(ve){N=ve},setClear:function(ve){me!==ve&&(me=ve,se&&(ve=1-ve),i.clearDepth(ve))},reset:function(){N=!1,Q=null,ge=null,me=null,se=!1}}}function s(){let N=!1,se=null,Q=null,ge=null,me=null,ve=null,Ae=null,He=null,ae=null;return{setTest:function(Ce){N||(Ce?he(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Ce){se!==Ce&&!N&&(i.stencilMask(Ce),se=Ce)},setFunc:function(Ce,Ve,Ie){(Q!==Ce||ge!==Ve||me!==Ie)&&(i.stencilFunc(Ce,Ve,Ie),Q=Ce,ge=Ve,me=Ie)},setOp:function(Ce,Ve,Ie){(ve!==Ce||Ae!==Ve||He!==Ie)&&(i.stencilOp(Ce,Ve,Ie),ve=Ce,Ae=Ve,He=Ie)},setLocked:function(Ce){N=Ce},setClear:function(Ce){ae!==Ce&&(i.clearStencil(Ce),ae=Ce)},reset:function(){N=!1,se=null,Q=null,ge=null,me=null,ve=null,Ae=null,He=null,ae=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,x=[],b=null,p=!1,m=null,_=null,L=null,S=null,C=null,w=null,g=null,y=new mt(0,0,0),k=0,T=!1,B=null,F=null,X=null,D=null,J=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,z=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(P)[1]),$=z>=1):P.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),$=z>=2);let G=null,W={},j=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),M=new Bt().fromArray(j),Z=new Bt().fromArray(H);function te(N,se,Q,ge){let me=new Uint8Array(4),ve=i.createTexture();i.bindTexture(N,ve),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<Q;Ae++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(se+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ve}let ce={};ce[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(zs),je(!1),rt(_c),he(i.CULL_FACE),Xe(hs);function he(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function fe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ie(N,se){return f[N]!==se?(i.bindFramebuffer(N,se),f[N]=se,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Me(N,se){let Q=x,ge=!1;if(N){Q=u.get(se),Q===void 0&&(Q=[],u.set(se,Q));let me=N.textures;if(Q.length!==me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ae=me.length;ve<Ae;ve++)Q[ve]=i.COLOR_ATTACHMENT0+ve;Q.length=me.length,ge=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ge=!0);ge&&i.drawBuffers(Q)}function Ue(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let Fe={[fs]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};Fe[vu]=i.MIN,Fe[_u]=i.MAX;let we={[yu]:i.ZERO,[Mu]:i.ONE,[Su]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[wu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(N,se,Q,ge,me,ve,Ae,He,ae,Ce){if(N===hs){p===!0&&(fe(i.BLEND),p=!1);return}if(p===!1&&(he(i.BLEND),p=!0),N!==mu){if(N!==m||Ce!==T){if((_!==fs||C!==fs)&&(i.blendEquation(i.FUNC_ADD),_=fs,C=fs),Ce)switch(N){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",N);break}else switch(N){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",N);break}L=null,S=null,w=null,g=null,y.set(0,0,0),k=0,m=N,T=Ce}return}me=me||se,ve=ve||Q,Ae=Ae||ge,(se!==_||me!==C)&&(i.blendEquationSeparate(Fe[se],Fe[me]),_=se,C=me),(Q!==L||ge!==S||ve!==w||Ae!==g)&&(i.blendFuncSeparate(we[Q],we[ge],we[ve],we[Ae]),L=Q,S=ge,w=ve,g=Ae),(He.equals(y)===!1||ae!==k)&&(i.blendColor(He.r,He.g,He.b,ae),y.copy(He),k=ae),m=N,T=!1}function Je(N,se){N.side===St?fe(i.CULL_FACE):he(i.CULL_FACE);let Q=N.side===hn;se&&(Q=!Q),je(Q),N.blending===Qs&&N.transparent===!1?Xe(hs):Xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ge=N.stencilWrite;a.setTest(ge),ge&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function rt(N){N!==fu?(he(i.CULL_FACE),N!==F&&(N===_c?i.cullFace(i.BACK):N===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),F=N}function ot(N){N!==X&&($&&i.lineWidth(N),X=N)}function lt(N,se,Q){N?(he(i.POLYGON_OFFSET_FILL),(D!==se||J!==Q)&&(D=se,J=Q,o.getReversed()&&(se=-se,Q=-Q),i.polygonOffset(se,Q))):fe(i.POLYGON_OFFSET_FILL)}function xe(N){N?he(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Te(N){N===void 0&&(N=i.TEXTURE0+re-1),G!==N&&(i.activeTexture(N),G=N)}function Le(N,se,Q){Q===void 0&&(G===null?Q=i.TEXTURE0+re-1:Q=G);let ge=W[Q];ge===void 0&&(ge={type:void 0,texture:void 0},W[Q]=ge),(ge.type!==N||ge.texture!==se)&&(G!==Q&&(i.activeTexture(Q),G=Q),i.bindTexture(N,se||ce[N]),ge.type=N,ge.texture=se)}function U(){let N=W[G];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function Be(){try{i.texSubImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function Ne(){try{i.texStorage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function v(){try{i.texImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function K(){try{i.texImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function _e(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function I(N,se){d[N]!==se&&(i.pixelStorei(N,se),d[N]=se)}function O(N){M.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),M.copy(N))}function Y(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function V(N,se){let Q=c.get(se);Q===void 0&&(Q=new WeakMap,c.set(se,Q));let ge=Q.get(N);ge===void 0&&(ge=i.getUniformBlockIndex(se,N.name),i.uniformBlockBinding(se,ge,ge),Q.set(N,ge))}function ee(N,se,Q){let me=c.get(se).get(N);l[me]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,Q),l[me]=Q)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,W={},f={},l={},u=new WeakMap,x=[],b=null,p=!1,m=null,_=null,L=null,S=null,C=null,w=null,g=null,y=new mt(0,0,0),k=0,T=!1,B=null,F=null,X=null,D=null,J=null,M.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:fe,bindFramebuffer:ie,drawBuffers:Me,useProgram:Ue,setBlending:Xe,setMaterial:Je,setFlipSided:je,setCullFace:rt,setLineWidth:ot,setPolygonOffset:lt,setScissorTest:xe,activeTexture:Te,bindTexture:Le,unbindTexture:U,compressedTexImage2D:Pe,compressedTexImage3D:De,texImage2D:v,texImage3D:K,pixelStorei:I,getParameter:_e,updateUBOMapping:V,uniformBlockBinding:ee,texStorage2D:Ne,texStorage3D:R,texSubImage2D:Be,texSubImage3D:Ee,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Oe,scissor:O,viewport:Y,reset:oe}}function ex(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,d=new Set,f,u=new WeakMap,x=new Set,b=new FinalizationRegistry(R=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return p?new OffscreenCanvas(R,v):Vs("canvas")}function _(R,v,K){let _e=1,I=Ne(R);if((I.width>K||I.height>K)&&(_e=K/Math.max(I.width,I.height)),_e<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let O=Math.floor(_e*I.width),Y=Math.floor(_e*I.height);f===void 0&&(f=m(O,Y));let V=v?m(O,Y):f;return V.width=O,V.height=Y,V.getContext("2d").drawImage(R,0,0,O,Y),ht("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+O+"x"+Y+")."),V}else return"data"in R&&ht("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R;return R}function L(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,v,K,_e,I,O=!1){if(R!==null){if(i[R]!==void 0)return i[R];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y;_e&&(Y=e.get("EXT_texture_norm16"),Y||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=v;if(v===i.RED&&(K===i.FLOAT&&(V=i.R32F),K===i.HALF_FLOAT&&(V=i.R16F),K===i.UNSIGNED_BYTE&&(V=i.R8),K===i.UNSIGNED_SHORT&&Y&&(V=Y.R16_EXT),K===i.SHORT&&Y&&(V=Y.R16_SNORM_EXT)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.R8UI),K===i.UNSIGNED_SHORT&&(V=i.R16UI),K===i.UNSIGNED_INT&&(V=i.R32UI),K===i.BYTE&&(V=i.R8I),K===i.SHORT&&(V=i.R16I),K===i.INT&&(V=i.R32I)),v===i.RG&&(K===i.FLOAT&&(V=i.RG32F),K===i.HALF_FLOAT&&(V=i.RG16F),K===i.UNSIGNED_BYTE&&(V=i.RG8),K===i.UNSIGNED_SHORT&&Y&&(V=Y.RG16_EXT),K===i.SHORT&&Y&&(V=Y.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.RG8UI),K===i.UNSIGNED_SHORT&&(V=i.RG16UI),K===i.UNSIGNED_INT&&(V=i.RG32UI),K===i.BYTE&&(V=i.RG8I),K===i.SHORT&&(V=i.RG16I),K===i.INT&&(V=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.RGB8UI),K===i.UNSIGNED_SHORT&&(V=i.RGB16UI),K===i.UNSIGNED_INT&&(V=i.RGB32UI),K===i.BYTE&&(V=i.RGB8I),K===i.SHORT&&(V=i.RGB16I),K===i.INT&&(V=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),K===i.UNSIGNED_INT&&(V=i.RGBA32UI),K===i.BYTE&&(V=i.RGBA8I),K===i.SHORT&&(V=i.RGBA16I),K===i.INT&&(V=i.RGBA32I)),v===i.RGB&&(K===i.UNSIGNED_SHORT&&Y&&(V=Y.RGB16_EXT),K===i.SHORT&&Y&&(V=Y.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),v===i.RGBA){let ee=O?wr:wt.getTransfer(I);K===i.FLOAT&&(V=i.RGBA32F),K===i.HALF_FLOAT&&(V=i.RGBA16F),K===i.UNSIGNED_BYTE&&(V=ee===It?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Y&&(V=Y.RGBA16_EXT),K===i.SHORT&&Y&&(V=Y.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function g(R,v){let K;return R?v===null||v===Cn||v===ps?K=i.DEPTH24_STENCIL8:v===Kn?K=i.DEPTH32F_STENCIL8:v===tr&&(K=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===ps?K=i.DEPTH_COMPONENT24:v===Kn?K=i.DEPTH_COMPONENT32F:v===tr&&(K=i.DEPTH_COMPONENT16),K}function y(R,v){return L(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function k(R){let v=new WeakRef(R);n.get(R).__ref=v,x.add(v),b.register(R,v,v)}function T(R){let v=n.get(R).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function B(R){X(R.target)}function F(R){D(R.target)}function X(R){R.removeEventListener("dispose",B),T(R),re(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",F),T(R),z(R)}function J(){for(let R of x){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):X(v))}x.clear(),d.clear()}function re(R){let v=n.get(R);if(v.__webglInit===void 0)return;let K=R.source,_e=u.get(K);if(_e){let I=_e[v.__cacheKey];I.usedTimes--,I.usedTimes===0&&$(R),Object.keys(_e).length===0&&u.delete(K)}n.remove(R)}function $(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let K=R.source,_e=u.get(K);delete _e[v.__cacheKey],o.memory.textures--}function z(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&X(K),R.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(v.__webglFramebuffer[I]))for(let O=0;O<v.__webglFramebuffer[I].length;O++)i.deleteFramebuffer(v.__webglFramebuffer[I][O]);else i.deleteFramebuffer(v.__webglFramebuffer[I]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[I])}else{if(Array.isArray(v.__webglFramebuffer))for(let I=0;I<v.__webglFramebuffer.length;I++)i.deleteFramebuffer(v.__webglFramebuffer[I]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let I=0;I<v.__webglColorRenderbuffer.length;I++)v.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[I]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let _e=R.textures;for(let I=0,O=_e.length;I<O;I++){let Y=n.get(_e[I]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(_e[I])}n.remove(R)}let P=0;function G(){P=0}function W(){return P}function j(R){P=R}function H(){let R=P;return R>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function M(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function Z(R,v){let K=n.get(R);if(R.isVideoTexture&&Ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let _e=R.image;if(_e===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(K,R,v);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function te(R,v){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Je(K,R,v);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function ce(R,v){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Je(K,R,v);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function he(R,v){let K=n.get(R);if(R.version>0&&K.__version!==R.version){je(K,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let fe={[bi]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[wi]:i.MIRRORED_REPEAT},ie={[en]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Me={[zu]:i.NEVER,[Gc]:i.ALWAYS,[ku]:i.LESS,[kc]:i.LEQUAL,[Vu]:i.EQUAL,[Vc]:i.GEQUAL,[Gu]:i.GREATER,[Hu]:i.NOTEQUAL};function Ue(R,v){if(v.type===Kn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===tn||v.magFilter===Ca||v.magFilter===qr||v.magFilter===Ei||v.minFilter===tn||v.minFilter===Ca||v.minFilter===qr||v.minFilter===Ei)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,fe[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,fe[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,fe[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ie[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ie[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==qr&&v.minFilter!==Ei||v.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Fe(R,v){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",B),k(v));let _e=v.source,I=u.get(_e);I===void 0&&(I={},u.set(_e,I));let O=M(v);if(O!==R.__cacheKey){I[O]===void 0&&(I[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),I[O].usedTimes++;let Y=I[R.__cacheKey];Y!==void 0&&(I[R.__cacheKey].usedTimes--,Y.usedTimes===0&&$(v)),R.__cacheKey=O,R.__webglTexture=I[O].texture}return K}function we(R,v,K){return Math.floor(Math.floor(R/K)/v)}function Xe(R,v,K,_e){let O=R.updateRanges;if(O.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,K,_e,v.data);else{O.sort((N,se)=>N.start-se.start);let Y=0;for(let N=1;N<O.length;N++){let se=O[Y],Q=O[N],ge=se.start+se.count,me=we(Q.start,v.width,4),ve=we(se.start,v.width,4);Q.start<=ge+1&&me===ve&&we(Q.start+Q.count-1,v.width,4)===me?se.count=Math.max(se.count,Q.start+Q.count-se.start):(++Y,O[Y]=Q)}O.length=Y+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let N=0,se=O.length;N<se;N++){let Q=O[N],ge=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),ve=ge%v.width,Ae=Math.floor(ge/v.width),He=me,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ae,He,ae,K,_e,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Je(R,v,K){let _e=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(_e=i.TEXTURE_3D);let I=Fe(R,v),O=v.source;t.bindTexture(_e,R.__webglTexture,i.TEXTURE0+K);let Y=n.get(O);if(O.version!==Y.__version||I===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=wt.getPrimaries(wt.workingColorSpace),Ce=v.colorSpace===Jt?null:wt.getPrimaries(v.colorSpace),Ve=v.colorSpace===Jt||ae===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=_(v.image,!1,s.maxTextureSize);ee=Oe(v,ee);let oe=r.convert(v.format,v.colorSpace),N=r.convert(v.type),se=w(v.internalFormat,oe,N,v.normalized,v.colorSpace,v.isVideoTexture);Ue(_e,v);let Q,ge=v.mipmaps,me=v.isVideoTexture!==!0,ve=Y.__version===void 0||I===!0,Ae=O.dataReady,He=y(v,ee);if(v.isDepthTexture)se=g(v.format===Ci,v.type),ve&&(me?t.texStorage2D(i.TEXTURE_2D,1,se,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,se,ee.width,ee.height,0,oe,N,null));else if(v.isDataTexture)if(ge.length>0){me&&ve&&t.texStorage2D(i.TEXTURE_2D,He,se,ge[0].width,ge[0].height);for(let ae=0,Ce=ge.length;ae<Ce;ae++)Q=ge[ae],me?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Q.width,Q.height,oe,N,Q.data):t.texImage2D(i.TEXTURE_2D,ae,se,Q.width,Q.height,0,oe,N,Q.data);v.generateMipmaps=!1}else me?(ve&&t.texStorage2D(i.TEXTURE_2D,He,se,ee.width,ee.height),Ae&&Xe(v,ee,oe,N)):t.texImage2D(i.TEXTURE_2D,0,se,ee.width,ee.height,0,oe,N,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){me&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,se,ge[0].width,ge[0].height,ee.depth);for(let ae=0,Ce=ge.length;ae<Ce;ae++)if(Q=ge[ae],v.format!==$n)if(oe!==null)if(me){if(Ae)if(v.layerUpdates.size>0){let Ve=eh(Q.width,Q.height,v.format,v.type);for(let Ie of v.layerUpdates){let $e=Q.data.subarray(Ie*Ve/Q.data.BYTES_PER_ELEMENT,(Ie+1)*Ve/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ie,Q.width,Q.height,1,oe,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,oe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,se,Q.width,Q.height,ee.depth,0,Q.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,oe,N,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,se,Q.width,Q.height,ee.depth,0,oe,N,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{me&&ve&&t.texStorage2D(i.TEXTURE_2D,He,se,ge[0].width,ge[0].height);for(let ae=0,Ce=ge.length;ae<Ce;ae++)Q=ge[ae],v.format!==$n?oe!==null?me?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Q.width,Q.height,oe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,se,Q.width,Q.height,0,Q.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Q.width,Q.height,oe,N,Q.data):t.texImage2D(i.TEXTURE_2D,ae,se,Q.width,Q.height,0,oe,N,Q.data)}else if(v.isDataArrayTexture)if(me){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,se,ee.width,ee.height,ee.depth),Ae)if(v.layerUpdates.size>0){let ae=eh(ee.width,ee.height,v.format,v.type);for(let Ce of v.layerUpdates){let Ve=ee.data.subarray(Ce*ae/ee.data.BYTES_PER_ELEMENT,(Ce+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ee.width,ee.height,1,oe,N,Ve)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,oe,N,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ee.width,ee.height,ee.depth,0,oe,N,ee.data);else if(v.isData3DTexture)me?(ve&&t.texStorage3D(i.TEXTURE_3D,He,se,ee.width,ee.height,ee.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,oe,N,ee.data)):t.texImage3D(i.TEXTURE_3D,0,se,ee.width,ee.height,ee.depth,0,oe,N,ee.data);else if(v.isFramebufferTexture){if(ve)if(me)t.texStorage2D(i.TEXTURE_2D,He,se,ee.width,ee.height);else{let ae=ee.width,Ce=ee.height;for(let Ve=0;Ve<He;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,se,ae,Ce,0,oe,N,null),ae>>=1,Ce>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),d.add(v),ae.onpaint=Ce=>{let Ve=Ce.changedElements;for(let Ie of d)Ve.includes(Ie.image)&&(Ie.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Ve=i.RGBA,Ie=i.RGBA,$e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,Ie,$e,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(me&&ve){let ae=Ne(ge[0]);t.texStorage2D(i.TEXTURE_2D,He,se,ae.width,ae.height)}for(let ae=0,Ce=ge.length;ae<Ce;ae++)Q=ge[ae],me?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,oe,N,Q):t.texImage2D(i.TEXTURE_2D,ae,se,oe,N,Q);v.generateMipmaps=!1}else if(me){if(ve){let ae=Ne(ee);t.texStorage2D(i.TEXTURE_2D,He,se,ae.width,ae.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,N,ee)}else t.texImage2D(i.TEXTURE_2D,0,se,oe,N,ee);L(v)&&v.mipmapsAutoUpdate===!0&&S(_e),Y.__version=O.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function je(R,v,K){if(v.image.length!==6)return;let _e=Fe(R,v),I=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let O=n.get(I);if(I.version!==O.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let Y=wt.getPrimaries(wt.workingColorSpace),V=v.colorSpace===Jt?null:wt.getPrimaries(v.colorSpace),ee=v.colorSpace===Jt||Y===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,se=[];for(let Ie=0;Ie<6;Ie++)!oe&&!N?se[Ie]=_(v.image[Ie],!0,s.maxCubemapSize):se[Ie]=N?v.image[Ie].image:v.image[Ie],se[Ie]=Oe(v,se[Ie]);let Q=se[0],ge=r.convert(v.format,v.colorSpace),me=r.convert(v.type),ve=w(v.internalFormat,ge,me,v.normalized,v.colorSpace),Ae=v.isVideoTexture!==!0,He=O.__version===void 0||_e===!0,ae=I.dataReady,Ce=y(v,Q);Ue(i.TEXTURE_CUBE_MAP,v);let Ve;if(v.isDepthTexture){if(ve=g(v.format===Ci,v.type),He)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,Q.width,Q.height,0,ge,me,null)}else if(oe){Ae&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ve,Q.width,Q.height);for(let Ie=0;Ie<6;Ie++){Ve=se[Ie].mipmaps;for(let $e=0;$e<Ve.length;$e++){let nt=Ve[$e];v.format!==$n?ge!==null?Ae?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e,0,0,nt.width,nt.height,ge,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e,ve,nt.width,nt.height,0,nt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e,0,0,nt.width,nt.height,ge,me,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e,ve,nt.width,nt.height,0,ge,me,nt.data)}}}else{if(Ve=v.mipmaps,Ae&&He){Ve.length>0&&Ce++;let Ie=Ne(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ve,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(N){Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,se[Ie].width,se[Ie].height,ge,me,se[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,se[Ie].width,se[Ie].height,0,ge,me,se[Ie].data);for(let $e=0;$e<Ve.length;$e++){let vt=Ve[$e].image[Ie].image;Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e+1,0,0,vt.width,vt.height,ge,me,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e+1,ve,vt.width,vt.height,0,ge,me,vt.data)}}else{Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ge,me,se[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,ge,me,se[Ie]);for(let $e=0;$e<Ve.length;$e++){let nt=Ve[$e];Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e+1,0,0,ge,me,nt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e+1,ve,ge,me,nt.image[Ie])}}}L(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),O.__version=I.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function rt(R,v,K,_e,I,O){let Y=r.convert(K.format,K.colorSpace),V=r.convert(K.type),ee=w(K.internalFormat,Y,V,K.normalized,K.colorSpace),oe=n.get(v),N=n.get(K);if(N.__renderTarget=v,!oe.__hasExternalTextures){let se=Math.max(1,v.width>>O),Q=Math.max(1,v.height>>O);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?t.texImage3D(I,O,ee,se,Q,v.depth,0,Y,V,null):t.texImage2D(I,O,ee,se,Q,0,Y,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ee(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,I,N.__webglTexture,0,Be(v)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,I,N.__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(R,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let _e=v.depthTexture,I=_e&&_e.isDepthTexture?_e.type:null,O=g(v.stencilBuffer,I),Y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(v),O,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(v),O,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,O,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,R)}else{let _e=v.textures;for(let I=0;I<_e.length;I++){let O=_e[I],Y=r.convert(O.format,O.colorSpace),V=r.convert(O.type),ee=w(O.internalFormat,Y,V,O.normalized,O.colorSpace);Ee(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(v),ee,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(v),ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(R,v,K){let _e=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let I=n.get(v.depthTexture);I.__renderTarget=v;let O=_e?v.depthTexture.image[0]:v.depthTexture.image;(!I.__webglTexture||O.width!==v.width||O.height!==v.height)&&(O.width=v.width,O.height=v.height,v.depthTexture.needsUpdate=!0),_e?he(v.depthTexture,0):Z(v.depthTexture,0);let Y=I.__webglTexture,V=Be(v),ee=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,oe=v.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ti)Ee(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ee,Y,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,oe,ee,Y,0);else if(v.depthTexture.format===Ci)Ee(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ee,Y,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,oe,ee,Y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(R){let v=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let _e=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),_e){let I=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,_e.removeEventListener("dispose",I)};_e.addEventListener("dispose",I),v.__depthDisposeCallback=I}v.__boundDepthTexture=_e}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)lt(v.__webglFramebuffer[_e],R,_e);else R.texture.mipmaps.length>0?lt(v.__webglFramebuffer[0],R,0):lt(v.__webglFramebuffer,R,0);else if(K){v.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[_e]),v.__webglDepthbuffer[_e]===void 0)v.__webglDepthbuffer[_e]=i.createRenderbuffer(),ot(v.__webglDepthbuffer[_e],R,!1);else{let I=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=v.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,O)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ot(v.__webglDepthbuffer,R,!1);else{let I=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,O)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(R,v,K){let _e=n.get(R);v!==void 0&&rt(_e.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&xe(R)}function Le(R){let v=R.texture,K=n.get(R),_e=n.get(v);R.addEventListener("dispose",F),k(R);let I=R.textures,O=R.isWebGLCubeRenderTarget===!0,Y=I.length>1;if(Y||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=v.version,o.memory.textures++),O){K.__webglFramebuffer=[];for(let V=0;V<6;V++)if(v.mipmaps.length>0){K.__webglFramebuffer[V]=[];for(let ee=0;ee<v.mipmaps.length;ee++)K.__webglFramebuffer[V][ee]=i.createFramebuffer()}else K.__webglFramebuffer[V]=i.createFramebuffer()}else{if(v.mipmaps.length>0){K.__webglFramebuffer=[];for(let V=0;V<v.mipmaps.length;V++)K.__webglFramebuffer[V]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Y)for(let V=0,ee=I.length;V<ee;V++){let oe=n.get(I[V]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ee(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let V=0;V<I.length;V++){let ee=I[V];K.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[V]);let oe=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),se=w(ee.internalFormat,oe,N,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),Q=Be(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,se,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,K.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,v);for(let V=0;V<6;V++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)rt(K.__webglFramebuffer[V][ee],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ee);else rt(K.__webglFramebuffer[V],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);L(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Y){for(let V=0,ee=I.length;V<ee;V++){let oe=I[V],N=n.get(oe),se=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,N.__webglTexture),Ue(se,oe),rt(K.__webglFramebuffer,R,oe,i.COLOR_ATTACHMENT0+V,se,0),L(oe)&&S(se)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,_e.__webglTexture),Ue(V,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)rt(K.__webglFramebuffer[ee],R,v,i.COLOR_ATTACHMENT0,V,ee);else rt(K.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,V,0);L(v)?S(V):v.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&xe(R)}function U(R){let v=R.textures;for(let K=0,_e=v.length;K<_e;K++){let I=v[K];if(L(I)&&I.mipmapsAutoUpdate===!0){let O=C(R),Y=n.get(I).__webglTexture;t.bindTexture(O,Y),S(O),t.unbindTexture()}}}let Pe=[];function De(R){if(R.samples>0){if(Ee(R)===!1){let v=R.textures,K=R.width,_e=R.height,I=i.COLOR_BUFFER_BIT,O=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(R),V=v.length>1;if(V)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);let N=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,K,_e,0,0,K,_e,I,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Pe.push(O),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);let N=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Be(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ze(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Oe(R,v){let K=R.colorSpace,_e=R.format,I=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==br&&K!==Jt&&(wt.getTransfer(K)===It?(_e!==$n||I!==rn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",K)),v}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.getTextureUnits=W,this.setTextureUnits=j,this.setTexture2D=Z,this.setTexture2DArray=te,this.setTexture3D=ce,this.setTextureCube=he,this.rebindTextures=Te,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Ee,this.dispose=J}function tx(i,e){function t(n,s=Jt){let r,o=wt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===$n)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===La)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===Kr)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===ka||n===Va||n===Ga||n===Ha||n===$r||n===Wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===ka)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ga)return r.COMPRESSED_R11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===Ka||n===$a||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===ol||n===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===jr||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,x=null,b=typeof XRWebGLBinding<"u",p=new ch,m={},_=t.getContextAttributes(),L=null,S=null,C=[],w=[],g=new Ye,y=null,k=null,T=new Qt;T.viewport=new Bt;let B=new Qt;B.viewport=new Bt;let F=[T,B],X=new Ta,D=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let Z=C[M];return Z===void 0&&(Z=new qs,C[M]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(M){let Z=C[M];return Z===void 0&&(Z=new qs,C[M]=Z),Z.getGripSpace()},this.getHand=function(M){let Z=C[M];return Z===void 0&&(Z=new qs,C[M]=Z),Z.getHandSpace()};function re(M){let Z=w.indexOf(M.inputSource);if(Z===-1)return;let te=C[Z];te!==void 0&&(te.update(M.inputSource,M.frame,c||o),te.dispatchEvent({type:M.type,data:M.inputSource}))}function $(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",z);for(let M=0;M<C.length;M++){let Z=w[M];Z!==null&&(w[M]=null,C[M].disconnect(Z))}D=null,J=null,p.reset();for(let M in m)delete m[M];if(e.setRenderTarget(L),u=null,f=null,d=null,s=null,S=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),k!==null){let M=k.camera;M.fov=k.fov,M.zoom=k.zoom,M.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",$),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ce=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=_.stencil?Ci:Ti,ce=_.stencil?ps:Cn);let fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Zt(f.textureWidth,f.textureHeight,{format:$n,type:rn,depthTexture:new Jn(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Zt(u.framebufferWidth,u.framebufferHeight,{format:$n,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(M){for(let Z=0;Z<M.removed.length;Z++){let te=M.removed[Z],ce=w.indexOf(te);ce>=0&&(w[ce]=null,C[ce].disconnect(te))}for(let Z=0;Z<M.added.length;Z++){let te=M.added[Z],ce=w.indexOf(te);if(ce===-1){for(let fe=0;fe<C.length;fe++)if(fe>=w.length){w.push(te),ce=fe;break}else if(w[fe]===null){w[fe]=te,ce=fe;break}if(ce===-1)break}let he=C[ce];he&&he.connect(te)}}function P(M,Z){Z===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(Z.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let Z=M.near,te=M.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(te=p.depthFar)),X.near=B.near=T.near=Z,X.far=B.far=T.far=te,(D!==X.near||J!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,J=X.far),X.layers.mask=M.layers.mask|6,T.layers.mask=X.layers.mask&-5,B.layers.mask=X.layers.mask&-3;let ce=M.parent,he=X.cameras;P(X,ce);for(let fe=0;fe<he.length;fe++)P(he[fe],ce);X.projectionMatrix.copy(T.projectionMatrix),X.projectionMatrixInverse.copy(T.projectionMatrixInverse),k===null&&M.isPerspectiveCamera&&(k={camera:M,fov:M.fov,zoom:M.zoom}),G(M,X,ce)};function G(M,Z,te){te===null?M.matrix.copy(Z.matrixWorld):(M.matrix.copy(te.matrixWorld),M.matrix.invert(),M.matrix.multiply(Z.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(Z.projectionMatrix),M.projectionMatrixInverse.copy(Z.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=Hs*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(M){l=M,f!==null&&(f.fixedFoveation=M),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=M)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(M){return m[M]};let W=null;function j(M,Z){if(h=Z.getViewerPose(c||o),x=Z,h!==null){let te=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let ce=!1;te.length!==X.cameras.length&&(X.cameras.length=0,ce=!0);for(let Me=0;Me<te.length;Me++){let Ue=te[Me],Fe=null;if(u!==null)Fe=u.getViewport(Ue);else{let Xe=d.getViewSubImage(f,Ue);Fe=Xe.viewport,Me===0&&(e.setRenderTargetTextures(S,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(S))}let we=F[Me];we===void 0&&(we=new Qt,we.layers.enable(Me),we.viewport=new Bt,F[Me]=we),we.matrix.fromArray(Ue.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ue.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Me===0&&(X.matrix.copy(we.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ce===!0&&X.cameras.push(we)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Me=d.getDepthInformation(te[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(he&&he.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<te.length;Me++){let Ue=te[Me].camera;if(Ue){let Fe=m[Ue];Fe||(Fe=new Nr,m[Ue]=Fe);let we=d.getCameraImage(Ue);Fe.sourceTexture=we}}}}for(let te=0;te<C.length;te++){let ce=w[te],he=C[te];ce!==null&&he!==void 0&&he.update(ce,Z,c||o)}W&&W(M,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let H=new Mf;H.setAnimationLoop(j),this.setAnimationLoop=function(M){W=M},this.dispose=function(){}}},sx=new Tt,If=new pt;If.set(-1,0,0,0,1,0,0,0,1);function rx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$c(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,L,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,L):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),L=_.envMap,S=_.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(S)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,L){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=L*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,e,t,n){let s={},r={};function o(_,L){let S=L.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,L){let S=s[_.id];S===void 0&&(x(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",p));let C=L.program;n.updateUBOMapping(_,C);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let L=i.createBuffer(),S=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(_){let L=s[_.id],S=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let w=0,g=S.length;w<g;w++){let y=S[w];if(Array.isArray(y))for(let k=0,T=y.length;k<T;k++)h(y[k],w,k,C);else h(y,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,L,S,C){if(f(_,L,S,C)===!0){let w=_.__offset,g=_.value;if(Array.isArray(g)){let y=0;for(let k=0;k<g.length;k++){let T=g[k],B=b(T,!0);d(T,_.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,L,S){typeof _=="number"||typeof _=="boolean"?L[S]=_:_.isMatrix3?(L[S]=_.elements[0],L[S+1]=_.elements[1],L[S+2]=_.elements[2],L[S+3]=0,L[S+4]=_.elements[3],L[S+5]=_.elements[4],L[S+6]=_.elements[5],L[S+7]=0,L[S+8]=_.elements[6],L[S+9]=_.elements[7],L[S+10]=_.elements[8],L[S+11]=0):ArrayBuffer.isView(_)?L.set(_.subarray(0,L.length-S),S):_.toArray(L,S)}function f(_,L,S,C){let w=_.value,g=L+"_"+S;if(Array.isArray(w)){C[g]===void 0&&(C[g]=[]);let y=C[g],k=!1;for(let T=0;T<w.length;T++)u(w[T],y,T)===!0&&(k=!0);return k}return u(w,C,g)}function u(_,L,S){if(L[S]===void 0)return typeof _=="number"||typeof _=="boolean"?L[S]=_:ArrayBuffer.isView(_)?L[S]=_.slice():L[S]=_.clone(),!0;{let C=L[S];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return L[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function x(_){let L=_.uniforms,S=0,C=16;for(let g=0,y=L.length;g<y;g++){let k=Array.isArray(L[g])?L[g]:[L[g]];for(let T=0,B=k.length;T<B;T++){let F=k[T],X=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(L[g])||Array.isArray(F.value),J=S;for(let $=0,z=X.length;$<z;$++){let P=X[$],G=b(P,D),W=S%C,j=W%G.boundary,H=W+j;S+=j,H!==0&&C-H<G.storage&&(S+=C-H),$===0&&(J=S),S+=G.storage}let re=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new re((S-J)/Float32Array.BYTES_PER_ELEMENT),F.__offset=J}}let w=S%C;return w>0&&(S+=C-w),_.__size=S,_.__cache={},this}function b(_,L){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",_),L===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){let L=_.target;L.removeEventListener("dispose",p),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function lx(){return fi===null&&(fi=new ta(ax,16,16,Yi,_n),fi.name="DFG_LUT",fi.minFilter=tn,fi.magFilter=tn,fi.wrapS=ni,fi.wrapT=ni,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var gl=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=rn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let b=u,p=new Set([Na,Da,La]),m=new Set([rn,Cn,tr,ps,Pa,Ia]),_=new Uint32Array(4),L=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,w=null,g=[],y=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,B=!1,F=null,X=null,D=null,J=null;this._outputColorSpace=cn;let re=0,$=0,z=null,P=-1,G=null,W=new Bt,j=new Bt,H=null,M=new mt(0),Z=0,te=t.width,ce=t.height,he=1,fe=null,ie=null,Me=new Bt(0,0,te,ce),Ue=new Bt(0,0,te,ce),Fe=!1,we=new ai,Xe=new na,Je=!1,je=!1,rt=new Tt,ot=new q,lt=new Bt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Le(){return z===null?he:1}let U=n;function Pe(A,ne){return t.getContext(A,ne)}let De,Be,Ee,Ze,Oe,Ne,R,v,K,_e,I,O,Y,V,ee,oe,N,se,Q,ge,me,ve,Ae;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),U===null){let ne="webgl2";if(U=Pe(ne,A),U===null)throw Pe(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ut("WebGLRenderer: "+A.message),A}function He(){De=new _g(U),De.init(),me=new tx(U,De),Be=new lg(U,De,e,me),Ee=new Q1(U,De),Be.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),X=U.createFramebuffer(),D=U.createFramebuffer(),J=U.createFramebuffer(),Ze=new Sg(U),Oe=new z1,Ne=new ex(U,De,Ee,Oe,Be,me,Ze),R=new vg(T),v=new wp(U),ve=new og(U,v),K=new yg(U,v,Ze,ve),_e=new wg(U,K,v,ve,Ze),se=new bg(U,Be,Ne),ee=new cg(Oe),I=new B1(T,R,De,Be,ve,ee),O=new rx(T,Oe),Y=new V1,V=new Y1(De),N=new rg(T,R,Ee,_e,x,l),oe=new j1(T,_e,Be),Ae=new ox(U,Ze,Be,Ee),Q=new ag(U,De,Ze),ge=new Mg(U,De,Ze),Ze.programs=I.programs,T.capabilities=Be,T.extensions=De,T.properties=Oe,T.renderLists=Y,T.shadowMap=oe,T.state=Ee,T.info=Ze}b!==rn&&(k=new Ag(b,t.width,t.height,a,s,r));let ae=new hh(T,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=De.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=De.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A!==void 0&&(he=A,this.setSize(te,ce,!1))},this.getSize=function(A){return A.set(te,ce)},this.setSize=function(A,ne,Se=!0){if(ae.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}te=A,ce=ne,t.width=Math.floor(A*he),t.height=Math.floor(ne*he),Se===!0&&(t.style.width=A+"px",t.style.height=ne+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,A,ne)},this.getDrawingBufferSize=function(A){return A.set(te*he,ce*he).floor()},this.setDrawingBufferSize=function(A,ne,Se){te=A,ce=ne,he=Se,t.width=Math.floor(A*Se),t.height=Math.floor(ne*Se),this.setViewport(0,0,A,ne)},this.setEffects=function(A){if(b===rn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let ne=0;ne<A.length;ne++)if(A[ne].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(W)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,ne,Se,de){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,ne,Se,de),Ee.viewport(W.copy(Me).multiplyScalar(Le()).round())},this.getScissor=function(A){return A.copy(Ue)},this.setScissor=function(A,ne,Se,de){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,ne,Se,de),Ee.scissor(j.copy(Ue).multiplyScalar(Le()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){Ee.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,ne=!0,Se=!0){let de=0;if(A){let pe=!1;if(z!==null){let We=z.texture.format;pe=p.has(We)}if(pe){let We=z.texture.type,Qe=m.has(We),Ge=N.getClearColor(),qe=N.getClearAlpha(),et=Ge.r,E=Ge.g,ue=Ge.b;Qe?(_[0]=et,_[1]=E,_[2]=ue,_[3]=qe,U.clearBufferuiv(U.COLOR,0,_)):(L[0]=et,L[1]=E,L[2]=ue,L[3]=qe,U.clearBufferiv(U.COLOR,0,L))}else de|=U.COLOR_BUFFER_BIT}ne&&(de|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Se&&(de|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&U.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),N.dispose(),Y.dispose(),V.dispose(),Ne.dispose(),Oe.dispose(),R.dispose(),_e.dispose(),K.dispose(),ve.dispose(),Ae.dispose(),I.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",At),ae.removeEventListener("sessionend",Ot),Lt.stop()};function Ce(A){A.preventDefault(),Tr("WebGLRenderer: Context Lost."),B=!0}function Ve(){Tr("WebGLRenderer: Context Restored."),B=!1;let A=Ze.autoReset,ne=oe.enabled,Se=oe.autoUpdate,de=oe.needsUpdate,pe=oe.type;He(),Ze.autoReset=A,oe.enabled=ne,oe.autoUpdate=Se,oe.needsUpdate=de,oe.type=pe}function Ie(A){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){let ne=A.target;ne.removeEventListener("dispose",$e),nt(ne)}function nt(A){vt(A),Oe.remove(A)}function vt(A){let ne=Oe.get(A).programs;ne!==void 0&&(ne.forEach(function(Se){I.releaseProgram(Se)}),A.isShaderMaterial&&I.releaseShaderCache(A))}this.renderBufferDirect=function(A,ne,Se,de,pe,We){ne===null&&(ne=xe);let Qe=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,Ge=_s(A,ne,Se,de,pe);Ee.setMaterial(de,Qe);let qe=Se.index,et=1;if(de.wireframe===!0){if(qe=K.getWireframeAttribute(Se),qe===void 0)return;et=2}let E=Se.drawRange,ue=Se.attributes.position,le=E.start*et,be=(E.start+E.count)*et;We!==null&&(le=Math.max(le,We.start*et),be=Math.min(be,(We.start+We.count)*et)),qe!==null?(le=Math.max(le,0),be=Math.min(be,qe.count)):ue!=null&&(le=Math.max(le,0),be=Math.min(be,ue.count));let ye=be-le;if(ye<0||ye===1/0)return;ve.setup(pe,de,Ge,Se,qe);let Re,ze=Q;if(qe!==null&&(Re=v.get(qe),ze=ge,ze.setIndex(Re)),pe.isMesh)de.wireframe===!0?(Ee.setLineWidth(de.wireframeLinewidth*Le()),ze.setMode(U.LINES)):ze.setMode(U.TRIANGLES);else if(pe.isLine){let at=de.linewidth;at===void 0&&(at=1),Ee.setLineWidth(at*Le()),pe.isLineSegments?ze.setMode(U.LINES):pe.isLineLoop?ze.setMode(U.LINE_LOOP):ze.setMode(U.LINE_STRIP)}else pe.isPoints?ze.setMode(U.POINTS):pe.isSprite&&ze.setMode(U.TRIANGLES);if(pe.isBatchedMesh)if(De.get("WEBGL_multi_draw"))ze.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let at=pe._multiDrawStarts,ke=pe._multiDrawCounts,dt=pe._multiDrawCount,st=qe?v.get(qe).bytesPerElement:1,Ct=Oe.get(de).currentProgram.getUniforms();for(let bt=0;bt<dt;bt++)Ct.setValue(U,"_gl_DrawID",bt),ze.render(at[bt]/st,ke[bt])}else if(pe.isInstancedMesh)ze.renderInstances(le,ye,pe.count);else if(Se.isInstancedBufferGeometry){let at=Se._maxInstanceCount!==void 0?Se._maxInstanceCount:1/0,ke=Math.min(Se.instanceCount,at);ze.renderInstances(le,ye,ke)}else ze.render(le,ye)};function Mt(A,ne,Se,de){F!==null&&A.isNodeMaterial&&F.setObject(de,A),Je===!0&&ee.setState(A,Se,!1),A.transparent===!0&&A.side===St&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Hn(A,ne,de),A.side=hi,A.needsUpdate=!0,Hn(A,ne,de),A.side=St):Hn(A,ne,de)}this.compile=function(A,ne,Se=null){Se===null&&(Se=A),F!==null&&F.renderStart(A,ne,Se),w=V.get(Se),w.init(ne),y.push(w),Se.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ne.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),A!==Se&&A.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ne.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),je=this.localClippingEnabled,Je=ee.init(this.clippingPlanes,je),Je===!0&&ee.setGlobalState(this.clippingPlanes,ne),F!==null&&oe.render(w.state.shadowsArray,Se,ne);let de=new Set;return A.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let We=pe.material;if(We)if(Array.isArray(We))for(let Qe=0;Qe<We.length;Qe++){let Ge=We[Qe];Mt(Ge,Se,ne,pe),de.add(Ge)}else Mt(We,Se,ne,pe),de.add(We)}),w=y.pop(),F!==null&&F.renderEnd(),de},this.compileAsync=function(A,ne,Se=null){let de=this.compile(A,ne,Se);return new Promise(pe=>{function We(){if(de.forEach(function(Qe){let qe=Oe.get(Qe).currentProgram;(qe===void 0||qe.isReady())&&de.delete(Qe)}),de.size===0){pe(A);return}setTimeout(We,10)}De.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let ft=null;function gt(A){ft&&ft(A)}function At(){Lt.stop()}function Ot(){Lt.start()}let Lt=new Mf;Lt.setAnimationLoop(gt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(A){ft=A,ae.setAnimationLoop(A),A===null?Lt.stop():Lt.start()},ae.addEventListener("sessionstart",At),ae.addEventListener("sessionend",Ot),this.render=function(A,ne){if(ne!==void 0&&ne.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(A,ne);let Se=ae.enabled===!0&&ae.isPresenting===!0,de=k!==null&&(z===null||Se)&&k.begin(T,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(ne),ne=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,ne,z),w=V.get(A,y.length),w.init(ne),w.state.textureUnits=Ne.getTextureUnits(),y.push(w),rt.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ne.isArrayCamera?Xe.setFromArrayCamera(ne):we.setFromProjectionMatrix(rt,Nn,ne.reversedDepth),je=this.localClippingEnabled,Je=ee.init(this.clippingPlanes,je),C=Y.get(A,g.length),C.init(),g.push(C),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Qe=T.xr.getDepthSensingMesh();Qe!==null&&Vt(Qe,ne,-1/0,T.sortObjects)}Vt(A,ne,0,T.sortObjects),C.finish(),F!==null&&F.updateLights(w.state.lightsArray),T.sortObjects===!0&&C.sort(fe,ie),Te=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Te&&N.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),Je===!0&&ee.beginShadows();let pe=w.state.shadowsArray;if(oe.render(pe,A,ne),Je===!0&&ee.endShadows(),(de&&k.hasRenderPass())===!1){let Qe=C.opaque,Ge=C.transmissive;if(w.setupLights(),ne.isArrayCamera){let qe=ne.cameras;if(Ge.length>0)for(let et=0,E=qe.length;et<E;et++){let ue=qe[et];Sn(Qe,Ge,A,ue)}Te&&N.render(A);for(let et=0,E=qe.length;et<E;et++){let ue=qe[et];an(C,A,ue,ue.viewport)}}else Ge.length>0&&Sn(Qe,Ge,A,ne),Te&&N.render(A),an(C,A,ne)}z!==null&&$===0&&(Ne.updateMultisampleRenderTarget(z),Ne.updateRenderTargetMipmap(z)),de&&k.end(T),A.isScene===!0&&A.onAfterRender(T,A,ne),ve.resetDefaultState(),P=-1,G=null,y.pop(),y.length>0?(w=y[y.length-1],Ne.setTextureUnits(w.state.textureUnits),Je===!0&&ee.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,F!==null&&F.renderEnd()};function Vt(A,ne,Se,de){if(A.visible===!1)return;if(A.layers.test(ne.layers)){if(A.isGroup)Se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(ne);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Qe=ne.isArrayCamera?Xe:we;if(!A.frustumCulled||A.intersectsFrustum(Qe)){de&&lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);let Ge=_e.update(A),qe=A.material;qe.visible&&C.push(A,Ge,qe,Se,lt.z,null,ne)}}else if(A.isMesh||A.isLine||A.isPoints){let Qe=ne.isArrayCamera?Xe:we;if(!A.frustumCulled||A.intersectsFrustum(Qe)){let Ge=_e.update(A),qe=A.material;if(de&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),lt.copy(A.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),lt.copy(Ge.boundingSphere.center)),lt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(qe)){let et=Ge.groups;for(let E=0,ue=et.length;E<ue;E++){let le=et[E],be=qe[le.materialIndex];be&&be.visible&&C.push(A,Ge,be,Se,lt.z,le,ne)}}else qe.visible&&C.push(A,Ge,qe,Se,lt.z,null,ne)}}}let We=A.children;for(let Qe=0,Ge=We.length;Qe<Ge;Qe++)Vt(We[Qe],ne,Se,de)}function an(A,ne,Se,de){let{opaque:pe,transmissive:We,transparent:Qe}=A;w.setupLightsView(Se),Je===!0&&ee.setGlobalState(T.clippingPlanes,Se),de&&Ee.viewport(W.copy(de)),pe.length>0&&Ht(pe,ne,Se),We.length>0&&Ht(We,ne,Se),Qe.length>0&&Ht(Qe,ne,Se),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Sn(A,ne,Se,de){if((Se.isScene===!0?Se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[de.id]===void 0){let le=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[de.id]=new Zt(1,1,{generateMipmaps:!0,type:le?_n:rn,minFilter:Ei,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let We=w.state.transmissionRenderTarget[de.id],Qe=de.viewport||W;We.setSize(Qe.z*T.transmissionResolutionScale,Qe.w*T.transmissionResolutionScale);let Ge=T.getRenderTarget(),qe=T.getActiveCubeFace(),et=T.getActiveMipmapLevel();T.setRenderTarget(We),T.getClearColor(M),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Te&&N.render(Se);let E=T.toneMapping;T.toneMapping=ui;let ue=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),w.setupLightsView(de),Je===!0&&ee.setGlobalState(T.clippingPlanes,de),Ht(A,Se,de),Ne.updateMultisampleRenderTarget(We),Ne.updateRenderTargetMipmap(We),De.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let be=0,ye=ne.length;be<ye;be++){let Re=ne[be],{object:ze,geometry:at,material:ke,group:dt}=Re;if(ke.side===St&&ze.layers.test(de.layers)){let st=ke.side;ke.side=hn,ke.needsUpdate=!0,Ni(ze,Se,de,at,ke,dt),ke.side=st,ke.needsUpdate=!0,le=!0}}le===!0&&(Ne.updateMultisampleRenderTarget(We),Ne.updateRenderTargetMipmap(We))}T.setRenderTarget(Ge,qe,et),T.setClearColor(M,Z),ue!==void 0&&(de.viewport=ue),T.toneMapping=E}function Ht(A,ne,Se){let de=ne.isScene===!0?ne.overrideMaterial:null;for(let pe=0,We=A.length;pe<We;pe++){let Qe=A[pe],{object:Ge,geometry:qe,group:et}=Qe,E=Qe.material;E.allowOverride===!0&&de!==null&&(E=de),Ge.layers.test(Se.layers)&&Ni(Ge,ne,Se,qe,E,et)}}function Ni(A,ne,Se,de,pe,We){F!==null&&pe.isNodeMaterial&&F.setObject(A,pe),A.onBeforeRender(T,ne,Se,de,pe,We),A.modelViewMatrix.multiplyMatrices(Se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),pe.onBeforeRender(T,ne,Se,de,A,We),pe.transparent===!0&&pe.side===St&&pe.forceSinglePass===!1?(pe.side=hn,pe.needsUpdate=!0,T.renderBufferDirect(Se,ne,de,pe,A,We),pe.side=hi,pe.needsUpdate=!0,T.renderBufferDirect(Se,ne,de,pe,A,We),pe.side=St):T.renderBufferDirect(Se,ne,de,pe,A,We),A.onAfterRender(T,ne,Se,de,pe,We)}function ei(A){let ne=0;for(let Se of A)Se.texture!==null&&ne++;return ne}function Hn(A,ne,Se){ne.isScene!==!0&&(ne=xe);let de=Oe.get(A),pe=w.state.lights,We=w.state.shadowsArray,Qe=pe.state.version,Ge=I.getParameters(A,pe.state,We,ne,Se,w.state.lightProbeGridArray),qe=I.getProgramCacheKey(Ge),et=de.programs;de.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?ne.environment:null,de.fog=ne.fog;let E=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;de.envMap=R.get(A.envMap||de.environment,E),de.envMapRotation=de.environment!==null&&A.envMap===null?ne.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",$e),et=new Map,de.programs=et,de.programVariants=new Map);let ue=et.get(qe);if(ue!==void 0){if(de.currentProgram===ue&&de.lightsStateVersion===Qe)return kt(A,Ge),ue}else Ge.uniforms=I.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Se,Ge),A.onBeforeCompile(Ge,T),ue=I.acquireProgram(Ge,qe),et.set(qe,ue),de.uniforms=Ge.uniforms;let le=de.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(le.clippingPlanes=ee.uniform),kt(A,Ge),de.needsLights=ji(A),de.lightsStateVersion=Qe,de.needsLights&&(le.ambientLightColor.value=pe.state.ambient,le.lightProbe.value=pe.state.probe,le.sunLights.value=pe.state.sun,le.sunLightShadows.value=pe.state.sunShadow,le.directionalLights.value=pe.state.directional,le.directionalLightShadows.value=pe.state.directionalShadow,le.spotLights.value=pe.state.spot,le.spotLightShadows.value=pe.state.spotShadow,le.rectAreaLights.value=pe.state.rectArea,le.ltc_1.value=pe.state.rectAreaLTC1,le.ltc_2.value=pe.state.rectAreaLTC2,le.pointLights.value=pe.state.point,le.pointLightShadows.value=pe.state.pointShadow,le.hemisphereLights.value=pe.state.hemi,le.sunShadowMatrix.value=pe.state.sunShadowMatrix,le.sunShadowCascade.value=pe.state.sunShadowCascade,le.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,le.spotLightMatrix.value=pe.state.spotLightMatrix,le.spotLightMap.value=pe.state.spotLightMap,le.pointShadowMatrix.value=pe.state.pointShadowMatrix),de.numLightProbeGrids=ei(w.state.lightProbeGridArray),de.currentProgram=ue,de.uniformsList=null,ue}function In(A,ne,Se,de,pe){let We=Oe.get(A),Qe=We.currentProgram.id+","+de+","+pe,Ge=We.programVariants.get(Qe);return Ge===void 0?(Ge=Hn(A,ne,Se),We.programVariants.set(Qe,Ge)):(We.currentProgram=Ge,We.uniformsList=null,We.outputColorSpace=de,We.toneMapping=pe),Ge}function bn(A){if(A.uniformsList===null){let ne=A.currentProgram.getUniforms();A.uniformsList=nr.seqWithValue(ne.seq,A.uniforms)}return A.uniformsList}function kt(A,ne){let Se=Oe.get(A);Se.outputColorSpace=ne.outputColorSpace,Se.batching=ne.batching,Se.batchingColor=ne.batchingColor,Se.instancing=ne.instancing,Se.instancingColor=ne.instancingColor,Se.instancingMorph=ne.instancingMorph,Se.skinning=ne.skinning,Se.morphTargets=ne.morphTargets,Se.morphNormals=ne.morphNormals,Se.morphColors=ne.morphColors,Se.morphTargetsCount=ne.morphTargetsCount,Se.numClippingPlanes=ne.numClippingPlanes,Se.numIntersection=ne.numClipIntersection,Se.vertexAlphas=ne.vertexAlphas,Se.vertexTangents=ne.vertexTangents,Se.toneMapping=ne.toneMapping}function _s(A,ne,Se,de,pe){ne.isScene!==!0&&(ne=xe),Ne.resetTextureUnits();let We=ne.fog,Qe=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?ne.environment:null,Ge=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:wt.workingColorSpace,qe=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,et=R.get(de.envMap||Qe,qe),E=de.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,ue=!!Se.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),le=!!Se.morphAttributes.position,be=!!Se.morphAttributes.normal,ye=!!Se.morphAttributes.color,Re=ui;de.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Re=T.toneMapping);let ze=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,at=ze!==void 0?ze.length:0,ke=Oe.get(de),dt=w.state.lights;if(Je===!0&&(je===!0||A!==G)){let Et=A===G&&de.id===P;ee.setState(de,A,Et)}let st=!1,Ct=!1;de.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==dt.state.version||pe.isBatchedMesh&&ke.batching===!1||!pe.isBatchedMesh&&ke.batching===!0||pe.isBatchedMesh&&ke.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&ke.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&ke.instancing===!1||!pe.isInstancedMesh&&ke.instancing===!0||pe.isSkinnedMesh&&ke.skinning===!1||!pe.isSkinnedMesh&&ke.skinning===!0||pe.isInstancedMesh&&ke.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&ke.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&ke.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&ke.instancingMorph===!1&&pe.morphTexture!==null||ke.envMap!==et||de.fog===!0&&ke.fog!==We||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==E||ke.vertexTangents!==ue||ke.morphTargets!==le||ke.morphNormals!==be||ke.morphColors!==ye||ke.morphTargetsCount!==at||ke.numLightProbeGrids!==ei(w.state.lightProbeGridArray)?st=!0:(ke.outputColorSpace!==Ge||ke.toneMapping!==Re)&&(Ct=!0):(st=!0,ke.__version=de.version);let bt=ke.currentProgram;(st===!0||Ct===!0)&&(bt=Ct===!0?In(de,ne,pe,Ge,Re):Hn(de,ne,pe),F&&de.isNodeMaterial&&F.onUpdateProgram(de,bt,ke));let yn=!1,ln=!1,un=!1,_t=bt.getUniforms(),Rt=ke.uniforms;if(Ee.useProgram(bt.program)&&(yn=!0,ln=!0,un=!0),de.id!==P&&(P=de.id,ln=!0),yn||G!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(U,"projectionMatrix",A.projectionMatrix),_t.setValue(U,"viewMatrix",A.matrixWorldInverse);let Nt=_t.map.cameraPosition;Nt!==void 0&&Nt.setValue(U,ot.setFromMatrixPosition(A.matrixWorld)),Be.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&_t.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,ln=!0,un=!0)}if(ke.needsLights&&(dt.state.sunShadowMap.length>0&&_t.setValue(U,"sunShadowMap",dt.state.sunShadowMap,Ne),dt.state.directionalShadowMap.length>0&&_t.setValue(U,"directionalShadowMap",dt.state.directionalShadowMap,Ne),dt.state.spotShadowMap.length>0&&_t.setValue(U,"spotShadowMap",dt.state.spotShadowMap,Ne),dt.state.pointShadowMap.length>0&&_t.setValue(U,"pointShadowMap",dt.state.pointShadowMap,Ne)),pe.isSkinnedMesh){_t.setOptional(U,pe,"bindMatrix"),_t.setOptional(U,pe,"bindMatrixInverse");let Et=pe.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),_t.setValue(U,"boneTexture",Et.boneTexture,Ne))}pe.isBatchedMesh&&(_t.setOptional(U,pe,"batchingTexture"),_t.setValue(U,"batchingTexture",pe._matricesTexture,Ne),_t.setOptional(U,pe,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",pe._indirectTexture,Ne),_t.setOptional(U,pe,"batchingColorTexture"),pe._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",pe._colorsTexture,Ne));let Ut=Se.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&se.update(pe,Se,bt),(ln||ke.receiveShadow!==pe.receiveShadow)&&(ke.receiveShadow=pe.receiveShadow,_t.setValue(U,"receiveShadow",pe.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&ne.environment!==null&&(Rt.envMapIntensity.value=ne.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=lx()),ln){if(_t.setValue(U,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&Ln(Rt,un),We&&de.fog===!0&&O.refreshFogUniforms(Rt,We),O.refreshMaterialUniforms(Rt,de,he,ce,w.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Et=S,Nt=0;for(let Xt of w.state.lightProbeGridArray)Xt.texture!==null&&(Et.textures[Nt]=Xt.texture,Et.min[Nt]=Xt.boundingBox.min,Et.max[Nt]=Xt.boundingBox.max,Et.resolution[Nt]=Xt.resolution,Nt++);for(let Xt in Et)Et[Xt].length=Nt;Rt.probesSH.value=Et.textures,Rt.probesMin.value=Et.min,Rt.probesMax.value=Et.max,Rt.probesResolution.value=Et.resolution}nr.upload(U,bn(ke),Rt,Ne)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(nr.upload(U,bn(ke),Rt,Ne),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&_t.setValue(U,"center",pe.center),_t.setValue(U,"modelViewMatrix",pe.modelViewMatrix),_t.setValue(U,"normalMatrix",pe.normalMatrix),_t.setValue(U,"modelMatrix",pe.matrixWorld),de.uniformsGroups!==void 0){let Et=de.uniformsGroups;for(let Nt=0,Xt=Et.length;Nt<Xt;Nt++){let wn=Et[Nt];Ae.update(wn,bt),Ae.bind(wn,bt)}}return bt}function Ln(A,ne){A.ambientLightColor.needsUpdate=ne,A.lightProbe.needsUpdate=ne,A.sunLights.needsUpdate=ne,A.sunLightShadows.needsUpdate=ne,A.directionalLights.needsUpdate=ne,A.directionalLightShadows.needsUpdate=ne,A.pointLights.needsUpdate=ne,A.pointLightShadows.needsUpdate=ne,A.spotLights.needsUpdate=ne,A.spotLightShadows.needsUpdate=ne,A.rectAreaLights.needsUpdate=ne,A.hemisphereLights.needsUpdate=ne}function ji(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,ne,Se){let de=Oe.get(A);de.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=ne,Oe.get(A.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:Se,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,ne){let Se=Oe.get(A);Se.__webglFramebuffer=ne,Se.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(A,ne=0,Se=0){z=A,re=ne,$=Se;let de=null,pe=!1,We=!1;if(A){let Ge=Oe.get(A);if(Ge.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(U.FRAMEBUFFER,Ge.__webglFramebuffer),W.copy(A.viewport),j.copy(A.scissor),H=A.scissorTest,Ee.viewport(W),Ee.scissor(j),Ee.setScissorTest(H),P=-1;return}else if(Ge.__webglFramebuffer===void 0)Ne.setupRenderTarget(A);else if(Ge.__hasExternalTextures)Ne.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let E=A.depthTexture;if(Ge.__boundDepthTexture!==E){if(E!==null&&Oe.has(E)&&(A.width!==E.image.width||A.height!==E.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(A)}}let qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(We=!0);let et=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[ne])?de=et[ne][Se]:de=et[ne],pe=!0):A.samples>0&&Ne.useMultisampledRTT(A)===!1?de=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?de=et[Se]:de=et,W.copy(A.viewport),j.copy(A.scissor),H=A.scissorTest}else W.copy(Me).multiplyScalar(he).floor(),j.copy(Ue).multiplyScalar(he).floor(),H=Fe;if(Se!==0&&(de=X),Ee.bindFramebuffer(U.FRAMEBUFFER,de)&&Ee.drawBuffers(A,de),Ee.viewport(W),Ee.scissor(j),Ee.setScissorTest(H),pe){let Ge=Oe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge.__webglTexture,Se)}else if(We){let Ge=ne;for(let qe=0;qe<A.textures.length;qe++){let et=Oe.get(A.textures[qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qe,et.__webglTexture,Se,Ge)}}else if(A!==null&&Se!==0){let Ge=Oe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ge.__webglTexture,Se)}P=-1};function fo(A){let ne=Oe.get(A);return(ne.__readFormat!==A.format||ne.__readType!==A.type)&&(ne.__readFormat=A.format,ne.__readType=A.type,ne.__formatReadable=Be.textureFormatReadable(A.format),ne.__typeReadable=Be.textureTypeReadable(A.type)),ne}this.readRenderTargetPixels=function(A,ne,Se,de,pe,We,Qe,Ge=0){if(!(A&&A.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qe!==void 0&&(qe=qe[Qe],Array.isArray(qe)&&(qe=qe[0])),qe){Ee.bindFramebuffer(U.FRAMEBUFFER,qe);try{let et=A.textures[Ge],E=et.format,ue=et.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge);let le=fo(et);if(le.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=A.width-de&&Se>=0&&Se<=A.height-pe&&U.readPixels(ne,Se,de,pe,me.convert(E),me.convert(ue),We)}finally{let et=z!==null?Oe.get(z).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,ne,Se,de,pe,We,Qe,Ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qe!==void 0&&(qe=qe[Qe],Array.isArray(qe)&&(qe=qe[0])),qe)if(ne>=0&&ne<=A.width-de&&Se>=0&&Se<=A.height-pe){Ee.bindFramebuffer(U.FRAMEBUFFER,qe);let et=A.textures[Ge],E=et.format,ue=et.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge);let le=fo(et);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.bufferData(U.PIXEL_PACK_BUFFER,We.byteLength,U.STREAM_READ),U.readPixels(ne,Se,de,pe,me.convert(E),me.convert(ue),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ye=z!==null?Oe.get(z).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,ye);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qu(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,We),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(be),U.deleteSync(Re),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,ne=null,Se=0){let de=Math.pow(2,-Se),pe=Math.floor(A.image.width*de),We=Math.floor(A.image.height*de),Qe=ne!==null?ne.x:0,Ge=ne!==null?ne.y:0;Ne.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Se,0,0,Qe,Ge,pe,We),Ee.unbindTexture()},this.copyTextureToTexture=function(A,ne,Se=null,de=null,pe=0,We=0){let Qe,Ge,qe,et,E,ue,le,be,ye,Re=A.isCompressedTexture?A.mipmaps[We]:A.image;if(Se!==null)Qe=Se.max.x-Se.min.x,Ge=Se.max.y-Se.min.y,qe=Se.isBox3?Se.max.z-Se.min.z:1,et=Se.min.x,E=Se.min.y,ue=Se.isBox3?Se.min.z:0;else{let _t=Math.pow(2,-pe);Qe=Math.floor(Re.width*_t),Ge=Math.floor(Re.height*_t),A.isDataArrayTexture?qe=Re.depth:A.isData3DTexture?qe=Math.floor(Re.depth*_t):qe=1,et=0,E=0,ue=0}de!==null?(le=de.x,be=de.y,ye=de.z):(le=0,be=0,ye=0);let ze=me.convert(ne.format),at=me.convert(ne.type),ke;ne.isData3DTexture?(Ne.setTexture3D(ne,0),ke=U.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(Ne.setTexture2DArray(ne,0),ke=U.TEXTURE_2D_ARRAY):(Ne.setTexture2D(ne,0),ke=U.TEXTURE_2D),Ee.activeTexture(U.TEXTURE0),Ee.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ne.flipY),Ee.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),Ee.pixelStorei(U.UNPACK_ALIGNMENT,ne.unpackAlignment);let dt=Ee.getParameter(U.UNPACK_ROW_LENGTH),st=Ee.getParameter(U.UNPACK_IMAGE_HEIGHT),Ct=Ee.getParameter(U.UNPACK_SKIP_PIXELS),bt=Ee.getParameter(U.UNPACK_SKIP_ROWS),yn=Ee.getParameter(U.UNPACK_SKIP_IMAGES);Ee.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),Ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),Ee.pixelStorei(U.UNPACK_SKIP_PIXELS,et),Ee.pixelStorei(U.UNPACK_SKIP_ROWS,E),Ee.pixelStorei(U.UNPACK_SKIP_IMAGES,ue);let ln=A.isDataArrayTexture||A.isData3DTexture,un=ne.isDataArrayTexture||ne.isData3DTexture;if(A.isDepthTexture){let _t=Oe.get(A),Rt=Oe.get(ne),Ut=Oe.get(_t.__renderTarget),Et=Oe.get(Rt.__renderTarget);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,Ut.__webglFramebuffer),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Nt=0;Nt<qe;Nt++)ln&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,pe,ue+Nt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(ne).__webglTexture,We,ye+Nt)),U.blitFramebuffer(et,E,et+Qe,E+Ge,le,be,le+Qe,be+Ge,U.DEPTH_BUFFER_BIT,U.NEAREST);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(pe!==0||A.isRenderTargetTexture||Oe.has(A)){let _t=Oe.get(A),Rt=Oe.get(ne);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,D),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,J);for(let Ut=0;Ut<qe;Ut++)ln?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.__webglTexture,pe,ue+Ut):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,pe),un?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.__webglTexture,We,ye+Ut):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,We),pe!==0?U.blitFramebuffer(et,E,et+Qe,E+Ge,le,be,le+Qe,be+Ge,U.COLOR_BUFFER_BIT,U.NEAREST):un?U.copyTexSubImage3D(ke,We,le,be,ye+Ut,et,E,Qe,Ge):U.copyTexSubImage2D(ke,We,le,be,et,E,Qe,Ge);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else un?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(ke,We,le,be,ye,Qe,Ge,qe,ze,at,Re.data):ne.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,We,le,be,ye,Qe,Ge,qe,ze,Re.data):U.texSubImage3D(ke,We,le,be,ye,Qe,Ge,qe,ze,at,Re):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,We,le,be,Qe,Ge,ze,at,Re.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,We,le,be,Re.width,Re.height,ze,Re.data):U.texSubImage2D(U.TEXTURE_2D,We,le,be,Qe,Ge,ze,at,Re);Ee.pixelStorei(U.UNPACK_ROW_LENGTH,dt),Ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st),Ee.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),Ee.pixelStorei(U.UNPACK_SKIP_ROWS,bt),Ee.pixelStorei(U.UNPACK_SKIP_IMAGES,yn),We===0&&ne.generateMipmaps===!0&&ne.mipmapsAutoUpdate===!0&&U.generateMipmap(ke),Ee.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ne.setTextureCube(A,0):A.isData3DTexture?Ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ne.setTexture2DArray(A,0):Ne.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){re=0,$=0,z=null,Ee.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function on(i,[e,t,n],[s,r,o],a){return[i,e,t,n,Math.atan2(e-s,n-o),Math.atan2(r-t,Math.hypot(s-e,o-n)),a]}var sr=[["\u0414\u0430\u0447\u0430",1.14,1.37,3.52,.567,-.096,46],on("\u0427\u0430\u0439 \u0441 \u0432\u0430\u0440\u0435\u043D\u044C\u0435\u043C",[.21,1.185,2.39],[-.63,.885,1.635],34),on("\u0423 \u043E\u043A\u043D\u0430",[-.18,1.36,2.86],[-1.85,1.244,1.41],47),on("\u0422\u0435\u043F\u043B\u0438\u0446\u0430",[.76,1.08,-1.06],[1.45,.75,-4.94],39),on("\u042F\u0431\u043B\u043E\u043D\u044F",[-.966,1.456,1.68],[-3.53,1.72,1.32],47),on("\u041E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u0434\u0432\u0435\u0440\u044C",[.49,1.37,2.3],[1.11,1.02,0],58),on("\u0413\u0435\u0440\u0430\u043D\u044C",[-.62,1.275,2.31],[-1.65,1.21,1.57],40),on("\u0410\u0431\u0430\u0436\u0443\u0440",[.29,1.32,2.55],[-.65,1.58,1.56],45),on("\u041F\u043E\u043B\u043E\u0432\u0438\u043A",[1.68,1.05,2.35],[.95,.05,.79],54),on("\u0417\u0430 \u043A\u043D\u0438\u0433\u043E\u0439",[.37,1.44,2.67],[-.72,1.22,4.22],56),on("\u0421 \u043F\u043E\u0440\u043E\u0433\u0430",[.34,1.33,.16],[.09,1.15,2.68],70),on("\u0420\u0430\u0434\u0438\u043E",[.92,1.29,2.62],[1.92,1.06,2.02],37),on("\u0421\u0430\u0434",[.57,1.23,-.76],[.04,1.16,-4.36],52),on("\u0423 \u0441\u0442\u043E\u043B\u0430",[-1.42,1.16,2.81],[-.56,.91,1.36],52),on("\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0442",[.38,.38,1.39],[.67,.26,.11],33),on("\u0412\u0441\u044F \u0432\u0435\u0440\u0430\u043D\u0434\u0430",[1.87,1.75,4.04],[-.27,.99,1.51],64),on("\u0414\u043E\u043C \u0438\u0437 \u0441\u0430\u0434\u0430",[3.56,1.58,-4.41],[.18,1.96,1.73],58),on("\u0412 \u0434\u043E\u043C",[1.31,1.35,2.12],[.81,1.2,4.46],55),on("\u0412\u0434\u043E\u043B\u044C \u0437\u0430\u0431\u043E\u0440\u0430",[2.76,1.32,-2.16],[4.12,1,2.8],61)],uh=sr.map(i=>[...i.slice(1,6),Math.min(96,i[6]*1.67)]);uh[0]=[1.31,1.34,4.04,.384,-.14,87];function Lf(i,e){let{turned:t,ring:n,mat:s,mesh:r,paint:o,cyl:a,smudge:l}=i,{sin:c,cos:h,PI:d}=Math,f=217,u=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,x=s(14998971,{roughness:.36,emissive:1051655}),b=s(3500684,{roughness:.28});t([[0,.001],[.074,.001],[.078,.005],[.102,.011],[.118,.024],[.118,.028],[.112,.028],[.092,.014],[.075,.009],[0,.009]],x,0,0,0,e,64),n(0,.026,0,.118,.0017,b,e),n(0,.021,0,.114,9e-4,b,e);let p=o(256,256,(T,B,F)=>{T.fillStyle="#37241b",T.fillRect(0,0,B,F);for(let X=0;X<8800;X++)T.fillStyle=["#573a22","#927350","#211811","#4c3219","#1d1611"][X%5],T.fillRect(u()*B,u()*F,u()*5,u()*4)}),m=s(12167314,{map:p,roughness:.98});a(0,.118,0,.071,.069,.154,m,e);let _=s(11506793,{roughness:1});for(let T=0;T<60;T++){let B=u()*d*2,F=Math.sqrt(u())*.068;r(new rs(.002+u()*.004),T%8?m:_,F*h(B),.195,F*c(B),e)}let L=s(5742198,{transparent:!0,opacity:.49,depthWrite:!1,roughness:.24,side:St,emissive:136974});L.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",["vec3 n=inverseTransformDirection(normal,viewMatrix);","vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);","float edge=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.);","float pane=pow(max(0.,dot(normalize(R.xz),normalize(vec2(-.66,-.83)))),54.);","float warm=pow(max(0.,dot(normalize(R.xz),normalize(vec2(.81,-.49)))),84.);","outgoingLight+=vec3(.013,.083,.061)*edge+vec3(.12,.22,.33)*pane+vec3(.25,.135,.04)*warm;","diffuseColor.a+=.27*edge;","#include <opaque_fragment>"].join(`
`))};let S=[[.002,.049],[.028,.036],[.05,.023],[.063,.022],[.074,.03],[.079,.048],[.079,.061],[.078,.072],[.079,.079],[.079,.085],[.076,.089],[.076,.091],[.079,.096],[.079,.108],[.077,.112],[.077,.114],[.079,.118],[.079,.13],[.077,.134],[.077,.136],[.079,.14],[.079,.188],[.077,.193],[.077,.195],[.079,.198],[.079,.229]],C=new os(S.map(([T,B])=>new Ye(T,B)),80),w=C.attributes.position,g=[];for(let T=0;T<w.count;T++){let B=Math.atan2(w.getX(T),w.getZ(T)),F=h(5*B+.6),X=w.getY(T),D=Math.max(0,1-Math.abs(X-.032)/.041),J=1+.101*F*D+.008*c(3*B+17*X);w.setXYZ(T,w.getX(T)*J,X-.013*F*D+(X>.22?.0027*c(4*B)+.0014*c(11*B)+85e-5*c(23*B):0),w.getZ(T)*J),X>.22&&g.length<80&&g.push(new q().fromBufferAttribute(w,T))}C.computeVertexNormals();let y=r(C,L,0,0,0,e);y.castShadow=!1,y.renderOrder=2;let k=s(8899744,{roughness:.29,emissive:600600});r(new ci(new sn(g,!0),96,.0012,5,!0),k,0,0,0,e),l(e,0,.013,0,.197,.197,.93)}function Df(i){let e=547,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=i(768,768,(s,r,o)=>{s.fillStyle="#007500",s.fillRect(0,0,r,o);for(let l=0;l<5100;l++){let c=t()*r,h=t()*o,d=4+55*t()**4;s.fillStyle=t()>.44?"rgba(0,244,0,.127)":"rgba(0,3,0,.141)",s.beginPath(),s.ellipse(c,h,d,.34*d,.1*t(),0,6.29),s.fill()}function a(l,c,h,d,f,u){s.strokeStyle="rgba(228,87,20,.78)",s.lineWidth=f,s.beginPath(),s.moveTo(l,c);for(let x=0;x<h;x+=3)l+=3*Math.cos(d)+t()-.5,c+=3*Math.sin(d)+(t()-.5)*2,s.lineTo(l,c),u&&t()<.09&&(s.stroke(),a(l,c,12+t()*26,d+(t()<.5?1:-1)*1.41,.84,0),s.lineWidth=f,s.beginPath(),s.moveTo(l,c));s.stroke()}for(let l=0;l<175;l++)a(t()*r,t()*o,16+t()*156,t()*.36-.18,.59+t()*1.45,1);for(let l=0;l<485;l++){let c=t()*r,h=t()*o,d=.8+19*t()**4;for(let f=0;f<11;f++)s.fillStyle=t()<.41?"#b8b2bc":"#fdbdee",s.fillRect(c+t()*d*1.6,h+(t()-.5)*d*.63,1+t()*d*.57,1+t()*d*.22)}});return n.colorSpace=Jt,function(r,o){let a=r.onBeforeCompile,l=r.customProgramCacheKey();r.customProgramCacheKey=()=>l+"-age-"+o,r.onBeforeCompile=function(c,h){a.call(this,c,h),c.uniforms.ageSample={value:n},c.fragmentShader=`uniform sampler2D ageSample;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 vec3 Pwear=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 vec3 aN=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 float bevel=smoothstep(.033,.31,1.-max(aN.x,max(aN.y,aN.z)));
 vec2 uvAge=aN.y>.62?Pwear.xz:(aN.x>aN.z?Pwear.zy:Pwear.xy);
 if(aN.y<.62)uvAge=uvAge.yx;
 vec3 worn=texture2D(ageSample,uvAge*1.79).rgb;
 vec3 broad=texture2D(ageSample,uvAge*.71+vec2(.17,.61)).rgb;
 float polish=smoothstep(.26,.65,broad.g);
 float scratch=worn.r*.64+broad.r*.34;
 float flake=smoothstep(.08,.58,worn.b+.5*broad.b);
 float contact=bevel;
 `+{paint:`
 float sillAge=1.-smoothstep(.0,.075,abs(Pwear.y-.86));
 float joints=exp(-min(abs(Pwear.y-1.217),abs(Pwear.y-1.96))*37.);
 contact=clamp(.115+.36*sillAge+.32*bevel+.22*joints,0.,1.);
 float lift=contact*(.48+.65*polish)*clamp(flake+.34*scratch,0.,1.);
 diffuseColor.rgb*=1.-min(.66,contact*scratch*.7);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.195,.082,.029)*(.62+polish),lift*.9);
 roughnessFactor=mix(roughnessFactor,.91,lift);`,wood:`
 float grip=exp(-abs(Pwear.y-1.01)*23.)+.64*exp(-abs(Pwear.y-.866)*36.);
 contact=clamp(.11+bevel*.7+.29*grip,0.,1.);
 diffuseColor.rgb*=1.-.33*scratch;
 diffuseColor.rgb+=vec3(.31,.142,.054)*contact*(.19*polish+.63*flake+.43*scratch);
 roughnessFactor=clamp(roughnessFactor+.3*flake-.23*contact*polish,.22,.93);`,clay:`
 float rim=exp(-abs(Pwear.y-1.052)*36.)+.83*exp(-abs(Pwear.y-.909)*67.);
 float chalk=clamp((.17+.54*rim)*(.87*polish+scratch+.74*flake),0.,.77);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.308,.181),chalk);
 roughnessFactor=mix(roughnessFactor,.94,chalk);`,metal:`
 float grime=smoothstep(.28,.65,broad.g+.16*worn.r);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.39,.29),grime*.72);
 roughnessFactor=clamp(roughnessFactor+.24*grime+.12*scratch,.19,.91);`,floor:`
 float walk=exp(-pow(abs(Pwear.x-.69+.08*sin(Pwear.z*3.))*2.2,2.));
 diffuseColor.rgb+=vec3(.067,.034,.013)*(walk+.12)*(.24+.62*polish+.69*scratch);
 roughnessFactor=clamp(roughnessFactor-.19*walk*polish+.09*flake,.23,.96);`,cloth:`
 vec2 tableP=Pwear.xz-vec2(-.76,1.46);
 float rim=max(smoothstep(.674,.73,abs(tableP.x)),smoothstep(.434,.51,abs(tableP.y)));
 float stain=abs(length(tableP-vec2(.373,.003))-.053);
 float teaRing=(1.-smoothstep(.0012,.0048,stain))*(.19+.46*polish);
 float rub=clamp(scratch*(.52+.48*rim)+flake*rim*.53+.07*polish,0.,1.);
 diffuseColor.rgb*=vec3(1.,.992,.97)-vec3(.33,.56,.72)*teaRing;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.72,.54),rub*.63);
 roughnessFactor=mix(roughnessFactor,.88,rub);`}[o])}}}function Nf(i,e,t,n){let{paint:s,mesh:r,mat:o,box:a,turned:l,cyl:c,ring:h,rod:d,smudge:f,thread:u,brass:x,black:b,maps:p,combine:m,add:_}=i,{cos:L,sin:S,PI:C}=Math,w=807,g=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296;function y(M,Z,te,ce){for(let he=0;he<ce;he++)M.fillStyle=he%3?"#3f2a162b":"#ffefd655",M.fillRect(g()*Z,g()*te,1+3*g(),.8+1.6*g())}function k(M,Z,te,ce){M.save(),M.translate(Z,te),M.rotate(Z*.78);for(let he=0;he<5;he++){M.rotate(C*.4),M.fillStyle=["#a53836","#e5846a","#cf5248","#ce4a49","#bc4138"][he],M.beginPath(),M.ellipse(0,-ce*.58,ce*.395,ce*.61,.1,0,2*C),M.fill();for(let fe=-1;fe<2;fe++)M.strokeStyle="#ffde9a",M.lineWidth=1.6,M.beginPath(),M.moveTo(0,0),M.lineTo(fe*.14*ce,-ce*(.27+g()*.21)),M.stroke()}M.fillStyle="#ffcd62",M.beginPath(),M.arc(0,0,ce*.18,0,2*C),M.fill(),M.restore()}let T=s(1024,640,(M,Z,te)=>{M.fillStyle="#9dc4b0",M.fillRect(0,0,Z,te);for(let ce of[0,512]){M.save(),M.translate(ce,0),M.strokeStyle="#49382d",M.lineCap="round";for(let[he,fe,ie,Me]of[[52,477,410,145],[209,344,135,194],[342,217,398,311],[195,349,355,377]]){M.lineWidth=he===52?10:4,M.beginPath(),M.moveTo(he,fe),M.bezierCurveTo(he+64,fe-18,ie-63,Me+57,ie,Me),M.stroke();for(let Ue=0;Ue<13;Ue++){let Fe=g();M.fillStyle=Ue%2?"#275343":"#57825a",M.beginPath(),M.ellipse(he+(ie-he)*Fe+48*g()-28,fe+(Me-fe)*Fe+51*g()-25,7+g()*8,24+g()*19,Ue%2?1.07:-.95,0,6.29),M.fill()}}for(let[he,fe,ie]of[[152,196,48],[312,240,54],[369,174,31],[375,316,32],[215,338,59],[345,373,40],[117,422,24],[219,255,17]])k(M,he,fe,ie);M.fillStyle="#5e5946",M.textAlign="center",M.font="bold 14px serif",M.fillText("M A D E   I N   C H I N A",256,542),M.restore()}for(let ce of[10,23,610,627])M.fillStyle="#766338",M.fillRect(0,ce,Z,3);y(M,Z,te,33e3);for(let ce=0;ce<320;ce++){let he=g()*Z,fe=(ce%2?0:te)+(ce%2?1:-1)*g()**3*77;M.fillStyle="#573f31",M.fillRect(he,fe,1+g()*16,1+g()*6)}}),B=o(16777215,{map:T,roughness:.39,metalness:.09,emissive:1053200,emissiveMap:T}),F=o(14734782,{metalness:.51,roughness:.32,emissive:1251359}),X=_(new Yt,-.464,.747,-.16,e);X.rotation.y=.18,r(new Bn(.076,.076,.266,64),B,0,.162,0,X),l([[0,0],[.073,0],[.079,.004],[.079,.025],[.076,.034],[.073,.035]],b,0,0,0,X),l([[.073,.29],[.078,.292],[.078,.308],[.071,.316],[.052,.322],[.052,.332],[.049,.337]],F,0,0,0,X),l([[.049,.328],[.055,.33],[.052,.39],[.048,.394],[0,.394]],F,0,0,0,X);for(let M of[.011,.029,.298,.306,.335,.341,.377,.383])h(0,M,0,M<.32?.078:.054,.0019,F,X);u([[-.073,.264,0],[-.113,.255,0],[-.128,.221,0],[-.123,.111,0],[-.079,.074,0]],.012,b,X);for(let M of[.078,.261])a(-.077,M,0,.019,.027,.039,F,.005,X);f(e,-.464,.75,-.16,.332,.332,.96),m(X);let D=o(13217149,{map:p.washi,roughness:.93}),J=s(512,688,(M,Z,te)=>{M.fillStyle="#e2d6af",M.fillRect(0,0,Z,te),M.fillStyle="#65734a",M.fillRect(23,123,468,513);for(let ce=0;ce<158;ce++)M.fillStyle=["#afb056","#475e32","#294438","#737e44"][ce%4],M.beginPath(),M.ellipse(33+445*g(),184+390*g(),16,61,g()*3,0,6.29),M.fill();for(let[ce,he,fe]of[[143,287,89],[313,412,112],[143,506,64]]){let ie=M.createRadialGradient(ce-.32*fe,he-.3*fe,1,ce,he,fe);ie.addColorStop(0,"#ffde82"),ie.addColorStop(.64,"#c6492c"),ie.addColorStop(1,"#792524"),M.fillStyle=ie,M.beginPath(),M.arc(ce,he,fe,0,6.29),M.fill()}M.fillStyle="#892f1b",M.font="bold 45px serif",M.fillText("\u041F\u0420\u0418\u0423\u0421\u0410\u0414\u0415\u0411\u041D\u041E\u0415",23,53),M.fillText("\u0425\u041E\u0417\u042F\u0419\u0421\u0422\u0412\u041E",22,101),M.font="bold 40px serif",M.fillText("\u2116 4",377,102),M.fillStyle="#9a8358",M.fillRect(9,0,3,te),y(M,Z,te,29e3)}),re=_(new Yt,-.365,.75,.262,e);re.rotation.y=1.04;for(let M=0;M<3;M++)a(0,M*.003,0,.181,.0029,.247,D,.001,re).rotation.y=(2-M)*.046;let $=new Wt(.18,.246,16,16);for(let M=0;M<$.attributes.position.count;M++){let Z=$.attributes.position;Z.setZ(M,.003*(Z.getX(M)/.09)**4+.009*Math.exp(-3e3*((Z.getY(M)-.12)**2+(Z.getX(M)-.09)**2)))}$.computeVertexNormals(),r($,o(16775398,{map:J,side:St}),0,.0078,0,re).rotation.x=-C/2,f(e,-.365,.749,.262,.44,.397,.65);let z=s(768,384,(M,Z,te)=>{M.clearRect(0,0,Z,te),M.lineWidth=3.3,M.strokeStyle="#e8daaf";for(let ce=0;ce<=Z;ce+=96)for(let he=0;he<=te;he+=96){M.save(),M.translate(ce,he);for(let fe=0;fe<12;fe++)M.rotate(C/6),M.beginPath(),M.ellipse(0,28,8,21,0,0,6.29),M.stroke();for(let fe of[6,14,39,43])M.beginPath(),M.arc(0,0,fe,0,6.29),M.stroke();M.restore()}}),P=o(16640710,{map:z,alphaTest:.36,side:St,roughness:.95,alphaToCoverage:!0}),G=new Wt(.72,.396,24,64),W=G.attributes.position;for(let M=0;M<W.count;M++){let Z=W.getX(M),te=-W.getY(M)+.08,ce=Math.max(0,te-.205);W.setXYZ(M,Z,-.011+.001*L(46*Z)-ce,.01+Math.min(te,.205)+.008*S(72*Z)*ce/.08)}G.computeVertexNormals(),r(G,P,0,0,0,t).castShadow=!1;let j=s(384,144,(M,Z,te)=>{M.fillStyle="#eddcb3",M.fillRect(0,0,Z,te),M.strokeStyle="#9a7152",M.lineWidth=5,M.strokeRect(7,7,Z-14,te-14),M.fillStyle="#373355",M.font="italic 64px serif",M.fillText("\u0412\u0438\u0448\u043D\u044F",43,78),M.font="italic 38px serif",M.fillText("\u0438\u044E\u043B\u044C",163,119),y(M,Z,te,1400)}),H=o(16777215,{map:j,roughness:.96,side:St});for(let M=0;M<6;M++){let Z=-.76+M*.31;r(new Bn(.089,.089,.057,20,1,!0,C-.66+.22*S(M*7),1.32),H,Z,.254,0,n),h(Z,.344,0,.089,.0027,D,n)}}function Uf(i,e,t,n,s,r){let o=new Qt,a=new q,l=new Tt,c=new ai,h=[],d=[];e.traverse(p=>{p.material===n&&d.push(p)});let f=i.extensions.has("EXT_color_buffer_float"),u={value:0};for(let[p,m,_,L]of[[-1.85,2.21,1,0],[2.18,2.21,-1,0],[.165,0,0,1]]){let S=new q(_,0,L),C=new q(-L,0,_),w=new q(p,1.57,m),g=new Zt(640,192,{type:f?_n:rn,minFilter:Lc,generateMipmaps:!0}),y=new q(Math.abs(L)*2.22+.02,.68,Math.abs(_)*2.22+.02);h.push({target:g,n:S,right:C,c:w,box:new Fn(w.clone().sub(y),w.clone().add(y)),last:new q(100,0,0),light:-10})}let x={leftRoom:{value:h[0].target.texture},rightRoom:{value:h[1].target.texture},frontRoom:{value:h[2].target.texture},liveGlass:u};function b(p,m,_){if(a.copy(t.position),u.value=0,p.savePower||!p.fx||a.z<0||a.z>4.45||a.x<-1.84||a.x>2.17)return;t.updateMatrixWorld(),c.setFromProjectionMatrix(l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let L=i.shadowMap.needsUpdate,S=i.getRenderTarget(),C=s.visible,w=r.visible;try{for(let g of h){if(!c.intersectsBox(g.box))continue;let y=a.clone().sub(g.c),k=y.dot(g.n);if(k<.026||g.last.distanceToSquared(a)<3e-6&&Math.abs(m-g.light)<.018&&Math.abs(_-g.door)<.016&&p.bake===g.bake&&p.rain===g.rain)continue;if(!u.value){for(let X of d)X.visible=!1;s.visible=!1,r.visible=!1,u.value=1}o.position.copy(a).addScaledVector(g.n,-2*k),o.lookAt(o.position.clone().add(g.n)),o.updateMatrixWorld();let T=-y.dot(g.right),B=-y.y,F=(k+.025)/k;o.projectionMatrix.makePerspective((T-2.24)*F,(T+2.24)*F,(B+.68)*F,(B-.68)*F,k+.025,k+7.6),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),i.setRenderTarget(g.target),i.render(e,o),g.last.copy(a),g.light=m,g.door=_,g.bake=p.bake,g.rain=p.rain}}finally{for(let g of d)g.visible=!0;s.visible=C,r.visible=w,L&&(i.shadowMap.needsUpdate=!0),i.setRenderTarget(S),u.value=1}}return{uniforms:x,sync:b}}function Ff(i,e,t,n,s){let{paint:r}=i,{sin:o,cos:a,PI:l}=Math,c=36,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,d=r(256,512,(C,w,g)=>{let y=C.createImageData(w,g);for(let k=0;k<g;k++)for(let T=0;T<w;T++){let B=T/128-1,F=Math.abs(B),X=1-k/g,D=7.65*X-1.08*F-.55*F*F+(B>0?.23:0)+.084*o(17*X)+.014*o(31*F),J=Math.abs(D-Math.round(D)),re=Math.exp(-J*J*520)*(1-F*.58),$=Math.exp(-B*B*1160)*(1.2-.84*X),z=.045*o(71*X+F*24)*o(89*F+7*X)+.063*(h()-.5),P=.5+.119*a(2*l*D)+.13*o(3*l*F)+z,G=(k*w+T)*4;y.data[G]=108+48*P+73*$+55*re+19*F,y.data[G+1]=133+54*P+48*$+35*re+20*F,y.data[G+2]=73+49*P+42*$+31*re+18*F,y.data[G+3]=255}C.putImageData(y,0,0)}),f=[],u=[],x=[],b=[],p=[],m=(...C)=>new q(...C);function _(C,w,g){let y=m(...C),k=m(a(w),0,o(w)),T=m(-o(w),0,a(w)),B=C[0]>-2.88,F=g*(.79+.24*h()),X=h()*.91-.56,D=h()*1.64-.82,J=.064+.135*h(),re=h()*.85-.4,$=.219+.071*h(),z=h(),P=.19*(h()-.5),G=y.clone().addScaledVector(k,F*.13);G.y+=F*(X+.23)*.13;let W=f.length/3,j=B?20:9,H=B?6:4,M=G.clone().addScaledVector(k,F*.46);M.y+=F*(.46*X+J),p.push([M,W,(H+1)*(j+1),F]);for(let Z=0;Z<=j;Z++){let te=Z/j,ce=Math.max(0,o(te*l)),he=B&&Z%2?.952:1;for(let fe=0;fe<=H;fe++){let ie=2*fe/H-1,Me=Math.abs(ie),Ue=ie*(.005+$*ce**.71*(1.24-.55*te))*(1+.085*o(te*7+w)*ie)*(1-(1-he)*Me**4),Fe=te+.015*ie*ie*o(l*te*3+w),we=Ue*a(D+re*te)+P*ce,Xe=X*te+J*ce-.172*te*te+Ue*o(D+re*te)+Me*ce*.071-ie*ie*ce*.054+.018*o(19*te+w)*ie*ce,Je=G.clone().addScaledVector(k,F*Fe).addScaledVector(T,F*we);f.push(Je.x,Je.y+F*Xe,Je.z),x.push(fe/H,1-te);let je=(.72+.35*L(z,w))*(.74+.28*te+.16*Me);if(b.push(je*(.59+.42*z),je,je*(.87-.32*z)),Z<j&&fe<H){let rt=W+Z*(H+1)+fe;u.push(rt,rt+1,rt+H+1,rt+1,rt+H+2,rt+H+1)}}}s(C,G.toArray(),.0012,78e-5)}function L(C,w){return .5+.26*o(w*22)+.24*C}function S(){for(let[y,k,T,B]of p){let F=0;for(let[D,,,J]of p){let re=D.distanceToSquared(y);re<1e-5||re>.113||(F+=Math.max(0,.35+1.8*(D.y-y.y)+.79*(D.x-y.x))*J*J/(.017+re))}let X=.34+.66*Math.exp(-.131*F);for(let D=k*3;D<(k+T)*3;D++)b[D]*=X}let C=new Pt;for(let[y,k,T]of[["position",f,3],["uv",x,2],["color",b,3]])C.setAttribute(y,new ct(k,T));C.setIndex(u),C.computeVertexNormals();let w=new Gt({side:St,uniforms:{clock:t,damp:n,veins:{value:d},light:{value:i.illumination}},vertexShader:`
 uniform float clock,damp;
 attribute vec3 color;
 centroid varying vec3 pigment,N,P;
 centroid varying vec2 st;
 void main(){
 st=uv;N=normal;P=position;pigment=color;
 float phase=clock*.19+position.z*1.83+position.y*1.28;
 float flex=smoothstep(-3.48,-2.36,position.x)*smoothstep(.88,1.53,position.y);
 P.xz+=vec2(.0018,.0032)*flex*(sin(phase)+.41*sin(phase*1.38+position.x*2.7))*(.67+.55*damp);
 P.y+=.00086*(1.-uv.y)*sin(phase*1.74+position.z*3.1)*(.64+.46*damp);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:`
 uniform sampler2D veins;
 uniform float damp;
 uniform vec2 light;
 centroid varying vec3 pigment,N,P;
 centroid varying vec2 st;
 void main(){
 vec3 n=normalize(N),V=normalize(cameraPosition-P);
 if(dot(V,n)<0.)n=-n;
 vec3 moon=normalize(vec3(.24,.68,-.81)),bulb=normalize(vec3(-.54,1.65,1.37)-P);
 vec3 alb=texture2D(veins,st).rgb*pigment;
 float nearLeaf=smoothstep(-3.57,-2.44,P.x);
 float wrap=clamp(.42+.58*dot(n,moon),0.,1.);
 float trans=max(0.,-dot(n,moon));
 float glint=pow(max(0.,dot(n,normalize(V+moon))),14.);
 float edge=pow(1.-abs(dot(n,V)),2.);
 vec3 sky=vec3(.039,.071,.19)*(.32+.68*wrap);
 vec3 sun=vec3(.105,.18,.213)*wrap+vec3(.109,.147,.061)*trans;
 vec3 amber=vec3(.135,.076,.029)*light.x*nearLeaf*(.36+.64*max(0.,dot(n,bulb)));
 vec3 lit=alb*(sky+sun+amber)*(.54+.46*nearLeaf)*(1.-.21*damp);
 lit+=vec3(.007,.019,.038)*glint*(1.+damp*.38)*pigment.g+vec3(.003,.007,.012)*edge;
 lit+=mix(vec3(.004,.012,.024),vec3(.001,.003,.004),nearLeaf);
 gl_FragColor=vec4(lit,0.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),g=new zt(C,w);g.name="\u041B\u0438\u0441\u0442\u044C\u044F \xB7 \u043A\u0440\u043E\u043D\u0430",e.add(g)}return{leaf:_,build:S}}function Of(i,e,t,n){let{scene:s,add:r,mesh:o,mat:a,combine:l,paint:c}=i,h=r(new Yt,0,0,0,s),d=517,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,{sin:u,cos:x,PI:b}=Math,p=(...z)=>new q(...z),m=c(256,256,(z,P,G)=>{for(let W=0;W<G;W++)for(let j=0;j<P;j++){let H=j/128*b,M=W/256,Z=.045*u(H*22+u(M*12))+.17*x(H*3+u(7*M))+.13*u(H*8+M*4)+.065*x(H*13-M*5)+.28*M+.105*f(),te=f(),ce=22*x(H)*u(M*b);z.fillStyle=te<.008?"#ead590":te>.996?"#8a772e":"rgb("+(123+64*Z+ce)+","+(164+44*Z)+","+(51+19*Z)+")",z.fillRect(j,W,1,1)}}),_=a(16777215,{map:m,roughness:.52,emissive:16773288,emissiveMap:m,emissiveIntensity:.05});function L(z){let P=z.onBeforeCompile,G=z.customProgramCacheKey();z.customProgramCacheKey=()=>G+"-breeze",z.onBeforeCompile=function(W,j){P.call(this,W,j),W.uniforms.orchardTime=t,W.uniforms.orchardWet=n,W.vertexShader=`uniform float orchardTime,orchardWet;
`+W.vertexShader.replace("#include <begin_vertex>",["#include <begin_vertex>","float phase=orchardTime*.19+position.z*1.83+position.y*1.28;","float sway=sin(phase)+.41*sin(phase*1.38+position.x*2.7);","float flex=smoothstep(-3.48,-2.36,position.x)*smoothstep(.88,1.53,position.y);","transformed.xz+=vec2(.0018,.0032)*flex*sway*(.67+.55*orchardWet);"].join(`
`))}}L(_),L(e);let S=(z,P,G,W)=>{let j=p(...z),H=p(...P),M=H.clone().sub(j);o(new Bn(W,G,M.length(),G>.025?10:5),e,...j.lerp(H,.5).toArray(),h).quaternion.setFromUnitVectors(p(0,1,0),M.normalize())},C=a(11967302,{roughness:.78,emissive:2103303});L(C);let{leaf:w,build:g}=Ff(i,h,t,n,S);function y(z,P){let G=new li(P,48,32),W=G.attributes.position;for(let M=0;M<W.count;M++){let Z=W.getX(M),te=W.getZ(M),ce=W.getY(M)/P,he=(Z*Z+te*te)/(P*P),fe=1+.102*ce+.024*x(5*Math.atan2(Z,te))*he;W.setXYZ(M,Z*fe,P*ce*(.94-.22*Math.exp(-he*6)),te*fe)}G.computeVertexNormals();let j=[z[0]+.018,z[1]-.039-P*.78,z[2]+.014*u(z[2]*8)],H=new sn([p(...z),p(z[0]+.012,z[1]-.02,z[2]-.004),p(j[0],j[1]+P*.61,j[2])]);o(new ci(H,8,.0029,7,!1),C,0,0,0,h),o(G,_,...j,h).rotation.y=f()*6}function k(z,P,G){let W=new sn(z.map(te=>p(...te))),j=P<.006?7:24,H=P<.006?5:13,M=new ci(W,j,1,H,!1),Z=M.attributes.position;for(let te=0;te<Z.count;te++){let ce=Math.floor(te/(H+1))/j,he=b*2*(te%(H+1))/H,fe=W.getPointAt(ce),ie=(P+(G-P)*ce)*(.98+.059*u(6*he+ce*7)+.035*x(4*he-3*ce)+.06*u(ce*19)),Me=p().fromBufferAttribute(Z,te).sub(fe).multiplyScalar(ie).add(fe);Z.setXYZ(te,Me.x,Me.y,Me.z)}M.computeVertexNormals(),o(M,e,0,0,0,h)}let T=e.onBeforeCompile;e.onBeforeCompile=function(z,P){T.call(this,z,P),z.fragmentShader=z.fragmentShader.replace("#include <opaque_fragment>",["vec3 trunk=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);","vec2 barkUV=vec2(trunk.z+.67*trunk.x,trunk.y);","float ridges=texture2D(map,barkUV*vec2(4.5,.57)).g;","float lichen=smoothstep(.15,.43,texture2D(map,barkUV*1.7).g+ridges*.5);","outgoingLight=outgoingLight*(.73+ridges*1.43)+vec3(.008,.014,.019)*(.37+4.9*ridges)+vec3(.017,.028,.016)*lichen;","#include <opaque_fragment>"].join(`
`))};function B(z,P){let G=z<1.79?-1:1;return P>0?[-3.22+.09*P,2.14+.73*P,1.79+G*(.77+.82*P)]:new sn([[-3.455,1.56,1.824],[-3.42,1.73,1.79+.18*G],[-3.46,1.76+.07*G,1.79+.41*G],[-3.37,2.018,1.79+.59*G],[-3.22,2.14,1.79+.77*G]].map(j=>p(...j))).getPointAt(1+P).toArray()}k([[-3.77,-.3,1.87],[-3.65,.45,2.1],[-3.59,.78,1.97],[-3.54,1.12,1.98],[-3.51,1.35,1.94],[-3.44,1.65,1.79]],.167,.098);for(let z of[-1,1]){let P=[-3.22,2.14,1.79+z*.77];k([[-3.455,1.56,1.824],[-3.42,1.73,1.79+.18*z],[-3.46,1.76+.07*z,1.79+.41*z],[-3.37,2.018,1.79+.59*z],P],.087,.049),S(P,[-3.13,2.87,1.79+z*1.59],.055,.019)}function D(z,P,G){k(z,P,G);let W=new sn(z.map(j=>p(...j)));return j=>W.getPointAt(j).toArray()}function J(z,P,G,W){for(let j=0;j<P;j++){let H=(j+.26+f()*.44)/P,M=z(H);w(M,W+2.406*j+.36*f(),G*(.84+.3*f())*(1-.26*H*H))}}for(let z of[-1,1])for(let P=0;P<12;P++){let G=(P+.32)/12,W=1.79+z*(.24+1.32*G),j=B(W,1.52*G-.56),H=j[0]+(P%3===0?-.64:.19+.47*f()),M=j[1]+.18+.46*f(),Z=[H,M,W+z*(.1+.44*f())],te=D([j,[j[0]+.11,j[1]+.2,j[2]+z*.08],Z],.019,.003);for(let ce=0;ce<5;ce++){let he=te(.22+ce*.187),fe=[he[0]+.29*(f()-.5),he[1]+f()*.32-.13,he[2]+.57*(f()-.5)],ie=D([he,[(he[0]+fe[0])*.5,fe[1]+.034,(he[2]+fe[2])*.5],fe],.004,.0013);J(ie,9,.137,f()*6.28)}}let re=[[-2.51,1.68,.37],[-2.47,1.58,.89],[-2.65,1.49,1.14],[-2.49,1.85,1.63],[-2.52,1.62,2.19],[-2.59,1.76,2.82],[-2.69,1.51,3.3]];for(let[z,P,G]of re){let W=G<1.79?-1:1,j=B(G,Math.min(.62,Math.abs(G-1.79)*.86-.48)),H=[z,P,G],M=D([j,[j[0]+.19,j[1]+.135,j[2]+W*.113],[z-.31,P+.21,G-.12*W],[z-.09,P+.11,G+.016],H],.017,.0029);y(H,.045+.009*f());for(let Z=0;Z<8;Z++){let te=M(.24+.094*Z),ce=Z%2?1:-1,he=.08+.21*f(),fe=[te[0]+.084*f(),te[1]+.083+.13*f(),te[2]+ce*he],ie=D([te,[te[0]+.024,te[1]+.078,te[2]+ce*he*.41],fe],.0041,.0013);J(ie,7,.116,ce*1.1+Z)}for(let Z=0;Z<4;Z++)w(M(.93+.02*Z),1.31+2.39*Z,.095+.024*f())}for(let z=0;z<15;z++){let P=.12+3.46*f(),G=B(P,-.62+.52*f()),W=[-3.78-.49*f(),1.44+.59*f(),P],j=D([G,[G[0]-.21,G[1]+.18,(G[2]+P)*.5],W],.018,.002);for(let H=0;H<5;H++){let M=j(.3+.155*H),Z=[M[0]+.37*f(),M[1]+f()*.27-.12,M[2]+.46*(f()-.5)];S(M,Z,.004,.001),J(te=>p(...M).lerp(p(...Z),te).toArray(),7,.136,H)}}for(let z=0;z<re.length;z++){let[P,G,W]=re[z],j=z%2?-1:1;for(let H=0;H<3;H++){let M=[P,G,W],Z=(H===0?j:-j)*(.11+H*.049),te=[P+.03-.059*H,G+.083+.029*H,W+Z*.48],ce=[P+.023-.07*H,G+.01+.054*H,W+Z],he=D([M,te,ce],.0023,9e-4);J(he,6,.099,1.3*j+H)}}for(let z=0;z<10;z++){let P=.33+z*.31,G=z%2?1:-1,W=B(P,-.18+.26*u(z*4.3)),j=[-2.85+.22*u(z),1.86+.25*u(2.42*z),P],H=[-2.42+.14*x(z*2.7),j[1]-.19,P+.16*G],M=D([W,[-3.06,2.035+.09*x(z),P-.21*G],j,H],.01,.0019);for(let Z=0;Z<10;Z++){let te=M(.64+Z*.038);w(te,G*(.98+u(2.5*Z)*.39)*(Z%2?1:-1),.093+.051*x(4.29*Z+z)**2)}}for(let z=0;z<25;z++){let P=.2+3.1*f(),G=B(P,-.43+f()*.49),W=[-3.72+.57*f(),1.33+.63*f(),P],j=D([G,[G[0]-.06,G[1]+.096,G[2]],W],.012,.003);for(let H=0;H<4;H++){let M=j(.41+.18*H),Z=[M[0]+.15*f(),M[1]-.21*f(),M[2]+.55*(f()-.5)];S(M,Z,.0034,.001),J(te=>p(...M).lerp(p(...Z),te).toArray(),7,.108,f()*6.28)}}if(l(h),g(),new Fn().setFromObject(h).max.x>-2.05)throw Error("Apple tree too close to window");h.name="\u042F\u0431\u043B\u043E\u043D\u044F"}var Bf=["urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function zf(i,e){let t={},s=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(r=>[r+"_n",r+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",...Bf.flatMap(r=>[r,r+"_n",r+"_r"])];return await Promise.all(s.map(async r=>{let o=await i.loadAsync(e("room/"+r+".webp")),a=r.split("_")[0];o.name=r,o.anisotropy=6,o.wrapS=o.wrapT=Bf.includes(a)||r==="weft"?bi:wi,o.colorSpace=/_([nr])$/.test(r)||r==="weft"?Jt:cn,r==="weft"&&o.repeat.set(.5,.5),t[r]=o})),t}function Dt(i,e,t,n){return{map:i[e],normalMap:i[e+"_n"],normalScale:new Ye(t,t),roughnessMap:i[e+"_r"],roughness:n}}function _l(i,e,t,n,s,r,o=!1,a=0,l=0){let c=i.geometry.attributes.uv,h=["sugi","hinoki","kuri"].includes(i.material.map?.name);for(let d=0;d<c.count;d++){let f=Math.floor(3*d/c.count),u=c.getX(d)*(f===0?n:e),x=c.getY(d)*(f===1?n:t),b=o&&f!==1||h&&f===1&&n>e;c.setXY(d,a+(b?x:u)/s,l+(b?u:x)/r)}return i}function kf(i,e,t,n){let{mat:s,maps:r,box:o,ball:a,cyl:l,rod:c,combine:h,paint:d,scene:f,add:u,brass:x}=i,{PI:b,sin:p,cos:m}=Math,_=118,L=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296;function S(ie,Me,Ue){let Fe=d(512,256,(we,Xe,Je)=>{let je=we.createImageData(Xe,Je),rt=Float32Array.from({length:65536},()=>L()-.5);function ot(lt,xe){let Te=Math.floor(lt),Le=Math.floor(xe),U=lt-Te,Pe=xe-Le,De=(Be,Ee)=>rt[(Be&255)+256*(Ee&255)];return(De(Te,Le)*(1-U)+De(Te+1,Le)*U)*(1-Pe)+(De(Te,Le+1)*(1-U)+De(Te+1,Le+1)*U)*Pe}for(let lt=0;lt<Je;lt++)for(let xe=0;xe<Xe;xe++){let Te=lt+4*ot(xe/75,lt/38)+2*p(xe*.02+lt*.03),Le=ot(xe/69,Te/31)+.54*ot(xe/21,Te/10)+.29*ot(xe/7,Te/5),U=ot(xe/Ue,Te*.68),Pe=255*(ie+Me*(.67*Le+.38*U+.13*(L()-.5))),De=(lt*Xe+xe)*4;je.data[De]=je.data[De+1]=je.data[De+2]=Pe,je.data[De+3]=255}we.putImageData(je,0,0)});return Fe.colorSpace=Jt,Fe.anisotropy=4,Fe}let C=S(.81,.39,33),w=S(.55,.53,48),g=S(.54,.54,8),y=(ie,Me="sugi",Ue=C)=>s(ie,{...Dt(r,Me,.36,1),roughnessMap:Ue}),k=y(7836556),T=y(15326404,"hinoki",w),B=y(9860437,"kuri"),F=y(12029283,"kuri",w),X=y(7630426),D=y(12101784,"sugi",w),J=s(7374219,{...Dt(r,"brass",.13,.97),map:r.enamel,metalness:.31,roughnessMap:g}),re=s(3953502,{...Dt(r,"brass",.19,.99),map:r.enamel,metalness:.29,roughnessMap:g}),$=s(8681832,Dt(r,"andesite",.54,.99)),z=[8815218,6975846,7960938,8418400].map(ie=>y(ie));for(let ie of[...z,X,B,k,re])ie.emissive.setHex(726562);u(new Ai(9551615,1.7,6.7,2),4.4,2.56,.74);function P(ie,Me){let Ue=ie.onBeforeCompile,Fe=ie.customProgramCacheKey();ie.customProgramCacheKey=()=>Fe+"-rain-"+Me,ie.onBeforeCompile=function(we,Xe){Ue.call(this,we,Xe),we.uniforms.damp=t,we.fragmentShader=`uniform float damp;
`+we.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 float wetPart=damp*${Me.toFixed(2)}*(1.-smoothstep(.26,1.08,roughnessFactor)*.68);
 vec3 rainP=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 float awning=(1.-smoothstep(2.07,2.49,abs(rainP.x-.165)))*smoothstep(-.64,-.32,rainP.z)*(1.-smoothstep(2.39,2.61,rainP.y));
 float runOff=exp(-abs(rainP.z+.495)*34.)*(.65+.35*sin(41.*rainP.x+sin(7.*rainP.x)));
 wetPart=clamp(wetPart*(1.-.84*awning+.71*runOff),0.,1.);
 roughnessFactor=mix(roughnessFactor,.115,wetPart);diffuseColor.rgb*=1.-wetPart*.28;`).replace("#include <opaque_fragment>",`
 vec3 refSky=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float grazingWet=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
 outgoingLight+=vec3(.033,.087,.17)*wetPart*(.105+grazingWet)*smoothstep(-.46,.45,refSky.y);
 #include <opaque_fragment>`)}}for(let ie of[...z,X])P(ie,.76);for(let ie of[D,J,re])P(ie,.97);let G=e(0,0,0),W=e(0,0,0),j=e(0,0,0);function H(ie,Me,Ue,Fe,we,Xe,Je,je=G,rt=0){return _l(o(ie,Me,Ue,Fe,we,Xe,Je,rt,je),Fe,we,Xe,1.55,.39,we>Math.max(Fe,Xe),L()*6,L()*6)}for(let[ie,Me]of[[-.5325,2.635],[1.9475,.465]])H(ie,1.25,4.52,Me,2.5,.15,B),H(ie,.075,4.368,Me,.13,.046,B,j,.005);H(1.25,2.325,4.52,.93,.49,.15,B);for(let ie of[.78,1.72])H(ie,1.06,4.475,.081,2.12,.28,F,j,.004),H(ie,1.07,4.334,.132,2.14,.033,T,j,.006),H(ie,1.07,4.312,.101,2.14,.014,F,j,.004);H(1.25,2.116,4.455,1.1,.105,.287,F,j,.006),H(1.25,2.19,4.327,1.18,.05,.101,T,j,.006),H(1.25,.025,4.49,.88,.05,.31,F,j,.004);let M=e(1.682,.048,4.581);M.rotation.y=1.29;for(let ie of[-.79,-.055])H(ie,1,0,.112,2,.046,F,M,.007);for(let ie of[.083,.77,1.925])H(-.42,ie,0,.65,.15,.046,F,M,.005);for(let[ie,Me]of[[.42,.54],[1.35,1.02]])H(-.42,ie,0,.64,Me,.028,B,M,.008),H(-.42,ie,-.014,.56,Me-.076,.024,F,M,.012);H(-.775,.92,-.027,.058,.15,.012,x,M,.003),a(-.775,.94,-.079,.036,.032,.038,x,M),h(M);let Z=d(192,256,(ie,Me,Ue)=>{ie.fillStyle="#c8ad83",ie.fillRect(0,0,Me,Ue);for(let Fe=-1;Fe<5;Fe++)for(let we=-1;we<4;we++){ie.save(),ie.translate(we*64+Fe%2*32,Fe*64),ie.strokeStyle="#8c7657",ie.lineWidth=1.1,ie.beginPath(),ie.moveTo(0,0),ie.bezierCurveTo(32,26,17,42,32,64),ie.stroke();for(let Xe=0;Xe<6;Xe++)ie.rotate(b/3),ie.fillStyle=Xe%2?"#9b6447":"#aa8054",ie.beginPath(),ie.ellipse(0,7,3,7,0,0,2*b),ie.fill();ie.restore()}});Z.repeat.set(2.5,1.1);let te=s(15783096,{map:Z,roughness:.93});H(.81,1.37,7.42,5.92,2.78,.14,te),H(2.66,1.36,5.92,.1,2.74,2.91,te),H(-1.85,1.36,5.93,.11,2.74,2.96,te);for(let ie=0;ie<32;ie++)H(-1.79+ie*.143,-.035,5.94,.142,.07,2.97,B);H(.4,2.63,6,5,.16,3,T),H(.45,.065,7.317,4.5,.13,.04,F),H(1.04,.4,7.05,1.55,.79,.53,B,j,.01),H(1.04,.81,7.05,1.64,.055,.61,F,j,.01);for(let ie=0;ie<3;ie++){H(1.04,.175+.237*ie,6.772,1.47,.208,.032,F,j,.007);for(let Me of[.56,1.52])a(Me,.18+ie*.237,6.728,.026,.026,.026,x,j)}let ce=s(16764541,{emissive:16751161,emissiveIntensity:1.55,roughness:.96});l(.96,1.034,6.97,.018,.052,.39,x,j),l(.96,1.266,6.97,.112,.233,.237,ce,j).castShadow=!1,H(1.68,1.64,7.29,.739,.85,.051,B,j,.013),H(1.68,1.64,7.258,.646,.756,.023,T,j),H(1.68,1.64,7.24,.525,.637,.015,k,j);let he=u(new Ai(16756578,1.26,3.8,2),1.01,1.225,6.66),fe=u(new Ai(16758635,.39,2.33,2),1.24,1.12,4.62);h(j);for(let ie of[-1,1]){let Me=ie<0?-3.49:3.64;for(let we=0;we<22;we++)H(Me,.005+.153*we,4.547,ie<0?3.29:2.913,.151,.185,k);H(Me,-.116,4.56,3.3,.24,.25,$);for(let we of[-1,1])H(Me+we*1.35,1.61,4.408,.128,3.38,.134,T);H(Me,1.55,4.41,1.36,1.66,.08,B);let Ue=s(3616555,{emissive:ie>0?16750135:5473451,emissiveIntensity:ie>0?.34:.12,map:r.linen,emissiveMap:r.linen});H(Me,1.55,4.351,1.2,1.48,.027,Ue);let Fe=Array.from({length:6},(we,Xe)=>s(6837320,{map:r.linen,emissive:ie>0?16755560:5473451,emissiveMap:r.linen,emissiveIntensity:(ie>0?.17:.07)*(.48+.19*Xe)}));for(let we of[-1,1])for(let Xe=0;Xe<21;Xe++){let Je=1.45-.023*m(Xe*1.52);H(Me+we*(.57-Xe*.014),2.29-Je/2,4.323+.009*p(Xe*1.52),.015,Je,.01,Fe[Math.round(2.5+2.49*m(Xe*1.52))])}for(let we of[-1,0,1])H(Me+.61*we,1.55,4.314,we===0?.049:.107,1.64,.097,T);for(let[we,Xe]of[[.76,.112],[1.84,.051],[2.34,.116]])H(Me,we,4.302,1.4,Xe,.102,T);H(Me,2.445,4.288,1.58,.073,.193,F),H(Me,.692,4.284,1.55,.078,.28,T),H(ie*5,1.51,7.5,.205,3.55,6.1,k);for(let we=0;we<15;we++)H(ie*(5.17-.33*we),3.22,4.105,.09,.16,.9,B)}H(.12,2.927,4.557,4.15,.88,.182,k),H(0,3.22,3.785,10.76,.19,.102,T);for(let ie of[-1,1]){let Me=ie*.528;H(0,4.226,7.28+ie*1.786,10.78,.133,4.16,re).rotation.x=Me;for(let Ue=-16;Ue<=16;Ue++)H(Ue*.33,4.304,7.28+ie*1.786,.024,.038,4.16,J).rotation.x=Me}H(0,5.327,7.28,10.83,.085,.179,J),H(0,3.456,4.54,10.18,.337,.183,k),H(.16,2.77,2.1,4.04,.175,4.55,B).rotation.x=-.113;for(let ie of[-1.84,2.17])for(let Me=0;Me<30;Me++){let Ue=.113*(.15*Me)+.064;H(ie,2.485+Ue*.5,.075+Me*.15,.1,Ue,.149,k)}H(-2.87,4.98,6.11,.52,1.72,.525,$),H(-2.87,5.86,6.11,.627,.117,.629,B),H(.165,2.891,2.017,4.66,.117,5.04,re).rotation.x=-.113;for(let ie=0;ie<16;ie++)H(-2.08+ie*.299,2.956,2.017,.022,.042,5.04,J).rotation.x=-.113;H(.165,2.542,-.48,4.74,.163,.1,T);for(let ie of[-2.121,2.451])H(ie,2.79,2,.094,.247,5.047,T).rotation.x=-.113,H(ie,2.545,2,.09,.12,4.91,B);H(.165,-.095,2.21,4.05,.17,4.48,$);for(let ie of[-1.838,2.172])H(ie,1.26,-.061,.132,2.59,.131,T);for(let ie=0;ie<6;ie++)H(.64,-.066,-.15-ie*.17,1.47,.085,.168,D,G,.004);H(.64,-.139,-1.08,1.49,.08,.173,B);for(let ie of[-.062,1.346]){H(ie,.37,-1.012,.077,.853,.077,B),H(ie,.8,-1.012,.097,.043,.097,T),H(ie,.761,-.588,.076,.056,.938,T,G,.008);for(let Me=0;Me<4;Me++)H(ie,.346,-.18-Me*.197,.033,.78,.033,B)}h(G);for(let ie of[-1,1]){let Me=6.035*ie;for(let Ue=0;Ue<=9;Ue++){let Fe=-6.87+Ue*1.72;if(H(Me,.574,Fe,.121,1.51,.131,X,W),H(Me,1.348,Fe,.153,.045,.153,J,W),Ue!==9){for(let we of[.143,.91])H(Me-ie*.043,we,Fe+.86,.071,.089,1.74,B,W);for(let we=0;we<16;we++){let Xe=1.317+L()*.094+.048*p((Ue*16+we)*.49),Je=Fe+.054+we*.1075;H(Me+ie*.014,Xe*.5-.146,Je,.048,Xe,.094,z[L()*4|0],W).rotation.x=.028*(L()-.5)}}}for(let Ue=0;Ue<20;Ue++)H(ie*(4.84+.062*Ue),.49,8.48,.06,1.4,.046,X,W)}return h(W),{weather:P,tin:g,wear:w,age:C}}var cx=`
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
`,hx=`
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
`,ux=`
 vec3 eyeRay=normalize(vViewPosition);
 vec3 R=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
 vec3 P=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 float fres=.039+.34*pow(1.-clamp(dot(eyeRay,normal),0.,1.),4.);
 float blur=.055+roughnessFactor*.31;
 float d=P.z/max(.001,-R.z);
 vec2 pane=P.xy+d*R.xy;
 float width=blur*max(.52,d);
 vec2 trans=1.-smoothstep(vec2(1.18,1.055)-width,vec2(1.18,1.055)+width,abs(pane-vec2(.42,1.095)));
 float opening=trans.x*trans.y*smoothstep(.02,.24,-R.z);
 float skyTint=smoothstep(.18,1.79,pane.y);
 vec3 cool=mix(vec3(.066,.22,.28),vec3(.39,.89,1.45),skyTint)*opening;
 vec3 L=vec3(-.54,1.71,1.37)-P;
 float reach=length(L);
 vec3 dist=R-L/reach;
 float lampReflection=exp(-dot(dist,dist)/(.008+blur*blur+.016/(.08+reach*reach)));
 vec3 warm=vec3(4.6,2.24,.82)*lampReflection/(.55+.28*reach*reach);
 float exposed=smoothstep(.389,.433,P.y);
 outgoingLight+=exposed*fres*(cool*roomLight.y+warm*roomLight.x);
`;function Vf(i,e){let t=i.normalMap?.name,n=t==="celadon_n"||t==="enamel_n",s=t==="tatami_n"?cx:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(t)?hx:null;if(!n&&!s)return;let r=i.onBeforeCompile,o=i.customProgramCacheKey()+"-detail-"+t;i.customProgramCacheKey=()=>o,i.userData.glaze=n,i.onBeforeCompile=function(a,l){r.call(this,a,l),n?(a.uniforms.roomLight={value:e},a.fragmentShader=`uniform vec2 roomLight;
`+a.fragmentShader.replace("#include <opaque_fragment>",ux+`
#include <opaque_fragment>`)):a.fragmentShader=a.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",s+`
#include <clearcoat_normal_fragment_begin>`)}}var io=new q;function kn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let c=.5*o/(o+a),h=1-io.angleTo(i)/l;return Math.sign(io[t])===1?h*c:a/(o+a)+c+c*(1-h)}var yl=class i extends On{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new q,c=new q,h=new q(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,x=d.length/6,b=new q,p=.5/o;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:b.set(1,0,0),u[_+0]=kn(b,c,"z","y",r,n),u[_+1]=1-kn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),u[_+0]=1-kn(b,c,"z","y",r,n),u[_+1]=1-kn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),u[_+0]=1-kn(b,c,"x","z",r,e),u[_+1]=kn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),u[_+0]=1-kn(b,c,"x","z",r,e),u[_+1]=1-kn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),u[_+0]=1-kn(b,c,"x","y",r,e),u[_+1]=1-kn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),u[_+0]=kn(b,c,"x","y",r,e),u[_+1]=1-kn(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};async function Gf(i,e,t,n){let s=Math.PI,r=ms.clamp,o={value:0};i.shadowMap.enabled=!0,i.shadowMap.type=cs,i.toneMapping=Xr,i.toneMappingExposure=.96,e.background=new mt(1057602);let a=213,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=new Ye(1,1);function h($,z={}){let P=new as({color:$,roughness:.73,...z});return z.normalMap?.wrapS===wi&&(P.onBeforeCompile=G=>{let W=xt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");G.fragmentShader=G.fragmentShader.replace("#include <normal_fragment_maps>",W)}),Vf(P,c),P}let d="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",f=0;function u($,z,P,G,W=e){return $.position.set(z,P,G),$.name=d+"_"+ ++f,W.add($),$}function x($,z,P,G,W,j){let H=u(new zt($,z),P,G,W,j);return H.castShadow=H.receiveShadow=!0,H}let b=($,z,P,G,W,j,H,M=0,Z)=>x(M?new yl(G,W,j,2,M):new On(G,W,j),H,$,z,P,Z),p=($,z,P,G,W,j,H,M)=>x(new Bn(G,W,j,24),H,$,z,P,M),m=($,z,P,G,W,j,H,M)=>{let Z=x(new li(1,16,10),H,$,z,P,M);return Z.scale.set(G,W,j),Z},_=($,z,P,G,W,j,H)=>{let M=x(new Br(G,W,8,56),j,$,z,P,H);return M.rotation.x=s/2,M};function L($,z,P,G,W){let j=new q(...$),H=new q(...z),M=H.clone().sub(j),Z=p(...j.lerp(H,.5).toArray(),P,P,M.length(),G,W);return Z.quaternion.setFromUnitVectors(new q(0,1,0),M.normalize()),Z}function S($,z,P){let G=document.createElement("canvas");G.width=$,G.height=z,P(G.getContext("2d"),$,z);let W=new Gi(G);return W.colorSpace=cn,W.anisotropy=8,W.wrapS=W.wrapT=wi,W}let C=new qi,w=await zf(C,n),g=h(16775406,Dt(w,"enamel",.084,.58)),y=h(16774365,{...Dt(w,"brass",.11,.436),metalness:.54}),k=h(11974847,Dt(w,"bakelite",.091,.57)),T=h(16776436,Dt(w,"enamel",.079,.49)),B=h(16775666,Dt(w,"plafond",.049,1.15));function F($,z,P,G,W,j,H=48){if(z.userData.glaze){H=96;for(let Z=0;Z<2;Z++){let te=[$[0]];for(let ce=1;ce<$.length;ce++){let[he,fe]=$[ce-1],[ie,Me]=$[ce];for(let Ue of[.18,.82])te.push([he+(ie-he)*Ue,fe+(Me-fe)*Ue])}te.push($.at(-1)),$=te}}let M=new os($.map(([Z,te])=>new Ye(Z,te)),H);return x(M,z,P,G,W,j)}function X($,z,P,G,W=!1){let j=new sn($.map(H=>new q(...H)),W);return x(new ci(j,Math.max(28,$.length*2),z,6,W),P,0,0,0,G)}let D=S(256,256,$=>{let z=$.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,"#000e"),z.addColorStop(1,"#0000"),$.fillStyle=z,$.fillRect(0,0,256,256)});function J($,z,P,G,W,j,H=.78,M=0){let Z=x(new Wt(W,j),new oi({map:D,transparent:!0,opacity:H,depthWrite:!1}),z,P,G,$);return Z.rotation.set(-s/2,M,0,"YXZ"),Z.castShadow=Z.receiveShadow=!1,Z.renderOrder=1,Z}function re($){let z=new Map;for(let P of $.children){if(!P.isMesh||!P.geometry.attributes.uv||P.material.transparent||P.material.vertexColors)continue;let G=P.material.uuid+"_"+P.castShadow+"_"+P.receiveShadow;z.has(G)||z.set(G,[]),z.get(G).push(P)}for(let P of z.values()){if(P.length<3)continue;let G=P.reduce((te,ce)=>te+ce.geometry.attributes.position.count,0),W=new Pt,j=[];for(let[te,ce]of[["position",3],["normal",3],["uv",2]])W.setAttribute(te,new pn(new Float32Array(G*ce),ce));let H=0;for(let te of P){te.updateMatrix();let ce=te.geometry;ce.applyMatrix4(te.matrix);for(let ie in W.attributes)W.attributes[ie].array.set(ce.attributes[ie].array,H*W.attributes[ie].itemSize);let he=ce.attributes.position.count,fe=ce.index?.array;for(let ie=0;ie<(fe?.length||he);ie++)j.push(H+(fe?fe[ie]:ie));H+=he,te.removeFromParent(),ce.dispose()}W.setIndex(j);let M=P[0],Z=new zt(W,M.material);Z.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+M.name,Z.castShadow=M.castShadow,Z.receiveShadow=M.receiveShadow,$.add(Z)}}return{illumination:c,scene:e,maps:w,rand:l,paint:S,mat:h,add:u,box:b,mesh:x,cyl:p,ring:_,ball:m,rod:L,thread:X,turned:F,ambient:D,smudge:J,combine:re,ivory:g,brass:y,black:k,porcelain:T,ceiling:B}}function Hf(i={}){let e=new Yt;e.name="\u041A\u043E\u0442 \u043D\u0430 \u043F\u043E\u0440\u043E\u0433\u0435";let t=new Yt;t.scale.setScalar(.001),e.add(t);let n=q,s=Math.PI,r=2*s,o=!!globalThis.matchMedia?.("(max-width: 700px), (pointer: coarse)").matches,a=12783,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=I=>Math.min(1,Math.max(0,I)),h=I=>c(I)**2*(3-2*c(I)),d=(I,O,Y)=>I+(O-I)*Y,f=I=>I*I,u=(I,O,Y,V=Y)=>Math.exp(-f(I/Y)-f(O/V)),x=I=>new mt(I),b=x(16380907),p=x(14671851),m=x(15907501),_=x(13006448),L=(I=1,O=.58)=>p.clone().lerp(b,O).multiplyScalar(I),S=x(16773596),C=x(15002362),w=x(16250093);function g(I,O,Y){let V=.52+.17*Math.sin(.036*I+.017*O)+.12*Math.cos(.07*Y+.04*O);return C.clone().lerp(S,V).lerp(w,.33)}function y(I,O,Y,V){let ee=u(I+58,O-155,22,82)*h((Y-35)/38),oe=h((-I-46)/55)*h((125-O)/45)*h((55-Y)/24),N=u(I+118,O-270,72,48)*h((Y-10)/51);return g(I,O,Y).multiplyScalar(V*(1-.26*ee-.24*oe-.23*N))}function k(I,O,Y,V,ee){let oe=Math.abs(I),N=h((V-.04)/.52),se=g(I,O,Y),Q=u(oe-36,O-4,17,9),ge=u(oe-22,O-1,4,5),me=u(oe-16,O+47,27,19),ve=u(I,O+47,6,12),Ae=u(oe-10,O+60+oe*.21,24,3.8);return se.lerp(m,.37*N*u(I,O+33,17,14)),se.lerp(x(10383717),N*(.56*ge+.31*ve+.55*Ae)),se.multiplyScalar(.94+N*(.084*me-.22*Q-.2*ve-.18*Ae-.057*u(oe-50,O+30,9,10)))}function T(I,O="body",Y=0){let V=O==="face",ee=O==="ear",N=V||ee?i.muzzle:O==="body"?i.flank:i.tabby;if(!N)return;let se=I.material,Q=se.clone(),ge=I.geometry,me=ge.attributes.position,ve=new pn(new Float32Array(me.count*3),3);for(let Ae=0;Ae<me.count;Ae++){let He=me.getX(Ae),ae=me.getY(Ae),Ce=me.getZ(Ae),Ve=Math.abs(He);if(V){let Ie=h((Ce-10)/40)*h((79-ae)/12)*h((98-Ve)/12)*h((ae+88)/20);ve.setXYZ(Ae,.5+He/256,.46875+ae/256,Ie)}else if(ee){let Ie=Y*60+He*.895,$e=45+ae;ve.setXYZ(Ae,.5+Ie/256,.46875+$e/256,h((Ce+1)/6)*h((ae+7)/20)*h((80-ae)/14)*h((98-Math.abs(Ie))/10))}else if(O==="tail")ve.setXYZ(Ae,(He+.37*Ce)/158,(ae-Ce)/194,.74);else{let Ie=787-1.54*ae,$e=Math.abs(Ce-8),nt=h((159-ae)/97)*h((-He-20)/32),vt=440+1.42*He+.29*($e-51)+12*h((196-ae)/91),Mt=d(vt,350+(He+86)*1.23+.36*($e-38),nt),ft=211+81*h((Ie-413)/175),gt=473+201*h((Ie-282)/217),At=h((Ie-316)/53)*h((779-Ie)/83)*h((Mt-ft)/34)*h((gt-Mt)/57),Ot=h(($e-13)/47);ve.setXYZ(Ae,(Mt-192)/512,(784-Ie)/480,At*(.51+.43*Ot))}}ge.setAttribute("coatUV",ve),Q.onBeforeCompile=Ae=>{se.onBeforeCompile(Ae),Ae.uniforms.pigment={value:N},Ae.vertexShader=`attribute vec3 coatUV;varying vec3 vCoat;
`+Ae.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoat=coatUV;`),Ae.fragmentShader=`uniform sampler2D pigment;varying vec3 vCoat;
`+Ae.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 furTone=texture2D(pigment,vCoat.xy).rgb;
diffuseColor.rgb*=mix(vec3(1.),clamp(furTone*1.988,vec3(.48),vec3(1.45)),vCoat.z);`),V&&(Ae.fragmentShader=Ae.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vec3(.088,.063,.046)*diffuseColor.rgb*(1.-smoothstep(.15,.239,vCoat.y));
 #include <opaque_fragment>`))},Q.customProgramCacheKey=()=>O+(I.name.includes("\u043F\u0443\u0445")?"-strand":"-base"),I.material=Q}function B(I,O,Y=0,V=0,ee=0){let oe=new Yt;return oe.name=O,oe.position.set(Y,V,ee),I.add(oe),oe}let F=new as({vertexColors:!0,roughness:.92,side:St});F.shadowSide=hi,F.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
      // Soft backlight on pale guard hairs, warm undercoat and cool skylight.
      vec3 n=normal;
      float rim=pow(clamp(1.-abs(dot(n,normalize(vViewPosition))),0.,1.),2.3);
      float top=.4+.6*smoothstep(-.4,.75,n.y);
      outgoingLight=(outgoingLight*.51+diffuseColor.rgb*vec3(.084,.072,.062))+
        rim*sqrt(max(vec3(0.),diffuseColor.rgb))*top*.66*mix(vec3(.57,.33,.15),vec3(.15,.43,.70),smoothstep(-.86,-.16,n.x));
      #include <opaque_fragment>
    `)};let X=F.clone();X.transparent=!0,X.depthWrite=!1,X.forceSinglePass=!0,X.onBeforeCompile=I=>{F.onBeforeCompile(I);for(let O of["vertex","fragment"]){let Y="color_pars_"+O;I[O+"Shader"]=I[O+"Shader"].replace("#include <"+Y+">",xt[Y].replace("varying vec4 vColor","centroid varying vec4 vColor"))}I.fragmentShader=I.fragmentShader.replace("#include <normal_fragment_begin>",xt.normal_fragment_begin.replace("normal *= faceDirection;",""))};function D(){let I=[],O=[],Y=[],V=[];function ee(Q,ge,me,ve=.52){let Ae=I.length/3;return I.push(Q.x,Q.y,Q.z),O.push(ge.r,ge.g,ge.b),me&&(Y.push(me.x,me.y,me.z),O.push(ve)),Ae}function oe(Q,ge,me,ve=!1,Ae=!0){let He=I.length/3,ae=Ae?Q:Q+1;for(let Ce=0;Ce<=ge;Ce++)for(let Ve=0;Ve<ae;Ve++){let[Ie,$e]=me(Ve/Q,Ce/ge);ee(Ie,$e)}for(let Ce=0;Ce<ge;Ce++)for(let Ve=0;Ve<Q;Ve++){let Ie=He+Ve+Ce*ae,$e=He+(Ve+1)%ae+Ce*ae;ve?V.push(Ie,Ie+ae,$e,$e,Ie+ae,$e+ae):V.push(Ie,$e,Ie+ae,$e,$e+ae,Ie+ae)}}function N(Q,ge,me=10,ve=16,Ae=()=>L(),He=1){let ae=new sn(Q.map(vt=>new n(...vt))),Ce=ae.getSpacedPoints(ve),Ve=Ce.map((vt,Mt)=>Ce[Math.min(ve,Mt+1)].clone().sub(Ce[Math.max(0,Mt-1)]).normalize()),Ie=Math.abs(Ve[0].z)<.86?new n(0,0,1):new n(1,0,0),$e=[],nt=[];Ve.forEach((vt,Mt)=>{let ft=Mt?$e[Mt-1].clone():Ie.clone();$e.push(ft.addScaledVector(vt,-ft.dot(vt)).normalize()),nt.push(new n().crossVectors(vt,$e[Mt]))}),oe(me,ve,(vt,Mt)=>{let ft=Math.round(Mt*ve),gt=Mt*(ge.length-1),At=Math.min(ge.length-2,Math.floor(gt)),Ot=d(ge[At],ge[At+1],gt-At);return[Ce[ft].clone().addScaledVector($e[ft],Ot*Math.cos(r*vt)).addScaledVector(nt[ft],He*Ot*Math.sin(r*vt)),Ae(Mt,vt)]})}function se(Q,ge,me=F){let ve=new Pt;ve.setAttribute("position",new ct(I,3)),ve.setAttribute("color",new ct(O,Y.length?4:3)),ve.setIndex(V),Y.length?ve.setAttribute("normal",new ct(Y,3)):ve.computeVertexNormals();let Ae=new zt(ve,me);return me===X&&(Ae.raycast=()=>{}),Ae.name=ge,Ae.castShadow=me===F,Ae.receiveShadow=!1,Q.add(Ae),Ae}return{point:ee,surface:oe,sweep:N,mesh:se,I:V}}function J(I,O,Y){o&&(O=Math.round(O*.46));let V=D(),ee=I.geometry,oe=ee.index.array,{position:N,normal:se,color:Q}=ee.attributes,ge=new n,me=new n,ve=new n,Ae=[],He=0;for(let ft=0;ft<oe.length;ft+=3)ge.fromBufferAttribute(N,oe[ft]),me.fromBufferAttribute(N,oe[ft+1]).sub(ge),ve.fromBufferAttribute(N,oe[ft+2]).sub(ge),He+=me.cross(ve).length(),Ae.push(He);let ae=new n,Ce=new n,Ve=new n,Ie=new n,$e=new n,nt=new mt,vt=new n,Mt=0;for(let ft=0;ft<O;ft++){let Sn=function(Ln,ji){Ln.fromBufferAttribute(ji,At).multiplyScalar(1-Vt),Ln.addScaledVector(ge.fromBufferAttribute(ji,Ot),Vt-an).addScaledVector(ge.fromBufferAttribute(ji,Lt),an)},gt=He*(ft+l())/O;for(;Mt<Ae.length-1&&Ae[Mt]<gt;)Mt++;let At=oe[Mt*3],Ot=oe[Mt*3+1],Lt=oe[Mt*3+2],Vt=Math.sqrt(l()),an=Vt*l();Sn(ae,N),Sn(Ce,se),Sn(vt,Q),Ce.normalize();let Ht=Y(ae,Ce,Ve)*(.52+.56*l()+.42*Math.pow(l(),5));if(Ht<.6||Ce.lengthSq()<.5)continue;Ve.normalize().addScaledVector(Ce,-Ve.dot(Ce)),Ve.x+=.12*Math.sin(ae.y*.35+ae.x*.15)+l()*.19-.095,Ve.y+=l()*.21-.1,Ve.z+=.14*Math.sin(ae.x*.2+ae.z*.23)+l()*.16-.08,Ve.normalize();let Ni=Math.sin(ae.x*.095+ae.y*.067+Math.sin(ae.z*.077)),ei=.5+.5*Math.sin(.102*ae.y+.078*ae.z+1.6*Ni),Hn=Ht>17&&!o&&l()<.47,In=(.5+l()*.71)*Math.min(1.99,.61+Ht*.043);Ie.crossVectors(Ce,Ve).normalize().multiplyScalar(In),$e.copy(ae).addScaledVector(Ce,-.57).addScaledVector(Ve,-Ht*.1);let bn=.17+.15*l()+.2*ei;nt.setRGB(vt.x,vt.y,vt.z).multiplyScalar(.82+l()*.21+.08*ei);let kt=V.point(me.copy($e).sub(Ie),nt,Ce,.89);V.point(me.copy($e).add(Ie),nt,Ce,.89);let _s=Ht*Ht*.002;Hn&&($e.copy(ae).addScaledVector(Ve,.49*Ht).addScaledVector(Ce,Ht*bn*.85),$e.y-=_s*.17,Ie.multiplyScalar(.63),V.point(me.copy($e).sub(Ie),nt.multiplyScalar(1.06),Ce),V.point(me.copy($e).add(Ie),nt,Ce)),me.copy(ae).addScaledVector(Ve,Ht).addScaledVector(Ce,Ht*bn),me.y-=_s,me.x+=Ni*Ht*.067,I===j&&me.y<1&&(me.y=1),V.point(me,nt.multiplyScalar(1.08),Ce,.043),Hn?V.I.push(kt,kt+1,kt+2,kt+1,kt+3,kt+2,kt+2,kt+3,kt+4):V.I.push(kt,kt+1,kt+2)}return V.mesh(I.parent,I.name+" \xB7 \u043F\u0443\u0445",X)}function re(I,O,Y,V,ee,oe,N,se,Q=0){I.surface(ee<2?6:14,ee<2?4:9,(ge,me)=>{let ve=s*(me-.5),Ae=Math.cos(ve),He=ee*Math.sin(r*ge)*Ae,ae=N*Math.cos(r*ge)*Ae,Ce=new n(O+He*Math.cos(Q)+ae*Math.sin(Q),Y+oe*Math.sin(ve),V+ae*Math.cos(Q)-He*Math.sin(Q));return[Ce,se.clone().multiplyScalar(.68+.32*h(Ce.y/15))]})}let $=[],z=(I,O)=>$.push({rows:I,blend:O});z([[-6,54,-8,2,2,2,2],[13,62,-8,93,113,72,79],[63,53,-7,128,134,105,117],[120,37,-12,132,147,118,126],[169,8,-12,139,167,119,124],[206,-15,-6,154,168,122,126],[243,-31,5,157,142,118,114],[278,-56,12,135,125,98,106],[303,-92,21,93,107,84,86],[330,-117,28,69,69,74,63],[357,-127,37,48,42,38,36],[377,-133,41,1,1,1,1]],0);for(let I of[-1,1]){let O=-10+I*68;z([[-12,82,O,1,1,1,1],[5,68,O,84,93,49,43],[30,66,O,99,114,61,51],[82,54,O,99,116,69,55],[121,48,O,81,104,64,54],[157,62,O,68,82,57,51],[188,74,O,41,50,41,33],[213,70,O,1,1,1,1]],27);let Y=45+I*33,V=-103+I*11;z([[2,V-3,Y,1,1,1,1],[17,V,Y,25,28,27,24],[43,V+8,Y-4,26,29,27,26],[86,V+16,Y-9,30,30,32,28],[132,V+17,Y-13,42,39,39,36],[164,V+7,Y-14,51,55,47,44],[213,V-4,Y-15,58,66,54,49],[258,V+2,Y-15,39,46,36,37],[292,V+8,Y-21,1,1,1,1]],20),z([[-3,V-10,Y+6,3,3,3,3],[6,V-11,Y+6,33,34,27,25],[17,V-12,Y+5,35,34,27,26],[27,V-9,Y+3,31,29,26,24],[41,V-4,Y,6,6,6,6]],12),z([[-3,10,O,1,1,1,1],[7,10,O,57,51,29,25],[18,10,O,55,61,29,27],[29,16,O,43,47,24,22],[38,26,O,1,1,1,1]],12)}function P(I,O){if(O<I[0][0]||O>I[I.length-1][0])return null;let Y=0;for(;I[Y+1][0]<O;)Y++;let V=(O-I[Y][0])/(I[Y+1][0]-I[Y][0]),ee=[];for(let oe=1;oe<=6;oe++){let N=I[Math.max(0,Y-1)][oe],se=I[Y][oe],Q=I[Y+1][oe],ge=I[Math.min(I.length-1,Y+2)][oe];ee.push(se+.5*V*(Q-N+V*(2*N-5*se+4*Q-ge+V*(3*(se-Q)+ge-N))))}return ee}function G(){let I=o?8:5.7,O=o?57:77,Y=o?60:82,V=o?45:61,ee=O*Y*V,oe=new Float32Array(ee),N=new Int32Array(ee).fill(-1),se=[1,O,O*Y],Q=(o?[-27,-2,-22]:[-37,-2,-30]).map(Ae=>Ae*I);for(let Ae=0;Ae<Y;Ae++){let He=Q[1]+I*Ae,ae=$.map(Ce=>P(Ce.rows,He));for(let Ce=0;Ce<V;Ce++)for(let Ve=0;Ve<O;Ve++){let Ie=Q[0]+I*Ve,$e=Q[2]+I*Ce,nt=200;for(let vt=0;vt<ae.length;vt++){let Mt=ae[vt];if(!Mt)continue;let ft=Ie-Mt[0],gt=$e-Mt[1],At=Math.max(1,Mt[ft<0?2:3]),Ot=Math.max(1,Mt[gt>0?4:5]),Lt=$[vt].blend,Vt=(Math.sqrt(f(ft/At)+f(gt/Ot))-1)*Math.min(At,Ot);nt=Lt?Math.min(nt,Vt)-Math.max(0,Lt-Math.abs(nt-Vt))**2/(4*Lt):Vt}oe[Ve+O*(Ae+Y*Ce)]=Math.max(nt,-He)}}let ge=D(),me=[0,1,O,O+1,O*Y,O*Y+1,O*Y+O,O*Y+O+1],ve=new n;for(let Ae=0;Ae<V-1;Ae++)for(let He=0;He<Y-1;He++)for(let ae=0;ae<O-1;ae++){let Ce=ae+O*(He+Y*Ae),Ve=0;for(let gt=0;gt<8;gt++)oe[Ce+me[gt]]<0&&(Ve|=1<<gt);if(Ve===0||Ve===255)continue;let Ie=0;ve.set(0,0,0);for(let gt=0;gt<8;gt++)for(let At=0;At<3;At++){let Ot=1<<At;if(gt&Ot||!((Ve>>gt^Ve>>gt+Ot)&1))continue;let Lt=oe[Ce+me[gt]],Vt=oe[Ce+me[gt+Ot]];ve.x+=gt&1,ve.y+=gt>>1&1,ve.z+=gt>>2&1,ve.setComponent(At,ve.getComponent(At)+Lt/(Lt-Vt)),Ie++}ve.multiplyScalar(I/Ie),ve.x+=Q[0]+ae*I,ve.y+=Q[1]+He*I,ve.z+=Q[2]+Ae*I;let{x:$e,y:nt,z:vt}=ve,Mt=.38*u($e+116,nt-273,81,39)+.17*u($e+43,nt-92,31,96)+.08*u($e-14,nt-186,64,33)+.29*u($e+38,nt-36,41,31),ft=y($e,nt,vt,(.97-Mt)*(.36+.64*h((nt+1)/26)));N[Ce]=ge.point(ve,ft);for(let gt=0;gt<3;gt++){if(((Ve^Ve>>(1<<gt))&1)===0)continue;let At=se[(gt+1)%3],Ot=se[(gt+2)%3],Lt=N[Ce],Vt=N[Ce-At],an=N[Ce-Ot-At],Sn=N[Ce-Ot];Math.min(Lt,Vt,an,Sn)<0||(Ve&1?ge.I.push(Lt,Vt,an,Lt,an,Sn):ge.I.push(Lt,an,Vt,Lt,Sn,an))}}for(let Ae of[-1,1]){let He=45+Ae*33,ae=-103+Ae*11;for(let Ce=-1;Ce<=1;Ce++){let Ve=x(16447471).multiplyScalar(Ce===-1?.81:.95);re(ge,ae-36+Ce*5+Math.abs(Ce)*3,10.7,He+10+Ce*12,16,10.8,8.4,Ve,-.29),re(ge,-35+3*Ce+Math.abs(Ce)*4,10.1,-8+Ae*72+Ce*12,16,10.4,8.9,Ve,-.24)}}return ge}let W=B(t,"\u0413\u0440\u0443\u0434\u044C \u0438 \u0445\u043E\u043B\u043A\u0430"),j=G().mesh(W,"\u041B\u0430\u043F\u043A\u0438 \u0438 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0435"),H=J(j,42700,(I,O,Y)=>{let V=u(I.x+146,I.y-251,96,79),ee=u(I.x-70,I.y-85,111,91),oe=h((I.y-195)/107);return Y.set(.52+.22*O.x-.55*V+.79*oe,-1,.31*O.z-.17),I.y<115&&I.x<-59&&Y.set(-.31,-1,.24*O.z),(9+16*h((I.y-42)/92)+21*V+16*ee)*h(I.y/26)}),M={value:0};for(let I of[j,H]){let O=I.material,Y=O.clone();Y.onBeforeCompile=V=>{O.onBeforeCompile(V),V.uniforms.breathAmount=M,V.vertexShader=`uniform float breathAmount;
`+V.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float chest=smoothstep(64.,174.,position.y)*(1.-smoothstep(270.,360.,position.y));
        transformed+=breathAmount*chest*vec3(normal.x*2.4,2.4,normal.z*3.1);
      `)},Y.customProgramCacheKey=()=>O===F?"cat-skin-breath":"cat-fuzz-breath",I.material=Y}T(j),T(H);let Z=D();Z.sweep([[98,63,-33],[155,55,5],[194,47,51],[241,47,83],[292,48,93],[351,49,94],[401,49,82],[431,49,54],[432,48,26],[415,48,9],[402,48,8]],[22,27,29,32,32,32,32,33,33,34,35,36,38,40,43,45,47,47,48,46,45,39,30,1],o?22:30,o?72:112,(I,O)=>w.clone().lerp(C,.35+.23*Math.cos(O*r)).multiplyScalar(.58+.16*h((I-.35)/.31)));let te=Z.mesh(t,"\u0425\u0432\u043E\u0441\u0442"),ce=J(te,15400,(I,O,Y)=>{let V=h((I.x-210)/210);return Y.set(1-1.11*V,-.31,.54-1.54*V),(24+10*V)*(.8+.2*h((I.y+235)/48))});for(let I of[te,ce])T(I,"tail");let he=[te,ce].map(I=>{let O=I.geometry.attributes.position,Y=O.array.slice(),V=new Float32Array(O.count);for(let N=0;N<O.count;N++)V[N]=h((O.getX(N)-231)/208);I.geometry.computeBoundingSphere(),I.geometry.boundingSphere.radius+=46,O.setUsage(Wc);let ee=NaN,oe=NaN;return(N,se)=>{if(!(Math.abs(N-ee)+Math.abs(se-oe)<.18)){ee=N,oe=se;for(let Q=0;Q<V.length;Q++){let ge=V[Q],me=Q*3;O.array[me]=Y[me]+ge*(N+ge*se),O.array[me+2]=Y[me+2]+ge*(.82*se-.76*N)}O.needsUpdate=!0}}}),fe=B(t,"\u0413\u043E\u043B\u043E\u0432\u0430",-128,323,62);fe.scale.set(.837,.787,.798);let ie=D();function Me(I){let O=I>0?I/81:I/84,Y=Math.sqrt(Math.max(0,1-O*O));return[95*Y*(1+.072*u(I+27,0,26)-.017*u(I-28,0,23)+.081*u(I+62,0,19)),Y]}function Ue(I,O){let[Y,V]=Me(O),ee=Math.sqrt(Math.max(0,1-f(I/(Y+.002)))),oe=Math.abs(I),N=8*u(I,O-38,56,35)+3.1*u(oe-35,O-24,31,13)-4.4*u(oe-35,O-5,20,14)+6.2*u(oe-57,O+15,28,21)+17*u(I,O+25,18,34)+4*u(I,O+33,14,9)+23*u(oe-17,O+44,27,20)+14*u(I,O+66,36,13)-4*u(I,O+56,3,14);return 84*ee*V+42*h((-O-46)/38)+N*h(ee/.34)*h((O+84)/16)*h((81-O)/17)}ie.surface(o?116:168,o?72:102,(I,O)=>{let Y=s*(O-.5),V=Math.sin(Y)*(O<.5?84:81),[ee,oe]=Me(V),N=ee*Math.sin(I*r),se=Math.cos(I*r),Q=se<0?se*oe*96+42*h((-V-46)/38):Ue(N,V),ge=Math.abs(N),me=.96-.195*u(ge-38,V-4,24,16)-.15*u(N,V+55,25,5);return[new n(N,V,Q),k(N,V,Q,se,me)]});let Fe=ie.mesh(fe,"\u041C\u043E\u0440\u0434\u043E\u0447\u043A\u0430"),we=J(Fe,32900,(I,O,Y)=>{let V=h((I.z-21)/47)*h((74-Math.abs(I.x))/29),ee=h(2*u(Math.abs(I.x)-38,I.y-6,28,21))*h((I.z-32)/25),oe=h((I.z-86)/19)*h((26-Math.abs(I.x))/12);return Y.set(I.x/87,I.y/44-.72,-.83+.98*h((-I.y-48)/23)),(1-ee)*(1-oe)*d(12+14*u(I.y+19,0,34),4.3,V)+4*h((-I.y-56)/21)});for(let I of[Fe,we])T(I,"face");let Xe=[];for(let I of[-1,1]){let O=B(fe,"\u0423\u0445\u043E",I*54,42,6);Xe.push(O),O.rotation.y=I*.33;let Y=D();Y.surface(o?26:44,o?15:23,(N,se)=>{let Q=r*N,ge=Math.cos(Q),me=Math.sin(Q),ve=Math.pow(1-Math.pow(se,1.19),.57),Ae=me*((35+4*h(se/.3))*ve+.55),He=82*se-15+4*ge-13*me*(1-se)*I,ae=h(ge)*h(se/.22)*h((1-se)/.18),Ce=31*ge*ve+5+se*se*3-25*ae*ve-11*(1-se)*Math.max(-ge,0),Ve=h((ge-.27)/.43)*h((se-.15)/.25)*h((1-se)/.16),Ie=w.clone().lerp(m,Ve*.47).lerp(_,Ve*(.12+.37*h(1-se)));return Ie.multiplyScalar(.82+.18*se-.26*Ve*(1-se)),[new n(Ae+(26+4*Math.sin(se*s))*I*se,He,Ce),Ie]});let V=Y.mesh(O,"\u0423\u0448\u043D\u0430\u044F \u0440\u0430\u043A\u043E\u0432\u0438\u043D\u0430"),ee=J(V,2010,(N,se,Q)=>{let ge=Math.abs(N.x-I*.3*N.y);return Q.set(I*.23-.08*N.x,.94,.13),N.z>2&&ge<14?4:9});for(let N of[V,ee])T(N,"ear",I);let oe=D();for(let N=0;N<216;N++){let se=.12+.55*l(),Q=-I*(24*(1-se)-23*se),ge=65*se,me=10+8*(1-se)+l()*4,ve=l(),Ae=w.clone().multiplyScalar(.77),He=new n(.15*I,.5,.84),ae=oe.point(new n(Q,ge,me),Ae,He);oe.point(new n(Q+.62,ge+.54,me+.2),Ae,He),oe.point(new n(Q+I*ve*21,ge+l()*15,me+l()*1.7),Ae,He),oe.I.push(ae,ae+1,ae+2)}oe.mesh(O,"\u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043A\u0438\u0441\u0442\u043E\u0447\u043A\u0438",X)}let Je=D();function je(I,O,Y,V=12){Je.sweep(I.map(([ee,oe,N])=>[ee,oe,Ue(ee,oe)+(N||0)]),O,6,V,ee=>Y)}let rt=x(14064027);Je.surface(30,12,(I,O)=>{let Y=(I-.5)*2,V=Y*(2.7+9.91*h(O*1.6)),ee=-44.8+14.4*O+4.2*f(Y)-7.2*f(Y)*O;return[new n(V,ee,Ue(V,ee)-.43+2.99*Math.sqrt(1-Y*Y)*Math.sin(s*O)),rt.clone().lerp(m,h(O)*.46).multiplyScalar(.64+.36*O)]},!1,!1),je([[0,-42,2],[0,-49,1.15],[0,-58,1.2]],[.23,.37,.31],x(10976119));for(let I of[-1,1]){je([[0,-58,.78],[6*I,-61,.98],[14*I,-63.9,.97],[21*I,-65.1,.6]],[.56,.6,.43,.09],x(10848641)),je([[3.7*I,-39.8,2.13],[6.8*I,-37.4,1.91],[9.41*I,-37.49,.94]],[.24,1.04,.34],x(9196626));for(let O=0;O<3;O++)for(let Y=0;Y<4;Y++){let V=I*(16+5.25*Y+O*1.6),ee=-43-O*4.4+Y*.65;re(Je,V,ee,Ue(V,ee)+.32,.41,.42,.53,x(12432558))}}let ot=Je.mesh(fe,"\u041D\u043E\u0441 \u0438 \u0440\u043E\u0442");ot.castShadow=!1;let lt=new Pt,xe=[],Te=[],Le=[];function U(I,O){let Y=new sn(I.map(N=>new n(...N))),V=10,ee=Y.getPoints(V),oe=xe.length/3;ee.forEach((N,se)=>{let Q=se/V,ge=ee[Math.max(0,se-1)],me=ee[Math.min(V,se+1)],ve=2.35*O/Math.hypot(me.x-ge.x,me.y-ge.y);for(let He of[-1,1])xe.push(N.x-(me.y-ge.y)*ve*He,N.y+(me.x-ge.x)*ve*He,N.z),Te.push(He,Q);let Ae=oe+2*se;se<V&&Le.push(Ae,Ae+1,Ae+2,Ae+1,Ae+2,Ae+3)})}for(let I of[-1,1]){for(let O=0;O<12;O++){let Y=I*(21+l()*10),V=-41-12*l(),ee=Ue(Y,V),oe=33-O*5.98-5*l(),N=139+l()*47-O;U([[Y,V,ee],[I*51,V+oe*.32+2,ee+9],[I*90,V+oe*.62+1,ee+9],[I*N,V+oe-14,ee+l()*18-21]],O%4===0?.85:.56)}for(let O=0;O<4;O++){let Y=I*(31+l()*14),V=21+4*l(),ee=Ue(Y,V);U([[Y,V,ee],[Y+I*14,V+13,ee+6],[Y+I*(24+19*l()),V+21+26*l(),ee+3]],.28)}}lt.setAttribute("position",new ct(xe,3)),lt.setAttribute("uv",new ct(Te,2)),lt.setIndex(Le);let Pe=new zt(lt,new Gt({transparent:!0,depthWrite:!1,side:St,forceSinglePass:!0,vertexShader:`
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
    `}));Pe.name="\u0423\u0441\u044B",fe.add(Pe);let De=[];for(let I of[-1,1]){let ve=function(Ae){V.visible=Ae>.034;for(let He=0;He<=24;He++){let ae=He/12-1,Ce=1-ae*ae,Ve=I*(35.5+14.25*ae),Ie=Math.pow(Ce,.68),$e=3.7+1.13*ae-(1-Ae)*4.54*Ce,nt=$e+Ae*(13.9-ae*1.35)*Ie,vt=$e-Ae*(11.17+ae*1.7)*Ie;for(let ft=0;ft<=10;ft++){let gt=d(nt,vt,ft/10),At=ft*25+He;Q.setXYZ(At,Ve,gt,Ue(Ve,gt)+1.2+3.1*Ce*Math.sin(ft*s/10)*Ae),ge.setXY(At,(ae+.032)*I,(gt-2.67)/15.4)}let Mt=.27+.73*Ie;for(let ft=0;ft<10;ft++){let gt=[6.4,3.8,2.1,1.26,-.39,.49,-.65,-1.34,-2.61,-4.73][ft]*Mt,At=(ft<5?nt:vt)+gt,Lt=[-.37,1.13,1.71,1.77,.67,.67,1.43,1.33,.75,-.38][ft]*(.45+.55*Ie),Vt=ft*25+He,an=me[ft];se.setXYZ(Vt,Ve,At,Ue(Ve,At)+Lt),N.setXYZ(Vt,an.r,an.g,an.b)}}Q.needsUpdate=ge.needsUpdate=se.needsUpdate=!0,oe.geometry.computeVertexNormals()},O=new Wt(1,1,24,10),Y=new Gt({side:St,vertexShader:`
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
      }`}),V=new zt(O,Y);V.frustumCulled=!1,V.name="\u0420\u0430\u0434\u0443\u0436\u043A\u0430",fe.add(V);let ee=new Wt(1,1,24,9),oe=new zt(ee,F),N=new pn(new Float32Array(750),3);ee.setAttribute("color",N),oe.frustumCulled=!1,oe.name="\u0412\u0435\u043A\u0438",fe.add(oe);let se=oe.geometry.attributes.position,Q=O.attributes.position,ge=O.attributes.uv,me=[15327701,12692644,7823710,3483939,2235165,2760738,4667701,11835024,14930887,16183783].map(x);for(let Ae of[V,oe])Ae.geometry.boundingSphere=new si(new n(37*I,6,74),39);De.push(ve)}let Be=0,Ee=0,Ze=-1,Oe=0;function Ne(I,O,Y=0,V=0,ee=!1){Number.isFinite(I)||(I=0),O=Math.max(0,Math.min(.25,Number.isFinite(O)?O:0));let oe=ee?0:I;Be=d(Be,c(Y),1-Math.exp(-O*5.65)),Ee=d(Ee,c(V),1-Math.exp(-O*.86)),Oe=ee?0:Oe+O*(1.47+Be*.31-Ee*.31);let N=Math.sin(Oe),se=Be,Q=Ee;M.value=N;let ge=ee?0:h((Math.sin(oe*.27-.23)-.06)/.69),me=(1-Q)*(1-ge);fe.position.y=319+1.6*N+9*se+4*me-4*Q,fe.position.x=-128+1.1*N-2.9*se,fe.rotation.order="YXZ",fe.rotation.y=-.454-.118*Math.sin(oe*.29)-.032*Math.sin(oe*.19)+se*.091,fe.rotation.x=.223-.062*me+.019*Math.sin(oe*.36)-.225*se+.084*Q,fe.rotation.z=-.014+.037*Math.sin(oe*.34)+.129*se-.051*Q;let ve=Math.pow(Math.max(0,Math.cos(oe*.81+.95)),56),Ae=h((ve-.02)*1.17),He=(.298+.066*Math.cos(oe*.74)+.175*Math.pow(Math.max(0,Math.sin(.28*oe-1.6)),4))*me*(1-Ae)*(1-h((se-.064)/.46));Math.abs(He-Ze)>.004&&(De.forEach(ae=>ae(c(He))),Ze=He);for(let ae=0;ae<2;ae++){let Ce=ee?0:Math.pow(Math.max(0,Math.cos(oe*.93+1.24+ae*2.35)),41);Xe[ae].rotation.z=(ae?1:-1)*(-.082+.015*Math.sin(.53*oe)-.146*Ce-.086*se),Xe[ae].rotation.x=-.14+.11*Ce+.074*se}for(let ae of he)ae(Math.sin(oe*.69)*(14+21*se)*(1-.75*Q),6*Math.sin(oe*1.16+.23)+se*21)}Ne(0,0);let R=[[fe,0,-6,9,.093],[t,-83,222,10,.136],[t,55,132,0,.143]],v=new si,K=new n;function _e(I,O,Y){for(let[V,ee,oe,N,se]of R){v.center.set(ee,oe,N).applyMatrix4(V.matrixWorld);let Q=I.origin.distanceTo(v.center);if(v.radius=se+Math.min(.056,11*O*Q),I.intersectSphere(v,K)&&I.origin.distanceTo(K)<Y)return K.clone()}}return{group:e,update:Ne,touch:_e}}function Wf({low:i,shader:e,add:t,finish:n,texture:s}){let r=814225;function o(){return(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}let a=(z,P)=>z+(P-z)*o(),{sin:l,cos:c,sqrt:h,exp:d,PI:f}=Math,u=f*2,x=(z,P)=>[z[0]*P,z[1]*P,z[2]*P],b=e(`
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
     float reach=.37*abs(flex)*(1.+rain*.27);
     vec3 bend=vec3(.012*wave,.004*sin(phase+.48*t+.8),.007*sin(.86*phase+.395*t));
     wp=p+reach*bend*vec3(1.,1.-.78*meadow,1.);
     // Warm light from the stone lantern. Rest-space colour prevents tiny
     // glints from crawling across the moving leaves.
     vec3 d=p-vec3(-.392,.53,-3.22);
     float glow=exp(-1.68*dot(d,d));
     float facing=clamp(pigment.g*10.,.05,1.);
     c=pigment+vec3(.129,.058,.008)*glow*facing;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,`
   centroid varying vec3 c,wp,rest;
   void main(){
     // Soft leaf-scale mottling is anchored to the plant in its rest pose.
     vec2 st=rest.xy*vec2(1.,1.43)+rest.z*vec2(.67,-.39);
     float shade=noiseAt(st*11.)-.5;
     float marks=noiseAt(st*32.)-.5;
     float textureWeight=smoothstep(.35,1.4,rest.y);
     float k=1.+(.12+.26*textureWeight)*shade+(.06+.16*textureWeight)*marks;
     gl_FragColor=vec4(aerial(c*k,wp)*(1.-rain*.22),0.);
     ${n}
   }`,{side:St});function p(){let z=[],P=[],G=[],W=[];function j(te,ce,he,fe,ie,Me){return z.push(te,ce,he),P.push(fe[0]*ie,fe[1]*ie,fe[2]*ie),G.push(Me),G.length-1}function H(te,ce,he){W.push(te,ce,he)}function M(te,ce){W.push(te,te+1,ce,ce,te+1,ce+1)}function Z(te){let ce=new Pt;for(let[he,fe,ie]of[["position",z,3],["pigment",P,3],["flex",G,1]])ce.setAttribute(he,new ct(fe,ie));ce.setIndex(W),ce.computeBoundingSphere(),ce.boundingSphere.radius+=.05,t(te,ce,b,1),z.length=P.length=G.length=W.length=0}return{v:j,face:H,strip:M,put:Z}}let m=p(),_=p(),L=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function S(z,P,G,W,j,H,M,Z,te,ce,he){let fe=c(W),ie=l(W),Me=a(-.63,.63),Ue=m.v;function Fe(we,Xe,Je){let je=H*(Z*we+.41*we*(1-we)+Xe*Me*.46-.12*Math.abs(Xe));return Ue(z+fe*H*we-ie*M*Xe,P+je,G+ie*H*we+fe*M*Xe,te,Je,ce*(1+.14*we))}if(he){let we=Fe(.32,0,.91);for(let[Xe,Je]of L)Fe(Xe,Je,.68+.48*Xe+.12*Je+.11*j);for(let Xe=0;Xe<12;Xe++)m.face(we,we+Xe+1,we+(Xe+1)%12+1)}else{let we=Fe(0,0,.54);Fe(.43,-.62,.77),Fe(.45,0,1.05),Fe(.45,.62,.87),Fe(1,0,1.17),m.face(we,we+1,we+2),m.face(we,we+2,we+3),m.face(we+1,we+4,we+2),m.face(we+2,we+4,we+3)}}let C=[],w=[],g=[],y=[],k=s(512,512,z=>{function P(W,j,H,M,Z){let te=W+M*c(H),ce=j+M*l(H);if(z.beginPath(),z.moveTo(W,j),z.lineTo(te,ce),z.lineWidth=Z*.81,z.strokeStyle="rgba(36,36,36,.87)",z.stroke(),Z>0)for(let he=-1;he<=1;he++){let fe=he===0?1:a(.57,.98);P(W+(te-W)*fe,j+(ce-j)*fe,H+he*a(.44,.9)+a(-.17,.17),M*a(.46,.79),Z-1)}if(Z<2)for(let he=0;he<12;he++){let fe=u*o(),ie=a(3,24),Me=te+c(fe)*ie,Ue=ce+l(fe)*ie*.69,Fe=Math.floor(a(82,231)*(.55+.47*(1-Ue/512)));z.fillStyle="rgb("+Fe+","+Fe+","+Fe+")",z.beginPath(),z.ellipse(Me,Ue,a(7,15),a(4.1,8.2),fe*.72,0,u),z.fill()}}for(let W=0;W<13;W++)P(256,338,a(-f-.32,.36),a(53,99),3);z.globalCompositeOperation="destination-in",z.translate(256,256),z.scale(1,.95);let G=z.createRadialGradient(0,0,172,0,0,249);G.addColorStop(0,"white"),G.addColorStop(.77,"rgba(255,255,255,.82)"),G.addColorStop(1,"#ffffff00"),z.fillStyle=G,z.fillRect(-256,-270,512,540)}),T=e(`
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
      vec4 b=texture2D(arbor,st,.86);
      vec3 leaf=c*(.42+.99*b.r)*vec3(.94,1.07,1.03);
      gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),b.a);
      ${n}
    }`,{side:St,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:k}}});T.forceSinglePass=!0;function B(z,P,G,W,j,H,M,Z){let te=G<-8;!te&&P<1&&(j*=.84,P-=.06,H=Math.min(H,.72)),te&&P<1.9&&(P-=.16,j*=.83);let he=o()*u;for(let fe=0;fe<(te||i?2:3);fe++){let ie=fe===0?Math.atan2(Z,W):he+fe*2.39,Me=c(ie),Ue=l(ie),Fe=fe===0?0:a(.07,.21),we=fe===0?1.18:a(.67,.97),Xe=z+Fe*Ue*W,Je=P+a(-.075,.134)*j,je=G-Fe*Me*H,rt=a(-.27,.27);for(let ot=0;ot<=2;ot++)for(let lt=0;lt<=2;lt++){let xe=C.length/3,Te=(lt-1)*.5*we,Le=(ot-1)*.5*we,U=.34*(1-2.8*Te*Te-2.8*Le*Le);C.push(Xe+W*(Te*Me-Ue*U),Je+j*(Le+rt*Te+.105*U),je+H*(Te*Ue+Me*U)),w.push(lt*.5,ot*.5);let Pe=(.81+.57*Le+.18*Te)*(.71+fe*.114);g.push(M[0]*Pe,M[1]*Pe,M[2]*Pe),lt&&ot&&y.push(xe-4,xe-3,xe,xe-4,xe,xe-1)}}}function F(){let z=new Pt;for(let[P,G,W]of[["position",C,3],["pigment",g,3],["uv",w,2]])z.setAttribute(P,new ct(G,W));z.setIndex(y),t("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",z,T,0),C.length=w.length=g.length=y.length=0}function X(z,P,G,W,j,H,M,Z){let te=M===.026,ce=G<-8,he=G>-4.7;z+=M*.45;let fe=W*.74+Math.abs(Z)*.48,ie=.5+.5*l(z*3.8+G*2+P*4.3),Me=(ce?.21:he?1:.56)*(.81+.24*ie),Ue=te?.86+ie*.16+.12*c(3*P+G*4):.97,Fe=[H[0]*Ue*.86,H[1]*Ue,H[2]*Ue*(.89+.14*ie)];if(te){let Je=.72+.13*c(P*6.6+z*2.7+G*2.9)+.12*l(z*5.2-P*3.1+G*.44);Fe[0]=.6*Fe[0]+.4*Je*.026,Fe[1]=.54*Fe[1]+.46*Je*.11,Fe[2]=.57*Fe[2]+.43*Je*.114}if(!te){let Je=r;r=Math.abs(Math.floor(G*41235+z*71276+P*419))%4294967296,B(z,P,G,W,j,fe,Fe,Z),r=Je;return}let we=i?12:19,Xe=o()*u;for(let Je=0;Je<we;Je++){let je=Xe+2.39996*Je+a(-.34,.34),rt=c(je),ot=l(je),lt=a(.035,.321),xe=a(-.19,.25)-.51*(lt-.19),Te=Math.min(.103,W*a(.19,.331)),Le=.74+.49*xe+.12*rt-.054*ot,U=a(.82,1.12),Pe=x(Fe,Math.max(.4,Le)*a(.94,1.13));Pe[2]*=U,Pe[0]*=1.99-U,S(z+rt*W*lt,P+j*xe,G+ot*fe*lt,je+a(-.67,.67),rt,Te,Te*a(.55,.78),a(-.71,.15),Pe,Me,!i||Je%3===0)}}function D(){F(),m.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function J(z,P,G,W,j,H,M,Z,te,ce,he,fe){let ie=c(W),Me=l(W),Ue=a(-.94,.94),Fe=a(-.38,.38),we=_.v,Xe;for(let Je=0;Je<=he;Je++){let je=Je/he,rt=H*(.36*je+.64*je*je),ot=j*je*(1+Z*(1-je)),lt=z+ie*rt,xe=G+Me*rt,Te=P+ot,Le=W+Ue*je+Fe,U=M*(.69+.75*je)*(1-je*je),Pe=-l(Le)*U,De=c(Le)*U,Be=ce*(.23+.82*je+.16*l(f*je)),Ee=-fe*je*je;if(Je===he){let Ze=we(lt,Te,xe,te,Be,Ee);_.face(Xe,Xe+1,Ze)}else{let Ze=we(lt-Pe,Te,xe-De,te,Be*.86,Ee);we(lt+Pe,Te+.29*U,xe+De,te,Be*1.12,Ee),Je&&_.strip(Xe,Ze),Xe=Ze}}}function re(z){r=51610;for(let P=0;P<(i?805:1350);P++){let G=o()*u,W=a(1.035,1.96),{x:j,y:H,z:M}=z(G,W);if(M>-1.26||M<-6.94||j>4.95)continue;let Z=M>-4.1&&j<2.1,te=.5+.5*l(2.61*j+2.17*M+.35*c(M*5.7)),ce=a(.126,.237)*(.81+.62*te),he=o()*u,fe=.5+.5*c(j*4.5-2*M),ie=x([.014+.012*fe,.088+.018*fe,.104-.027*fe],a(.59,1.09)),Me=Z?i?7:11:7,Ue=a(.007,.015)*(i?1.22:1);for(let Fe=0;Fe<Me;Fe++){let we=he+2.4*Fe+a(-.27,.27),Xe=(Fe+1)/Me,Je=ce*(.21+Xe*.67),je=ce*(1.12-.57*Xe)*a(.8,1.24),rt=c(we),ot=l(we);J(j+rt*.028,H-.033,M+ot*.028,we,je,Je,Ue*a(.6,1.1),.15+Xe*1.67,ie,a(.72,1.14)*(.86+.14*rt),Z?6:4,2.1*je)}}_.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function $(z){if(z.z<-6.8)return;let P=_.v;for(let G=0;G<(i?5:8);G++){let W=G*2.39996+z.x,j=c(W),H=l(W),M=a(.27,.48),Z=x([.029,.11,.08],a(.54,.97)),te=i?7:10,ce;for(let he=0;he<=te;he++){let fe=he/te,ie=M*fe,Me=M*(.51*l(2.71*fe)+.11*fe),Ue=z.x+j*ie,Fe=z.z+H*ie,we=z.y+Me-.013,Xe=.0037*(1-fe*.77),Je=-.54*fe*fe,je=.36+.64*l(fe*2.12),rt=P(Ue-H*Xe,we,Fe+j*Xe,Z,je,Je);if(P(Ue+H*Xe,we,Fe-j*Xe,Z,je,Je),he&&_.strip(ce,rt),ce=rt,he!==0)for(let ot of[-1,1]){let lt=ot*M*(.047+.17*l(fe*f))*a(.83,1.1),xe=(.165-.061*fe)*M,Te=Ue+j*xe-H*lt,Le=Fe+H*xe+j*lt,U=we+.039*M+.37*(1-fe)*xe,Pe=je*a(.87,1.14),De=M*.044,Be=rt;for(let Ee=1;Ee<=3;Ee++){let Ze=Ee*.25,Oe=De*l(Ze*f)*(.78+.36*Ze),Ne=Ue+(Te-Ue)*Ze,R=we+(U-we)*Ze+Oe*.68,v=Fe+(Le-Fe)*Ze,K=P(Ne-j*Oe,R,v-H*Oe,Z,Pe*(.61+.28*Ze),Je);P(Ne+j*Oe,R-Oe*.45,v+H*Oe,Z,Pe*(.82+.26*Ze),Je),Ee===1?_.face(Be,K,K+1):_.strip(Be,K),Be=K}_.face(Be,Be+1,P(Te,U,Le,Z,Pe*.88,Je))}}}}return{cluster:X,canopy:D,bank:re,fern:$}}function Xf(i){let e=new Yt;e.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let t=q,n=(...xe)=>new t(...xe),s=Math.PI,r=19770624,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=(xe,Te)=>xe+(Te-xe)*o(),l=xe=>xe[Math.floor(o()*xe.length)],c=matchMedia("(pointer:coarse)").matches,h=[],d=[],f=[];function u(xe,Te,Le,U=!1){let Pe=document.createElement("canvas");Pe.width=xe,Pe.height=Te,Le(Pe.getContext("2d"),xe,Te);let De=new Gi(Pe);return U&&(De.wrapS=De.wrapT=bi),h.push(De),De}let x=u(256,256,(xe,Te,Le)=>{let U=xe.createImageData(Te,Le);for(let Pe=0;Pe<U.data.length;Pe+=4)U.data[Pe]=o()*256,U.data[Pe+1]=o()*256,U.data[Pe+2]=o()*256,U.data[Pe+3]=255;xe.putImageData(U,0,0)},!0),b={value:0},p={value:0},m={value:0},_={t:b,rain:p,noiseTex:{value:x}},L=`
    uniform float t,rain;
    uniform sampler2D noiseTex;
    float noiseAt(vec2 uv){return texture2D(noiseTex,uv/256.).r;}
    float gauss(vec2 x){return exp(-dot(x,x));}
    const vec2 moonRay=vec2(-.184,.106);
    const vec3 lamp=vec3(-1.06,1.63,-3.62);
    // Air scatters the cold skylight most strongly just above the ground.
    // Warm windows keep their contrast while unlit walls recede.
    vec3 aerial(vec3 c,vec3 p){
      vec3 v=p-cameraPosition;
      float farAir=smoothstep(4.,21.,length(v));
      float layer=exp(-max(.0,p.y-.2)*.57);
      float halo=exp(-abs(v.x+v.z*moonRay.x)*.12);
      float fog=farAir*(.42+.267*layer+.081*rain);
      vec3 tint=mix(vec3(.009,.033,.074),vec3(.024,.072,.126),halo);
      float emit=smoothstep(.094,.76,max(c.r,c.g));
      return mix(c,tint,fog*(1.-.76*emit));
    }
 `,S=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function C(xe,Te,Le={}){let U=new Gt({...Le,uniforms:{..._,...Le.uniforms},vertexShader:xe,fragmentShader:L+Te});return f.push(U),U}function w(xe,Te,Le,U=0){let Pe=new zt(Te,Le);return Pe.name=xe,Pe.renderOrder=U,Pe.receiveShadow=Pe.castShadow=!1,e.add(Pe),d.push(Te),Pe}let g=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,y=C(`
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
     vec3 sky=mix(vec3(.011,.071,.168),vec3(.002,.012,.082),smoothstep(.0,.295,q.y));
     sky=mix(vec3(.024,.068,.122),sky,smoothstep(-.06,.044,q.y));
     sky+=vec3(.017,.079,.186)*exp(-a*9.);
     vec2 c=q*vec2(11.,32.)+vec2(.031*t,0.);
     float v=fb(c*1.3+1.23*fb(c*2.7));
     float cloud=smoothstep(.43,.75,v+rain*.082);
     vec2 sp=q*269.;
     vec3 h=texture2D(noiseTex,(floor(sp)+.5)/256.).rgb;
     sky+=vec3(.52,.77,.94)*smoothstep(.966,1.,h.r)*gauss((fract(sp)-h.gb)*5.5)*(.61+.23*sin(t*.71+h.y*41.));
     vec2 disc=offset/.0338;
     vec3 rock=normalize(vec3(disc,sqrt(max(.0,1.-dot(disc,disc)))));
     float maria=fb(rock.xy*3.+vec2(2.4,.1)+rock.z);
     maria=mix(maria,smoothstep(.32,.68,maria),.58);
     float face=1.-smoothstep(.0329,.0348,a);
     vec3 lunar=vec3(.49,1.29,1.78)*(.31+maria*1.17)*(.72+.24*rock.z);
     sky=mix(sky,lunar,face);
     sky+=vec3(.067,.277,.488)*exp(-a*40.);
     sky=mix(sky,vec3(.035,.084,.162)*(.46+v*.74)+vec3(.15,.37,.45)*exp(-a*18.),
          cloud*(.53+.27*rain));
     float dusk=exp(-abs(q.y-.061)*13.)*(.44+.56*v);
     float lining=smoothstep(.33,.56,v)*(1.-smoothstep(.565,.74,v));
     float drift=exp(-length(offset*vec2(4.6,22.)));
     sky+=(1.-face)*(1.-.84*rain)*(vec3(.176,.044,.086)*dusk
       +vec3(.13,.25,.32)*lining*exp(-a*9.)+vec3(.09,.127,.165)*drift);
     sky*=1.-rain*.41;
     gl_FragColor=vec4(sky,1.);
     ${S}
   }`,{side:hn,depthWrite:!1,depthTest:!0}),k=w("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new On(2,2,2),y,98);k.position.y=-250,k.frustumCulled=!1,k.raycast=()=>{};let B=C(`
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
     ${S}
   }`,{side:St,uniforms:{cedar:{value:i.sugi},granite:{value:i.andesite}}});function F(xe=0){let Te=[],Le=[],U=[],Pe=[],De=[];function Be(Ne,R=[1,1,1],v=0,K=0,_e=xe){return Te.push(_e),Le.push(Ne.x,Ne.y,Ne.z),U.push(...R),Pe.push(v,K),Le.length/3-1}function Ee(Ne,R,v){De.push(Ne,R,v)}function Ze(Ne,R,v,K,_e,I=_e){let O=Be(Ne,_e);Be(R,_e,1),Be(v,I,1,1),Be(K,I,0,1),Ee(O,O+1,O+2),Ee(O,O+2,O+3)}function Oe(Ne,R,v=1){let K=new Pt;return K.setAttribute("position",new ct(Le,3)),K.setAttribute("tint",new ct(U,3)),R===B?K.setAttribute("kind",new ct(Te,1)):K.setAttribute("uv",new ct(Pe,2)),K.setIndex(De),w(Ne,K,R,v)}return{tri:Ee,quad:Ze,v:Be,put:Oe}}let X=(xe,Te)=>xe.map(Le=>Le*Te),D=F(),J=F(2),re=F(2),$=F(3);function z(xe,Te,Le,U,Pe,De,Be){let Ee=U>Pe?$:re,Ze=xe-U*.5,Oe=xe+U*.5,Ne=Le+De*.5,R=Le-De*.5,v=Te-Pe*.5,K=Te+Pe*.5;Ee.quad(n(Ze,v,Ne),n(Oe,v,Ne),n(Oe,K,Ne),n(Ze,K,Ne),Be),Ee.quad(n(Oe,v,Ne),n(Oe,v,R),n(Oe,K,R),n(Oe,K,Ne),X(Be,.72)),Ee.quad(n(Ze,v,R),n(Ze,v,Ne),n(Ze,K,Ne),n(Ze,K,R),X(Be,1.35)),Ee.quad(n(Ze,K,Ne),n(Oe,K,Ne),n(Oe,K,R),n(Ze,K,R),X(Be,1.61)),Ee.quad(n(Ze,v,Ne),n(Oe,v,Ne),n(Oe,v,R),n(Ze,v,R),X(Be,.49))}function P(xe,Te,Le,U,Pe,De=6){if(Le>.038&&xe.distanceTo(Te)>.28){let Ne=new sn([0,.31,.64,1].map((_e,I)=>{let O=xe.clone().lerp(Te,_e),Y=I===1||I===2?Math.min(.064,Le*.35):0;return O.x+=Y*Math.sin(xe.x*12+I*1.32+Te.z),O.z+=Y*Math.sin(xe.z*11+I*1.76),O})),R=8,v=Ne.computeFrenetFrames(R,!1),K=[];for(let _e=0;_e<=R;_e++){let I=[],O=Ne.getPointAt(_e/R);for(let Y=0;Y<14;Y++){let V=Y*2*s/14,ee=v.normals[_e].clone().multiplyScalar(Math.cos(V)).addScaledVector(v.binormals[_e],Math.sin(V)),oe=(Le+(U-Le)*_e/R)*(1+.058*Math.sin(5*V+_e*.36)+.24*Math.exp(-Math.max(0,O.y)*5)),N=.61+Math.max(0,-ee.z)*1.01+.36*Math.abs(ee.x)+.16*Math.sin(V*4+_e*.44);I.push(J.v(O.clone().addScaledVector(Ne.getTangentAt(_e/R),_e===0?-Le*.38:_e===R?U*.42:0).addScaledVector(ee,oe),X(Pe,N),0,0,4))}if(K.push(I),_e)for(let Y=0;Y<14;Y++){let V=(Y+1)%14,ee=K[_e-1];J.tri(ee[Y],I[Y],I[V]),J.tri(ee[Y],I[V],ee[V])}}for(let _e=0;_e<De;_e++)o();return}let Be=new t().subVectors(Te,xe).normalize(),Ee=new t().crossVectors(Be,Math.abs(Be.z)>.94?n(1,0,0):n(0,0,1)).normalize(),Ze=new t().crossVectors(Be,Ee),Oe;for(let Ne=0;Ne<De;Ne++){let R=Ee.clone().multiplyScalar(Math.cos(2*s*Ne/De)).addScaledVector(Ze,Math.sin(2*s*Ne/De)),v=X(Pe,.67+Math.abs(R.y)*.13+Math.max(0,-R.z)*1.5+o()*.16),K=M.clone().sub(xe),_e=Math.max(0,R.dot(K.normalize()))*Math.exp(-.76*M.distanceToSquared(xe));v[0]+=_e*.136,v[1]+=_e*.062,v[2]+=_e*.021;let I=J.v(xe.clone().addScaledVector(R,Le),v);J.v(Te.clone().addScaledVector(R,U),v),Ne||(Oe=I);let O=Ne===De-1?Oe:I+2;J.tri(I,O,I+1),J.tri(I+1,O,O+1)}}let G=Wf({low:c,shader:C,add:w,finish:S,texture:u});function W(xe,Te,Le,U,Pe,De,Be=0){let Ee=a(-.63,.63)*U;G.cluster(xe,Te,Le,U,Pe,De,Be,Ee)}let j=[.008,.016,.027];function H(xe,Te,Le,U,Pe){r=Math.abs(Math.floor(Te*271353));let De=Math.sign(xe),Be=R=>(xe>3&&Te>-2&&(R.x=Math.max(R.x,3.19)),xe<-4&&Te>0&&(R.x=Math.min(R.x,-3.96)),R);function Ee(R,v,K,_e,I){let O=n(Math.sin(v),Math.cos(v),a(-.34,.34)).normalize(),Y=Be(R.clone().addScaledVector(O,K));if(I>1){let V=R.clone().lerp(Y,.52);V.x+=Math.cos(Y.y*17.13)*K*.047,V.z-=Math.sin(Y.x*11.37)*K*.067,P(R,V,_e,_e*.79,j,6),P(V,Y,_e*.79,_e*.66,j,6)}else P(R,Y,_e,_e*(I?.66:.18),j,4);if(I>0)for(let V=-1;V<=1;V++){let ee=R.clone().lerp(Y,V===0?1:a(.63,.99));Ee(ee,v*.74+a(-.35,.35)+V*a(.26,.86),K*a(.58,.8),_e*a(.49,.71),I-1)}if(I===0||I===1){let V=a(.44,1.51),ee=X([.005,.046,.054],V),oe=a(.61,1.23)*Le/6*(c?1.18:1);W(Y.x,Y.y+.08,Y.z,oe,oe*.82,ee,o()*.12)}}let Ze=n(xe,-.4,Te),Oe=n(xe+Pe*.53,Le*.35,Te+.09),Ne=Ze.clone().lerp(Oe,.68);Ne.x+=.052,Ne.z-=.12,P(Ze,Ne,U,U*.84,j,9),P(Ne,Oe,U*.84,U*.74,j,9);for(let R=-1;R<2;R++){let v=Ne.clone().lerp(Oe,R===0?1:a(.3,1));Ee(v,Pe*.38+R*a(.31,.77),Le*a(.19,.285),U*.59,c?2:3)}}let M=n(-.392,.53,-3.22);H(-5.28,.16,3.34,.101,-.29),H(-5.26,3.61,3.87,.123,-.27),H(-1.64,-5.45,3.28,.14,-.38),H(4.53,-5.77,3.92,.17,-.28),H(5.3,-10.65,4.87,.25,.13),H(-4.68,-9.41,5.66,.25,.28);function Z(xe,Te,Le,U,Pe,De){let Be=n(Math.cos(Te)*Le,U,Math.sin(Te)*Le).add(xe),Ee=Be.clone().lerp(xe,.44).add(n(0,.035,.01));if(P(xe,Ee,.007*De,.005*De,j),P(Ee,Be,.005*De,.002*De,j),De>1)for(let Ze=-1;Ze<=1;Ze++)Z(Ze===0?Be:Ee,Te+Ze*.72+a(-.27,.27),Le*a(.56,.74),U*.35+a(-.087,.097),Pe,De-1);else for(let Ze=0;Ze<11;Ze++){let Oe=Be.x+a(-.24,.24),Ne=Be.z+a(-.23,.23),R=Be.y+a(-.071,.074)-Math.abs(Oe-Be.x)*.22,v=a(.16,.42),K=a(.45,1.34),_e=Math.exp(-1.43*M.distanceToSquared(n(Oe,R,Ne)));W(Oe,R,Ne,v,v*.49,[.021*K+.134*_e,.101*K+.08*_e,.106*K+.009*_e],.026)}}for(let[xe,Te,Le,U]of[[.06,1.11,.69,.38],[.47,1.42,.78,.22],[-.64,1.49,.72,.56],[1.45,1.1,.55,.31],[2.5,1.03,.67,.23],[3.3,1.39,.51,.34],[-.016,1.68,.54,.31]])Z(n(-2.8,Te,-3.69),xe,Le,U,0,3);r=2831;for(let xe=0;xe<165;xe++){let Te=a(-14,14),Le=a(-15,-11),U=a(2.07,3.56)*(Math.abs(Te)<1.7?.81:1);W(Te,U*.47,Le,U*1.12,U,X([.004,.012,.029],a(.41,.86)))}for(let xe=0;xe<111;xe++){let Te=a(-5,5),Le=a(-6.7,-5.72),U=a(.41,1.82);W(Te,U*.42-.36,Le,U*1.16,U,X([.009,.061,.063],a(.31,.91)))}z(0,.28,-6.97,20,1.26,.08,[.006,.013,.022]);for(let xe=-110;xe<=110;xe++){let Te=xe%24===0;z(xe*.062,.33,-6.86+o()*.015,Te?.108:.048,Te?1.87:1.55+o()*.117,Te?.177:.066,X([.012,.03,.044],a(.42,1.03)))}for(let xe of[.13,.77])z(0,xe,-6.76,13.8,.064,.08,[.006,.019,.027]);function te(xe,Te){return n(.95+2.32*Te*Math.cos(xe),-.18,-3.93+2.29*Te*Math.sin(xe))}for(let xe=0;xe<108;xe++)for(let Te=0;Te<112;Te++){let Le=xe*.18-9,U=Te*.18-10,Pe=(De,Be)=>{let Ee=Math.exp(-Math.pow((De-.93-.47*Math.sin(Be*1.6))/.44,2))*Math.min(1,Math.max(0,-Be));return X([.005+.021*Ee,.032+.02*Ee,.026+.061*Ee],.82+.14*Math.sin(De*8+Be*13)+.29*Math.sin(Be*3+De*2))};D.quad(n(Le,-.18,U),n(Le+.18,-.18,U),n(Le+.18,-.18,U+.18),n(Le,-.18,U+.18),Pe(Le,U),Pe(Le,U+.18))}let ce=F(),he=C(`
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
      ${S}
    }`,{side:St});function fe(xe,Te,Le,U,Pe,De){let Be=Math.sin(De*86.31),Ee=Math.cos(De*21.43),Ze=c||xe.z<-3.4?7:13,Oe;for(let Ne=0;Ne<=Ze;Ne++){let R=Ne/Ze,v=Math.sin(R*s),K=Math.pow(Math.max(0,v),.79)*U*(.344-.103*R)*(Ne%2?.918:1.04),_e=U*(.253*v-R*(.192+.211*Be)),I=xe.clone().add(n(Te*R*U,_e,Le*R*U)),O=.56+.57*R+.11*v,Y=ce.v(I,X(Pe,O*1.14),0,R);for(let V of[-1,1]){let ee=V*K,oe=I.clone().add(n(-Le*ee,K*(.19+Ee*V*.44),Te*ee));ce.v(oe,X(Pe,O*(.89+V*Ee*.21)),V,R)}if(Ne)for(let V of[1,2])ce.tri(Y,Y+V,Oe),ce.tri(Y+V,Oe,Oe+V);Oe=Y}}let ie=F();function Me(xe,Te,Le,U){for(let Pe=0;Pe<226;Pe++){let De=a(0,6.28),Be=o(),Ee=U*Math.sqrt(1-Be*Be),Ze=n(xe+Math.cos(De)*Ee,Te+U*Be,Le+Ee*Math.sin(De)),Oe=De+a(-1.3,1.3),Ne=Math.cos(Oe),R=Math.sin(Oe),v=a(.087,.245),K=X([.015,.082,.069],(.28+Be)*a(.4,1.1)),_e=.5+.5*Math.sin(Pe*12.7+Be*5);K[0]*=.83+.69*_e,K[2]*=.84+.31*_e,fe(Ze,Ne,R,v,K,De)}for(let Pe=0;Pe<13;Pe++){let De=2.4*Pe,Be=.39+Pe/21,Ee=(U+.09)*Math.sqrt(1-Be*Be),Ze=n(xe+Math.cos(De)*Ee,Te+(U+.09)*Be,Le+Ee*Math.sin(De)),Oe=X(l([[.056,.082,.38],[.102,.074,.29],[.058,.167,.41]]),Be*a(.6,1.27)),Ne=a(.071,.117);for(let R=0;R<67;R++){let v=R/66,K=2.4*R,_e=Math.sqrt(1-v*v),I=n(_e*Math.sin(K),v,_e*Math.cos(K)),O=Ze.clone().addScaledVector(I,Ne*a(.93,1.08)),Y=n(Math.cos(K),0,-Math.sin(K)),V=n(0,0,0).crossVectors(Y,I),ee=X(Oe,(.31+v*.88)*a(.56,1.25)),oe=Ne*.205,N=ie.v(O,X(ee,.4));for(let se=0;se<4;se++){let Q=ie.v(O.clone().addScaledVector(Y,-oe*.51).addScaledVector(V,oe*.64),ee);ie.v(O.clone().addScaledVector(V,oe).addScaledVector(I,.01),X(ee,1.49)),ie.v(O.clone().addScaledVector(Y,oe*.51).addScaledVector(V,oe*.64),ee),ie.tri(N,Q,Q+1),ie.tri(N,Q+1,Q+2);let ge=Y;Y=V,V=ge.negate()}}}}for(let xe of[[-.48,-.26,-1.89,.5],[-1.88,-.16,-2.61,.62],[2.5,-.21,-1.85,.49],[3.29,-.16,-4.97,1.06],[1.92,-.05,-6.03,.53],[-.91,-.2,-4.29,.43]])Me(...xe);ce.put("\u041B\u0438\u0441\u0442\u044C\u044F \u0433\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",he);let Ue=ie.put("\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",B);for(let xe=0;xe<48;xe++){let Te=te(o()*6.28,a(1.09,1.49));if(!(Te.z>-1.48||Te.z>-3.3&&Te.x>-.28&&Te.x<1.6)){G.fern(Te);for(let Le=0;Le<126;Le++)o()}}let Fe=r;for(let xe of[-1,1]){for(let Te=0;Te<53;Te++){let Le=-9+19*o(),U=xe*a(7.5,10.8),Pe=a(1.46,3.8);W(U,Pe*.51,Le,Pe*1.05,Pe,X([.005,.022,.039],a(.41,1.06)));let De=a(.34,1.34);W(xe*a(4.86,5.86),De*.39-.19,a(-6.48,5.28),De*1.12,De*.92,X([.009,.063,.071],a(.52,1.1)))}for(let Te=0;Te<24;Te++)G.fern(n(xe*a(4.24,5.56),-.17,a(-6,4.58)))}H(4.87,2.88,3.51,.135,.12),H(4.67,-.94,3.43,.123,-.17),H(7.55,.31,5.1,.21,.08),H(-7.3,1.87,4.57,.22,-.13);for(let[xe,Te,Le,U]of[[4.67,-.94,1.31,-1],[4.87,2.88,1.21,1]]){let Pe=n(xe,Le,Te+.06);for(let De=0;De<5;De++){let Be=n(xe-.26-De*.09,Le+.43+.13*De,Te+a(-.29,.29)),Ee=n(xe-.51-De*.245,Le+.41+.15*De,Te-U*.21+a(-.66,.56));P(Pe,Be,.039,.017,j,8),P(Be,Ee,.021,.009,j,7);for(let Ze=0;Ze<7;Ze++){let Oe=Be.clone().lerp(Ee,Ze/7),Ne=Oe.clone().add(n(a(-.26,.14),a(-.24,.18),a(-.34,.34)));P(Oe,Ne,.008,.0028,j,5),W(Ne.x,Ne.y,Ne.z,.42,.29,X([.015,.082,.062],a(.42,1.13)),.026)}}for(let De=0;De<12;De++){let Be=De*2.39;P(n(xe,.22,Te),n(xe+.38*Math.cos(Be),-.195,Te+.38*Math.sin(Be)),.067,.014,j),W(xe+.27*Math.cos(Be),-.009,Te+.27*Math.sin(Be),.41,.27,[.014,.06,.044],.026)}}r=Fe,re.put("\u0418\u0437\u0433\u043E\u0440\u043E\u0434\u044C",B),$.put("\u0420\u0435\u0439\u043A\u0438",B),J.put("\u041A\u043B\u0451\u043D\u044B",B),D.put("\u0414\u043E\u0440\u043E\u0436\u043A\u0430, \u0441\u043A\u0430\u043B\u044B \u0438 \u0431\u0435\u0440\u0435\u0433",B),G.canopy();let we=F();for(let xe=0;xe<(c?680:1790);xe++){let Te=a(-5,5),Le=a(-7.3,-1.07),U=a(0,4.7),Pe=n(Te,U,Le),De=o();we.quad(Pe,Pe.clone().add(n(.0021,0,0)),Pe.clone().add(n(.013,.146,0)),Pe.clone().add(n(.011,.146,0)),[De,U,1],[De,U,1])}let Xe=C(`
  uniform float t;attribute vec3 tint;varying float alpha;
  void main(){
    vec3 p=position;p.y=p.y-tint.g+mod(tint.g-t*(2.9+tint.r),4.7)-.46;
    p.x+=.048*p.y;alpha=tint.r;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,"varying float alpha;void main(){gl_FragColor=vec4(.34,.61,.86,.34*rain*smoothstep(1.-max(.001,rain),1.,alpha));}",{transparent:!0,side:St,depthWrite:!1}),Je=we.put("\u0414\u043E\u0436\u0434\u044C",Xe);G.bank(te),r=93501;let je=F();for(let xe=0;xe<64;xe++){let Te=a(-2.2,3.8),Le=a(-.14,1.65),U=a(-6.48,-1.2),Pe=a(.016,.029),De=[o(),o(),o()];je.quad(n(Te-Pe,Le-Pe,U),n(Te+Pe,Le-Pe,U),n(Te+Pe,Le+Pe,U),n(Te-Pe,Le+Pe,U),De)}for(let xe=0;xe<34;xe++){let Te=a(.47,2.81),Le=a(-5.41,-2.31),U=a(.01,.48),Pe=a(.008,.015),De=[o(),o(),o()];je.quad(n(Te-Pe,U-Pe,Le),n(Te+Pe,U-Pe,Le),n(Te+Pe,U+Pe,Le),n(Te-Pe,U+Pe,Le),De)}let rt=C(`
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
      ${S}
    }`,{transparent:!0,blending:us,depthWrite:!1,side:St});je.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",rt,2);function ot(xe,Te,Le,U){U||(b.value=xe),Je.visible=Le>.01,p.value=Le}function lt(){e.removeFromParent();for(let xe of[...h,...d,...f])xe.dispose()}return{group:e,flowers:Ue,update:ot,dispose:lt}}var qf=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,.1,1.18,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Yf(i,e,t,n,s,r){let o=!!i.extensions.has("EXT_color_buffer_float"),a=o?_n:rn,l=new Zt(1,1,{type:a,depthTexture:new Jn(1,1,Cn)}),c=i.getContext(),h=H=>Array.from(c.getInternalformatParameter(c.RENDERBUFFER,H,c.SAMPLES)||[]),d=h(o?c.RGBA16F:c.RGBA8),f=h(c.DEPTH_COMPONENT24),u=matchMedia("(pointer:coarse)").matches;function x(H){let M=u?54e5:168e5;return(u?[4,2]:[8,4,2]).find(Z=>H*Z<=M&&d.includes(Z)&&f.includes(Z))||0}let b=()=>new Zt(1,1,{type:a,depthBuffer:!1}),p=Array.from({length:5},()=>[b(),b()]),m=new ss,_=new ls(-1,1,1,-1,0,1),L=new zt(new Wt(2,2),new oi);L.frustumCulled=!1,m.add(L);let S=H=>({value:H}),C={useDrops:S(0),waterField:S(r?.map||s),paneMap:S(s),base:S(l.texture),depthMap:S(l.depthTexture),source:S(null),delta:S(new Ye),stepMode:S(0),time:S(0),lamp:S(1),rain:S(0),strength:S(1),resolution:S(new Ye),inverseP:S(t.projectionMatrixInverse),world:S(t.matrixWorld),pet:S(0)};p.forEach(([H],M)=>C["b"+M]=S(H.texture));let w=H=>new Gt({depthTest:!1,depthWrite:!1,uniforms:C,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+H}),g=w(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),y=()=>new Zt(1,1,{type:a,depthBuffer:!1}),k=y(),T=y(),B=!1,F=0;Object.assign(C,{prev:S(null),prevVP:S(new Tt),invVP:S(new Tt),confidence:S(0),trees:S(null)});let X=w(`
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
 }`),D=w(`
 uniform float useDrops;uniform sampler2D waterField,paneMap,base,depthMap,b0,b1,b2,b3,b4,trees;
 uniform mat4 inverseP,world;
 uniform float lamp,strength,time,rain;
 uniform vec2 resolution;
 ${qf}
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
 float phase=fract(time*(.037+.036*h)+h*6.7);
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
float outside=step(.048,-start.z-ray.z)*step(.0,start.z)*(band(glass.x,-1.83,.1,.02)+band(glass.x,1.18,2.16,.02))*band(glass.y,.83,2.22,.02);
vec3 bead=vec3(0.);

// Stop the ray at opaque frames, plants and other foreground objects.
vec2 uv=v;
float tx=((dir.x<0.?-1.85:2.18)-start.x)/(abs(dir.x)<.00001?.00001:dir.x);
vec3 hit=start+tx*dir;
float sidePane=step(.0,tx)*step(tx+.047,length(ray))*band(hit.z,.05,4.37,.012)*band(hit.y,.93,2.2,.012);
vec2 coord=sidePane>.5?vec2(hit.z,hit.y):glass;
float pane=max(sidePane,outside*band(glass.y,.93,2.2,.012));
float haze=0.;
if(pane>.001){
 vec3 data=texture2D(paneMap,coord*.83).rgb;
 float pitchX=sidePane>.5?4.42/7.:(coord.x<.1?.65:.505);
 float along=sidePane>.5?coord.x:(coord.x<.1?coord.x+1.85:coord.x-1.18);
 float margin=abs(fract(along/pitchX+.5)-.5)*pitchX;
 pane*=smoothstep(.033,.056,margin);
 haze=data.b*pane;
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
 float aperture=1.-smoothstep(.16,.67,min(length(start-vec3(-.966,1.456,1.68)),min(length(start-vec3(.21,1.185,2.39)),length(start-vec3(-.62,1.275,2.31)))));
 float focal=1.16+.56*(1.-smoothstep(.18,.65,length(start-vec3(-.966,1.456,1.68))));
 float radius=aperture*smoothstep(focal+.22,focal+2.72,length(ray))*resolution.y*.0037;
 if(radius>.48){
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
 vec3 bloom=.23*texture2D(b0,v).rgb+.22*texture2D(b1,v).rgb+.24*texture2D(b2,v).rgb+.29*texture2D(b3,v).rgb+.37*texture2D(b4,v).rgb;
 // Integrate only to the surface or the glazing, whichever is nearer.
 float interior=clamp(start.z/max(-dir.z,.0001),0.,len);
 if(tx>0.&&start.x>-1.85&&start.x<2.18)interior=min(interior,tx);
 float gardenDist=max(0.,min(19.,length(ray))-interior);
 float mistHeight=exp(-max(.0,start.y+dir.y*(interior+gardenDist*.43)-.17)*.85);
 float veil=(1.-exp(-gardenDist*(.028+.028*rain)))*mistHeight;
 c=mix(c,vec3(.016,.054,.107),veil*strength*.77);
 float moon=0.,hot=0.,silver=0.,amber=0.;
 const int STEPS=24;
 float stride=interior/float(STEPS);
 for(int i=0;i<STEPS;i++){
  vec3 p=start+dir*((float(i)+.33+n*.34)*stride);
  moon+=beam(p);
  vec3 a=p-vec3(-.54,1.684,1.37);
  hot+=exp(-dot(a,a)*2.73);
  vec3 s=(p-vec3(.67,.46,.13))*vec3(1.,.88,.78);
  silver+=exp(-dot(s,s)*.97);
  vec3 k=(p-vec3(-.54,1.37,1.37))*vec3(1.,.73,.8);
  amber+=exp(-dot(k,k)*1.25);
 }
 vec3 mist=vec3(.009,.027,.063)*moon*stride*(.97+.03*sin(time*.45))*(1.-.33*rain);
 mist+=vec3(.084,.037,.007)*hot*stride*lamp;
 mist+=vec3(.001,.012,.024)*silver*stride*(1.-.23*rain);
 mist+=vec3(.051,.021,.009)*amber*stride*lamp;
 // Suspended haze picks up the colour of the nearest source. Crossfade at the balcony door.
 vec3 contact=start+dir*interior;
 float gold=exp(-length((contact-vec3(-.54,1.47,1.37))*vec3(.8,.5,.75))*.74)*lamp;
 float frost=exp(-length((contact-vec3(.94,.67,.24))*vec3(.64,.6,.66))*.69);
 float mixzone=sqrt(max(0.,gold*frost));
 float extinction=1.-exp(-.037*max(interior-.86,0.));
 vec3 air=vec3(.017,.027,.063)+gold*vec3(.162,.069,.023)+frost*vec3(.012,.07,.159)+mixzone*vec3(.153,.047,.096);
 c=mix(c,air,strength*extinction*(1.-outside*.65));
 // The dense column of light belongs behind nearby subjects. Soft falloff in front.
 float localAir=mix(.16+.84*smoothstep(1.30,4.7,interior),1.,outside);
 
// Separate the core and outer halo in scene-linear light. Rose in the
// bounce, a trace of aqua on blue speculars. Both follow the actual source.
vec3 wide=texture2D(b4,v).rgb;
float fire=max(0.,wide.r-wide.b*.74);
float ice=max(0.,wide.b-wide.r);
vec3 halation=vec3(.245,.061,.029)*fire+vec3(.018,.075,.105)*ice;
vec3 surface=start+ray;
float pathLight=beam(vec3(surface.xy,max(0.,surface.z)))*smoothstep(0.,.15,surface.z)*(1.-rain*.61);
c*=1.+strength*pathLight*vec3(.22,.62,.86);
c+=strength*(bloom*vec3(.54,.51,.525)+mist*localAir+halation);

 // Blurred reflection of the shade in the outer pane.
 vec3 mirrorLamp=vec3(-.54,1.684,-1.37);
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
 }`.replace("varying_unused","")),J=new Pt,re=[],$=[];for(let H=0;H<636;H++){let M=H<75,Z=H>607;re.push(M?-.65+(n()-.5)*1.58:n()*5.6-2.8,n()*2.9,Z?-n()*2.3-.24:M?.74+n()*1.64:n()*4.86+.04),$.push(n()*6.28,n(),Z?1:0)}J.setAttribute("position",new ct(re,3)),J.setAttribute("seed",new ct($,3));let z=new Ir(J,new Gt({uniforms:C,depthWrite:!1,transparent:!0,blending:us,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${qf}
 void main(){
 float t=time*(.17+.125*seed.y)+seed.x;
 vec3 p=position+vec3(.112*sin(t)+.031*sin(2.37*t),.091*cos(1.14*t+seed.x),.067*cos(.73*t));
 float moon=p.z>0.?beam(p):0.;
 vec3 dl=p-vec3(-.54,1.684,1.37);
 float gold=exp(-dot(dl,dl)*1.76)*lamp;
 float cat=exp(-length(p-vec3(.96,.34,.15))*3.)*pet;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float z=-mv.z;
 float phase=.5+.5*sin(t*2.7+seed.x);
 float k=pow(seed.y,3.);
 float blink=seed.z*pow(phase,4.);
 tint=(vec3(.71,.89,1.)*moon*1.01+vec3(1.,.58,.15)*gold*1.72+vec3(.89,1.,.21)*(blink*3.+cat)+vec3(.037,.045,.045))*(.25+.75*phase)*(.29+4.56*k)*smoothstep(.24,1.1,z);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp((1.9+k*5.2+blink*4.)*resolution.y/810.*3.55/max(.7,z),1.5,26.);
 }`,fragmentShader:`varying vec3 tint;
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));z.frustumCulled=!1,z.renderOrder=5,e.add(z);function P(H,M){L.material=H,i.setRenderTarget(M),i.render(m,_)}function G(H,M,Z,te=!1){C.source.value=H.texture,C.delta.value.set(Z?1.12/M.width:0,Z?0:1.12/M.height),C.stepMode.value=+te,P(g,M)}let W=0,j=0;return function(M,Z,te,ce,he,fe){let ie=i.domElement.width,Me=i.domElement.height;if((ie!==W||Me!==j)&&(W=ie,j=Me,B=!1,k.setSize(ie,Me),T.setSize(ie,Me),l.samples=x(ie*Me),l.setSize(ie,Me),C.resolution.value.set(ie,Me),p.forEach((Fe,we)=>Fe.forEach(Xe=>Xe.setSize(Math.max(1,ie>>we+1),Math.max(1,Me>>we+1))))),C.useDrops.value=!fe&&he>0&&r?.draw(M,te)?1:0,C.lamp.value=Z,C.time.value=M,C.rain.value=te,C.pet.value=ce,C.strength.value=he,z.visible=!fe&&he>0,fe||he===0){B=!1,i.setRenderTarget(null),i.render(e,t);return}i.setRenderTarget(l),i.render(e,t),C.invVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),C.prev.value=k.texture,C.confidence.value=B&&M>F&&M-F<.115?Math.min(1,.044/(M-F)):0,P(X,T),C.trees.value=T.texture,C.prevVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),[k,T]=[T,k],F=M,B=!0;let Ue=l;for(let[Fe,we]of p)G(Ue,we,!0,Ue===l),G(we,Fe,!1),Ue=Fe;P(D,null)}}async function Zf(i,e,t,n){let s=await Gf(i,e,t,n),{maps:r,rand:o,paint:a,mat:l,add:c,box:h,mesh:d,cyl:f,ring:u,ball:x,rod:b,thread:p,turned:m,smudge:_,combine:L,ivory:S,brass:C,black:w,porcelain:g}=s,{PI:y,sin:k,cos:T}=Math,B=new Map;function F(E,ue,le,be,ye=e){let Re=c(new Yt,E,ue,le,ye);return be&&B.set(Re,be),Re}let X=(E,ue="sugi",le=.72)=>l(E,Dt(r,ue,.32,le)),D=X(13864801,"kuri"),J=X(11705222),re=l(14932936,{...Dt(r,"hinoki",.16,.54),map:r.enamel}),$=l(7576727,{...Dt(r,"sugi",.19,.76),map:r.enamel}),z=X(11971482,"sugi",.51);function P(E,ue,le,be,ye,Re,ze=re,at=e,ke=.003){return _l(h(E,ue,le,be,ye,Re,ze,ke,at),be,ye,Re,1.44,.36,ye>Math.max(be,Re),o(),o())}let G=a(512,512,(E,ue,le)=>{let be=E.createImageData(ue,le),ye=414,Re=()=>(ye=Math.imul(ye,1664525)+1013904223>>>0)/4294967296-.5,ze=Float32Array.from({length:65536},Re);function at(ke,dt){let st=Math.floor(ke),Ct=Math.floor(dt),bt=ke-st,yn=dt-Ct;bt*=bt*(3-2*bt),yn*=yn*(3-2*yn);let ln=(un,_t)=>ze[(un&255)+256*(_t&255)];return(ln(st,Ct)*(1-bt)+ln(st+1,Ct)*bt)*(1-yn)+(ln(st,Ct+1)*(1-bt)+ln(st+1,Ct+1)*bt)*yn}for(let ke=0;ke<le;ke++)for(let dt=0;dt<ue;dt++){let st=4*(dt+ke*ue),Ct=dt/46,bt=ke/77;be.data[st]=128+172*at(Ct,bt)+38*at(4*Ct,3*bt),be.data[st+1]=128+162*at(Ct+51,bt+42)+41*at(3*Ct+15,4*bt),be.data[st+2]=92+97*at(1.6*Ct,bt)+52*at(Ct*6,bt*7)+16*Re(),be.data[st+3]=255}E.putImageData(be,0,0)});G.colorSpace=Jt;let W={value:0},j={value:0},H=new oi({color:5274540,transparent:!0,opacity:.063,depthWrite:!1,side:St});H.onBeforeCompile=E=>{Object.assign(E.uniforms,A.uniforms),E.uniforms.paneMap={value:G},E.uniforms.rainGlass=W,E.uniforms.elapsed=j,E.uniforms.roomLight={value:s.illumination},E.vertexShader=`varying vec3 panePoint,paneNorm;
`+E.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 panePoint=(modelMatrix*vec4(position,1.)).xyz;paneNorm=mat3(modelMatrix)*normal;`),E.fragmentShader=`varying vec3 panePoint,paneNorm;uniform sampler2D paneMap,leftRoom,rightRoom,frontRoom;uniform float liveGlass;uniform vec2 roomLight;uniform float rainGlass,elapsed;
`+E.fragmentShader.replace("#include <opaque_fragment>",["vec3 V=normalize(panePoint-cameraPosition),N=normalize(paneNorm);","vec3 R=reflect(V,N),L=vec3(-.54,1.71,1.37)-panePoint;","vec2 st=vec2(dot(panePoint,vec3(N.z,0.,-N.x)),panePoint.y);","vec3 paneData=texture2D(paneMap,st*.83).rgb; float rough=paneData.b;","float side=step(.9,abs(N.x)); float across=side>.5?panePoint.z:(panePoint.x<.1?panePoint.x+1.85:panePoint.x-1.18);","float span=side>.5?4.42/7.:(panePoint.x<.1?.65:.505);","float seam=abs(fract(across/span+.5)-.5)*span;","float edgeY=min(abs(st.y-1.217),abs(st.y-1.96));","float corner=exp(-max(0.,seam-.034)*40.)+exp(-max(0.,edgeY-.022)*52.);","float film=clamp(.19*corner+.51*exp(-abs(st.y-.931)*17.),0.,1.)*(.42+.58*rainGlass)*smoothstep(.0,.54,paneData.b);","rough+=.4*film; R=normalize(R+.025*vec3(paneData.r-.5,paneData.g-.5,paneData.r-.5));","vec3 D=R*length(L)-L; float u=length(D.xz);","float lip=.264-.71*(D.y+.132)+.035*cos(12.*D.y);","float shade=(1.-smoothstep(lip-.012-.12*rough,lip+.012+.12*rough,u))*(1.-smoothstep(.122,.153,abs(D.y)));","shade*=.66+.23*abs(sin(32.*u+5.*D.y));","float edge=pow(1.-abs(dot(V,N)),3.);","float flare=(shade*.62+.68*exp(-55.*dot(D,D))+.10*exp(-5.*dot(D,D)))*roomLight.x;","diffuseColor.a=.027+.058*rough+.175*edge+.072*flare; outgoingLight+=vec3(.04,.07,.095)*rough*edge;","float planar=liveGlass*float((abs(N.x)>.999&&abs(panePoint.x)>1.8)||(abs(N.z)>.999&&abs(panePoint.z)<.01));","if(planar>.5){","vec2 q=vec2(abs(N.x)>.5?(panePoint.z-2.21)*(panePoint.x<0.?1.:-1.):.165-panePoint.x,panePoint.y-1.57)/vec2(4.48,1.36)+.5;","q+=(paneData.rg-.5)*vec2(.004,.012);float lod=.12+rough*2.7;","vec3 reflected=abs(N.x)<.5?textureLod(frontRoom,q,lod).rgb:(panePoint.x<0.?textureLod(leftRoom,q,lod).rgb:textureLod(rightRoom,q,lod).rgb);","diffuseColor.a=.057+.037*rough+.23*edge;","outgoingLight=vec3(.034,.079,.157)*(.45+rough)+min(reflected,vec3(1.7))*(1.52+.32*edge)+vec3(.15,.06,.02)*flare;","}else outgoingLight+=vec3(1.,.38,.085)*flare;","vec2 cell=st*vec2(34.,19.);vec2 id=floor(cell);","vec3 hash=fract(vec3(id.xyx)*vec3(.1031,.103,.0973));hash+=dot(hash,hash.yzx+33.33);hash=fract((hash.xxy+hash.yzz)*hash.zyx);","vec2 p=(fract(cell)-.5-(hash.xy-.5)*.64);p.y+=.13*sin(elapsed*.29+hash.x*80.)*smoothstep(.72,1.,hash.z);p.y*=1.34;","float r=length(p),size=.038+.076*hash.x,aa=max(.008,fwidth(r));","float drop=abs(N.x)*(1.-smoothstep(size-aa,size+aa,r))*smoothstep(.0,.28,rainGlass)*smoothstep(.82-.65*rainGlass,.94-.65*rainGlass,hash.z)*(1.-smoothstep(.04,.2,aa));","diffuseColor.a+=drop*.24+film*.24;outgoingLight+=vec3(.11,.15,.18)*film;","outgoingLight+=drop*vec3(.42,.64,.91)*(.06+.62*exp(-dot(p+size*vec2(.31,.52),p+size*vec2(.31,.52))*10./(size*size)));","#include <opaque_fragment>"].join(`
`))};function M(E,ue,le){let be=E.onBeforeCompile,ye=E.customProgramCacheKey();E.customProgramCacheKey=()=>ye+"-august-"+ue,E.onBeforeCompile=function(Re,ze){be.call(this,Re,ze),Re.uniforms.augLight={value:s.illumination},Re.fragmentShader=`uniform vec2 augLight;
`+Re.fragmentShader.replace("#include <opaque_fragment>",["{vec3 wp=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);","vec3 wr=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);","float grazing=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);",le,"}","#include <opaque_fragment>"].join(`
`))}}let Z=["float dist=wp.z/max(.01,-wr.z); vec2 pt=wp.xy+dist*wr.xy;","vec2 bounds=abs(pt-vec2(.62,1.21));","float windowLight=(1.-smoothstep(.41,.84,bounds.x))*(1.-smoothstep(.9,1.48,bounds.y))*smoothstep(.08,.38,-wr.z);","vec2 p=(wp.xz-vec2(-.76,1.46))/vec2(.85,.62);float under=exp(-dot(p,p)*.91);","outgoingLight*=1.-under*.67;","outgoingLight+=vec3(.045,.126,.22)*windowLight*augLight.y*(.15+grazing)*(.42+.58*roughnessFactor)*(1.-under);","outgoingLight+=vec3(.021,.008,.002)*augLight.x*exp(-dot(p,p)*.21)*grazing;"].join(" ");M(z,"floor",Z);for(let E of[re,$])M(E,"paint",["float grain=texture2D(normalMap,vNormalMapUv*1.77).x-.5;","float scuff=smoothstep(.04,.25,abs(grain));","float sill=1.-smoothstep(.0,.072,abs(wp.y-.842));","float chip=smoothstep(.106,.182,abs(grain)+.025*sin(wp.z*33.+wp.x*46.));","float patina=chip*(.16+.42*sill)+.16*exp(-abs(wp.y-.929)*89.);","outgoingLight*=mix(vec3(1.),vec3(.73,.41,.19),patina);","outgoingLight+=vec3(.021,.013,.004)*sill*augLight.x*(1.-chip);","outgoingLight*=vec3(1.+grain*.51,1.+grain*.43,1.+grain*.27)*(1.-scuff*.12);","outgoingLight+=vec3(.018,.056,.112)*grazing*augLight.y*(.16+.84*smoothstep(.6,1.1,wp.y));","outgoingLight*=.79+.21*smoothstep(.01,.27,wp.y);"].join(" "));let te=F(0,0,0);for(let E=0;E<26;E++){let ue=-1.85+(E+.5)*.155;P(ue,-.034,2.19,.154,.068,4.51,z,te),P(ue,2.54,2.19,.154,.064,4.51,$,te),E<17||E>=23?P(ue,1.25,4.42,.154,2.5,.052,re,te):P(ue,2.301,4.42,.154,.398,.052,re,te)}for(let E of[0,1.94,4.26])P(.15,2.455,E,4.1,.119,.099,J,te);function ce(E,ue,le,be,ye){let Re=F(E,0,ue,null,te);Re.rotation.y=ye;for(let ze=0;ze<Math.ceil(le/.125);ze++){let at=le/Math.ceil(le/.125);P((ze+.5)*at,.407,0,at-.001,.814,.06,$,Re)}for(let[ze,at,ke]of[[.06,.095,.089],[.827,.055,.33],[.898,.061,.118],[1.217,.036,.067],[1.96,.044,.069],[2.263,.11,.13],[2.395,.2,.08]])P(le/2,ze,0,le,at,ke,re,Re);for(let ze=0;ze<=be;ze++){let at=ze%2?.052:.082;P(ze*le/be,1.548,0,at,1.367,.117,re,Re),ze%2||P(ze*le/be,.41,0,at,.81,.095,re,Re)}for(let ze=0;ze<be;ze++){let at=ze*le/be,ke=le/be;for(let dt of[ze,ze+1])P(dt*ke+(dt===ze?1:-1)*(dt%2?.032:.047),1.566,.032,.014,1.282,.019,re,Re);for(let dt of[.932,1.192,1.242,1.93,1.99,2.2])P(at+ke*.5,dt,.032,ke-.065,.013,.018,re,Re);if(ze%2===1)for(let dt of[1.315,1.82]){let st=at+ke-.054;h(st,dt,.047,.029,.074,.009,C,.002,Re),f(st+.012,dt,.058,.0065,.0065,.076,C,Re);for(let Ct of[-1,1])x(st-.006,dt+Ct*.024,.052,.0034,.0034,.0016,w,Re)}ze===1&&(P(at+.049,1.311,.069,.021,.081,.014,C,Re),P(at+.074,1.323,.082,.065,.013,.015,C,Re))}d(new Wt(le,1.32),H,le/2,1.57,0,Re).castShadow=!1,L(Re)}ce(-1.85,0,1.95,3,0),ce(1.18,0,1.01,2,0),ce(-1.85,0,4.42,7,-y/2),ce(2.18,4.42,4.42,7,y/2);for(let E of[.1,1.18])P(E,1.22,0,.115,2.44,.197,J,te);P(.64,2.356,0,1.11,.29,.145,J,te),P(.64,.015,0,1.15,.03,.17,J,te);let he=kf(s,F,W,M),fe=F(1.18,.038,-.07,"tv");for(let E of[-.97,-.05])P(E,1,0,.103,2.06,.05,re,fe);for(let E of[.07,.74,1.94])P(-.51,E,0,.88,.124,.05,re,fe);P(-.51,.39,0,.85,.66,.048,$,fe),d(new Wt(.84,1.1),H,-.51,1.34,0,fe).castShadow=!1;for(let E of[-.069,.069])x(-.962,.91,E,.045,.045,.035,C,fe);let ie=a(512,1024,(E,ue,le)=>{let be=["#864134","#c5a27c","#3e5962","#b6735a","#59464c","#d7bb96","#745853"];for(let ye=0;ye<le;){let Re=3+o()*22;E.fillStyle=be[o()*7|0];for(let ze=0;ze<ue;ze+=2)E.fillRect(ze,ye+1.6*k(.04*ze+ye*.006)+.56*k(17*ze),2,Re+2.6);ye+=Re}for(let ye=0;ye<ue;ye+=4)E.fillStyle=ye%8?"#fff3":"#2114",E.fillRect(ye,0,1,le)}),Me=F(.59,.006,1.12);Me.rotation.y=-.12,h(0,0,0,.81,.01,1.42,l(16777215,{...Dt(r,"orinuno",.45,1),map:ie}),.004,Me);for(let E=0;E<76;E++)for(let ue of[-1,1])h(E*.0105-.4,0,ue*.731,.006,.003,.043+o()*.04,S,0,Me);L(Me);let Ue=l(14859406,{emissive:9194023}),Fe=l(16569509,{...Dt(r,"washi",.32,.93),side:St,emissive:16759160,emissiveMap:r.washi}),we=F(-.54,1.604,1.37,"lamp");we.scale.setScalar(.81);let Xe=l(2629930);p([[0,1.144,0],[.04,.81,0],[.037,.51,0],[0,.32,0]],.006,Xe,we),f(0,.324,0,.042,.076,.087,C,we);let Je=new Bn(.075,.326,.343,144,14,!0),je=Je.attributes.position;for(let E=0;E<je.count;E++){let ue=je.getX(E),le=je.getZ(E),be=Math.atan2(ue,le),ye=.5-je.getY(E)/.343,Re=1+.22*k(y*ye)+.033*T(be*12)+.013*k(be*48);je.setXYZ(E,ue*Re,je.getY(E)+.016*T(be*12)*ye*ye,le*Re)}Je.computeVertexNormals(),d(Je,Fe,0,.123,0,we).castShadow=!1,M(Fe,"weave",["vec2 t=vMapUv*vec2(462.,94.); vec2 aa=1.-smoothstep(vec2(.12),vec2(.49),fwidth(t));","float thread=.056*dot(aa,cos(t*6.283185));","float seam=abs(fract(vMapUv.x*12.+.5)-.5);","float band=smoothstep(.0,.046,seam);","outgoingLight*=vec3(1.,.966,.925)*(.66+.34*band+thread)*(.69+.31*sin(vMapUv.y*3.14159));"].join(" "));let rt=x(0,.033,0,.074,.084,.074,l(16770749,{emissive:16760426}),we);for(let E=0;E<144;E++){let ue=E*y/72,le=.326*(1+.033*T(ue*12));f(le*k(ue),-.076+.016*T(ue*12),le*T(ue),.0015,.0021,.048+o()*.009,Ue,we)}for(let E=0;E<12;E++){let ue=E*y/6;p([0,.2,.4,.6,.8,1].map(le=>{let be=(.075+le*.251)*(1+.22*k(y*le)+.033)+.003;return[be*k(ue),.2945-.343*le+.016*le*le,be*T(ue)]}),.0022,D,we)}we.traverse(E=>E.castShadow=!1),L(we);let ot=F(-.76,0,1.46,"tea");for(let E of[-.65,.65])for(let ue of[-.424,.424])P(E,.358,ue,.082,.716,.082,J,ot);P(0,.705,0,1.443,.06,.99,D,ot,.014);let lt=a(1024,768,(E,ue,le)=>{E.fillStyle="#ddcba2",E.fillRect(0,0,ue,le);for(let be=0;be<64;be++){E.save(),E.translate(o()*ue,o()*le),E.rotate(o()*6.28),E.strokeStyle="#93794866",E.lineWidth=1.6,E.beginPath(),E.moveTo(0,0),E.bezierCurveTo(22,-12,16,44,55,72),E.stroke();for(let ye=0;ye<6;ye++)E.rotate(y/3),E.fillStyle=be%2?"#ad66474f":"#cc953069",E.beginPath(),E.ellipse(0,11,6,12,0,0,y*2),E.fill();E.restore()}}),xe=l(16051938,{...Dt(r,"enamel",.12,.59),roughnessMap:he.wear,map:lt,side:St});M(xe,"oilcloth",["float dist=(wp.x+1.85)/max(.01,-wr.x); vec2 q=wp.zy+dist*wr.zy;","float frame=abs(fract(q.x/.631+.5)-.5);","float lum=smoothstep(.82,1.,q.y)*(1.-smoothstep(2.12,2.38,q.y))*smoothstep(.16,.53,-wr.x)*smoothstep(.0,.16,frame);","float dist2=wp.z/max(.01,-wr.z);vec2 q2=wp.xy+dist2*wr.xy;","lum+=smoothstep(.2,.82,-wr.z)*(1.-smoothstep(.7,1.52,abs(q2.y-1.11)))*(1.-smoothstep(.31,.77,abs(q2.x-.65)));","outgoingLight+=vec3(.051,.14,.275)*augLight.y*lum*(.19+grazing)*.51;","vec2 tea=wp.xz-vec2(-.48,1.624),jar=wp.xz-vec2(-.818,1.48),saucer=wp.xz-vec2(-.722,1.716);","outgoingLight*=1.-.52*exp(-dot(tea,tea)*148.)-.52*exp(-dot(jar,jar)*143.)-.35*exp(-dot(saucer,saucer)*78.);","outgoingLight*=.78+.22*smoothstep(.56,.745,wp.y);"].join(" "));let Te=new Wt(1.88,1.45,150,116),Le=Te.attributes.position;for(let E=0;E<Le.count;E++){let ue=Le.getX(E),le=-Le.getY(E),be=Math.max(0,Math.abs(ue)-.727),ye=Math.max(0,Math.abs(le)-.501),Re=Math.hypot(be,ye),ze=.18+.058*T(ue*14+le*19)+.023*k(ue*44-le*27)+.52*Math.exp(-780*(Math.abs(ue)-Math.abs(le)-.226)**2);Le.setXYZ(E,Math.sign(ue)*(Math.min(.727,Math.abs(ue))+be*(.084+ze*.48)+ye*.22*ze+Math.min(be,ye)*.24),.745-Re*.94+.0012*k(19*ue+k(11*le))*k(13*le)+.0018*Math.exp(-5200*(ue+.146)**2),Math.sign(le)*(Math.min(.501,Math.abs(le))+ye*(.084+ze*.48)+be*.22*ze-Math.min(be,ye)*.14))}Te.computeVertexNormals(),d(Te,xe,0,0,0,ot);function U(E,ue,le){let be=F(E,0,ue);be.rotation.y=le;for(let ye of[-1,1])for(let Re of[-1,1]){let ze=Re>0?1.03:.435;P(ye*.194,ze/2,Re*.196,.039,ze,.041,D,be,.007)}P(0,.442,0,.445,.049,.46,D,be,.017);for(let ye of[.62,.86,.992]){let Re=P(0,ye,.19,.4,.068,.032,D,be,.012),ze=Re.geometry.attributes.position;for(let at=0;at<ze.count;at++){let ke=1-(ze.getX(at)/.2)**2;ze.setY(at,ze.getY(at)+ke*(ye>.8?.031:.007)),ze.setZ(at,ze.getZ(at)+ke*.031)}Re.geometry.computeVertexNormals()}_(e,E,.004,ue,.84,.74,.72),L(be)}U(-.58,.59,2.99),U(-.89,2.39,-.22);let Pe=l(15000023,{...Dt(r,"enamel",.043,.3),map:null,metalness:.58}),De=l(13889279,{...Dt(r,"enamel",.03,.15),map:null,transparent:!0,opacity:.38,depthWrite:!1}),Be=De;M(De,"tumbler",["float streak=exp(-abs(wp.y-.877)*309.);","float strip=pow(max(0.,dot(wr,normalize(vec3(-.72,.23,-.47)))),12.);","outgoingLight+=vec3(.11,.21,.33)*strip+vec3(.14,.071,.011)*streak;","float thin=pow(max(0.,dot(normalize(wr.xz),normalize(vec2(-.37,-.92)))),115.);","float goldLine=pow(max(0.,dot(normalize(wr.xz),normalize(vec2(.26,.86)))),92.);","outgoingLight+=vec3(.61,.74,.98)*thin*.59+vec3(.79,.48,.23)*goldLine*.39*augLight.x;","diffuseColor.a=.20+.47*grazing;"].join(" ")),M(Pe,"holder",["float pat=exp(-abs(wp.y-.773)*85.);","outgoingLight+=vec3(.14,.097,.046)*augLight.x*(.12+.78*max(0.,wr.y));","outgoingLight+=vec3(.06,.13,.23)*pow(max(.0,-wr.x),4.)*(.44+grazing);","outgoingLight*=1.-.39*pat;"].join(" "));function Ee(E,ue){let le=F(E,.746,ue,null,ot);le.scale.setScalar(1.12);let be=l(7417867,{roughness:.18,emissive:2164480});M(be,"infusion",["float upper=smoothstep(.864,.872,wp.y);","outgoingLight+=vec3(.13,.041,.005)*(.7+.3*augLight.x)*exp(-abs(wp.y-.86)*45.);","outgoingLight+=upper*(vec3(.019,.032,.054)*(.71+.24*wr.x)+vec3(.29,.145,.038)*exp(-104.*pow(abs(wr.z+.45),2.))*augLight.x);"].join(" ")),m([[0,.005],[.04,.005],[.049,.116],[.047,.113],[0,.113]],be,0,0,0,le,80),m([[.041,0],[.054,.151],[.051,.15],[.039,.01]],Be,0,0,0,le);for(let ye of[.006,.021,.082,.15])u(0,ye,0,.048+ye*.044,.003,ye>.1?De:Pe,le);for(let ye=0;ye<28;ye++){let Re=ye*y/14;b([.048*T(Re),.02,.048*k(Re)],[.053*T(Re+.19),.082,.053*k(Re+.19)],.0024,Pe,le)}p([[.048,.079,0],[.087,.092,0],[.091,.033,0],[.048,.025,0]],.005,Pe,le);for(let ye=0;ye<12;ye++){let Re=ye*y/6,ze=u(.052*k(Re),.052,.052*T(Re),.012,.0017,Pe,le);ze.rotation.set(0,Re,0),ze.scale.y=1.6}_(ot,E,.749,ue,.26,.23,.98),L(le)}Ee(.28,.164);let Ze=l(7473441,{roughness:.28});M(Ze,"cherry",["float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);","outgoingLight+=vec3(.114,.004,.006)*rim*augLight.x;","outgoingLight+=vec3(.071,.109,.177)*smoothstep(.86,.99,-wr.x);"].join(" "));let Oe=l(6621469,{...Dt(r,"enamel",.06,.22),map:null});M(Oe,"berries","float pulp=texture2D(normalMap,vNormalMapUv*1.6).x-.5;outgoingLight*=.89+.44*pulp;outgoingLight+=vec3(.026,.001,.003)*max(.0,pulp);"),m([[0,.005],[.065,.005],[.068,.011],[.068,.096],[.067,.105],[0,.105]],Oe,-.058,.746,.02,ot),m([[0,0],[.069,0],[.072,.004],[.072,.108],[.061,.12],[.061,.143],[.058,.143],[.058,.121],[.068,.107],[.068,.005]],De,-.058,.746,.02,ot),u(-.058,.752,.02,.069,.003,De,ot);for(let E=0;E<8;E++)x(-.058+.042*T(E*2.39),.848,.02+.043*k(E*2.39),.014,.009,.014,Ze,ot);for(let E=0;E<3;E++)u(-.058,.874+E*.007,.02,.062,.0023,De,ot);x(-.13,1.022,-.01,.012,.026,.004,Pe,ot).rotation.z=.39,b([-.063,.87,.024],[-.131,1.023,-.01],.005,Pe,ot),m([[0,.001],[.078,.001],[.112,.013],[.111,.02],[.077,.009],[0,.008]],g,.038,.746,.256,ot),u(.038,.766,.256,.109,.002,C,ot);let Ne=l(7890986);for(let E=0;E<9;E++){let ue=.042+.068*T(E*2.39),le=.26+.052*k(E*2.39),be=x(ue,.777+E*25e-5,le,.018,.017,.018,Ze,ot),ye=be.geometry.attributes.position;for(let Re=0;Re<ye.count;Re++){let ze=ye.getY(Re);ye.setY(Re,ze-.24*Math.pow(Math.max(0,ze),16)),ye.setX(Re,ye.getX(Re)*(1+.12*ze))}be.geometry.computeVertexNormals(),be.rotation.z=.29*k(E*7),_(ot,ue,.76,le,.071,.061,.82),(E===1||E===4||E===6)&&p([[ue,.791,le],[ue+.013,.815,le+.004],[ue+.043,.832,le+.019]],.0012,Ne,ot)}L(ot);let R=[],v=a(64,64,E=>{let ue=E.createRadialGradient(32,32,1,32,32,32);ue.addColorStop(0,"white"),ue.addColorStop(1,"#fff0"),E.fillStyle=ue,E.fillRect(0,0,64,64)});for(let E=0;E<24;E++)R.push(c(new Pr(new Ys({map:v,transparent:!0,depthWrite:!1})),0,0,0,ot));let K=l(6388534,{side:St}),_e=l(13994595,{...Dt(r,"tsuchi",.61,.91),map:r.washi}),I=758,O=()=>(I=Math.imul(I,1664525)+1013904223>>>0)/4294967296,Y=a(512,512,E=>{E.fillStyle="#84934e",E.fillRect(0,0,512,512);for(let ue=0;ue<90;ue++){let le=ue*Math.PI/45;E.save(),E.translate(256,256),E.rotate(le);let be=148+14*T(8*le),ye=E.createLinearGradient(0,0,260,0);["#a7ac58","#638847","#4c6639","#62894a","#96aa55"].forEach((Re,ze)=>ye.addColorStop([0,.42,be/260,.73,1][ze],Re)),E.fillStyle=ye,E.beginPath(),E.moveTo(0,0),E.lineTo(380,-15),E.lineTo(380,15),E.fill(),E.restore()}for(let ue=0;ue<9;ue++){E.save(),E.translate(256,256),E.rotate(ue*2*y/9),E.strokeStyle="#e7e99d73",E.lineWidth=2,E.beginPath(),E.moveTo(0,0),E.lineTo(246,0),E.stroke(),E.lineWidth=.9;for(let le=40;le<225;le+=16)for(let be of[-1,1])E.beginPath(),E.moveTo(le,0),E.quadraticCurveTo(le+20,be*le*.22,le+59,be*le*.31),E.stroke();E.restore()}for(let ue=0;ue<12e3;ue++)E.fillStyle=ue%2?"#ffffdd15":"#22280618",E.fillRect(O()*512,O()*512,2,2)}),V=[11854760,14347937,9686448].map(E=>l(E,{...Dt(r,"linen",.12,.91),map:Y,side:St,emissive:2439706,emissiveMap:Y})),ee=a(96,128,(E,ue,le)=>{let be=E.createLinearGradient(0,0,0,le);for(let[ye,Re]of[[0,"#fff6ee"],[.47,"#ffe7df"],[.8,"#da9a98"],[1,"#ffb96a"]])be.addColorStop(ye,Re);E.fillStyle=be,E.fillRect(0,0,ue,le);for(let ye=0;ye<14;ye++)E.strokeStyle=ye%3?"#a3194829":"#fff6e75c",E.lineWidth=1.28,E.beginPath(),E.moveTo(48,126),E.quadraticCurveTo(32+ye*2.7,70,4+ye*7,8+14*k(ye)),E.stroke()}),oe=l(16764294,{emissive:5976086}),N=[15952754,15026775,15087180,11807557].map(E=>l(E,{map:ee,roughness:.72,emissiveMap:ee,emissive:new mt(E).multiplyScalar(.094),side:St}));for(let E of N)M(E,"geranium",["float fold=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);","float centre=smoothstep(.04,.95,vMapUv.y);","outgoingLight*=.76+.25*centre;","outgoingLight+=vec3(.109,.016,.009)*(.41+.59*centre)*(.24+.56*fold+.21*augLight.x);","outgoingLight+=vec3(.042,.013,.008)*smoothstep(.76,1.,vMapUv.y);"].join(" "));let se=761,Q=()=>(se=Math.imul(se,1664525)+1013904223>>>0)/4294967296;function ge(E,ue,le,be,ye,Re,ze,at,ke=!1){let dt=ke?16:84,st=ke?3:8,Ct=new Wt(1,1,dt,st),bt=Ct.attributes.position,yn=Ct.attributes.uv;for(let un=0;un<=st;un++)for(let _t=0;_t<=dt;_t++){let Rt=_t*2*y/dt,Ut=un/st,Et=T(Rt),Nt=k(Rt),Xt=Ut*(1+.091*T(9*Rt)+.026*k(27*Rt)+.017*T(39*Rt+ye)+.044*k(3*Rt+ye))*(1-.28*Math.pow(Math.max(0,-Et),18)),wn=un*(dt+1)+_t;bt.setXYZ(wn,Re*Xt*Et,Re*(.22*Ut-.35*Ut*Ut+.104*Xt*k(Rt*5+ye)+.078*Xt*T(9*Rt)+.039*Ut*Ut*T(17*Rt+ye)+(ke?.24*Math.abs(Nt)*Xt:0)),Re*Xt*Nt*(ke?.39:.95)),yn.setXY(wn,.5+.445*Xt*Et,.5+.445*Xt*Nt)}Ct.computeVertexNormals(),d(Ct,at,ue,le,be,E).rotation.set(O()*.34-.17,-ye,ze,"YXZ")}function me(E,ue,le,be=!1){let ye=F(E,.857,ue,"flowers");ye.scale.setScalar(le),be?Lf(s,ye):(m([[0,.01],[.092,.01],[.098,.023],[.126,.19],[.138,.19],[.138,.22],[.113,.22],[.11,.172],[0,.171]],_e,0,0,0,ye),f(0,.204,0,.117,.11,.015,J,ye),m([[0,.002],[.129,.002],[.145,.033],[.139,.038],[.127,.019],[0,.019]],_e,0,0,0,ye),u(0,.035,0,.141,.0035,_e,ye));for(let Re=0;Re<32;Re++){let ze=Re*2.4,at=Re<5?.07+O()*.108:.084+O()*.143,ke=at*T(ze),dt=at*k(ze),st=Re<5?.487+O()*.186:.32+O()*.19-(at-.14)*.76,Ct=[ke*.31,.268,dt*.31];if(b([ke*.2,be?.187:.2,dt*.2],Ct,.004,K,ye),Re<5?p([Ct,[ke*.71+.016*k(Re),st*.64+.079,dt*.77],[ke,st,dt]],.00265,K,ye):b(Ct,[ke,st,dt],.0028,K,ye),Re>=5)ge(ye,ke,st,dt,ze,.059+O()*.037,O()*1.14-.54,V[Re%3]);else{let bt=.8+.36*Q(),yn=Q()*y*2,ln=new Un().setFromEuler(new Zn(.13+.51*Q(),ze,.6*(Q()-.5),"YXZ")),un=new q(ke,st+.016,dt),_t=K,Rt=21+Math.floor(Q()*8);for(let Ut=0;Ut<Rt;Ut++){let Et=yn+Ut*2.39996+.21*Q(),Nt=.97-1.33*(Ut+.26*Q())/Rt,Xt=Math.sqrt(1-Nt*Nt),wn=new q(T(Et)*Xt,Nt,k(Et)*Xt).applyQuaternion(ln),bh=new q(-k(Et),0,T(Et)).applyQuaternion(ln),pd=new q().crossVectors(wn,bh),Nl=un.clone().addScaledVector(wn,(.041+Q()*.016)*bt),[wh,Th,Ah]=Nl.toArray(),Eh=Nl.clone().addScaledVector(wn,-.007),md=Ut>Rt*.68&&Q()<.5;b([ke,st,dt],Eh.toArray(),83e-5,K,ye);let Ul=d(new li(.0036,7,5),_t,...Eh.toArray(),ye);Ul.scale.y=1.69,Ul.quaternion.setFromUnitVectors(new q(0,1,0),wn);let Ch=N[Q()*4|0];if(md){let Ui=d(new li(.0046,8,6),Ch,wh,Th,Ah,ye);Ui.scale.y=1.73,Ui.quaternion.copy(Ul.quaternion);continue}let gd=bt*(.89+.41*Q()),xd=Q()*y*2;for(let Ui=0;Ui<5;Ui++){let Rh=Ui*y*.4+xd+.18*Q(),Ph=bh.clone().multiplyScalar(T(Rh)).addScaledVector(pd,k(Rh)),Fl=d(new Wt(1,1,6,6),Ch,wh,Th,Ah,ye),po=Fl.geometry.attributes.position,Ol=(Ui<2?.02:.016)*gd*(.9+.2*Q()),vd=.35+.61*Q();for(let cr=0;cr<po.count;cr++){let Fi=po.getX(cr)*2,Qi=po.getY(cr)+.5,_d=Ol*(.053+.486*Math.pow(Math.max(0,k(y*Qi*.844)),.78))*Fi,Bl=Ol*Qi*(1-.225*Fi*Fi-.039*T(6*Fi+.81*Ui));po.setXYZ(cr,_d,Bl,vd*Bl-.34*Bl*Qi+Ol*(.15*Fi*Fi*Qi+.058*k(Fi*5+Ut)*Qi*Qi+.138*Fi*Qi))}Fl.geometry.computeVertexNormals(),Fl.quaternion.setFromRotationMatrix(new Tt().makeBasis(new q().crossVectors(Ph,wn),Ph,wn))}d(new rs(.0019,0),oe,...Nl.clone().addScaledVector(wn,.0027).toArray(),ye)}}}L(ye),_(te,E,.857,ue,.41,.38,.9)}me(-1.688,1.98,.82,!0),me(-1.688,1.1,1.035),me(-.155,.084,.74);for(let E=0;E<3;E++){let ue=[-1.688,-1.688,-.155][E],le=[1.98,1.1,.084][E];_(te,ue,.858,le,.34,.33,.89)}let ve=F(-.532,0,4.14,"book");for(let E of[.13,.51,.89])P(0,E,0,2.4,.046,.414,J,ve);for(let E of[-1.17,0,1.17])P(E,.44,0,.051,.876,.405,J,ve);let Ae=[9717043,4218454,12490322,5521752,3757429].map(E=>l(E,Dt(r,"linen",.16,.83)));for(let E=0;E<30;E++){let ue=.16+o()*.15;h(-1.085+E*.036,.536+ue/2,0,.033,ue,.202,Ae[(E*7+E%3)%5],.004,ve);for(let le of[.557,.568,.536+ue-.036])h(-1.085+E*.036,le,-.102,.031,.003,.002,C,0,ve)}for(let E=0;E<3;E++)P(.47,.95+.038*E,0,.31,.033,.23,D,ve);for(let E=0;E<6;E++)f(-.76+E*.31,.255,0,.088,.085,.194,Ze,ve),f(-.76+E*.31,.36,0,.088,.088,.023,C,ve);for(let E=0;E<6;E++)x(-.9+o()*.48,.983,o()*.14,.072,.077,.072,K,ve);let He=a(360,440,(E,ue,le)=>{E.fillStyle="#ded1ad",E.fillRect(0,0,ue,le),E.fillStyle="#657678",E.fillRect(21,24,318,247),E.fillStyle="#ebb575",E.beginPath(),E.arc(240,102,42,0,y*2),E.fill();for(let be=0;be<3;be++){E.fillStyle=["#7b9076","#475e52","#29373a"][be],E.beginPath(),E.moveTo(21,271);for(let ye=21;ye<340;ye++)E.lineTo(ye,168+be*35+k(ye*.024+be*1.6)*21-o()*12);E.lineTo(339,271),E.fill()}E.font="bold 30px serif",E.fillStyle="#993f2e",E.fillText("\u0410 \u0412 \u0413 \u0423 \u0421 \u0422",82,317),E.font="17px serif";for(let be=0;be<5;be++)for(let ye=0;ye<7&&be*7+ye<31;ye++)E.fillText(1+be*7+ye,36+ye*44,344+21*be)});h(-.48,1.57,.225,.79,.96,.034,J,.007,ve),h(-.48,1.57,.202,.73,.9,.011,l(16777215,{map:He,roughnessMap:r.washi_r,roughness:.72}),0,ve),L(ve);let ae=F(1.95,.89,2.07,"music");ae.rotation.y=-y/2,P(0,-.045,0,.84,.063,.425,D,ae);for(let E of[-1,1])P(E*.345,-.458,0,.056,.865,.36,J,ae);P(0,.175,0,.57,.35,.224,D,ae,.026),h(0,.17,.114,.497,.267,.015,w,.009,ae);let Ce=a(1024,520,(E,ue,le)=>{E.fillStyle="#37241b",E.fillRect(0,0,ue,le);for(let be=0;be<360;be+=6)for(let ye=0;ye<ue;ye+=5)E.fillStyle=(ye/5+be/6)%2?"#c29860":"#8d6849",E.fillRect(ye,be,3,5);E.fillStyle="#201e19",E.fillRect(0,360,ue,160),E.fillStyle="#ffdc94";for(let be=0;be<80;be++)E.fillRect(260+6.4*be,410,2,be%5?10:21);E.font="18px serif",E.fillText("  55      65      75      85      95      110      130      160  ",267,458),E.font="italic 29px serif",E.fillText("\u041B\u0438\u0440\u0430",465,397),E.fillStyle="#f25031",E.fillRect(564,401,4,70)}),Ve=l(16772548,{map:Ce,roughness:.65,emissiveMap:Ce,emissive:16756310});h(0,.17,.126,.494,.264,.006,Ve,0,ae);for(let E of[.037,.119,.306])h(0,E,.131,.5,.005,.006,C,0,ae);for(let E of[-.25,.25])h(E,.17,.131,.005,.27,.005,C,0,ae);for(let E of[-1,1])f(E*.181,.081,.146,.034,.038,.033,S,ae).rotation.x=y/2,u(E*.181,.081,.163,.025,.002,C,ae).rotation.x=0,h(E*.181,.099,.164,.003,.014,.002,w,0,ae);let Ie=Df(a);for(let E of[re,$])Ie(E,"paint");for(let E of[J,D])Ie(E,"wood");for(let E of[Pe,C])Ie(E,"metal");Ie(_e,"clay"),Ie(xe,"cloth"),Ie(z,"floor"),Nf(s,ot,ae,ve),L(ae);let $e=Xf(r);e.add($e.group);let nt=F(1.45,-.18,-4.94,"gardenLamp");nt.rotation.y=-.17,nt.scale.setScalar(.87);let vt=l(9018515,{...Dt(r,"brass",.21,.68),metalness:.27,emissive:596003}),Mt=l(4677990,{...Dt(r,"tsuchi",.47,.76),map:r.enamel,emissive:398878}),ft=l(4614535,{transparent:!0,opacity:.105,roughness:.32,roughnessMap:he.tin,depthWrite:!1,emissive:1323594,side:St});M(ft,"glasshouse",["float strip=exp(-(wr.y-.23)*(wr.y-.23)*25.);","float moon=length(wr-normalize(vec3(-.18,.106,-1.)));","outgoingLight+=augLight.y*(vec3(.106,.285,.48)*strip+vec3(.14,.43,.69)*grazing+vec3(.81,1.26,1.85)*exp(-moon*moon*26.));"].join(" ")),he.weather(vt,.86),he.weather(Mt,.72),he.weather(ft,.53);let gt=vt;for(let E of[-1,1]){h(.58*E,.12,0,.4,.233,2.68,J,.004,nt);for(let ue=0;ue<6;ue++){let le=ue*.43-1.11,be=.56*E,ye=.74+O()*.65;b([be,.22,le],[be+.035,ye,le],.007,K,nt),b([be+.035,ye,le],[be,1.49,le],.0025,vt,nt);for(let Re=0;Re<15;Re++){let ze=Re*2.39,at=.26+(ye-.26)*Re/15;ge(nt,be+.12*T(ze),at,le+.12*k(ze),ze,.153,.28-O()*.85,V[Re%3],!0),Re%4===0&&x(be+.076*T(ze),at-.026,le+.076*k(ze),.045,.041,.045,Re===8?N[1]:K,nt)}}}h(0,1.34,1.375,1.66,.044,.039,vt,0,nt);for(let E of[-1,1]){b([.38*E,1.34,1.38],[.81*E,.82,1.38],.013,Mt,nt);for(let ue of[.06,.76])h(.59*E,ue,1.379,.44,.029,.036,vt,0,nt)}h(0,.064,1.38,.75,.03,.046,vt,0,nt),x(.32,.68,1.428,.042,.037,.036,C,nt);let At=F(-.42,-.18,-2.36);m([[.297,0],[.315,.849],[.302,.856],[.296,.71]],Mt,0,0,0,At);for(let E of[.05,.31,.58,.856])u(0,E,0,.298+.02*E,.012,vt,At);let Ot=new Gt({uniforms:{clock:{value:0},wet:{value:0}},vertexShader:`varying vec3 P;varying vec2 q;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;q=uv-.5;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`varying vec3 P;varying vec2 q;uniform float clock,wet;
 void main(){
 vec2 slope=.009*vec2(sin(P.x*42.+clock*1.6+sin(P.z*19.)),cos(P.z*53.-clock+sin(P.x*24.)));
 for(int i=0;i<6;i++){float k=float(i);float t=fract(clock*.69+k*.17);vec2 d=q-.32*vec2(cos(k*7.42),sin(3.2*k));float r=length(d)-t*.41;
 slope+=d/(.01+length(d))*sin(r*134.)*exp(-abs(r)*31.)*.064*wet*(1.-t)*smoothstep(0.,.09,t);}
 vec3 R=reflect(normalize(P-cameraPosition),normalize(vec3(slope.x,1.,slope.y)));
 float edge=smoothstep(.42,.5,length(q));float tree=smoothstep(.18,.31,R.y+.04*sin(R.x*36.)+.03*cos(R.z*71.));
 vec3 c=mix(vec3(.002,.013,.024),vec3(.034,.12,.258),tree);
 c+=vec3(1.,.51,.12)*exp(-160.*pow(length(R-normalize(vec3(-1.06,1.63,-3.62)-P)),2.));
 gl_FragColor=vec4(c*(1.-.77*edge),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});d(new Ur(.301,80),Ot,0,.797,0,At).rotation.x=-y/2;for(let E=0;E<=5;E++){let ue=E*.55-1.375;for(let le of[-1,1])h(.81*le,.666,ue,.036,1.34,.039,gt,0,nt),b([.81*le,1.33,ue],[0,1.9,ue],.024,gt,nt),(E===0||E===5)&&(h(.38*le,.667,ue,.028,1.34,.039,gt,0,nt),h(le*.405,.655,ue,.81,1.31,.008,ft,0,nt).castShadow=!1)}for(let E of[-1,1]){for(let ue of[.04,.81,1.33])h(.81*E,ue,0,.035,.038,2.8,gt,0,nt);h(.81*E,.67,0,.012,1.33,2.75,ft,0,nt).castShadow=!1,h(.405*E,1.615,0,.993,.011,2.75,ft,0,nt).rotation.z=-E*.613}h(0,1.904,0,.05,.045,2.83,gt,0,nt),L(nt);let Lt=l(11710384,Dt(r,"andesite",.44,.62));he.weather(Lt,.9);for(let E=0;E<9;E++){let ue=E/8,le=.57+.81*ue+.22*k(4.5*ue),be=-1.24-.29*E,ye=f(le,-.157,be,.296+O()*.053,.32,.052,Lt,te);ye.scale.z=.53,ye.rotation.y=.18*O()}let Vt=l(16768668,{emissive:16752439,emissiveIntensity:2});f(-1.06,.73,-3.62,.023,.04,1.82,w,te),x(-1.06,1.63,-3.62,.083,.108,.083,Vt,te),f(-1.06,1.75,-3.62,.026,.148,.087,w,te);let an=X(7692361,"kuri",.95);Of(s,an,j,W);let Sn=await new qi().loadAsync(n("room/hall.webp"));Sn.colorSpace=Jt;let Ht=await new qi().loadAsync(n("room/bounce.webp"));Ht.colorSpace=Jt,Ht.generateMipmaps=!1,Ht.minFilter=tn;let Ni={value:new q},ei={value:1};function Hn(E,ue){let le=E.onBeforeCompile,be=E.customProgramCacheKey();E.customProgramCacheKey=()=>be+"-bake"+ue,E.onBeforeCompile=function(ye,Re){le.call(this,ye,Re),ye.uniforms.hallMap={value:Sn},ye.uniforms.envelope={value:Ht},ye.uniforms.bounceMix=ei,ye.uniforms.indirectScale=Ni,ye.fragmentShader=`uniform sampler2D envelope,hallMap;uniform vec3 indirectScale;uniform float bounceMix;
`+ye.fragmentShader.replace("#include <opaque_fragment>",["{vec3 P=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);","vec3 N=inverseTransformDirection(normal,viewMatrix);","vec3 w=vec3((P.x+1.85)/4.03,P.y/2.508,P.z/4.42);","vec2 tc=w.xz, tile=vec2(0.);","float d=min(w.x,1.-w.x);","if(P.y>2.495){tile.x=1.;}","else if(P.y>.033 && d<min(w.z,1.-w.z)){tc=w.zy;tile=w.x<.5?vec2(2.,0.):vec2(0.,1.);}","else if(P.y>.033){tc=w.xy;tile=vec2(w.z<.5?1.:2.,1.);}","vec3 flux=texture2D(envelope,(tile*192.+4.+184.*clamp(tc,0.,1.))/vec2(576.,384.)).rgb;","flux*=flux*vec3(.17,.29,.34);","float frame=smoothstep(.78,.97,P.y)*(1.-smoothstep(2.12,2.29,P.y))*step(P.y,2.4)*step(.1,P.y);","float radius=length((P.xz-vec2(-.76,1.46))*vec2(.82,1.08));","float ht=P.y-.745;","float turn=dot(normalize(vec3(-.76,.745,1.46)-P),N);","float table=exp(-1.35*radius*radius-.53*ht*ht)*smoothstep(-.16,.22,ht)*(.36+.64*max(0.,turn));",ue==="surface"?"flux.r=mix(flux.r,.113*table,frame);flux.b=min(flux.b,.175);flux.g=min(flux.g,.14);":"flux=vec3(.225*table,.031*exp(-1.6*length(P.xz-vec2(.66,0.))),.026);","vec3 albedo=mix(diffuseColor.rgb,sqrt(max(diffuseColor.rgb,vec3(0.))),.29);","vec3 delta=albedo*(vec3(1.,.439,.137)*flux.r*indirectScale.x+vec3(.22,.53,1.)*flux.g*indirectScale.y+vec3(.18,.37,.86)*flux.b*indirectScale.z);","float spill=texture2D(hallMap,(tile*192.+4.+184.*clamp(tc,0.,1.))/vec2(576.,384.)).r;","delta+=albedo*vec3(.108,.045,.013)*spill*spill*(1.-smoothstep(4.1,4.35,P.z)*step(.1,P.y));","float region=smoothstep(-.14,.02,P.z)*(1.-smoothstep(4.4,4.52,P.z))*smoothstep(-1.94,-1.81,P.x)*(1.-smoothstep(2.17,2.24,P.x));","outgoingLight+=delta*region*bounceMix;","}","#include <opaque_fragment>"].join(`
`))}}for(let E of[z,re,$])Hn(E,"surface");for(let E of[D,J,_e,...V,Pe,g,C])Hn(E,"props");L(te),L(fe);let In=Hf(r);In.group.position.set(.673,.043,.144),In.group.scale.setScalar(1.35),e.add(In.group),B.set(In.group,"cat"),_(e,.688,.047,.155,.843,.45,.97),_(e,.8,.006,.22,1.17,.77,.83);function bn(E,ue,le,be,ye,Re){return c(new Ai(E,ue,le,2),be,ye,Re)}e.add(new kr(9288447,7557729,.58));let kt=bn(16756072,2.4,5,-.54,1.327,1.37),_s=bn(7065343,1.88,4,.71,1.18,-.63);kt.castShadow=!0,kt.shadow.mapSize.set(768,768),kt.shadow.radius=3.6,kt.shadow.camera.near=.04,kt.shadow.bias=-6e-4,kt.shadow.normalBias=.009;let Ln=c(new Hr(8899071,1.91),-.69,4.1,-7);Ln.castShadow=!0,Object.assign(Ln.shadow.camera,{left:-6.6,right:6.6,bottom:-4,top:6.2,near:.1,far:16}),Ln.shadow.camera.updateProjectionMatrix(),Ln.shadow.mapSize.set(1536,1536),Ln.shadow.normalBias=.004,Ln.shadow.bias=-23e-5,bn(10013439,1.63,4,1.84,1.9,-3.35),bn(16753735,1.17,3,-1.06,1.55,-3.62),bn(10668287,.98,4.2,-2.13,2.25,1.37);let ji=bn(16766619,.5,3.8,-.4,1.67,3.28),fo=bn(16750936,.5,4,-.52,1.78,1.74),A=Uf(i,e,t,H,$e.group,In.group),Se=Yf(i,e,t,o,G,null),de=new Wr,pe=[];e.traverse(E=>{E.isMesh&&!E.material.transparent&&!$e.group.getObjectById(E.id)&&!In.group.getObjectById(E.id)&&pe.push(E)}),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let We=0,Qe=0,Ge=1,qe=0,et=0;return{pick(E,ue,le){de.setFromCamera(new Ye(E*2-1,1-ue*2),t);let be=de.intersectObjects(pe,!1)[0],ye=2*Math.tan(t.fov*y/360)/Math.max(1,i.domElement.clientHeight);if(In.touch(de.ray,ye*(le?1:.35),be?.distance??1/0))return{key:"cat"};for(let Re=be?.object;Re;Re=Re.parent)if(B.has(Re))return{key:B.get(Re)}},pet(){Qe=1},draw(E,ue){ue.still||(We+=E),Ve.emissiveIntensity=ue.music?.93:.128,Ot.uniforms.clock.value=We,Ot.uniforms.wet.value=qe,Ge+=(+ue.lamp-Ge)*(1-Math.exp(-3.2*E)),qe+=(ue.rain/3-qe)*(1-Math.exp(-1.6*E)),W.value=qe,j.value=We;let le=et;et+=(+ue.tv-et)*(1-Math.exp(-3.3*E)),fe.rotation.y=-1.52*(1-et),Math.abs(et-le)>5e-4&&(i.shadowMap.needsUpdate=!0),ei.value+=((ue.bake===!1?0:1)-ei.value)*(ue.still?1:1-Math.exp(-E*9)),Ni.value.set(Ge*1.72,(1-et*.84)*(1-qe*.48)*.44,(1-qe*.44)*.102),ji.intensity=.82*Ge,kt.intensity=1.46*Ge,fo.intensity=(.56-.155*ei.value)*Ge,rt.material.emissiveIntensity=Ge*2.35,Ue.emissiveIntensity=Ge*.14,Fe.emissiveIntensity=Ge*.36,_s.intensity=(1-.64*et)*(1.21-.48*qe),Ln.intensity=1.96-.82*qe,s.illumination.set(Ge,1-qe*.38),R.forEach((be,ye)=>{let Re=(We*.34+ye/24)%1;be.position.set(.28+Re*.043*k(6*Re+We*1.54),.88+.34*Re,.157+.034*Re*T(We+3*Re)),be.scale.setScalar(.041+Re*.13),be.material.opacity=.013*k(Re*y)}),$e.update(We,E,qe,ue.still),In.update(We,E,Qe,ue.sleep,ue.still),Qe=Math.max(0,Qe-E*.25),A.sync(ue,Ge,et),Se(We,Ge,qe,Qe,ue.fx,!1)}}}function Jf(i,e,t){let n,s,r,o,a,l=0,c=0,h,d=!1,f,u=new Map,x=new Map,b=new Map;function p(T,B=0){let F=n.createGain();return F.gain.value=B,F.connect(T),F}function m(T,B,F=.14){let X=n.currentTime,D=T.gain;if(D.cancelAndHoldAtTime)D.cancelAndHoldAtTime(X);else{let J=D.value;D.cancelScheduledValues(X),D.setValueAtTime(J,X)}D.linearRampToValueAtTime(B,X+F)}function _(T,B){if(l=T,c=B,!s)return;let F=s.gain,X=n.currentTime,D=(T-Date.now())/1e3;if(F.cancelAndHoldAtTime)F.cancelAndHoldAtTime(X);else{let $=F.value;F.cancelScheduledValues(X),F.setValueAtTime($,X)}if(!T){F.linearRampToValueAtTime(1,X+1.6);return}if(D<=0){F.setValueAtTime(0,X);return}let J=Math.min(1.25,D*.05),re=Math.max(0,D-B/1e3);F.linearRampToValueAtTime(Math.min(1,(D-J)*1e3/B),X+J),re>J&&F.setValueAtTime(1,X+re),F.linearRampToValueAtTime(0,X+D)}function L(){if(!n){n=new AudioContext({latencyHint:"playback",sampleRate:32e3});let T=n.createDynamicsCompressor();T.threshold.value=-12,T.knee.value=6,T.ratio.value=5,T.attack.value=.012,T.release.value=.64,T.connect(n.destination),s=p(T,1),r=p(s),o=p(s);let B=n.createBiquadFilter();B.type="lowpass",B.frequency.value=2650,B.Q.value=-.1,B.connect(r),a=p(B);let F=n.createBuffer(1,n.sampleRate*3,n.sampleRate),X=F.getChannelData(0);for(let J=0;J<X.length;J++)X[J]=Math.random()-.5;let D=n.createBufferSource();D.buffer=F,D.loop=!0,D.connect(a),D.start(),_(l,c)}n.state!=="running"&&n.resume().catch(()=>t("device"))}async function S(T,B,F){let X=T==="purr"?.65:1.75,D=u.get(T);if(D&&B){D.level=B,D.gain&&m(D.gain,B,.75);return}if(!B){if(!D)return;if(u.delete(T),D.node){let re=n.currentTime;b.set(T,(re-D.began)%D.node.buffer.duration),m(D.gain,0,X),D.node.stop(re+X+.01),D.node.onended=()=>{D.node.disconnect(),D.gain.disconnect()}}return}let J={level:B};u.set(T,J);try{if(!x.has(T)){let P=fetch(i("room/"+T+".mp3")).then(G=>G.arrayBuffer()).then(G=>n.decodeAudioData(G));x.set(T,P)}let re=await x.get(T);if(T!=="music"&&!re.faded){let P=Math.floor(re.sampleRate*.012);for(let G=0;G<re.numberOfChannels;G++){let W=re.getChannelData(G);for(let j=0;j<P;j++){let H=.5-.5*Math.cos(Math.PI*j/P);W[j]*=H,W[W.length-j-1]*=H}}re.faded=!0}if(u.get(T)!==J)return;let $=n.createBufferSource();$.buffer=re,$.loop=!0,J.gain=p(F),$.connect(J.gain),J.node=$;let z=b.get(T)||0;J.began=n.currentTime-z,$.start(0,z),m(J.gain,J.level,X)}catch{x.delete(T),u.get(T)===J&&(u.delete(T),t(T))}}function C(){n&&(m(r,e.sound?e.ambience*.007:0,.32),m(o,e.music?e.volume*.0075:0,.55))}function w(){if(n){C(),clearTimeout(f),!e.sound&&!e.music&&(f=setTimeout(()=>{!e.sound&&!e.music&&n.state==="running"&&n.suspend().catch(()=>{})},2150)),S("music",e.music?1:0,o),S("night1",e.sound?e.rain?.13:.32:0,r),S("purr",e.sound&&d?.96:0,r);for(let T=1;T<=3;T++)S("rain"+T,e.sound&&T===e.rain?[0,.86,1.51,1.22][T]:0,r);S("frogs",e.sound?e.tv?.063:.21:0,r)}}function g(T,B,F,X){if(!n||!e.sound)return;let D=p(r),J=n.createOscillator(),re=n.currentTime;J.frequency.setValueAtTime(T,re),J.frequency.exponentialRampToValueAtTime(B,re+F),D.gain.setValueAtTime(1e-5,re),D.gain.linearRampToValueAtTime(X,re+.011),D.gain.exponentialRampToValueAtTime(1e-5,re+F),J.connect(D),J.start(),J.stop(re+F+.01),J.onended=()=>{D.disconnect(),J.disconnect()}}let y=-10;async function k(){if(!(!e.sound||n.currentTime-y<.83)){y=n.currentTime;try{x.has("chime")||x.set("chime",fetch(i("room/chime.mp3")).then(X=>X.arrayBuffer()).then(X=>n.decodeAudioData(X)));let T=await x.get("chime");if(!e.sound)return;let B=n.createBufferSource(),F=p(r,.24);B.buffer=T,B.connect(F),B.onended=()=>{B.disconnect(),F.disconnect()},B.start()}catch{x.delete("chime"),g(1216,1215,.76,.024)}}}return{init:L,sync:w,levels:C,schedule:_,chime:k,pet(){e.sound&&(d||(d=!0,w()),clearTimeout(h),h=setTimeout(()=>{d=!1,w()},4300))},plop(){g(309,805,.28,.046),g(215,370,.25,.034)},click(){g(845,477,.038,.019),g(285,115,.084,.043)},finish(){clearTimeout(h),d=!1,l=0,c=0,n&&(s.gain.cancelScheduledValues(n.currentTime),s.gain.setValueAtTime(0,n.currentTime),w(),b.clear())},wake(){_(l,c)}}}var tt=i=>document.querySelector(i),Rn=i=>Array.from(document.querySelectorAll(i)),El=window.localAsset||(i=>i),Vn=tt("#world"),Cl=ms.clamp,bl=matchMedia("(pointer:coarse)"),fh=matchMedia("(prefers-reduced-motion: reduce)"),or={};try{or=JSON.parse(localStorage.getItem("august01"))||{}}catch{}var it={brightness:92,ambience:39,volume:44,still:fh.matches,savePower:!1,keepPanel:!1,fx:1},td=Object.keys(it);for(let i of td)typeof or[i]==typeof it[i]&&(i==="fx"&&![0,.57,1].includes(or[i])||(it[i]=typeof or[i]=="number"?Cl(or[i],i==="brightness"?10:0,100):or[i]));Object.assign(it,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function gh(){try{localStorage.setItem("august01",JSON.stringify(Object.fromEntries(td.map(i=>[i,it[i]]))))}catch{}}function ro(i,e){i.querySelector("svg")||i.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),i.querySelector("use").setAttribute("href","#i-"+e)}Rn("[data-i]").forEach(i=>ro(i,i.dataset.i));var Li=document.body,ho=document.createElement("div");ho.id="dimmer";Li.appendChild(ho);bl.matches&&(tt("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0430\u0431\u0430\u0436\u0443\u0440\u0430, \u043A\u043E\u0442\u0430 \u0438\u043B\u0438 \u0441\u0442\u043E\u043B\u0430.");var Kf,Mn=!1,wl=!1,$f,dh=!1,xh=!1,Gn=null,$i=new Set,Ml=-50,Di=()=>tt("dialog[open]");function Ki(i,e=2500){clearTimeout($f);let t=tt("#notice");t.textContent=i,t.style.opacity=1,$f=setTimeout(()=>{t.style.opacity=0},e)}function mi(i=6800){clearTimeout(Kf),Li.classList.remove("idle"),!it.keepPanel&&(Kf=setTimeout(()=>{!Di()&&!Gn&&!tt("button:focus-visible")&&!Mn&&(Li.classList.add("idle"),tt("#tip").hidden=!0)},i))}function Rl(i){if(i==="gallery")for(let e of document.querySelectorAll(".views img[data-src]"))e.src=e.dataset.src,delete e.dataset.src;Mn||Di()||(Gn=null,$i.clear(),tt("#tip").hidden=!0,tt("#"+i).showModal(),mi())}Rn("dialog").forEach(i=>{i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&i.close()}),i.addEventListener("close",()=>{mi(),i.id==="air"&&clearInterval(rd)})});tt("#adjust").onclick=()=>Rl("mix");tt("#views").onclick=()=>Rl("gallery");tt("#full").hidden=!document.fullscreenEnabled;tt("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ki("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;ro(tt("#full"),i?"small":"full"),tt("#full").ariaLabel=i?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});var Sl=document.getElementById("bake-test");it.bake=!0;Sl.onclick=()=>{it.bake=!it.bake,Sl.setAttribute("aria-pressed",String(it.bake)),Sl.textContent=it.bake?"B \xB7 \u041E\u0442\u0440\u0430\u0436\u0451\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442":"A \xB7 \u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0441\u0432\u0435\u0442",Pn(),mi()};window.addEventListener("keydown",i=>{i.code==="KeyG"&&!i.repeat&&!i.altKey&&!i.ctrlKey&&!i.metaKey&&!Di()&&!Mn&&Sl.click()});var Qn=Jf(El,it,i=>{(i==="music"||i==="device")&&(it.music=!1),i!=="music"&&(it.sound=!1),Pl(),Qn.sync(),Ki("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),nd=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function Pl(){for(let i of["lamp","tv","rain","sound","music"])tt("#"+i).setAttribute("aria-pressed",!!it[i]);tt("#rain").dataset.level=it.rain,tt("#rain").ariaLabel=nd[it.rain],ro(tt("#sound"),it.sound?"audio":"quiet");for(let i of Rn("[data-bus]")){let e=i.dataset.bus;ro(i,e==="music"?it.music?"stop":"play":it.sound?"audio":"quiet"),i.setAttribute("aria-pressed",it[e])}tt("#sound").ariaLabel=it.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",tt("#record").textContent=it.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",ro(tt(".disc"),it.music?"stop":"play"),tt("#music").ariaLabel="\u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u043A\u0430\u0442\u0430 \xB7 "+(it.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function vh(i){if(!Mn){if(i==="rain"?(it.rain=(it.rain+1)%4,Ki(nd[it.rain])):it[i]=!it[i],i==="music"||i==="sound"){if(it[i])try{Qn.init()}catch{it[i]=!1,Ki("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}i==="sound"&&Ki(it.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(i==="lamp"||i==="tv")&&Qn.click(),Pl(),Qn.sync(),Pn()}}for(let i of["lamp","tv","sound","rain","music"])tt("#"+i).onclick=()=>vh(i);Rn("[data-bus]").forEach(i=>i.onclick=()=>vh(i.dataset.bus));Pl();function uo(){tt("#shade").style.opacity=1-it.brightness/100,Li.style.setProperty("--ui-bright",Math.min(1,.54+it.brightness/174)),Li.classList.toggle("still",it.still),tt("#keepPanel").checked=it.keepPanel,tt("#still").checked=it.still,tt("#savePower").checked=it.savePower;for(let i of Rn("[data-fx]"))i.setAttribute("aria-pressed",Number(i.dataset.fx)===it.fx)}for(let i of Rn(".levels input")){i.value=it[i.id];let e=i.nextElementSibling;e.value=i.value+"%",i.oninput=()=>{it[i.id]=+i.value,e.value=i.value+"%",uo(),Qn.levels(),gh()}}for(let i of Rn("[data-fx]"))i.onclick=()=>{it.fx=Number(i.dataset.fx),uo(),gh(),Pn()};for(let i of["still","savePower","keepPanel"])tt("#"+i).onchange=e=>{it[i]=e.target.checked,uo(),gh(),mi(),i==="savePower"&&yh(),Pn()};fh.addEventListener("change",()=>{it.still=fh.matches,uo(),Pn()});uo();var Ii=0,lo=0,id=0,sd=0,rd=0;function od(){Di()?.close(),Mn=!0,$i.clear(),Gn=null,tt("#tip").hidden=!0,tt("#wake").hidden=!1,tt("#wake").focus({preventScroll:!0}),tt("#stage").inert=!0,Rn(".chrome").forEach(i=>i.inert=!0),Sh()}function ad(){Mn&&(Mn=!1,tt("#wake").hidden=!0,tt("#stage").inert=!1,Rn(".chrome").forEach(i=>i.inert=!1),wl&&(wl=!1,Qn.wake(),it.sleep=0,ho.style.opacity=0),mi(),Pn())}tt("#dark").onclick=od;tt("#wake").onclick=ad;function lr(){let i=Ii-Date.now(),e=Ii>0;if(e&&i<=0){ld();return}let t=Math.max(0,Math.ceil(i/1e3)),n=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");tt("#timer span").textContent=e?n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",tt("#timer").ariaLabel=e?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",tt("#timer").classList.toggle("selected",e),tt("#timeinfo").textContent=e?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",tt("#cancel").hidden=!e,tt("#choose button").textContent=e?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",it.sleep=e?Cl(1-i/lo,0,1):0,wl||(ho.style.opacity=it.sleep),Di()&&(Di().style.opacity=1-it.sleep*.78)}function _h(){clearTimeout(id),clearInterval(sd),Ii=lo=0;for(let i of Rn("dialog"))i.style.opacity=""}function ld(){Ii&&(_h(),wl=!0,it.music=it.sound=!1,Qn.finish(),Pl(),ho.style.opacity=1,od(),lr())}function cd(i){_h();let e=Math.round(i*6e4);Ii=Date.now()+e,lo=Math.min(6e4,e*.65),Qn.schedule(Ii,lo),id=setTimeout(ld,e),sd=setInterval(lr,500),lr(),tt("#timing").close(),Ki("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+i+" \u043C\u0438\u043D")}tt("#timer").onclick=()=>{lr(),Rl("timing")};for(let i of Rn("#minutes button"))i.ariaLabel=i.textContent+" \u043C\u0438\u043D\u0443\u0442",i.onclick=()=>{tt("#amount").value=i.textContent,cd(+i.textContent)};tt("#choose").onsubmit=i=>{i.preventDefault(),cd(+tt("#amount").value)};tt("#cancel").onclick=()=>{_h(),lr(),Qn.schedule(0,0),tt("#timing").close(),Ki("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};tt("#breath").onclick=()=>{Rl("air");let i=performance.now(),e="",t=()=>{let n=(performance.now()-i)/1e3%10,s=n<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";s!==e&&(e=s,tt("#phase").textContent=s);let r=n<4?n/4:(10-n)/6;tt("#halo").style.transform="scale("+(it.still?.82:.61+.37*(.5-.5*Math.cos(r*Math.PI)))+")"};t(),rd=setInterval(t,50)};var oo,pi,jf,jn,vs=0,ar=0,hd=0,Ji=0,Pi=0,Il=0,ph=44,Qf,co=1;function fx(i){let[e,t,n,s,r,o,a]=sr[i];return co<1&&([t,n,s,r,o,a]=uh[i]),[t,n,s,r,o,a]}var Ll=!0;function Tl(i){vs=i,Ll=!0,[ar,hd,Ji,Pi,Il,ph]=fx(i);for(let[e,t]of Rn(".views button").entries())t.setAttribute("aria-current",+t.dataset.view===i);jn&&(jn.fov=ud(),jn.updateProjectionMatrix()),Pn()}function ud(){if(co<1)return ph;let i=Math.max(1,Math.min(1.33,1.67/co));return ms.radToDeg(2*Math.atan(Math.tan(ms.degToRad(ph/2))*i))}function xs(i){if(pi){if($i.clear(),Gn=null,tt("#tip").hidden=!0,Di()?.close(),clearTimeout(Qf),it.still){Tl(i),tt("#curtain").style.opacity=0;return}tt("#curtain").style.opacity=1,Qf=setTimeout(()=>{Tl(i),requestAnimationFrame(()=>requestAnimationFrame(()=>tt("#curtain").style.opacity=0))},395)}}for(let[i,[e]]of sr.entries()){let t=document.createElement("button"),n=new Image;n.alt="",n.decoding="async",n.dataset.src=El("room/v"+i+".jpg"),t.append(n,e),t.title=e+" \xB7 "+(i<10?(i+1)%10:["P","I","U","Y","K","H","J","N","L"][i-10]),t.dataset.view=i,t.onclick=()=>xs(i),tt(".views").append(t)}var dx=Rn(".views button");tt(".views").replaceChildren(...[0,16,17,18,14,12,1,2,3,4,5,6,7,8,9,10,11,13,15].map(i=>dx[i]));function yh(){if(co=innerWidth/innerHeight,!oo||!jn)return;Ll&&Tl(vs),jn.aspect=co,jn.fov=ud(),jn.updateProjectionMatrix();let i=it.savePower?89e4:bl.matches?13e5:31e5,e=Math.min(it.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(i/(innerWidth*innerHeight)));oo.setPixelRatio(e),oo.setSize(innerWidth,innerHeight,!1),Pn()}addEventListener("resize",yh);function fd(i,e){Ll=!1;let t=ar-Math.sin(Pi)*i+Math.cos(Pi)*e,n=Ji-Math.cos(Pi)*i-Math.sin(Pi)*e;if(vs===16||vs===18){Math.hypot(t-sr[vs][1],n-sr[vs][3])<.43&&(ar=t,Ji=n);return}let s=(r,o)=>r>-1.64&&r<1.98&&o<4.2&&!(o>3.74&&r<.79)&&o>-.88&&(o>.35||r>.22&&r<1.06&&!it.tv)&&!(r<.21&&o>.68&&o<2.6);s(t,Ji)&&(ar=t),(s(ar,n)||Ji<=-.88&&n>Ji)&&(Ji=n)}function Al(i){return pi?.pick(i.clientX/innerWidth,i.clientY/innerHeight,i.pointerType==="touch"||i.pointerType==="pen")}var px={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0410\u0431\u0430\u0436\u0443\u0440",tea:"\u041A \u0447\u0430\u044E",tv:"\u0414\u0432\u0435\u0440\u044C",flowers:"\u0413\u0435\u0440\u0430\u043D\u044C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435",gardenLamp:"\u0422\u0435\u043F\u043B\u0438\u0446\u0430"};function Dl(i){if(!i)return;let e=i.key;if(e==="cat"){pi.pet(),Qn.pet(),Pn();return}if(e==="clock"){tt("#timer").click();return}let t={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[e];if(t!=null){xs(vs===t?0:t);return}["lamp","tv","music","blind"].includes(e)&&vh(e)}Vn.onpointerdown=i=>{if(Gn||!pi||i.button!==0||Mn||i.defaultPrevented)return;tt("#tip").hidden=!0,Vn.setPointerCapture(i.pointerId);let e=Al(i);Gn={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:Pi,pitch:Il,hit:e,moved:!1},e?.key==="cat"&&Dl(e)};Vn.onpointermove=i=>{let e=Gn;if(!e){if(i.pointerType!=="mouse"||i.timeStamp-Ml<64)return;Ml=i.timeStamp;let s=Al(i)?.key;Vn.style.cursor=s?"pointer":"grab";let r=tt("#tip");if(r.hidden=!s,!s)return;r.textContent=px[s],r.style.left=Math.min(i.clientX+16,innerWidth-r.offsetWidth-12)+"px",r.style.top=Math.max(9,i.clientY-47)+"px";return}if(i.pointerId!==e.id)return;let t=i.clientX-e.x,n=i.clientY-e.y;if(Math.hypot(t,n)>6&&(e.moved=!0),e.hit?.key==="cat"){i.timeStamp-Ml>80&&Al(i)?.key==="cat"&&(Ml=i.timeStamp,Dl(e.hit));return}e.moved&&(Ll=!1,Pi=e.yaw+t*Math.min(.005,2.8/innerHeight),Il=Cl(e.pitch+n*Math.min(.004,2/innerHeight),-1.27,1.22),Pn())};Vn.onpointerleave=()=>{tt("#tip").hidden=!0};Vn.onpointercancel=Vn.onlostpointercapture=i=>{Gn?.id===i.pointerId&&(Gn=null)};Vn.onpointerup=i=>{let e=Gn;i.pointerId===e?.id&&(Gn=null,!e.moved&&e.hit&&e.hit.key!=="cat"&&Math.hypot(i.clientX-e.x,i.clientY-e.y)<9&&Al(i)?.key===e.hit.key&&Dl(e.hit))};Vn.onwheel=i=>{pi&&!i.ctrlKey&&(fd(Cl(-i.deltaY*.0012,-.18,.18),0),Pn())};for(let i of["pointermove","pointerdown","wheel","focusin"])addEventListener(i,e=>{Mn||(i==="pointerdown"&&Li.classList.contains("idle")&&e.preventDefault(),mi())},{passive:i!=="pointerdown",capture:!0});addEventListener("keydown",i=>{if(Mn){i.preventDefault(),i.repeat||ad();return}if(mi(),i.metaKey||i.altKey||i.ctrlKey||Di()||i.repeat)return;if(i.code==="Escape"){tt("#tip").hidden=!0,Li.classList.add("idle");return}if(i.code==="Space"&&i.target.closest("button"))return;let e={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[i.code];if(e){i.preventDefault();let t=tt("#"+e);t.hidden||t.click();return}if(/^Digit[0-9]$/.test(i.code)){xs((+i.code.slice(-1)+9)%10);return}if(["KeyJ","KeyN","KeyL"].includes(i.code)){xs(16+["KeyJ","KeyN","KeyL"].indexOf(i.code));return}if(i.code==="KeyK"||i.code==="KeyH"){xs(i.code==="KeyK"?14:15);return}if(i.code==="KeyU"||i.code==="KeyY"){xs(i.code==="KeyU"?12:13);return}if(i.code==="KeyP"||i.code==="KeyI"){xs(i.code==="KeyP"?10:11);return}if(i.code==="KeyC"&&pi){Dl({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&($i.add(i.code),i.preventDefault(),Pn())});addEventListener("keyup",i=>$i.delete(i.code));addEventListener("blur",()=>{$i.clear(),Gn=null});var rr=(...i)=>Number(i.some(e=>$i.has(e))),Ri=0,so=0,mh=0,Mh=0;function Pn(){mh=performance.now()+5300,pi&&!Mn&&!document.hidden&&!Ri&&!xh&&(clearTimeout(Mh),Ri=requestAnimationFrame(ao))}function Sh(){cancelAnimationFrame(Ri),Ri=0,so=0,clearTimeout(Mh)}function ao(i){if(Ri=0,Mn||!pi||document.hidden||xh)return;let e=so?(i-so)*.001:.05,t=Li.classList.contains("idle")||!!Di();if(so&&e<.96/(it.savePower?t?12:18:t?24:bl.matches?30:48)){Ri=requestAnimationFrame(ao);return}so=i;let n=rr("KeyW","ArrowUp")-rr("KeyS","ArrowDown"),s=rr("KeyD")-rr("KeyA"),r=rr("ArrowLeft")-rr("ArrowRight"),o=Math.min(.09,e);if((n||s||r)&&(Pi+=r*o*1.14,fd(n*o*1.03,s*o*1.03),mh=i+1500),jn.position.set(ar,hd,Ji),jn.rotation.set(Il,Pi,0,"YXZ"),pi.draw(Math.min(e,.13),it),dh||(dd(),requestAnimationFrame(()=>requestAnimationFrame(()=>mi(bl.matches?11800:8400)))),it.still&&i>mh&&dh){Mh=setTimeout(()=>{!Mn&&!document.hidden&&!Ri&&(Ri=requestAnimationFrame(ao))},Math.min(6e4,60030-Date.now()%6e4));return}Ri=requestAnimationFrame(ao)}document.addEventListener("visibilitychange",()=>{if(document.hidden){Sh(),$i.clear();return}Ii&&(lr(),Ii&&Qn.schedule(Ii,lo)),Mn||(mi(),Pn())});function dd(){dh=!0,Li.classList.add("ready"),setTimeout(()=>tt("#load").hidden=!0,875)}function ed(){xh=!0,Sh(),Vn.hidden=!0,tt("#stage").style.backgroundImage='url("'+El("room/poster.jpg")+'")';for(let i of["views","lamp","tv","rain","looks","still","savePower"]){let e=tt("#"+i);e.matches("input")?e.parentNode.hidden=!0:e.hidden=!0}tt(".caption").hidden=!0,dd(),mi(),Ki("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function mx(){try{jn=new Qt(44,1,.025,80),jf=new ss,oo=new gl({canvas:Vn,antialias:!1,powerPreference:"default"}),Vn.addEventListener("webglcontextlost",i=>{i.preventDefault(),ed()}),yh(),pi=await Zf(oo,jf,jn,El),Tl(0),ao(performance.now())}catch(i){console.error(i),ed()}}mx();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
