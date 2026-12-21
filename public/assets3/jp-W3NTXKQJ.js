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
import{a as ua}from"./shared-BAEDEF27.js";import{$ as ta,A as Oo,B as no,C as Xo,E as pt,F as Ke,G as Yo,H as Oe,I as Ho,J as $o,L as Tt,M as Ze,R as Zo,S as ut,T as Jo,U as Dt,V as Qo,W as ea,X as ro,a as qo,ba as st,c as Eo,ca as io,d as Ue,da as oa,e as Vt,ea as aa,f as Wo,fa as mt,g as oo,ga as so,h as Uo,ha as co,i as qt,ia as na,ja as ra,l as Go,la as lo,m as No,ma as ia,n as Ko,na as ko,o as At,oa as sa,p as Mt,pa as ca,q as $e,qa as la,r as Qe,ra as He,sa as fa,t as We,ta as pa,u as Et,v as ao,w as zo,z as Ct}from"./shared-KQXXVCT5.js";function Xe(e,[o,f,t],[T,d,n],a){return[e,o,f,t,Math.atan2(o-T,t-n),Math.atan2(d-f,Math.hypot(T-o,n-t)),a]}var Wt=[["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0434\u043E\u043C",1.65,1.055,3.87,.342,-.011,42.4],Xe("\u0427\u0430\u0439 \u043D\u0430 \u0434\u0432\u043E\u0438\u0445",[.94,.885,2.56],[.58,.453,1.615],32),Xe("\u0424\u0443\u0440\u0438\u043D",[1.35,1.65,.88],[1.276,1.887,-.27],36),Xe("\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0444\u043E\u043D\u0430\u0440\u044C",[.762,.679,-1.68],[-.372,.493,-3.22],35),Xe("\u0413\u043E\u0440\u043D\u0430\u044F \u0442\u0440\u043E\u043F\u0430",[-.91,1.12,1.42],[-2.41,1.036,.87],65),Xe("\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",[1.16,.81,1.93],[2.12,.64,.76],38),Xe("\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",[.12,.58,-.55],[-1.03,.095,-1.7],38),Xe("\u0411\u0443\u043C\u0430\u0436\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A",[-.41,.63,1.43],[-1.32,.37,.42],41),Xe("\u0421\u043A\u0432\u043E\u0437\u044C \u0431\u0430\u043C\u0431\u0443\u043A",[.22,1.397,1.07],[-.268,1.696,-.08],57),Xe("\u0417\u0430 \u043F\u0438\u0441\u044C\u043C\u043E\u043C",[-.24,1.12,3.19],[-1.11,.61,4.27],38),Xe("\u0421 \u043F\u043E\u0440\u043E\u0433\u0430",[.44,1.35,-.65],[.03,.72,3.67],61),Xe("\u041F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u0435\u043B\u044C",[1.13,1.115,2.331],[2.272,.782,2.758],44),Xe("\u0423 \u043F\u0440\u0443\u0434\u0430",[.74,.94,-.98],[.79,.27,-3.89],56),Xe("\u0422\u0430\u0442\u0430\u043C\u0438",[-1.68,.78,2.94],[.93,.74,.03],55),Xe("\u041A\u043E\u0442 \u043D\u0430 \u044D\u043D\u0433\u0430\u0432\u0435",[.73,.463,.621],[1.048,.248,-.47],37),Xe("\u0412\u0435\u0441\u044C \u0434\u043E\u043C",[1.48,1.74,4.28],[.22,.91,.35],57),Xe("\u0418\u0440\u0438\u0441\u044B \u0443 \u0432\u043E\u0434\u044B",[1.43,.39,-2.14],[-.05,.252,-3.54],50),Xe("\u041B\u0435\u0441\u043D\u043E\u0439 \u0431\u0435\u0440\u0435\u0433",[1.96,.29,-3.61],[.06,.165,-4.78],56),Xe("\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u043A\u043B\u0451\u043D",[.52,1.05,-.13],[-.87,1.43,-3.69],54),Xe("\u041F\u043E\u0434 \u0432\u0435\u0442\u043A\u0430\u043C\u0438",[-.55,1.26,-2.12],[-.49,1.81,-3.53],31),Xe("\u0421 \u0431\u0435\u0440\u0435\u0433\u0430",[2.07,.6,-1.92],[-.98,1.44,-3.64],56)],Ut=Wt.map((e,o)=>[...e.slice(1,6),Math.min(96,e[6]*1.57)]);Ut[0]=[1.16,1.014,4.14,.279,-.074,80];Ut[14]=[.72,.45,.61,-.324,-.166,71];Ut[1]=[.86,1.04,2.83,.213,-.33,82];function da(e){let o=3151,f=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=512,T=e(t,t,a=>{a.fillStyle="#00bf80",a.fillRect(0,0,t,t);for(let s=0;s<925;s++){let m=f()*t,x=f()*t,M=4+f()**3*108,k=a.createRadialGradient(m,x,0,m,x,M);k.addColorStop(0,"rgba(0,"+(f()>.5?255:74)+","+Math.floor(f()*255)+",.44)"),k.addColorStop(1,"transparent"),a.fillStyle=k,a.fillRect(m-M,x-M,M*2,M*2)}for(let s=0;s<1240;s++){let m=f()*t,x=f()*t,M=1+f()**6*58,k=f()**4*3-.09;a.strokeStyle=s%6?"rgba(75,248,184,.28)":"rgba(250,255,140,.67)",a.lineWidth=.25+f()*.85,a.beginPath(),a.moveTo(m,x),a.lineTo(m+M*Math.cos(k),x+M*Math.sin(k)),a.stroke()}});T.colorSpace=At;let d=new Map;function n(a,s){if(!a||a.userData.worn)return;if(a.userData.worn=!0,!a.roughnessMap){let M=a.map||s;if(!d.has(M)){let k=e(t,t,C=>{C.drawImage(T.image,0,0),a.map?.image&&(C.globalAlpha=.23,C.drawImage(a.map.image,0,0,t,t));let N=C.getImageData(0,0,t,t),_=N.data;for(let j=0;j<_.length;j+=4)_[j]=_[j+1]=_[j+2]=Math.min(255,22+1.02*_[j+1]+(f()-.5)*(s==="cloth"?34:12));C.putImageData(N,0,0)});k.colorSpace=At,a.map&&(k.repeat.copy(a.map.repeat),k.wrapS=a.map.wrapS,k.wrapT=a.map.wrapT),d.set(M,k)}a.roughnessMap=d.get(M),a.roughness=Math.min(1,a.roughness*1.27)}let m=a.onBeforeCompile,x=a.customProgramCacheKey()+"-age-"+s;a.customProgramCacheKey=()=>x,a.onBeforeCompile=function(M,k){m.call(this,M,k),M.uniforms.patinaField={value:T};let C=a.normalMap?.name==="tatami_n",N=s==="tea"||s==="novel",_=s==="cloth",j=s==="metal",U=s==="floor",Q=N?`
 vec2 q=`+(s==="tea"?"p.xz-vec2(.587,1.58)":"mat2(.9928,-.11971,.11971,.9928)*(p.xz-vec2(.99,2.79))")+`;
 float d=length(q-`+(s==="tea"?"vec2(-.156,.231)":"vec2(-.261,.119)")+`);
 float ringAA=max(.001,fwidth(d));
 float track=(1.-smoothstep(.0008,.0027+ringAA,abs(d-`+(s==="tea"?".041":".052")+`+.0019*(f.b-.5))))*smoothstep(.27,.64,f.b)*ay;
 diffuseColor.rgb*=1.-track*vec3(.17,.24,.31);
 wearLevel+=track*.86;
 `:"";M.fragmentShader=`uniform sampler2D patinaField;
`+M.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 {
 vec3 p=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 vec3 a=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 float ay=smoothstep(.83,.99,a.y);
 vec3 f=texture2D(patinaField,vec2(p.x+p.y*.63,p.z+p.y*.87+p.x*.18)*`+(j?"7.3":_?"1.35":"1.91")+`).rgb;
 float bevel=smoothstep(.012,.19,1.-max(max(a.x,a.y),a.z));
 float wearLevel=`+(U?"ay*(.24+.56*smoothstep(.35,.68,f.b))":_?"(.25+.55*ay)*smoothstep(.21,.76,f.b)":"bevel*smoothstep(.29,.69,f.b)+f.r*.62")+`;
 `+Q+`
 diffuseColor.rgb*=1.+(f.b-.5)*.24;
 diffuseColor.rgb=mix(diffuseColor.rgb,`+(_?"vec3(.47,.35,.27)":j?"vec3(.55,.38,.18)":s==="lacquer"?"vec3(.34,.048,.023)":"vec3(.54,.277,.118)")+",clamp(wearLevel*"+(_?".092":U?".048":j?".19":".32")+`,0.,.48));
 roughnessFactor=clamp(roughnessFactor+(f.g-.72)*.32+f.r*.096+wearLevel*`+(U||j||_?"-.133":".159")+","+(C?".63":_?".79":".105")+`,.99);
 }
 `)}}return n}var un=`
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
 diffuseColor.rgb*=1.+.14*crown-.073*binding;
 roughnessFactor=clamp(roughnessFactor-.052*crown+.025*binding,.48,.96);
 vec2 slope=vec2(.16*sin(6.283185*stem)*reedAA*(1.-.65*binding),
                .024*sin(6.283185*row)*rowAA);
 normal=normalize(normal+tbn*vec3(slope,0.));
`,ma=`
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
`,dn=`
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
 vec3 L=vec3(-1.32,.325,.42)-P;
 float reach=length(L);
 vec3 dist=R-L/reach;
 float lampReflection=exp(-dot(dist,dist)/(.008+blur*blur+.016/(.08+reach*reach)));
 vec3 warm=vec3(4.6,2.24,.82)*lampReflection/(.55+.28*reach*reach);
 float exposed=smoothstep(.389,.433,P.y);
 outgoingLight+=exposed*fres*(cool*roomLight.y+warm*roomLight.x);
`;function ha(e,o){let f=e.normalMap?.name,t=f==="celadon_n"||f==="enamel_n",T=`
 float shallow=texelRoughness.b-.502;
 float cavity=1.-texelRoughness.r;
 diffuseColor.rgb*=1.+.21*shallow-.21*cavity;
 roughnessFactor=clamp(roughnessFactor-.104*shallow+.16*cavity,.28,.97);
 `,d=f==="tatami_n"?T+un:["straight_n","frame_n","trim_n"].includes(f)?T+ma:["tsuchi_n","andesite_n"].includes(f)?T:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(f)?ma:null;if(!t&&!d)return;let n=e.onBeforeCompile,a=e.customProgramCacheKey()+"-detail-"+f;e.customProgramCacheKey=()=>a,e.userData.glaze=t,e.onBeforeCompile=function(s,m){n.call(this,s,m),t?(s.uniforms.roomLight={value:o},s.fragmentShader=`uniform vec2 roomLight;
`+s.fragmentShader.replace("#include <opaque_fragment>",dn+`
#include <opaque_fragment>`)):s.fragmentShader=s.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",d+`
#include <clearcoat_normal_fragment_begin>`)}}var Gt=new We;function ct(e,o,f,t,T,d){let n=2*Math.PI*T/4,a=Math.max(d-2*T,0),s=Math.PI/4;Gt.copy(o),Gt[t]=0,Gt.normalize();let m=.5*n/(n+a),x=1-Gt.angleTo(e)/s;return Math.sign(Gt[f])===1?x*m:a/(n+a)+m+m*(1-x)}var fo=class e extends Dt{constructor(o=1,f=1,t=1,T=2,d=.1){let n=T*2+1;if(d=Math.min(o/2,f/2,t/2,d),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:o,height:f,depth:t,segments:T,radius:d},n===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let s=new We,m=new We,x=new We(o,f,t).divideScalar(2).subScalar(d),M=this.attributes.position.array,k=this.attributes.normal.array,C=this.attributes.uv.array,N=M.length/6,_=new We,j=.5/n;for(let U=0,E=0;U<M.length;U+=3,E+=2)switch(s.fromArray(M,U),m.copy(s),m.x-=Math.sign(m.x)*j,m.y-=Math.sign(m.y)*j,m.z-=Math.sign(m.z)*j,m.normalize(),M[U+0]=x.x*Math.sign(s.x)+m.x*d,M[U+1]=x.y*Math.sign(s.y)+m.y*d,M[U+2]=x.z*Math.sign(s.z)+m.z*d,k[U+0]=m.x,k[U+1]=m.y,k[U+2]=m.z,Math.floor(U/N)){case 0:_.set(1,0,0),C[E+0]=ct(_,m,"z","y",d,t),C[E+1]=1-ct(_,m,"y","z",d,f);break;case 1:_.set(-1,0,0),C[E+0]=1-ct(_,m,"z","y",d,t),C[E+1]=1-ct(_,m,"y","z",d,f);break;case 2:_.set(0,1,0),C[E+0]=1-ct(_,m,"x","z",d,o),C[E+1]=ct(_,m,"z","x",d,t);break;case 3:_.set(0,-1,0),C[E+0]=1-ct(_,m,"x","z",d,o),C[E+1]=1-ct(_,m,"z","x",d,t);break;case 4:_.set(0,0,1),C[E+0]=1-ct(_,m,"x","y",d,o),C[E+1]=1-ct(_,m,"y","x",d,f);break;case 5:_.set(0,0,-1),C[E+0]=ct(_,m,"x","y",d,o),C[E+1]=1-ct(_,m,"y","x",d,f);break}}static fromJSON(o){return new e(o.width,o.height,o.depth,o.segments,o.radius)}};var va=["bark","frame","trim","urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function ga(e,o){let f={},T=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(n=>[n+"_n",n+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",...va.flatMap(n=>[n,n+"_n",n+"_r"])],d=0;return await Promise.all(T.map(async(n,a,s)=>{let m=await e.loadAsync(o("room/"+n+".webp")),x=n.split("_")[0];m.name=n,m.anisotropy=6,m.wrapS=m.wrapT=va.includes(x)||n==="weft"?oo:qt,m.colorSpace=/_([nr])$/.test(n)||n==="weft"?At:Mt,n==="weft"&&m.repeat.set(.5,.5),f[n]=m,window.roomProgress(Math.round(19+57*++d/s.length))})),f}function qe(e,o,f,t){return{map:e[o],normalMap:e[o+"_n"],normalScale:new Qe(f,f),roughnessMap:e[o+"_r"],roughness:t}}function St(e,o,f,t,T,d,n=!1,a=0,s=0){let m=e.geometry.attributes.uv,x=["frame","trim","sugi","hinoki","kuri"].includes(e.material.map?.name);for(let M=0;M<m.count;M++){let k=Math.floor(3*M/m.count),C=m.getX(M)*(k===0?t:o),N=m.getY(M)*(k===1?t:f),_=n&&k!==1||x&&k===1&&t>o;m.setXY(M,a+(_?N:C)/T,s+(_?C:N)/d)}return e}async function xa(e,o,f,t){let T=Math.PI,d=$e.clamp,n={value:0};e.shadowMap.enabled=!0,e.shadowMap.type=qo,e.toneMapping=Wo,e.toneMappingExposure=.96,o.background=new Oo(1057602);let a=213,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,m=new Qe(1,1);function x(L,h={}){let b=new so({color:L,roughness:.73,...h});return h.normalMap?.wrapS===qt&&(b.onBeforeCompile=F=>{let r=ca.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");F.fragmentShader=F.fragmentShader.replace("#include <normal_fragment_maps>",r)}),ha(b,m),b}let M="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",k=0;function C(L,h,b,F,r=o){return L.position.set(h,b,F),L.name=M+"_"+ ++k,r.add(L),L}function N(L,h,b,F,r,u){let c=C(new Ze(L,h),b,F,r,u);return c.castShadow=c.receiveShadow=!0,c}let _=(L,h,b,F,r,u,c,S=0,W)=>N(S?new fo(F,r,u,2,S):new Dt(F,r,u),c,L,h,b,W),j=(L,h,b,F,r,u,c,S)=>N(new ea(F,r,u,24),c,L,h,b,S),U=(L,h,b,F,r,u,c,S)=>{let W=N(new io(1,16,10),c,L,h,b,S);return W.scale.set(F,r,u),W},E=(L,h,b,F,r,u,c)=>{let S=N(new oa(F,r,8,56),u,L,h,b,c);return S.rotation.x=T/2,S};function Q(L,h,b,F,r){let u=new We(...L),c=new We(...h),S=c.clone().sub(u),W=j(...u.lerp(c,.5).toArray(),b,b,S.length(),F,r);return W.quaternion.setFromUnitVectors(new We(0,1,0),S.normalize()),W}function ie(L,h,b){let F=document.createElement("canvas");F.width=L,F.height=h,b(F.getContext("2d"),L,h);let r=new ut(F);return r.colorSpace=Mt,r.anisotropy=8,r.wrapS=r.wrapT=qt,r}let oe=new co,H=await ga(oe,t),de=x(16775406,qe(H,"enamel",.084,.58)),le=x(16774365,{...qe(H,"brass",.11,.436),metalness:.54}),w=x(11974847,qe(H,"bakelite",.091,.57)),p=x(16776436,qe(H,"enamel",.079,.49)),R=x(16775666,qe(H,"plafond",.049,1.15));function z(L,h,b,F,r,u,c=48){if(h.userData.glaze){c=96;for(let W=0;W<2;W++){let A=[L[0]];for(let X=1;X<L.length;X++){let[Y,D]=L[X-1],[P,pe]=L[X];for(let K of[.18,.82])A.push([Y+(P-Y)*K,D+(pe-D)*K])}A.push(L.at(-1)),L=A}}let S=new ta(L.map(([W,A])=>new Qe(W,A)),c);return N(S,h,b,F,r,u)}function I(L,h,b,F,r=!1){let u=new ro(L.map(c=>new We(...c)),r);return N(new aa(u,Math.max(28,L.length*2),h,6,r),b,0,0,0,F)}let B=ie(256,256,L=>{let h=L.createRadialGradient(128,128,0,128,128,128);h.addColorStop(0,"#000e"),h.addColorStop(1,"#0000"),L.fillStyle=h,L.fillRect(0,0,256,256)});function v(L,h,b,F,r,u,c=.78,S=0){let W=N(new st(r,u),new Tt({map:B,transparent:!0,opacity:c,depthWrite:!1}),h,b,F,L);return W.rotation.set(-T/2,S,0,"YXZ"),W.castShadow=W.receiveShadow=!1,W.renderOrder=1,W}function $(L){let h=new Map;for(let b of L.children){if(!b.isMesh||!b.geometry.attributes.uv||b.material.transparent||b.material.vertexColors)continue;let F=b.material.uuid+"_"+b.castShadow+"_"+b.receiveShadow;h.has(F)||h.set(F,[]),h.get(F).push(b)}for(let b of h.values()){if(b.length<3)continue;let F=b.reduce((A,X)=>A+X.geometry.attributes.position.count,0),r=new Oe,u=[];for(let[A,X]of[["position",3],["normal",3],["uv",2]])r.setAttribute(A,new pt(new Float32Array(F*X),X));let c=0;for(let A of b){A.updateMatrix();let X=A.geometry;X.applyMatrix4(A.matrix);for(let P in r.attributes)r.attributes[P].array.set(X.attributes[P].array,c*r.attributes[P].itemSize);let Y=X.attributes.position.count,D=X.index?.array;for(let P=0;P<(D?.length||Y);P++)u.push(c+(D?D[P]:P));c+=Y,A.removeFromParent(),X.dispose()}r.setIndex(u);let S=b[0],W=new Ze(r,S.material);W.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+S.name,W.castShadow=S.castShadow,W.receiveShadow=S.receiveShadow,L.add(W)}}return{illumination:m,scene:o,maps:H,rand:s,paint:ie,mat:x,add:C,box:_,mesh:N,cyl:j,ring:E,ball:U,rod:Q,thread:I,turned:z,ambient:B,smudge:v,combine:$,ivory:de,brass:le,black:w,porcelain:p,ceiling:R}}function ba(e){let o=document.createElement("canvas");o.width=512,o.height=384;let f=o.getContext("2d"),t=new ut(o);t.colorSpace=Mt,t.anisotropy=4;let T="";function d(){let C=new Date,N=[C.getHours(),C.getMinutes()].map(j=>String(j).padStart(2,"0")).join(":");if(N===T)return;T=N;function _(j,U,E){j.forEach((Q,ie)=>{f.fillStyle="#"+Q,f.fillRect(ie*512/j.length,U,512/j.length+1,E)})}_(["c0c0c0","c0c000","00c0c0","00c000","c000c0","c00000","0000c0"],0,258),_(["0000c0","101010","c000c0","101010","00c0c0","101010","c0c0c0"],257,32),_(["0b3d8c","e8e8e8","5a14a8","303030","181818","484848"],288,96),f.fillStyle="#0c1019",f.fillRect(136,78,240,97),f.fillStyle="#f9fbff",f.font="bold 62px monospace",f.textAlign="center",f.textBaseline="middle",f.fillText(N,256,130),t.needsUpdate=!0}d();let n=new st(.652,.465,42,30),a=n.attributes.position;for(let C=0;C<a.count;C++)a.setZ(C,.021*(1-(a.getX(C)/.326)**2)*(1-(a.getY(C)/.2325)**2));n.computeVertexNormals();let s={signal:{value:t},warm:{value:1},power:{value:0},tick:{value:0}},m=new mt({uniforms:s,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 }`}),x=new Ze(n,m);x.position.set(-.061,0,.286),e.add(x);let M=new lo(7839743,0,2.95,1.7);M.position.set(0,.01,.59),e.add(M);let k=new Ze(new io(.009,12,8),new Tt({color:16612407}));return k.position.set(.366,.044,.263),e.add(k),(C,N,_,j,U)=>{s.warm.value=U,s.power.value+=(+_-s.power.value)*(1-Math.exp(-N*8)),s.tick.value=j?0:C,_&&d(),M.intensity=s.power.value*(j?1.38:1.38+.044*Math.sin(C*8.15)),k.material.color.set(_?10350247:10172192)}}var Ge=new Xo,po=new We,ya=new Qe,wa=new Qe,Ma=new Qe,uo=class{constructor(o){this.geometry=o.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(o){return this.weightAttribute=o?this.geometry.getAttribute(o):null,this}build(){let o=this.indexAttribute,f=this.positionAttribute,t=this.weightAttribute,T=o?o.count/3:f.count/3,d=new Float32Array(T);for(let s=0;s<T;s++){let m=1,x=3*s,M=3*s+1,k=3*s+2;o&&(x=o.getX(x),M=o.getX(M),k=o.getX(k)),t&&(m=t.getX(x)+t.getX(M)+t.getX(k)),Ge.a.fromBufferAttribute(f,x),Ge.b.fromBufferAttribute(f,M),Ge.c.fromBufferAttribute(f,k),m*=Ge.getArea(),d[s]=m}let n=new Float32Array(T),a=0;for(let s=0;s<T;s++)a+=d[s],n[s]=a;return this.distribution=n,this}setRandomGenerator(o){return this.randomFunction=o,this}sample(o,f,t,T){let d=this._sampleFaceIndex();return this._sampleFace(d,o,f,t,T)}_sampleFaceIndex(){let o=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*o)}_binarySearch(o){let f=this.distribution,t=0,T=f.length-1,d=-1;for(;t<=T;){let n=Math.ceil((t+T)/2);if(n===0||f[n-1]<=o&&f[n]>o){d=n;break}else o<f[n]?T=n-1:t=n+1}return d}_sampleFace(o,f,t,T,d){let n=this.randomFunction(),a=this.randomFunction();n+a>1&&(n=1-n,a=1-a);let s=this.indexAttribute,m=o*3,x=o*3+1,M=o*3+2;return s&&(m=s.getX(m),x=s.getX(x),M=s.getX(M)),Ge.a.fromBufferAttribute(this.positionAttribute,m),Ge.b.fromBufferAttribute(this.positionAttribute,x),Ge.c.fromBufferAttribute(this.positionAttribute,M),f.set(0,0,0).addScaledVector(Ge.a,n).addScaledVector(Ge.b,a).addScaledVector(Ge.c,1-(n+a)),t!==void 0&&(this.normalAttribute!==void 0?(Ge.a.fromBufferAttribute(this.normalAttribute,m),Ge.b.fromBufferAttribute(this.normalAttribute,x),Ge.c.fromBufferAttribute(this.normalAttribute,M),t.set(0,0,0).addScaledVector(Ge.a,n).addScaledVector(Ge.b,a).addScaledVector(Ge.c,1-(n+a)).normalize()):Ge.getNormal(t)),T!==void 0&&this.colorAttribute!==void 0&&(Ge.a.fromBufferAttribute(this.colorAttribute,m),Ge.b.fromBufferAttribute(this.colorAttribute,x),Ge.c.fromBufferAttribute(this.colorAttribute,M),po.set(0,0,0).addScaledVector(Ge.a,n).addScaledVector(Ge.b,a).addScaledVector(Ge.c,1-(n+a)),T.r=po.x,T.g=po.y,T.b=po.z),d!==void 0&&this.uvAttribute!==void 0&&(ya.fromBufferAttribute(this.uvAttribute,m),wa.fromBufferAttribute(this.uvAttribute,x),Ma.fromBufferAttribute(this.uvAttribute,M),d.set(0,0).addScaledVector(ya,n).addScaledVector(wa,a).addScaledVector(Ma,1-(n+a))),this}};function Ta(e,o,f){let t=e.getObjectByProperty("isMesh",!0),T={value:0},d={value:new We().copy(o.position).normalize()},n={value:new We().copy(f.position).normalize()},a=t.material;a.onBeforeCompile=H=>{Object.assign(H.uniforms,{mode:T,moon:d,sun:n}),H.fragmentShader=`uniform float mode;uniform vec3 moon,sun;
`+H.fragmentShader.replace("#include <opaque_fragment>",`
 if(mode>.5){
 vec3 smoothN=normalize(vNormal);
 vec3 vn=normalize(mix(smoothN,normal,.22));
 vec3 view=normalize(vViewPosition);
 float fuzz=pow(1.-clamp(dot(vn,view),0.,1.),2.5);
 float blue=smoothstep(-.26,.68,dot(vn,mat3(viewMatrix)*moon));
 float gold=smoothstep(.04,.87,dot(vn,mat3(viewMatrix)*sun));
 outgoingLight+=sqrt(diffuseColor.rgb)*fuzz*(vec3(.22,.62,1.04)*blue+vec3(.52,.28,.13)*gold);
 }
 #include <opaque_fragment>`)};let s=93121,m=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,x=new uo(t).setRandomGenerator(m).build(),M=[],k=[],C=[],N=[],_=[],j=new We,U=new We,E=new We;for(let H=0;H<14900;H++){if(x.sample(j,U),j.y<.024&&j.x<.32||j.y>.709||j.y>.55&&j.z>.184)continue;let de=j.x>.32,le=j.y<.289&&!de;E.set((m()-.5)*.51,-1,de?.58:-.32+m()*.45),E.addScaledVector(U,-E.dot(U)).normalize().multiplyScalar(.74).addScaledVector(U,.84).normalize();let w=(.009+m()**2*.017)*(de?.86:le?.48:1);for(let[p,R]of[[-1,0],[1,0],[m()-.5,1]])M.push(...j.toArray()),k.push(...U.toArray()),C.push(...E.toArray()),N.push(w),_.push(p,R)}let Q=new Oe;for(let[H,de,le]of[["position",M,3],["normal",k,3],["direction",C,3],["len",N,1],["uv",_,2]])Q.setAttribute(H,new Ke(de,le));let ie=new mt({transparent:!0,side:Ue,depthWrite:!1,forceSinglePass:!0,uniforms:{moon:d,sun:n},vertexShader:`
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
 }`}),oe=new Ze(Q,ie);return oe.visible=!1,t.add(oe),H=>{T.value=H,oe.visible=H===2}}var Sa=`uniform vec4 pose,life,ears,lean;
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
`;async function za(){let[e,o]=await Promise.all([fetch(window.localAsset("cat.bin")).then(D=>D.arrayBuffer()),new co().loadAsync(window.localAsset("snow.webp"))]),f=We,t=new Ct,T=new Oe,d=!1,n=!1;t.name="\u0421\u043D\u0435\u0436\u043E\u043A";let a=d?.54:n?.51:.548,s=27805,m=new Float32Array(e,288444,s*3),x=new Int16Array(e,288444+s*16,s*3),M=new Float32Array(s*3),k=new f,C=new f,N=new f(0,1,0);for(let D=0;D<s;D++){let P=D*3;k.fromArray(m,P),C.fromArray(x,P).normalize();let pe=k.x+.088,K=k.y-.294,ae=k.z-.376,g=.49757*pe-.86742*ae,V=.86742*pe+.49757*ae,i=g-(g<0?-.034:.052),y=.99453*K-.10443*V+.051-Math.sign(g)*i*.36;M.set([i,y,V],P);let O=.10443*V-.99453*K,Z=$e.smoothstep(O,.052,.127)*$e.smoothstep(V,.013,.095),re=.01*Z;if(k.x-=.86742*re,k.z-=.49757*re,k.y+=.0065*Z,k.applyAxisAngle(N,-1.32).add(new f(.122,.395,.165)),C.applyAxisAngle(N,-1.32),d&&k.x>.31&&k.z>.293){let fe=k.z-.293,Pe=Math.min(fe/.119,Math.PI/2),ke=.119+k.y-.055;k.y=.055-.119+Math.cos(Pe)*ke-Math.max(0,fe-.119*Math.PI/2),k.z=.293+Math.sin(Pe)*ke,C.applyAxisAngle(new f(1,0,0),Pe)}if(n&&k.x>.34){let ee=Math.atan2(k.z-.245,k.x-.41),fe=$e.smoothstep(ee,-1.62,1.35),Pe=$e.smoothstep(k.x,.34,.414),ke=ee>0?1:Pe,De=.196+.019*Math.sin(ee),Fe=.17+.025*$e.smoothstep(ee,-1.38,-.16)+.014*$e.smoothstep(ee,.24,1.05),Ae=ee+.18*$e.smoothstep(ee,.42,1.84),Be=Math.hypot(k.x-.41,k.z-.245)+De-Fe,Te=ke*$e.smoothstep(ee,-1.86,-.68);k.x+=Te*(.41+Be*Math.cos(Ae)-k.x),k.z+=Te*(.245+Be*Math.sin(Ae)+.038*fe-k.z),k.y-=ke*(.046*$e.smoothstep(ee,-.91,1.04)+.009*Math.exp(-4*(ee+.24)**2)),C.applyAxisAngle(N,-Te*(Ae-ee))}k.toArray(m,P),C.multiplyScalar(32767).toArray(x,P)}T.setIndex(new pt(new Uint16Array(e,0,144222),1)),T.setAttribute("position",new pt(m,3)),T.setAttribute("normal",new pt(x,3,!0)),T.setAttribute("uv",new pt(new Uint16Array(e,288444+s*12,s*2),2,!0)),T.setAttribute("eye",new pt(M,3)),o.flipY=!1,o.colorSpace=Mt,o.anisotropy=4;let _=new so({map:o,roughness:.82}),j=new Ze(T,_);j.scale.setScalar(a),j.castShadow=!0,j.receiveShadow=!0,t.add(j);let U={value:1},E={value:new Et},Q={value:new Et},ie={value:new Et},oe={value:new Et},H={pose:E,life:Q,ears:ie,lamp:U,lean:oe};Ta(t,{position:new f(.82,.74,-1)},{position:new f(-1,1,.6)})(2);let le=j.children[0];Object.assign(le.material.uniforms,H),le.material.vertexShader=Sa+`
`+le.material.vertexShader.replace("vec3 N=normalize(normalMatrix*normal);","vec3 nn=normal;vec3 pp=animateCat(position,nn);vec3 N=normalize(normalMatrix*nn);").replace("vec4(position,1.)","vec4(pp,1.)").replace("vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*direction);","vec3 strand=direction;animateCat(position,strand);vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*strand);");let w=document.createElement("canvas");w.width=w.height=256;let p=w.getContext("2d");function R(D,P,pe,K,ae){p.save(),p.translate((D+.48)*200,(P+.64)*200),p.scale(pe*200,K*200);let g=p.createRadialGradient(0,0,0,0,0,1);for(let V of[0,.38,.76,1])g.addColorStop(V,"rgba(4,5,16,"+ae*Math.pow(1-V*V,3)+")");p.fillStyle=g,p.fillRect(-1,-1,2,2),p.restore()}R(.03,.01,.46,.36,.78),R(-.256,.055,.101,.091,.87),R(-.19,.166,.11,.081,.87),R(.065,.015,.296,.26,.88);for(let[D,P]of[[.33,.048],[.445,.081],[.546,.122],[.599,.204],[.602,.282],[.568,.362],[.477,.411],[.39,.42]])(!d&&!n||P<.24)&&R(D,P,.143,.096,.52);let z=new Ze(new st(1.28,1.28),new Tt({map:new ut(w),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));z.raycast=()=>{},z.rotation.x=-Math.PI/2,z.position.set(.16*a,.002,0),z.scale.setScalar(a),t.add(z);let I=_.onBeforeCompile;_.onBeforeCompile=(D,P)=>{I.call(_,D,P),Object.assign(D.uniforms,H),D.vertexShader=Sa+`
attribute vec3 eye;varying vec3 vEye;
`+D.vertexShader.replace("#include <beginnormal_vertex>",`
 #include <beginnormal_vertex>
 vEye=eye;
 float eyelid=(1.-smoothstep(.018,.031,abs(eye.x)))*(1.-smoothstep(.011,.026,abs(eye.y)))*smoothstep(.052,.073,eye.z);
 vec3 q=position;
 q.y-=eyelid*ears.z*eye.y*.24;
 vec3 moved=animateCat(q,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=moved;"),D.fragmentShader=`uniform vec4 ears;uniform float lamp;varying vec3 vEye;
`+D.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float lidMask=(1.-smoothstep(.017,.026,abs(vEye.x)))*(1.-smoothstep(.009,.020,abs(vEye.y)))*smoothstep(.061,.079,vEye.z)*(1.-smoothstep(.098,.108,vEye.z));
 float lineY=vEye.y+.004-8.*vEye.x*vEye.x;
 float aa=clamp(fwidth(lineY)*.63,.0005,.003);
 float crease=(1.-smoothstep(.0012-aa,.0018+aa,abs(lineY)))*(1.-smoothstep(.012,.023,abs(vEye.x)));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.58,.55,.53),vec3(.037,.026,.032),crease),lidMask*smoothstep(.12,1.,ears.z));
 `).replace("if(mode>.5){","outgoingLight=outgoingLight*CATPOWER+diffuseColor.rgb*(vec3(.039,.061,.118)+vec3(.063,.037,.011)*lamp);if(mode>.5){").replace("CATPOWER",d?"0.31":"0.63").replace("*gold);","*gold*lamp);")};let B=0,v=20,$=0,L=0,h=0,b=1,F=0,r=0,u=(D,P,pe)=>{let K=Math.max(0,Math.min(1,(D-P)/(pe-P)));return K*K*K*(10+K*(6*K-15))},c=(D,P,pe,K,ae)=>u(D,P,pe)*(1-u(D,K,ae)),S=(D,P)=>c(D,P,P+.135,P+.16,P+.44)-.19*c(D,P+.32,P+.49,P+.52,P+.76);function W(D,P,pe=0,K=0,ae=!1,g=1){U.value=g,P=Math.max(0,Math.min(.13,P));let V=(Ve,we,ge)=>Ve+(we-Ve)*-Math.expm1(-P*ge);L=V(L,ae?1:0,6),h=V(h,Math.min(1,Number(K)||0),1.6),ae||(B+=P),pe>.83&&($<.83||pe>$+.003)&&(v>3.7&&(v=0,b*=-1),F=0),$=pe,F+=P,v+=P,F<.22&&v>1.18&&v<2.1&&(v=1.18);let i=v,y=B%28,O=1-L,Z=O*(1-h),re=c(y,.91,2.24,3.8,5.62),ee=c(y,9.3,10.22,12.4,14.18),fe=c(y,16.3,18.3,20,22.64),Pe=c(y,23.42,24.76,25.55,27.75),ke=B%8.4,Fe=(c(ke,0,1.56,1.61,4.07)+.86*c(ke,4.08,5.53,5.6,8.4)-.42)*O*(1-.28*h),Ae=c(i,.04,.64,1.93,3.65),Be=c(i,.26,1.12,1.46,2.74),Te=c(i,0,.24,.25,.62),Ie=c(i,1.38,1.94,2.1,3.2),Ne=O*(1-.35*h);r=V(r,Ae,7);let Ye=Z*(1-.96*Ae),it=b*Ne,ot=(n?-.03:.014)+Ye*(-.063*re+.038*ee+.126*fe-.04*Pe),q=-.075+Ye*(-.234*re+.285*ee-.074*fe+.091*Pe),G=Ye*(.032*re-.094*ee+.048*fe);ot+=Ne*(.048*Te-.161*Ae+.058*Ie)+.135*h-.012*Fe,q+=it*(.157*Be-.04*Ie),G+=it*(.189*Be+.05*Ae-.061*Ie),E.value.set(ot,q,G,Ne*(.01*Ae-.005*Te)-.015*h),oe.value.set(-.024*Ye*re-.031*Ne*Ae,.042*it*r,-.009*it*Be,.015*Ne*r);let ne=Math.max(c(y,3.2,3.36,3.54,3.98),c(y,7.56,7.72,7.79,8.07),c(y,13,13.2,13.49,14.07),c(y,17.82,18.32,19.97,21.1),c(y,25.4,25.57,25.74,26.24)),J=Math.max(ne*Z,h,c(i,.055,.34,1.93,2.96));ie.value.set(Ye*(.144*S(y,.56)+.1*S(y,15.2))+Ne*(.113*S(i,.08)+.058*Ae),Ye*(.142*S(y,8.94)+.108*S(y,22.2))+Ne*(.095*S(i,.35)+.051*Ae),.06+.94*J,0);let te=Ye*(c(y,1.71,3.42,3.53,5.86)-.73*c(y,11.01,12.91,13.3,15.29)+.5*c(y,22.3,23.88,24.2,26.43)),Se=Ne*(c(i,.42,1.59,1.66,3.19)-.35*c(i,2.44,3.13,3.2,4.05));Q.value.set(Fe,(d||n?.03:.079)*(te+Se),(.108*te+.203*Se)*(d?.42:n?.56:1),.012*Math.abs(Se)+.004*Math.abs(te))}W(0,0);let A=new Yo,X=new f;function Y(D,P,pe){for(let[K,ae,g,V]of[[-.26,.63,.17,.159],[-.148,.399,.036,.196],[.035,.373,.002,.164],[.13,.205,-.015,.212],[.458,.071,.15,.077]])if(A.center.set(K,ae,g).applyMatrix4(j.matrixWorld),A.radius=V*a*t.scale.x+Math.min(.046,10*P*D.origin.distanceTo(A.center)),D.intersectSphere(A,X)&&X.distanceTo(D.origin)<pe)return X.clone()}return{group:t,update:W,touch:Y}}function mn(){let e=document.createElement("canvas"),o=e.width=512,f=e.height=512,t=e.getContext("2d"),T=t.createImageData(o,f),d=907,n=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,a=12742,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296-.5,m=Float32Array.from({length:2048},s);function x(N){let _=Math.floor(N),j=N-_;return j*=j*(3-2*j),m[_&2047]*(1-j)+m[_+1&2047]*j}let M=N=>Math.min(1,Math.max(0,N)),k=N=>M(N)**2*(3-2*M(N));for(let N=0;N<f;N++)for(let _=0;_<o;_++){let j=_/o,U=N/f,E=Math.hypot((j-.59)*.91,U-.13)-.82,Q=Math.hypot((j-.36)*.96,U-.98)-.92,ie=Math.hypot(j-.21,.82*(U-.52))-.733,oe=Math.hypot(j-.88,.96*(U-.54))-.823,H=Math.max(E,Q,ie,oe),de=Math.atan2(U-.49,j-.51);H+=.019*x(de*4)+.007*x(de*26)+.0023*x(de*71);let le=.39*k((H+.045)/.11)+.61*k((H+.006)/.022),w=.19*x(H*197)+.16*x(H*417)+.065*x(H*69),p=.075*Math.exp(-((H+.009)**2)/52e-6),R=M(le*(.86+.13*x(18*j+22*U)+.21*s())+p+w*k((H+.117)/.12)),z=4*(N*o+_),I=x(de*87+5*H),B=x(de*17+.9),v=n()-.5,$=H+.005+.004*I+.003*v,L=Math.exp(-($*$)/52e-6),h=Math.exp(-(($-.012)**2)/.00142),b=M(L*(.55+.58*I+.65*B+.75*v)+h*(.12+.2*v)),F=M(h*(.67+.55*I+.5*B)+.54*le),r=n();T.data[z]=b*255,T.data[z+2]=255*F*M((r-.858)*9),T.data[z+1]=R*255,T.data[z+3]=255}t.putImageData(T,0,0);let C=new ut(e);return C.colorSpace=At,C.wrapS=C.wrapT=Uo,C}var ka=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,-.76,1.60,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Aa(e,o,f,t){let T=!!e.extensions.has("EXT_color_buffer_float"),d=T?Ko:Go,n=new ao(1,1,{type:d,depthTexture:new Jo(1,1,No)}),a=e.getContext(),s=r=>Array.from(a.getInternalformatParameter(a.RENDERBUFFER,r,a.SAMPLES)||[]),m=s(T?a.RGBA16F:a.RGBA8),x=s(a.DEPTH_COMPONENT24),M=matchMedia("(pointer:coarse)").matches;function k(r){let u=M?54e5:168e5;return[4,2].find(c=>r*c<=u&&m.includes(c)&&x.includes(c))||0}let C=()=>new ao(1,1,{type:d,depthBuffer:!1}),N=Array.from({length:5},()=>[C(),C()]),_=new no,j=new ia(-1,1,1,-1,0,1),U=new Ze(new st(2,2),new Tt);U.frustumCulled=!1,_.add(U);let E=r=>({value:r}),Q={wiped:E(mn()),base:E(n.texture),depthMap:E(n.depthTexture),source:E(null),delta:E(new Qe),stepMode:E(0),time:E(0),lamp:E(1),rain:E(0),strength:E(1),resolution:E(new Qe),inverseP:E(f.projectionMatrixInverse),world:E(f.matrixWorld),pet:E(0)};N.forEach(([r],u)=>Q["b"+u]=E(r.texture));let ie=r=>new mt({depthTest:!1,depthWrite:!1,uniforms:Q,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+r}),oe=ie(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),H=()=>new ao(1,1,{type:d,depthBuffer:!1}),de=H(),le=H(),w=!1,p=0;Object.assign(Q,{prev:E(null),prevVP:E(new zo),invVP:E(new zo),confidence:E(0),trees:E(null)});let R=ie(`
 uniform vec2 resolution;
 uniform float confidence;
 uniform sampler2D base,prev,depthMap;
 uniform mat4 invVP,prevVP;
 void main(){
   vec2 px=.67/resolution;
   vec4 center=texture2D(base,v);
   vec4 a=texture2D(base,v+px),b=texture2D(base,v-px);
   vec4 c=texture2D(base,v+px*vec2(1.,-1.)),d=texture2D(base,v+px*vec2(-1.,1.));
   vec4 avg=.25*(a+b+c+d);
   float plant=1.-min(center.a,avg.a);
   float gate=smoothstep(.02,.58,plant);
   if(gate<.001){gl_FragColor=vec4(0.);return;}
   // Current frame has a light subpixel footprint. Clamp the reprojected
   // radiance to local neighbours, rejecting occlusions and camera cuts.
   vec3 now=mix(center.rgb,avg.rgb,.484);
   vec4 world=invVP*vec4(v*2.-1.,texture2D(depthMap,v).r*2.-1.,1.);
   vec4 p=prevVP*world;
   vec2 old=.5+.5*p.xy/max(p.w,.0001);
   float travel=length((old-v)*resolution);
   float blend=confidence*(1.-smoothstep(1.3,4.,travel))*(.73-.29*smoothstep(.12,1.8,travel));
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
 }`),z=ie(`
 uniform sampler2D wiped,base,depthMap,b0,b1,b2,b3,b4,trees;
 uniform mat4 inverseP,world;
 uniform float lamp,strength,time,rain;
 uniform vec2 resolution;
 ${ka}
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
float outside=step(.0,-start.z-ray.z)*step(.0,start.z)*(band(glass.x,-2.03,-.76,.02)+band(glass.x,1.6,2.62,.02))*band(glass.y,.43,1.46,.02);
vec3 bead=vec3(0.);
if(outside>.01&&rain>.001)bead=drops(glass,15.,.41)+drops(glass,37.,0.)*.63+drops(glass,27.,.68)*.66;
vec2 uv=v+bead.xy*.024*rain/max(1.,start.z*.52);
vec3 c=texture2D(base,uv).rgb;
 vec2 px=.67/resolution;
 vec3 a=texture2D(base,uv+vec2(px.x,0.)).rgb,b=texture2D(base,uv-vec2(px.x,0.)).rgb;
 vec3 e=texture2D(base,uv+vec2(0.,px.y)).rgb,f=texture2D(base,uv-vec2(0.,px.y)).rgb;
 vec3 avg=(a+b+e+f)*.25;
 c=mix(c,avg,.54*smoothstep(.023,.16,length(avg-c)));
 vec4 stable=texture2D(trees,uv);
 c=mix(c,stable.rgb,stable.a);
 float n=noise(gl_FragCoord.xy);
 if(strength>.001){
 vec3 bloom=.23*texture2D(b0,v).rgb+.22*texture2D(b1,v).rgb+.24*texture2D(b2,v).rgb+.29*texture2D(b3,v).rgb+.37*texture2D(b4,v).rgb;
 // Integrate only to the surface or the glazing, whichever is nearer.
 float interior=clamp(start.z/max(-dir.z,.0001),0.,len);
 float moon=0.,hot=0.,silver=0.,amber=0.;
 const int STEPS=24;
 float stride=interior/float(STEPS);
 for(int i=0;i<STEPS;i++){
  vec3 p=start+dir*((float(i)+.33+n*.34)*stride);
  moon+=beam(p);
  vec3 a=p-vec3(-1.32,.32,.42);
  hot+=exp(-dot(a,a)*2.73);
  vec3 s=(p-vec3(1.05,.48,-.04))*vec3(1.,.88,.78);
  silver+=exp(-dot(s,s)*.97);
  vec3 k=(p-vec3(-1.44,.55,.40))*vec3(1.,.73,.8);
  amber+=exp(-dot(k,k)*1.25);
 }
 vec3 mist=vec3(.008,.026,.057)*moon*stride*(.97+.03*sin(time*.45))*(1.-.33*rain);
 mist+=vec3(.085,.042,.009)*hot*stride*lamp;
 mist+=vec3(.002,.012,.024)*silver*stride*(1.-.23*rain);
 mist+=vec3(.056,.023,.008)*amber*stride*lamp;
 // Suspended haze picks up the colour of the nearest source. Crossfade at the balcony door.
 vec3 hit=start+dir*interior;
 float gold=exp(-length((hit-vec3(-1.38,.49,.42))*vec3(.8,.5,.75))*.74)*lamp;
 float frost=exp(-length((hit-vec3(.94,.67,.24))*vec3(.64,.6,.66))*.69);
 float mixzone=sqrt(max(0.,gold*frost));
 float extinction=1.-exp(-.032*max(interior-.86,0.));
 vec3 air=vec3(.017,.027,.063)+gold*vec3(.162,.069,.023)+frost*vec3(.012,.07,.159)+mixzone*vec3(.119,.048,.083);
 c=mix(c,air,strength*extinction*(1.-outside*.65));
 // The dense column of light belongs behind nearby subjects. Soft falloff in front.
 float localAir=mix(.18+.82*smoothstep(1.24,4.45,interior),1.,outside);
 
// Separate the core and outer halo in scene-linear light. Rose in the
// bounce, a trace of aqua on blue speculars. Both follow the actual source.
vec3 wide=texture2D(b4,v).rgb;
float fire=max(0.,wide.r-wide.b*.74);
float ice=max(0.,wide.b-wide.r);
vec3 halation=vec3(.204,.068,.028)*fire+vec3(.021,.083,.122)*ice;
vec3 surface=start+ray;

 // Moonlight on polished boards and through paper, evaluated at the visible surface.
 vec2 pool=(surface.xz-vec2(.91,-.22))*vec2(1.17,1.08);
 float lightPool=exp(-dot(pool,pool))*(1.-smoothstep(.02,.066,abs(surface.y)));
 c+=strength*(1.-.53*rain)*lightPool*vec3(.014,.046,.069);
 float paperGlow=exp(-1.9*abs(surface.x-1.89))*band(surface.y,1.48,2.18,.06)*(1.-smoothstep(.011,.026,abs(surface.z+.016)));
 c+=strength*paperGlow*vec3(.006,.033,.059);
 float pathLight=beam(surface)*smoothstep(0.,.15,surface.z)*(1.-rain*.61);
c*=1.+strength*pathLight*vec3(.22,.62,.86);
c+=strength*(bloom*vec3(.49,.465,.485)+mist*localAir+halation);

 // Blurred reflection of the shade in the outer pane.
 vec3 mirrorLamp=vec3(-1.32,.34,-.42);
 float reflection=length((start+dir*length(start-mirrorLamp)-mirrorLamp)*vec3(.76,1.,1.));
 c+=strength*outside*lamp*vec3(.058,.021,.005)*exp(-2.42*reflection*reflection);
 // World-space glass. Opaque frame, foreground objects and the open doorway are excluded by depth.
 
 float rightPane=step(0.,glass.x);
 float pitch=mix(1.27,.99,rightPane)/3.;
 float xx=(glass.x-mix(-2.06,1.63,rightPane))/pitch;
 vec2 cell=vec2(xx,(glass.y-.425)/.349);
 vec2 paneUV=fract(cell);
 float variant=floor(xx)+floor(cell.y)+rightPane;
 float cut=step(.04,paneUV.x)*step(paneUV.x,.96)*step(.04,paneUV.y)*step(paneUV.y,.96);
 vec2 margin=min(paneUV,1.-paneUV);
 float bevel=1.-smoothstep(.0,.019,min(margin.x,margin.y));
 paneUV.x=mix(paneUV.x,1.-paneUV.x,mod(variant,2.));
 paneUV.x+=.028*sin(variant*3.4+paneUV.y*5.)*sin(3.14159*paneUV.x);
 vec3 wear=texture2D(wiped,clamp(paneUV,0.,1.)).rgb;
 float roughGlass=(.54*wear.g+.66*wear.r+wear.b+.48*bevel)*cut*outside*.46;
 float tungsten=lamp*exp(-1.6*reflection*reflection);
 vec3 sheen=vec3(.034,.091,.156)*(1.-.4*rain)+vec3(.19,.084,.026)*tungsten;
 c=mix(c,avg,clamp(roughGlass*.72,0.,.85)*strength);
 c+=strength*roughGlass*(sheen*(.51+.65*(1.-abs(dir.z)))-.15*c);
 }
 c+=bead.z*rain*vec3(.35,.66,.92);
 float l=dot(c,vec3(.22,.70,.08));
 
float cool=smoothstep(.002,.08,c.b-c.r);
float warm=smoothstep(.003,.15,c.r-c.b);
c*=mix(vec3(1.),vec3(.83,1.04,1.08),cool);
c+=warm*vec3(.003,.002,.001)*exp(-l*2.);
c=mix(vec3(l),c,1.112);

 c+=vec3(.0017,.002,.006)*strength*exp(-l*5.);
 vec2 r=(v-.5)*vec2(1.13,.91);
 c*=1.-strength*.60*smoothstep(.031,.536,dot(r,r));
 c*=mix(.91,.85,lamp);
 c=max(c,vec3(0.));
 c*=mix(vec3(1.),vec3(.939,.94,1.026),strength*exp(-l*3.));

 vec3 film=ACESFilmicToneMapping(c);
 film+=vec3(.0028,.0022,.0061)*strength;
film+=vec3(.011,.004,.008)*strength*smoothstep(.03,.24,l)*(1.-smoothstep(.26,1.,l));
 gl_FragColor=vec4(film,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=((n-.5)*.009)*strength;
 }`.replace("varying_unused","")),I=new Oe,B=[],v=[];for(let r=0;r<636;r++){let u=r<75,c=r>607;B.push(u?-1.32+(t()-.5)*1.58:t()*5.6-2.8,t()*2.9,c?-t()*2.3-.24:u?.16+t()*1.64:t()*4.86+.04),v.push(t()*6.28,t(),c?1:0)}I.setAttribute("position",new Ke(B,3)),I.setAttribute("seed",new Ke(v,3));let $=new Zo(I,new mt({uniforms:Q,depthWrite:!1,transparent:!0,blending:Vt,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${ka}
 void main(){
 float t=time*(.17+.125*seed.y)+seed.x;
 vec3 p=position+vec3(.112*sin(t)+.031*sin(2.37*t),.091*cos(1.14*t+seed.x),.067*cos(.73*t));
 float moon=p.z>0.?beam(p):0.;
 vec3 dl=p-vec3(-1.32,.32,.42);
 float gold=exp(-dot(dl,dl)*1.76)*lamp;
 float cat=exp(-length(p-vec3(1.05,.44,-.55))*3.)*pet;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float z=-mv.z;
 float phase=.5+.5*sin(t*2.7+seed.x);
 float k=pow(seed.y,3.);
 float blink=seed.z*pow(phase,4.);
 tint=(vec3(.71,.89,1.)*moon*1.01+vec3(1.,.58,.15)*gold*1.72+vec3(.89,1.,.21)*(blink*3.+cat)+vec3(.037,.045,.045))*(.25+.75*phase)*(.29+4.56*k)*smoothstep(.24,1.1,z);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp((1.9+k*5.2+blink*4.)*resolution.y/810.*3.55/max(.7,z),1.5,26.);
 }`,fragmentShader:`varying vec3 tint;
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));$.frustumCulled=!1,$.renderOrder=5,o.add($);function L(r,u){U.material=r,e.setRenderTarget(u),e.render(_,j)}function h(r,u,c,S=!1){Q.source.value=r.texture,Q.delta.value.set(c?1.12/u.width:0,c?0:1.12/u.height),Q.stepMode.value=+S,L(oe,u)}let b=0,F=0;return function(u,c,S,W,A,X){let Y=e.domElement.width,D=e.domElement.height;if((Y!==b||D!==F)&&(b=Y,F=D,w=!1,de.setSize(Y,D),le.setSize(Y,D),n.samples=k(Y*D),n.setSize(Y,D),Q.resolution.value.set(Y,D),N.forEach((pe,K)=>pe.forEach(ae=>ae.setSize(Math.max(1,Y>>K+1),Math.max(1,D>>K+1))))),Q.lamp.value=c,Q.time.value=u,Q.rain.value=S,Q.pet.value=W,Q.strength.value=A,$.visible=!X&&A>0,X||A===0){w=!1,e.setRenderTarget(null),e.render(o,f);return}e.setRenderTarget(n),e.render(o,f),Q.invVP.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),Q.prev.value=de.texture,Q.confidence.value=w&&u>p&&u-p<.115?Math.min(1,.044/(u-p)):0,L(R,le),Q.trees.value=le.texture,Q.prevVP.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),[de,le]=[le,de],p=u,w=!0;let P=n;for(let[pe,K]of N)h(P,K,!0,P===n),h(K,pe,!1),P=pe;L(z,null)}}function hn(e){return()=>{let o=e=e+1831565813|0;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Pa=.42;function vn({albedo:e,orm:o,height:f,n:t},T,d,n,a){let s=t/2,m=2*Pa;for(let x=0;x<s;x++)for(let M=x*t+s;M<(x+1)*t;M++)e[M*4+3]=0,f[M]=0;return function(M,k,C,N,_=!1,j=0){let U=Math.hypot(C,N);if(!U)return;let E=_?Math.max(.6/s,d*.018):U*(j?.5:T),Q=_?.68:.78+.36*n(),ie=w=>Math.floor((.5+w/m)*s),oe=Math.max(1,ie(M+Math.min(0,C)-E)),H=Math.min(s-2,ie(M+Math.max(0,C)+E)),de=Math.max(a&&_?0:1,Math.floor((k-E)*s)),le=Math.min(s-2,Math.ceil((k+N+E)*s));for(let w=de;w<=le;w++){let p=(w+.5)/s-k;for(let R=oe;R<=H;R++){let z=((R+.5)/s-.5)*m-M,I=(z*C+p*N)/(U*U),B=.5+(z*N-p*C)/(2*U*E);if(I<0||I>=1||B<0||B>=1||_&&a&&E*(1-.46*I)>.6/s&&Math.abs(B-.5)>.5-.23*I)continue;let v=(Math.floor(I*s)+(j>>1)*s)*t+Math.floor(B*s)+j%2*s,$=_?255:e[4*v+3];if(!$)continue;let L=w*t+s+R;for(let h=0;h<3;h++)e[4*L+h]=(_&&a?a[h]:e[4*v+h])*Q,o[4*L+h]=_&&a?[230,190,0][h]:o[4*v+h];e[4*L+3]=$,f[L]=_?.04:f[v]*d}}}}function Va(e,o,f,t){let T=hn(e.seed+73129),d=!1,n=o.branchlet||o.spruce||o.pine,a=n?.42:Math.min(.65,(o.width??.36)*(d?1.55:1)),s=e.cardLeaves,m=Math.min(.36,(d||n?1.43:.93)/Math.sqrt(s))*(a<.18?1.12:1),x=[1,3,5].map(j=>parseInt(e.youngBark.slice(j,j+2),16)),M=vn(f,a,m,T,x),k=.98-m,C=(T()-.5)*.12,N=Math.min(10,Math.ceil((s-1)/(d?2:3))),_=[];M(0,0,C,k,!0);for(let j=0;j<N;j++){let U=j%2?1:-1,E=.1+.78*(j+T()*.5)/N,Q=C*E,ie=k*E,oe=U*(.21-.13*E)*(.78+T()*.28)*(d||n?.75:1),H=Math.min(.18,(k-ie)*.76);M(Q,ie,oe,H,!0);let de=Math.ceil((s-1-j)/N);for(let le=0;le<de;le++){let w=(le+1)/de,p=U*((le%2?.06:.91)+.52*(T()-.5)),R=Q+oe*w,z=ie+H*w,I=Math.min(m*(.78+T()*.3),.98-z,(Pa-Math.abs(R)-.01)/Math.hypot(Math.sin(p),a));_.push([R,z,I*Math.sin(p),I*Math.cos(p)])}}for(let[j,U,E,Q]of _)M(j,U,E*.19,Q*.19,!0);for(let j of _)M(...j);if(M(C,k,-C,m),t){let j=e.organ!=="native"?e.organDensity:e.season?.45*Math.max(e.season.flowerOpen,e.season.seedFrac):o.bloom??.14,U=e.organ==="native"?.7:Math.min(1,e.organSize*.7);for(let[E,Q,ie,oe]of _)T()<j&&M(E,Q,ie*U,oe*U,!1,2+(T()<.5?0:1))}}function Ca({vec:e,shader:o,texture:f,add:t,finish:T,low:d,kind:n}){let{sin:a,cos:s}=Math,m=n==="room",x=n==="jp",M=m?[.017,.166,-.986]:x?[-.162,.188,-.969]:[-.182,.106,-.977],k=[],C=[],N=[],_=[],j=[],U=e(...M).normalize();function E(w,p,R,z,I,B=!1){let v=p.clone().sub(w).normalize(),$=e(-a(R),0,s(R)),L=w.distanceTo(p)+z*1.14;for(let h=0;h<(d||!B&&w.z<-4.3||!B&&w.x>3.5||w.x<-4.85?1:2);h++){let b=$.clone().applyAxisAngle(v,R*13.4+h*1.57),F=b.clone().cross(v),r=_.length/24%4,u=k.length/3;for(let c=0;c<=2;c++)for(let S=-1;S<=1;S++){let W=c/2,A=w.clone().addScaledVector(v,L*W).addScaledVector(b,L*S*.42).addScaledVector(F,-L*S*S*.11);A.y+=.043*c*(2-c)-.037*W*W,B&&(A.x=Math.min(-2.13,A.x)),k.push(...A.toArray()),C.push((r%2+.5+.49*S)/2,((r>>1)+.012+.976*W)/2),j.push(b.dot(U),v.dot(U)),N.push(W,3*w.x+1.6*w.z+w.y,I*(1+.28*b.y),S);let X=u+3*c+S+1;S>-1&&c>0&&_.push(X-4,X-3,X,X-4,X,X-1)}}}function Q(w){let p=f(512,512,v=>{let h=new Uint8ClampedArray(1048576),b=new Float32Array(512*512),F=new Uint8Array(512*512*4);for(let r=0;r<256;r++)for(let u=0;u<256;u++){let c=r/256,S=u/256*2-1,W=Math.pow(Math.max(0,Math.sin(Math.PI*(c-.085)/.91)),.68)*(1.26-.6*c);if(c<.085||c>.995||Math.abs(S)>W)continue;let A=.64+.29*c+.13*S+.14*Math.exp(-Math.abs(S)*35)+.12*(Math.abs(S)/W)**5+.04*Math.cos(38*(c-Math.abs(S)*.23));h.set([68*A,190*A,164*A,255],4*(r*512+u))}if(w){v.drawImage(w.image,0,0,256,256);let r=v.getImageData(0,0,256,256).data;for(let u=0;u<65536;u++){let c=(Math.floor(u/256)*512+u%256)*4,S=((255-Math.floor(u/256))*256+u%256)*4;h[c+1]=r[S],h[c+3]=r[S+3]}}for(let r=0;r<4;r++){Va({seed:734+r*23,cardLeaves:(x?8:m?10:11)+r*2,youngBark:"#364545"},{width:x?.455:m?.285:.33},{n:512,albedo:h,height:b,orm:F},!1);let u=v.createImageData(256,256);for(let W=0;W<256;W++)u.data.set(h.subarray((W*512+256)*4,(W*512+512)*4),(255-W)*256*4);let c=u.data,S=(W,A)=>W<0||W>=256||A<0||A>=256?0:c[(A*256+W)*4+3]/255;for(let W=0;W<256;W++)for(let A=0;A<256;A++){let X=4*(W*256+A);if(!c[X+3])continue;let Y=0,D=0;for(let P=1;P<=5;P++)Y+=S(A-P,W)-S(A+P,W),D+=S(A,W+P)-S(A,W-P);c[X]=128+25*Y,c[X+2]=128+25*D}v.putImageData(u,r%2*256,(1-(r>>1))*256)}}),R=new Oe;for(let[v,$,L]of[["position",k,3],["uv",C,2],["twig",N,4],["sunUV",j,2]])R.setAttribute(v,new Ke($,L));R.setIndex(_);let B=o(`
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
    
    vec3 c=leaf.g*${m?"vec3(.014,.073,.113)":x?"vec3(.038,.093,.092)":"vec3(.019,.084,.085)"}*light;
    float rim=max(0.,dot(2.*leaf.rb-vec2(1.004*leaf.a),ray));
    float exposure=${m?"smoothstep(3.2,6.1,wp.y+.09*wp.x)":x?"smoothstep(1.47,2.95,wp.y-.19*wp.x)":"smoothstep(1.44,3.07,wp.y-.11*wp.x)"};
    c+=vec3(.046,.103,.155)*rim*light*(.12+.88*exposure)*(1.-rain*.6);
    c+=vec3(.005,.009,.023)*leaf.g*light*exposure;
    gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.18),leaf.a*.87);
    ${T}
   }`,{side:Ue,transparent:!0,depthWrite:!1,uniforms:{atlas:{value:p}}});B.forceSinglePass=!0,t("\u0412\u0435\u0442\u0432\u0438 \u0432 \u043B\u0443\u043D\u043D\u043E\u043C \u0441\u0432\u0435\u0442\u0435",R,B,2)}let ie=172817;function oe(){return(ie=Math.imul(ie,1664525)+1013904223>>>0)/4294967296}function H(w,p,R,z){let I=d?4:z?1:3,B=(m&&p.x>-2.85&&p.x<0?.69:1)*(m?.096:x?.121:.131)*R*(d?1.17:1);for(let v=0;v<I;v++){let $=6.283*oe()+v*2.39;m&&p.x>-2.95&&p.x<0&&s($)>0&&($=Math.PI-$);let L=v?w.clone().lerp(p,.38+.62*oe()):p,h=v===0?.37+.34*oe():oe()*.79-.42,b=L.clone().add(e(s($),h,a($)).multiplyScalar(B*(.43+.28*oe())));E(L,b,$,B*(.27+.11*oe()),(.41+.43*oe())*(z?.74:1))}}function de(w,p){let R=p.clone().sub(w),z=Math.atan2(R.z,R.x);E(w,p,z,.112,.55+.23*oe(),!0)}function le(w){if(oe()>.42)return;let p=w[2],R=w[3],z=Math.atan2(R.z-p.z,R.x-p.x)+oe()-.5;E(p,R,z,.134,.63+.23*oe())}return{spray:H,apple:de,maple:le,submit:Q}}function Da({materials:e,texture:o,shader:f,add:t,finish:T,branch:d,vec:n,low:a,lunarCrown:s}){let m=642795,x=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,{sin:M,cos:k,PI:C}=Math,N=o(512,512,r=>{r.translate(256,329);for(let u=-3;u<=3;u++){r.save(),r.rotate(u*.64);let c=[306,268,217,144][Math.abs(u)],S=c*(u===0?.178:.189);r.beginPath(),r.moveTo(0,0);for(let A=1;A<=48;A++){let X=A/48,Y=S*Math.pow(M(C*Math.pow(X,.82)),1.54);r.lineTo(Y*(A%2?1.09:.94),-c*X)}for(let A=47;A>=0;A--){let X=A/48,Y=S*Math.pow(M(C*Math.pow(X,.82)),1.54);r.lineTo(-Y*(A%2?1.08:.95),-c*X)}r.closePath();let W=r.createLinearGradient(0,0,0,-c);W.addColorStop(0,"#705a43"),W.addColorStop(.51,"#a87148"),W.addColorStop(1,"#ffb075"),r.fillStyle=W,r.fill(),r.strokeStyle="#ffcb9c",r.lineWidth=1.5,r.stroke(),r.clip();for(let A=1;A<13;A++)for(let X of[-1,1])r.strokeStyle="rgba(254,201,125,.74)",r.lineWidth=2.1,r.beginPath(),r.moveTo(0,-c*A/15),r.quadraticCurveTo(X*S*.7,-c*(A/15+.065),X*S,-c*(A/15+.24)),r.stroke();r.beginPath(),r.moveTo(0,0),r.lineTo(0,-c),r.strokeStyle="#ffd49a",r.lineWidth=3.1,r.stroke(),r.restore()}r.beginPath(),r.moveTo(0,-4),r.lineTo(0,179),r.lineWidth=7,r.strokeStyle="#aa7540",r.stroke()});N.anisotropy=4;let _=[],j=[],U=[],E=[],Q=[],ie=[.024,.016,.028],oe=n(-1.36,-.4,-3.77),H=n(-1.22,1.04,-3.68),de=[],le=[],w=[],p=[],R=[],z=[];function I(r,u,c){let S=new ro(r),W=28,A=12,X=S.getLength(),Y=S.computeFrenetFrames(W,!1);for(let D=0;D<=W;D++){let P=D/W,pe=S.getPointAt(P),K=u+(c-u)*P;for(let ae=0;ae<=A;ae++){let g=ae*2*C/A,V=Y.normals[D].clone().multiplyScalar(k(g)).addScaledVector(Y.binormals[D],M(g)),i=pe.clone().addScaledVector(V,K*(1+.038*k(g*5+P*5)+.028*M(g*3+P*11))),y=p.length/3,O=y+1,Z=Y.normals[D].clone().multiplyScalar(-M(g)).addScaledVector(Y.binormals[D],k(g));de.push(ae/A,P*X/.83),le.push(...V.toArray()),w.push(...Z.toArray()),p.push(...i.toArray());let re=n(-.392,.53,-3.22).sub(i),ee=Math.max(0,V.dot(re.clone().normalize()))*Math.exp(-.91*re.lengthSq()),fe=Math.max(0,V.dot(n(.46,.51,-.71)));z.push(.011+.135*ee+.014*fe,.009+.06*ee+.038*fe,.023+.019*ee+.085*fe),D>0&&ae<A&&R.push(y,O,y-A-1,O,O-A-1,y-A-1)}}return S}let B=I([oe,n(-1.31,.27,-3.82),n(-1.23,.7,-3.79),H,n(-1.36,1.47,-3.67),n(-1.12,1.89,-3.75),n(-1.23,2.24,-3.79)],.117,.028);for(let[r,[u,c,S,W]]of[[.45,3.15,1.43,.43],[.47,-.48,1.6,.47],[.53,1.88,.96,.46],[.56,.54,1.22,.58],[.64,3.7,1.27,.64],[.68,-1.34,1.34,.49],[.71,2.74,1.43,.39],[.76,-.28,1.26,.39],[.78,1.29,.94,.33],[.91,3.49,.95,.43],[.96,.29,.84,.42],[1,-1.49,.71,.32]].entries()){let A=B.getPoint(u),X=n(k(c),0,M(c)),Y=n(-M(c),0,k(c)),D=(K,ae,g)=>A.clone().addScaledVector(X,S*K).addScaledVector(Y,ae).add(n(0,g,0)),P=D(.52,.05,W*.92);I([A,D(.2,-.05,W*.35),D(.36,.02,W*.78),P],.044,.019);let pe=new ua;pe.options.seed=348+r*63,Object.assign(pe.options.branch,{levels:2,length:[8,5.6,3.5],children:[7,5],radius:[.45,.54,.42],sections:[7,4,3],angle:[0,78,56],gnarliness:[.16,.22,.11]});for(let K of pe.grow()){let ae=K.sections.map(({origin:g})=>P.clone().addScaledVector(X,g.y*.053*S).addScaledVector(Y,g.x*.09).add(n(0,g.z*.041+.041*g.y-.0031*g.y*g.y-.002*g.x*g.x,0)));for(let g=1;g<ae.length;g++)d(ae[g-1],ae[g],K.sections[g-1].radius*.042,K.sections[g].radius*.042,ie,4);if(ae.length===4){s.maple(ae);for(let g=0;g<11;g++){let V=.13+.87*g/10,i=Math.min(2,Math.floor(V*3)),y=ae[i].clone().lerp(ae[i+1],V*3-i),O=c+2.4*g+x()*.51,Z=(.096+x()*.069)*(a?1.18:1),re=n(k(O),x()*.85-.68,M(O)).normalize(),ee=n(-M(O),x()*.92-.46,k(O)).normalize(),fe=x(),Pe=x(),ke=x();a&&ke<.35||Q.push({o:y,D:re,W:ee,s:Z,variation:fe,local:Pe,u:V})}}}}let v=new Oe;v.setAttribute("position",new Ke(p,3)),v.setAttribute("barkTone",new Ke(z,3)),v.setAttribute("uv",new Ke(de,2)),v.setAttribute("normal",new Ke(le,3)),v.setAttribute("ringT",new Ke(w,3)),v.setIndex(R),t("\u041A\u043B\u0451\u043D \xB7 \u043A\u043E\u0440\u0430",v,f(`
 attribute vec3 barkTone;
 attribute vec3 ringT;
 varying vec3 wp,c,radial,tangent;
 varying vec2 st;
 void main(){
  wp=position;c=barkTone;st=uv;radial=normal;tangent=ringT;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
 `,`
 uniform sampler2D skin,grainN,grainR;
 varying vec3 wp,c,radial,tangent;
 varying vec2 st;
 void main(){
  vec3 tex=texture2D(skin,st).rgb;
  vec3 surface=texture2D(grainR,st).rgb;
  vec2 slope=texture2D(grainN,st).xy*2.-1.;
  vec3 N=normalize(radial);
  vec3 T=normalize(tangent-N*dot(tangent,N));
  vec3 B=normalize(cross(N,T));
  vec3 g=normalize(N+.86*(slope.x*T+slope.y*B));
  vec3 V=normalize(cameraPosition-wp),L=normalize(vec3(.46,.51,-.71));
  vec3 light=normalize(lamp-wp);
  float nearL=exp(-.91*dot(lamp-wp,lamp-wp));
  float rough=clamp(surface.g-.17*rain,.49,.98);
  float relief=.81+.33*surface.r+.33*(surface.b-.5);
  vec3 pigment=clamp(vec3(4.75,5.75,6.42)*tex,vec3(.25),vec3(1.83));
  vec3 rgb=c*mix(vec3(1.),pigment,.72)*relief;
  rgb*=max(.41,1.+.68*dot(g-N,L));
  rgb+=vec3(.093,.047,.016)*nearL*max(0.,dot(g,light))*(.45+.55*surface.r);
  rgb+=vec3(.027,.069,.119)*(1.-rough)*pow(max(0.,dot(g,normalize(V+L))),12.);
  gl_FragColor=vec4(aerial(rgb*(1.-rain*.18),wp),1.);
  `+T+`
 }`,{side:Ue,uniforms:{skin:{value:e.bark},grainN:{value:e.bark_n},grainR:{value:e.bark_r}}}));let $=new Map,L=r=>Math.floor(r/.195),h=(r,u,c)=>r+128*(u+128*c);for(let{o:r}of Q){let u=h(L(r.x),L(r.y),L(r.z));$.set(u,($.get(u)||0)+1)}for(let{o:r,D:u,W:c,s:S,variation:W,local:A,u:X}of Q){let Y=L(r.x),D=L(r.y),P=L(r.z),pe=0,K=r.x/.195-Y,ae=r.z/.195-P,g=r.y/.195-D;for(let y=0;y<2;y++)for(let O=0;O<2;O++)for(let Z=0;Z<2;Z++){let re=(y?K:1-K)*(O?ae:1-ae)*(Z?g:1-g);for(let ee=0;ee<4;ee++)pe+=re*($.get(h(Y+y,D+ee+Z,P+O))||0)/(1+ee*.36)}let V=(.445+.615*Math.exp(-pe*(a?.108:.078)))*(.87+.16*A),i=_.length/3;for(let y=0;y<=2;y++)for(let O of[-1,1]){let Z=y/2,re=r.clone().addScaledVector(u,S*Z).addScaledVector(c,O*.48*S);re.y+=S*(.15*M(Z*C)-.13*Z*Z-.1*O*O*Z),_.push(...re.toArray()),j.push((O+1)/2,Z),U.push(V,W,X)}for(let y=i;y<i+4;y+=2)E.push(y,y+1,y+2,y+1,y+3,y+2)}let b=new Oe;for(let[r,u,c]of[["position",_,3],["uv",j,2],["tone",U,3]])b.setAttribute(r,new Ke(u,c));b.setIndex(E);let F=f(`
 uniform float t,rain;attribute vec3 tone;varying vec3 wp,shade;varying vec2 st;
 void main(){
   wp=position;st=uv;shade=tone;
   float ph=wp.x*2.7+wp.z*1.95;
   float b=sin(.61*t+ph)+.37*sin(.94*t+2.3*ph);
   wp+=vec3(.008,.003,.006)*b*(.36+.64*uv.y)*(1.+rain*.52);
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,`
 uniform sampler2D leaf;varying vec3 wp,shade;varying vec2 st;
 void main(){
   vec4 m=texture2D(leaf,st,.48);
   float alpha=smoothstep(.035,.98,m.a);
   if(alpha<.085)discard;
   float v=m.r*.54+.485;
   vec3 norm=normalize(cross(dFdx(wp),dFdy(wp)));
   vec3 light=normalize(lamp-wp);
   float lit=exp(-.92*dot(lamp-wp,lamp-wp))*(.58+.32*abs(dot(light,norm)));
   float sky=abs(dot(norm,normalize(vec3(.41,.72,-.55))));
   vec3 base=mix(vec3(.011,.025,.021),vec3(.024,.056,.031),shade.y);
   vec3 glow=vec3(.31,.232,.081)*lit*(.82+.26*shade.z);
   float mass=.52+.26*sin(4.1*wp.x+wp.y*3.2+wp.z)+.22*cos(wp.x*2.6-4.3*wp.y+wp.z*2.);
   vec3 blue=vec3(.037,.086,.128)*(.14+.33*sky*sky+.25*mass)*smoothstep(1.14,2.49,wp.y);
   vec3 c=(base+glow+blue)*v*shade.x*(.86+.26*mass)+vec3(.003,.006,.02);

   float margin=1.-smoothstep(.0,.97,m.a);
   float rim=smoothstep(.15,.83,sky)*smoothstep(1.45,2.6,wp.y-.14*wp.x);
   c+=vec3(.034,.079,.12)*rim*(.19+margin)*shade.x;
   gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.24),alpha);
   `+T+`
 }`,{side:Ue,alphaToCoverage:!0,uniforms:{leaf:{value:N}}});return t("\u041A\u043B\u0451\u043D \xB7 \u043B\u0435\u0442\u043D\u044F\u044F \u043A\u0440\u043E\u043D\u0430",b,F),N}function Ra({shader:e,add:o,finish:f,low:t,bank:T}){let d=552914,n=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,{sin:a,cos:s,hypot:m}=Math,x=new Map,M=[],k=0,C=0;function N(p,R,z,I,B="mid",v=1,$=0){let L=Math.floor(n()*Math.min(4,fa[p].variants)),h=6.283*n(),b=.79+.35*n(),F=n();if(t&&(p==="meadow"&&F<.31||F<.23&&p!=="whiteWaterLily"&&p!=="yellowIris"))return;let r=t?B==="near"?"mid":"far":p==="redClover"||p==="plantain"||p==="sedge"?"far":B,u=p+L+r;x.has(u)||x.set(u,pa(p,{variant:L,lod:r,maturity:.64}));let c=x.get(u);p==="meadow"&&F<.14||(M.push({name:p,shape:c,x:R,z,y:$,scale:I,width:v,yaw:h,gain:b}),k+=c.attributes.organ.length,C+=c.index.length)}function _(p,R,z,I,B="mid",v=1){let $=T(R,z);N(p,$.x,$.z,I,B,v,$.y-.014)}for(let[p,R]of[[2.34,.31],[2.98,.17],[3.57,.26],[4.39,.49],[.77,.56],[1.38,.22]]){for(let z=0;z<8;z++)_("sedge",p+R*(n()-.5),1.01+n()*.16,.37+n()*.33,"far");for(let z=0;z<4;z++)_("woodFern",p+R*(n()-.5),1.16+n()*.136,.48+n()*.37,"mid");for(let z=0;z<3;z++)_("arrowhead",p+R*(n()-.5),1+n()*.04,.49+n()*.36,"mid")}for(let[p,R]of[[2.34,4],[2.82,3],[3.59,4],[4.36,5],[.86,4],[1.4,3]]){for(let z=0;z<R;z++)_("yellowIris",p+.046*(z-R*.5),1.019+n()*.046,.39+.32*n(),"near",1.04);for(let z=0;z<3;z++)_("floweringRush",p-.115+n()*.12,1+n()*.048,.41+.22*n(),"mid")}for(let p of[2.28,3.54,3.73,4.2,.89])_("butterbur",p,1.22,.55,"far"),_("hartsTongue",p-.07,1.13,.77,"far");for(let[p,R,z]of[[.82,-3.28,.75],[.69,-3.54,.47],[1.59,-4.41,.84],[1.88,-4.55,.59],[2.57,-2.61,.71]])N("whiteWaterLily",p,R,z,"near",1,-.18);let j=new Oe;function U(p,R){let z=new Float32Array(k*R);return j.setAttribute(p,new pt(z,R)),z}let E=U("position",3),Q=U("pigment",3),ie=U("sway",1),oe=k>65535?new Uint32Array(C):new Uint16Array(C),H=0,de=0;for(let{name:p,shape:R,x:z,z:I,y:B,scale:v,width:$,yaw:L,gain:h}of M){let{position:b,normal:F,color:r,organ:u}=R.attributes,c=s(L),S=a(L),W=Math.max(.02,R.bounds.max[1]);for(let A=0;A<u.length;A++){let X=A*3,Y=3*(A+H),D=b[X+1],P=Math.max(0,D/W),pe=b[X]*$*v,K=b[X+2]*$*v;if(p==="meadow"){let O=(A^1)*3,Z=.73-.96*Math.pow(P,3);pe+=(b[X]-b[O])*Z*$*v,K+=(b[X+2]-b[O+2])*Z*$*v,D*=.74+.18*h}E[Y]=z+c*pe-S*K,E[Y+1]=B+D*v,E[Y+2]=I+S*pe+c*K;let ae=u[A]===3,g=(.36+.61*Math.min(1,P*1.6))*(.76+.24*Math.abs(F[X+1]))*h,V=r[X],i=r[X+1],y=r[X+2];if(Q[Y]=g*(ae?V*.3+.045*y:.046*V+.012*i),Q[Y+1]=g*(ae?i*.38+.049*y:.238*i),Q[Y+2]=g*(ae?y*.434+.08*i:.22*y+.152*i),ae&&p==="yellowIris"&&(Q[Y]=g*(.31*V+.051*i),Q[Y+1]=g*(.266*V+.045*i),Q[Y+2]=g*(.16*V+.11*i)),ae&&p==="chicory"&&(Q[Y+1]+=.063*g,Q[Y+2]+=.143*g),p==="whiteWaterLily"&&!ae){let O=.72+.27*Math.abs(F[X+1])+.11*Math.sin(52*pe+31*K);Q[Y]=.023*O,Q[Y+1]=(.079+.172*i)*O,Q[Y+2]=(.074+.226*i)*O}ie[A+H]=p==="whiteWaterLily"?0:P*P*Math.min(.029,v*W*.045)}for(let A of R.index)oe[de++]=H+A;H+=u.length}j.setIndex(new pt(oe,1));let le=e(`
 uniform float t,rain,inside; const vec2 lampXZ=vec2(-.392,-3.22);
 attribute vec3 pigment;attribute float sway;
 centroid varying vec3 wp,tone;
 void main(){
  vec3 p=position;
  float phase=1.57*p.x+.82*p.z;
  float breeze=sin(phase+t*.48)+.34*sin(phase*1.86+t*.76);
  float gust=.5+.5*sin(.43*t-.19*p.x+.38*sin(.71*t)); wp=p+sway*vec3(breeze+.93*gust*gust,-.07*breeze*breeze,.53*cos(t*.43+phase))*(1.+rain*.27);
  float nearLamp=exp(-1.55*dot(p.xz-lampXZ,p.xz-lampXZ));
  float backlight=exp(-.84*dot(p.xz-vec2(-1.21,.06),p.xz-vec2(-1.21,.06)));
  float warmth=nearLamp+.72*backlight*inside;
  tone=pigment*vec3(.69,1.,1.24)+warmth*vec3(1.38*pigment.r+.39*pigment.g,.53*pigment.g,.055*pigment.b);
  float transverse=.5+.5*sin(p.z*6.2+p.x*4.1);
  tone+=vec3(.008,.009,.006)*transverse*smoothstep(-.16,.19,p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,`
 centroid varying vec3 wp,tone;
 void main(){
   float veil=smoothstep(2.2,6.,length(cameraPosition-wp));
   vec3 c=mix(tone,vec3(.009,.036,.053),.37*veil);
   gl_FragColor=vec4(aerial(c,wp)*(1.-.25*rain),0.);
   `+f+`
 }`,{side:Ue,uniforms:{inside:{value:1}}});return{strip:o("\u0421\u0430\u0434 \u0438\u0440\u0438\u0441\u043E\u0432 \xB7 WeedsJS",j,le),inside:le.uniforms.inside}}function Ba({T:e,add:o,shader:f,world:t,finish:T,waves:d,eventTime:n,cx:a,cz:s,wy:m,low:x}){let M=new e.PerspectiveCamera,k=new e.Matrix4,C=new e.Vector4,N=new e.Vector4,_=new e.Plane,j=new e.Vector3(0,1,0),U=new e.Vector3,E=new e.Frustum,Q=new e.WebGLRenderTarget(1,1,{depthBuffer:!0}),ie=512,oe=new Uint8Array(ie*ie),H=new e.DataTexture(oe,ie,ie,e.RedFormat);H.magFilter=e.LinearFilter,H.minFilter=e.LinearMipmapLinearFilter,H.generateMipmaps=!0,H.needsUpdate=!0;function de(R,z,I,B,v){let $=((R-a)/5.2+.5)*ie,L=((z-s)/6.1+.5)*ie,h=I*ie/5.2,b=B*ie/6.1;for(let F=Math.max(0,Math.floor(L-b*2));F<Math.min(ie,L+b*2);F++)for(let r=Math.max(0,Math.floor($-h*2));r<Math.min(ie,$+h*2);r++){let u=Math.hypot((r-$)/h,(F-L)/b),c=v*Math.exp(-4.6*Math.max(0,u-.81)**2),S=F*ie+r;oe[S]=Math.round(255-(255-oe[S])*(1-c))}}let le=o("\u0412\u043E\u0434\u0430",new e.PlaneGeometry(5.2,6.1),f(t,`
   varying vec3 wp;varying vec2 st;
   uniform vec3 rings[5];uniform float now;
   uniform sampler2D reflection,shade;
   uniform mat4 mirrorVP;
   // Smooth, dispersive wave train, damped towards shore.
   vec2 wave(vec2 p,vec2 dir,float freq,float speed,float amp){
     float f=dot(p,dir)*freq;
     float aa=1.-smoothstep(.85,3.05,fwidth(f));
     return dir*cos(f+speed*t)*amp*aa;
   }
   vec2 drop(vec2 pos,float tick){
     vec2 id=floor(pos),v=fract(pos)-.5;
     vec3 key=texture2D(noiseTex,(id+.5)/256.).rgb;
     v-=.22*(key.xy-.5);
     float phase=fract(tick*(.7+.51*key.r)+key.z);
     float d=length(v),r=d-(.24+.14*key.g)*phase;
     float ring=sin(52.*r)*exp(-r*r*345.)*smoothstep(.0,.13,phase)*(1.-smoothstep(.4,1.,phase));
     return v/max(.009,d)*ring*(.48+.65*key.b);
   }
   void main(){
     vec2 p=wp.xz;
     float occ=texture2D(shade,vec2(st.x,1.-st.y)).r;
     vec2 cell=p-vec2(1.69,-3.87);
     float az=atan(cell.y/2.42,cell.x/1.79);
     float edge=length(cell/vec2(1.79,2.42))/(1.+.087*sin(3.*az+.57)+.069*cos(4.*az-.28)+.044*cos(7.*az));
     float deep=(1.-smoothstep(.67,1.05,edge))*(1.-.86*occ);
     vec2 wind=p+vec2(.036*sin(p.y*6.+t*.42),.023*sin(p.x*7.-t*.38));
     vec2 slope=wave(wind,vec2(.21,.978),21.,.85,.009)
       +wave(wind,vec2(-.43,.903),33.,-1.11,.007)
       +wave(wind,vec2(.77,.638),52.,1.26,.004)
       +wave(wind,vec2(-.137,.99),93.,-1.74,.005)
       +wave(wind,vec2(.304,.953),138.,2.15,.0036)
       +wave(wind,vec2(.09,.996),217.,-2.56,.0027);
     slope*=(.55+.45*deep)*(1.+rain*.72);
     vec2 touch=vec2(0.);
     for(int i=0;i<5;i++){
       vec3 r=rings[i];float age=now-r.z;
       vec2 diff=p-r.xy;float radius=length(diff);
       float front=radius-.46*age;
       float env=exp(-abs(front)*10.-.77*age)*smoothstep(0.,.11,age);
       touch+=diff/max(radius,.001)*sin(front*84.)*env;
     }
     float filterRain=1.-smoothstep(.005,.022,length(fwidth(p)));
     vec2 taps=vec2(0.);
     if(rain>.001)taps=rain*filterRain*(drop(p*3.,t*.98)+drop(p*4.1+17.,t*1.22));
     // Viewed from indoors the footprint is long and narrow. Resolve the
     // short waves into the reflected sky instead of showing coherent stripes.
     vec3 toEye=cameraPosition-wp;
     float farView=smoothstep(3.85,6.6,length(toEye));
     vec2 slowUV=p*vec2(14.,6.8)+vec2(.12*t,-.28*t);
     slowUV+=.37*vec2(sin(9.*p.y+5.*p.x+.41*t),cos(8.*p.x-3.*p.y-.27*t));
     vec2 slow=texture2D(noiseTex,slowUV/256.).rg-.5;
     vec2 detail=texture2D(noiseTex,(slowUV*vec2(2.6,2.1)+slow*.71+vec2(-.35,.67)*t)/256.).rg-.5;
     vec2 drift=slow*.029+detail*.016;
     slope=mix(slope,slope*.056+drift*.61,farView);
     slope+=.091*touch+.041*taps;
     vec3 n=normalize(vec3(slope.x,1.,slope.y));
     vec3 look=normalize(wp-cameraPosition),rd=reflect(look,n);
     float fres=pow(1.-clamp(-dot(look,n),0.,1.),4.);
     vec4 projected=mirrorVP*vec4(wp+vec3(slope.x*1.68,slope.y*1.55,0.),1.);
     vec2 uv=projected.xy/projected.w*.5+.5;
     vec2 px=1./vec2(textureSize(reflection,0));
     vec3 env=texture2D(reflection,uv).rgb*.5;
     env+=.25*(texture2D(reflection,uv+px).rgb+texture2D(reflection,uv-px).rgb);
     float haze=noiseAt(p*2.7+vec2(t*.038,0.));
     float gleam=.5+slow.y;
     vec3 c=mix(vec3(.002,.009,.017),vec3(.005,.027,.043),deep);
     c+=vec3(.003,.013,.018)*haze*(.22+.78*deep);
     c+=env*(.31+.51*fres)*vec3(.86,.95,1.);
     float trail=exp(-pow(abs(rd.x+.165)*5.,2.))*exp(-abs(rd.y-.225)*4.);
     c+=vec3(.018,.054,.082)*trail*(.34+.47*gleam+.32*haze);
     // Elongated moonlit ripples follow the wind, fading with the pixel footprint.
     vec2 run=vec2(p.x*16.,p.y*47.)+vec2(.082*t,.61*t);
     run.y+=1.14*sin(4.2*p.x+.58*t)+slope.y*24.+.46*sin(p.x*11.+p.y*9.+t*.42);
     float lineAA=1.-smoothstep(.41,2.1,fwidth(run.y));
     float rip=noiseAt(run)+.52*noiseAt(run*.54-vec2(.18*t,.36*t));
     float crest=smoothstep(.88,1.41,rip)*lineAA;
     float pool=exp(-dot((p-vec2(1.6,-4.24))*vec2(1.3,1.05),(p-vec2(1.6,-4.24))*vec2(1.3,1.05)));
     float shimmer=.33+.32*crest+.16*slope.y*22.;
     c+=vec3(.021,.064,.083)*pool*shimmer;
     c+=vec3(.007,.015,.022)*crest*(.29+deep);
     c+=vec3(.008,.021,.036)*smoothstep(.75,1.22,rip)*trail*lineAA;
     // At a shallow viewing angle the far bank and sky dominate the water.
     // Keep the reflection already projected from the real camera, including
     // occlusion by plants. Only the broad sky light is approximated.
     vec3 reflected=env*vec3(1.14,1.26,1.29);
     vec3 deepWater=vec3(.0015,.006,.014)+deep*vec3(.001,.003,.006);
     vec3 lake=deepWater+reflected*(.81+.85*fres);
     float aperture=exp(-pow(abs(rd.x+.063)*11.,2.));
     vec2 offset=vec2((rd.x+.069)*76.,(rd.y-.162)*84.);
     float disc=1.-smoothstep(.25,1.43,length(offset));
     float fringe=exp(-dot(offset,offset)*.22);
     float flash=smoothstep(.22,.79,.43+detail.x*.57+slow.y*.45+slope.y*9.);
     vec3 sky=vec3(.013,.042,.062)*fringe+vec3(.004,.009,.014)*aperture;
     sky+=vec3(.104,.191,.243)*disc*(.32+flash*.76);
     lake+=sky*(.22+.78*deep);
     c=mix(c,lake,farView);
     c*=1.-rain*.27;
     vec3 ray=normalize(lamp-wp);
     vec3 delta=rd-ray;
     c+=vec3(.94,.48,.126)*exp(-dot(delta,delta)*146.);
     c+=vec3(.077,.037,.009)*exp(-dot(delta,delta)*19.);
     // The little warm track is fragmented by the same surface normals.
     vec2 path=(p-vec2(.208,-2.62)+vec2(.24*(p.y+2.62),0.))*vec2(10.8,3.8);
     c+=vec3(.65,.329,.082)*exp(-dot(path,path))*(.043+1.53*crest*crest);
     // Smaller, broken highlights local to the two light paths.
     float fleck=noiseAt(vec2(p.x*35.+t*.21,run.y*1.35));
     float speck=smoothstep(.955,1.,fleck*.77+rip*.25)*lineAA;
     c+=vec3(.13,.21,.23)*speck*(pool+.12)*(1.-farView);
     c+=vec3(.71,.34,.12)*speck*exp(-dot(path,path)*.14);
     c*=1.-.46*occ;
     c+=vec3(.012,.036,.044)*exp(-pow(abs(occ-.69)*7.,2.))*(.25+crest);
     c+=vec3(.063,.15,.23)*(max(0.,touch.y)+.32*length(taps));
     gl_FragColor=vec4(c,1.);
     ${T}
   }`,{uniforms:{rings:{value:d},now:n,reflection:{value:Q.texture},mirrorVP:{value:k},shade:{value:H}}}));le.rotation.x=-Math.PI/2,le.position.set(a,m,s);let w=new e.Box3(new e.Vector3(a-2.53,m-.01,s-3.04),new e.Vector3(a+2.53,m+.01,s+3.04));function p(R,z,I,B,v,$){if(I.updateMatrixWorld(),E.setFromProjectionMatrix(k.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),!E.intersectsBox(w)||I.position.y<=m)return;let L=R.domElement,h=Math.min(.78,(x||$?640:1376)/Math.max(L.width,L.height));Q.setSize(Math.max(1,Math.round(L.width*h)),Math.max(1,Math.round(L.height*h))),M.position.copy(I.position),M.position.y=2*m-I.position.y,I.getWorldDirection(U),U.y*=-1,M.up.set(0,1,0).applyQuaternion(I.quaternion),M.up.y*=-1,M.lookAt(U.add(M.position)),M.updateMatrixWorld();let b=M.projectionMatrix.copy(I.projectionMatrix);_.set(j,-m-.001).applyMatrix4(M.matrixWorldInverse),C.set(_.normal.x,_.normal.y,_.normal.z,_.constant),N.set(Math.sign(C.x),Math.sign(C.y),1,1).applyMatrix4(I.projectionMatrixInverse),C.multiplyScalar(2/C.dot(N));let F=b.elements;F[2]=C.x,F[6]=C.y,F[10]=C.z+1,F[14]=C.w,M.projectionMatrixInverse.copy(b).invert(),k.multiplyMatrices(b,M.matrixWorldInverse);let r=R.getRenderTarget(),u=R.shadowMap.enabled,c=z.children.filter(S=>S.visible&&S!==B&&S!==v&&!S.isLight);try{le.visible=!1;for(let S of c)S.visible=!1;R.shadowMap.enabled=!1,R.setRenderTarget(Q),R.render(z,M)}finally{R.setRenderTarget(r),R.shadowMap.enabled=u,le.visible=!0;for(let S of c)S.visible=!0}}return{water:le,contact:de,reflect:p,dispose(){Q.dispose(),H.dispose()}}}function Fa({low:e,shader:o,add:f,finish:t,texture:T}){let d=814225;function n(){return(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296}let a=(h,b)=>h+(b-h)*n(),{sin:s,cos:m,sqrt:x,exp:M,PI:k}=Math,C=k*2,N=(h,b)=>[h[0]*b,h[1]*b,h[2]*b],_=o(`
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
     float reach=abs(flex)*(1.+rain*.27);
     vec3 bend=vec3(.012*wave,.004*sin(phase+.48*t+.8),.007*sin(.86*phase+.395*t));
     float gust=.5+.5*sin(.43*t-.19*p.x+.38*sin(.71*t)); bend.x+=.026*gust*gust+.007*sin(.86*t+.52*phase); wp=p+reach*bend*vec3(1.,1.-.78*meadow,1.);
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
     float k=1.+(.135+.076*textureWeight)*shade+(.074+.037*textureWeight)*marks;
     gl_FragColor=vec4(aerial(c*k,wp)*(1.-rain*.22),0.);
     ${t}
   }`,{side:Ue});function j(){let h=[],b=[],F=[],r=[];function u(A,X,Y,D,P,pe){return h.push(A,X,Y),b.push(D[0]*P,D[1]*P,D[2]*P),F.push(pe),F.length-1}function c(A,X,Y){r.push(A,X,Y)}function S(A,X){r.push(A,A+1,X,X,A+1,X+1)}function W(A){let X=new Oe;for(let[Y,D,P]of[["position",h,3],["pigment",b,3],["flex",F,1]])X.setAttribute(Y,new Ke(D,P));X.setIndex(r),X.computeBoundingSphere(),X.boundingSphere.radius+=.05,f(A,X,_,1),h.length=b.length=F.length=r.length=0}return{v:u,face:c,strip:S,put:W}}let U=j(),E=j(),Q=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function ie(h,b,F,r,u,c,S,W,A,X,Y){let D=m(r),P=s(r),pe=a(-.63,.63),K=U.v;function ae(g,V,i){let y=c*(W*g+.41*g*(1-g)+V*pe*.46-.12*Math.abs(V));return K(h+D*c*g-P*S*V,b+y,F+P*c*g+D*S*V,A,i,X*(1+.14*g))}if(Y){let g=ae(.32,0,.91);for(let[V,i]of Q)ae(V,i,.68+.48*V+.12*i+.11*u);for(let V=0;V<12;V++)U.face(g,g+V+1,g+(V+1)%12+1)}else{let g=ae(0,0,.54);ae(.43,-.62,.77),ae(.45,0,1.05),ae(.45,.62,.87),ae(1,0,1.17),U.face(g,g+1,g+2),U.face(g,g+2,g+3),U.face(g+1,g+4,g+2),U.face(g+2,g+4,g+3)}}let oe=[],H=[],de=[],le=[],w=T(512,512,h=>{function b(r,u,c,S,W){let A=r+S*m(c),X=u+S*s(c);if(h.beginPath(),h.moveTo(r,u),h.lineTo(A,X),h.lineWidth=W*.81,h.strokeStyle="rgba(36,36,36,.87)",h.stroke(),W>0)for(let Y=-1;Y<=1;Y++){let D=Y===0?1:a(.57,.98);b(r+(A-r)*D,u+(X-u)*D,c+Y*a(.44,.9)+a(-.17,.17),S*a(.46,.79),W-1)}if(W<2)for(let Y=0;Y<12;Y++){let D=C*n(),P=a(3,24),pe=A+m(D)*P,K=X+s(D)*P*.69,ae=Math.floor(a(119,193)*(.55+.47*(1-K/512)));h.fillStyle="rgb("+ae+","+ae+","+ae+")",h.beginPath(),h.ellipse(pe,K,a(5,12),a(2.4,6.3),D*.72,0,C),h.fill()}}for(let r=0;r<16;r++)b(256,351,a(-k-.32,.36),a(53,99),3);h.globalCompositeOperation="destination-in",h.translate(256,256),h.scale(1,.95);let F=h.createRadialGradient(0,0,172,0,0,249);F.addColorStop(0,"white"),F.addColorStop(.77,"rgba(255,255,255,.82)"),F.addColorStop(1,"#ffffff00"),h.fillStyle=F,h.fillRect(-256,-270,512,540)}),p=o(`
    centroid varying vec2 st;
    centroid varying vec3 c,wp;
    attribute vec3 pigment;uniform float t;
    void main(){
      wp=position;
      wp.x+=.0045*sin(.42*t-wp.x+wp.z*.6)*uv.y;
      st=uv;c=pigment;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,`
    centroid varying vec2 st;
    centroid varying vec3 c,wp;
    uniform sampler2D arbor;
    void main(){
      vec4 b=texture2D(arbor,st,.65);
      vec3 leaf=c*(.633+.58*b.r)*(.92+.09*sin(wp.x*2.7+wp.y*2.3+wp.z));
      gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),b.a);
      ${t}
    }`,{side:Ue,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:w}}});p.forceSinglePass=!0;function R(h,b,F,r,u,c,S,W){let A=F<-8;!A&&b<1&&(u*=.84,b-=.06,c=Math.min(c,.72)),A&&b<1.9&&(b-=.16,u*=.83);let Y=n()*C;for(let D=0;D<(A||e?2:3);D++){let P=D===0?Math.atan2(W,r):Y+D*2.39,pe=m(P),K=s(P),ae=D===0?0:a(.07,.21),g=D===0?1.18:a(.67,.97),V=h+ae*K*r,i=b+a(-.075,.134)*u,y=F-ae*pe*c,O=a(-.27,.27);for(let Z=0;Z<=2;Z++)for(let re=0;re<=2;re++){let ee=oe.length/3,fe=(re-1)*.5*g,Pe=(Z-1)*.5*g,ke=.34*(1-2.8*fe*fe-2.8*Pe*Pe);oe.push(V+r*(fe*pe-K*ke),i+u*(Pe+O*fe+.105*ke),y+c*(fe*K+pe*ke)),H.push(re*.5,Z*.5);let De=(.81+.42*Pe+.13*fe)*(.71+D*.114);de.push(S[0]*De,S[1]*De,S[2]*De),re&&Z&&le.push(ee-4,ee-3,ee,ee-4,ee,ee-1)}}}function z(){let h=new Oe;for(let[b,F,r]of[["position",oe,3],["pigment",de,3],["uv",H,2]])h.setAttribute(b,new Ke(F,r));h.setIndex(le),f("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",h,p,0),oe.length=H.length=de.length=le.length=0}function I(h,b,F,r,u,c,S,W){let A=S===.026,X=F<-8,Y=F>-4.7;h+=S*.45;let D=r*.74+Math.abs(W)*.48,P=.5+.5*s(h*3.8+F*2+b*4.3),pe=(X?.21:Y?1:.56)*(.81+.24*P),K=A?.91+P*.09+.06*m(3*b+F*4):.97,ae=[c[0]*K*.86,c[1]*K,c[2]*K*(.89+.14*P)];if(A){let i=.72+.13*m(b*6.6+h*2.7+F*2.9)+.12*s(h*5.2-b*3.1+F*.44);ae[0]=.6*ae[0]+.4*i*.026,ae[1]=.54*ae[1]+.46*i*.11,ae[2]=.57*ae[2]+.43*i*.114}if(!A){let i=d;d=Math.abs(Math.floor(F*41235+h*71276+b*419))%4294967296,R(h,b,F,r,u,D,ae,W),d=i;return}let g=e?12:19,V=n()*C;for(let i=0;i<g;i++){let y=V+2.39996*i+a(-.34,.34),O=m(y),Z=s(y),re=a(.035,.321),ee=a(-.19,.25)-.51*(re-.19),fe=Math.min(.103,r*a(.19,.331)),Pe=.74+.49*ee+.12*O-.054*Z,ke=a(.82,1.12),De=N(ae,Math.max(.4,Pe)*a(.94,1.13));De[2]*=ke,De[0]*=1.99-ke,ie(h+O*r*re,b+u*ee,F+Z*D*re,y+a(-.67,.67),O,fe,fe*a(.55,.78),a(-.71,.15),De,pe,!e||i%3===0)}}function B(){z(),U.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function v(h,b,F,r,u,c,S,W,A,X,Y,D){let P=m(r),pe=s(r),K=a(-.94,.94),ae=a(-.38,.38),g=E.v,V;for(let i=0;i<=Y;i++){let y=i/Y,O=c*(.36*y+.64*y*y),Z=u*y*(1+W*(1-y)),re=h+P*O,ee=F+pe*O,fe=b+Z,Pe=r+K*y+ae,ke=S*(.69+.75*y)*(1-y*y),De=-s(Pe)*ke,Fe=m(Pe)*ke,Ae=X*(.23+.82*y+.16*s(k*y)),Be=-D*y*y;if(i===Y){let Te=g(re,fe,ee,A,Ae,Be);E.face(V,V+1,Te)}else{let Te=g(re-De,fe,ee-Fe,A,Ae*.86,Be);g(re+De,fe+.29*ke,ee+Fe,A,Ae*1.12,Be),i&&E.strip(V,Te),V=Te}}}function $(h){d=51610;for(let b=0;b<(e?805:1350);b++){let F=n()*C,r=a(1.035,1.96),{x:u,y:c,z:S}=h(F,r);if(S>-1.26||S<-6.94||u>4.95)continue;let W=S>-4.1&&u<2.1,A=.5+.5*s(2.61*u+2.17*S+.35*m(S*5.7)),X=a(.126,.237)*(.81+.62*A),Y=n()*C,D=.5+.5*m(u*4.5-2*S),P=N([.014+.012*D,.088+.018*D,.104-.027*D],a(.59,1.09)),pe=W?e?7:11:7,K=a(.007,.015)*(e?1.22:1);for(let ae=0;ae<pe;ae++){let g=Y+2.4*ae+a(-.27,.27),V=(ae+1)/pe,i=X*(.21+V*.67),y=X*(1.12-.57*V)*a(.8,1.24),O=m(g),Z=s(g);v(u+O*.028,c-.033,S+Z*.028,g,y,i,K*a(.6,1.1),.15+V*1.67,P,a(.72,1.14)*(.86+.14*O),W?6:4,2.1*y)}}E.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function L(h){if(h.z<-6.8)return;let b=E.v;for(let F=0;F<(e?5:8);F++){let r=F*2.39996+h.x,u=m(r),c=s(r),S=a(.27,.48),W=N([.029,.11,.08],a(.54,.97)),A=e?7:10,X;for(let Y=0;Y<=A;Y++){let D=Y/A,P=S*D,pe=S*(.51*s(2.71*D)+.11*D),K=h.x+u*P,ae=h.z+c*P,g=h.y+pe-.013,V=.0037*(1-D*.77),i=-.54*D*D,y=.36+.64*s(D*2.12),O=b(K-c*V,g,ae+u*V,W,y,i);if(b(K+c*V,g,ae-u*V,W,y,i),Y&&E.strip(X,O),X=O,Y!==0)for(let Z of[-1,1]){let re=Z*S*(.047+.17*s(D*k))*a(.83,1.1),ee=(.165-.061*D)*S,fe=K+u*ee-c*re,Pe=ae+c*ee+u*re,ke=g+.039*S+.37*(1-D)*ee,De=y*a(.87,1.14),Fe=S*.044,Ae=O;for(let Be=1;Be<=3;Be++){let Te=Be*.25,Ie=Fe*s(Te*k)*(.78+.36*Te),Ne=K+(fe-K)*Te,Ye=g+(ke-g)*Te+Ie*.68,it=ae+(Pe-ae)*Te,ot=b(Ne-u*Ie,Ye,it-c*Ie,W,De*(.61+.28*Te),i);b(Ne+u*Ie,Ye-Ie*.45,it+c*Ie,W,De*(.82+.26*Te),i),Be===1?E.face(Ae,ot,ot+1):E.strip(Ae,ot),Ae=ot}E.face(Ae,Ae+1,b(fe,ke,Pe,W,De*.88,i))}}}}return{cluster:I,canopy:B,bank:$,fern:L}}function _a(e){let o=new Ct;o.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let f=We,t=(...q)=>new f(...q),T=Math.PI,d=19770624,n=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,a=(q,G)=>q+(G-q)*n(),s=q=>q[Math.floor(n()*q.length)],m=matchMedia("(pointer:coarse)").matches,x=[],M=[],k=[];function C(q,G,ne,J=!1){let te=document.createElement("canvas");te.width=q,te.height=G,ne(te.getContext("2d"),q,G);let Se=new ut(te);return J&&(Se.wrapS=Se.wrapT=oo),x.push(Se),Se}let N=C(256,256,(q,G,ne)=>{let J=q.createImageData(G,ne);for(let te=0;te<J.data.length;te+=4)J.data[te]=n()*256,J.data[te+1]=n()*256,J.data[te+2]=n()*256,J.data[te+3]=255;q.putImageData(J,0,0)},!0),_={value:0},j={value:0},U={value:0},E={t:_,rain:j,noiseTex:{value:N}},Q=`
    uniform float t,rain;
    uniform sampler2D noiseTex;
    float noiseAt(vec2 uv){return texture2D(noiseTex,uv/256.).r;}
    float gauss(vec2 x){return exp(-dot(x,x));}
    const vec2 moonRay=vec2(-.166,.189);
    const vec3 lamp=vec3(-.392,.53,-3.22);
    // Air scatters the cold skylight most strongly just above the ground.
    // Warm windows keep their contrast while unlit walls recede.
    vec3 aerial(vec3 c,vec3 p){
      vec3 v=p-cameraPosition;
      float farAir=smoothstep(4.,21.,length(v));
      float layer=exp(-max(.0,p.y-.2)*.57);
      float halo=exp(-abs(v.x+v.z*moonRay.x)*.12);
      float fog=farAir*(.42+.267*layer+.081*rain);
      vec3 tint=mix(vec3(.006,.017,.041),vec3(.008,.024,.044),halo);
      float emit=smoothstep(.094,.76,max(c.r,c.g));
      return mix(c,tint,fog*(1.-.76*emit));
    }
 `,ie=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function oe(q,G,ne={}){let J=new mt({...ne,uniforms:{...E,...ne.uniforms},vertexShader:q,fragmentShader:Q+G});return k.push(J),J}function H(q,G,ne,J=0){let te=new Ze(G,ne);return te.name=q,te.renderOrder=J,te.receiveShadow=te.castShadow=!1,o.add(te),M.push(G),te}let de=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,w={value:C(512,512,(q,G,ne)=>{let J=q.createImageData(G,ne),te=J.data,Se=7429,Ve=Float32Array.from({length:65536},()=>(Se=Math.imul(Se,1664525)+1013904223>>>0)/4294967296-.5);function we(ge,be,se){ge*=se,be*=se;let ce=Math.floor(ge),ue=Math.floor(be),me=ce&se-1,Ce=ce+1&se-1,Re=(ue&se-1)*256,je=(ue+1&se-1)*256;return ge-=ce,be-=ue,ge*=ge*(3-2*ge),be*=be*(3-2*be),(Ve[Re+me]*(1-ge)+Ve[Re+Ce]*ge)*(1-be)+(Ve[je+me]*(1-ge)+Ve[je+Ce]*ge)*be}for(let ge=0;ge<ne;ge++)for(let be=0;be<G;be++){let se=be/G,ce=ge/ne,ue=4*(be+ge*G),me=we(se,ce,8)*.051+we(se,ce,32)*.013,Ce=we(ce,se,8)*.055+we(ce,se,32)*.012;se+=me,ce+=Ce;let Re=we(se,ce,8)*.78+.49*we(se,ce,16)+.28*we(se,ce,32)+.17*we(se,ce,64)+.095*we(se,ce,128)+.055*we(se,ce,256);te[ue]=te[ue+1]=te[ue+2]=128+208*Re,te[ue+3]=255}q.putImageData(J,0,0)},!0)},p=oe(`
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
     vec2 p=domeUV*vec2(.182,.227)+vec2(.225,.52)+vec2(.00154,.00028)*t;
     vec2 sun=normalize(vec2(-.37,-2.16)-domeUV+vec2(.0001));
     float bulk=texture2D(vapor,p).r;
     vec2 wisps=p*2.88+vec2(-.00058*t,.001);
     float folds=texture2D(vapor,wisps*3.25).r; float v=.64*bulk+.25*texture2D(vapor,wisps).r+.11*folds;
     float cloud=smoothstep(.478,.604,v+rain*.13)*smoothstep(.0,.082,height);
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

     float halo=exp(-a*5.2);
     float haze=exp(-abs(q.y-.075)*10.);
     float glow=exp(-a*13.);
     sky+=vec3(.008,.015,.025)*haze;
     sky+=vec3(.022,.052,.118)*halo;
     float veil=smoothstep(.43,.81,cirrus);
     sky=mix(sky,vec3(.048,.068,.168)+vec3(.28,.5,.68)*halo,veil*.32*(1.-face));
     float ahead=texture2D(vapor,p+sun*.006).r;
     float ridge=texture2D(vapor,p+sun*.036).r;
     float sideLight=clamp(.11+(bulk-ahead)*4.8+(bulk-ridge)*.85,0.,1.);
     float edge=1.-smoothstep(.47,.62,v);
     float through=(1.-.88*cloud)*glow;
     vec3 shadow=mix(vec3(.008,.015,.066),vec3(.097,.107,.196),haze);
     vec3 rim=vec3(.061,.098,.195)+vec3(.34,.62,.91)*halo;
     vec3 volume=shadow+rim*(.035+.53*sideLight+.73*edge)+vec3(.058,.109,.19)*halo;
     volume+=vec3(.27,.48,.61)*through;
     sky=mix(sky,volume,cloud*(.91+.08*rain)*(1.-.59*face));
     sky+=vec3(.115,.21,.31)*halo*cloud*edge;
     sky*=mix(vec3(.19,.33,.46),vec3(.52,.81,.94),face)*(1.-rain*.41);
     gl_FragColor=vec4(sky,1.);
     ${ie}
   }`,{side:Eo,depthWrite:!1,depthTest:!0,uniforms:{vapor:w}}),R=H("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new Dt(2,2,2),p,98);R.position.y=-250,R.frustumCulled=!1,R.raycast=()=>{};let I=oe(`
   attribute float kind; varying float surface; varying vec3 stoneN;
   attribute vec3 tint; centroid varying vec3 vTint; centroid varying vec3 wp;
   uniform float t;
   void main(){
     wp=position;surface=kind;stoneN=normal;
     vTint=tint;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,`
   varying float surface;varying vec3 stoneN; uniform sampler2D cedar,granite,graniteR,graniteN;
   centroid varying vec3 vTint; centroid varying vec3 wp;
   void main(){
     vec3 c=vTint;
     float grain=noiseAt(wp.xz*82.+wp.y*73.)-.5;
     float wash=noiseAt(wp.xz*12.+wp.yx*19.)-.5;
     float mottling=noiseAt(wp.xz*36.+wp.yy*29.)-.5;
     if(surface>.5){
       // The pigment replaces the original scalar noise. Sample in world metres.
       if(surface<1.5){
        // Project the same tangent slopes as the rock pigment, in world metres.
        vec3 face=normalize(cross(dFdx(wp),dFdy(wp)));
        vec3 smoothN=normalize(stoneN+face*.0001);
        vec3 n=normalize(mix(face,faceforward(smoothN,-face,smoothN),.83));
        vec3 wt=pow(abs(n),vec3(3.));wt/=max(.001,wt.x+wt.y+wt.z);
        vec3 q=wp*1.86;
        vec3 salt=texture2D(granite,q.zy).rgb*wt.x+
                  texture2D(granite,q.xz).rgb*wt.y+
                  texture2D(granite,q.xy).rgb*wt.z;
        vec3 ah=texture2D(graniteR,q.zy).rgb*wt.x+
                texture2D(graniteR,q.xz).rgb*wt.y+
                texture2D(graniteR,q.xy).rgb*wt.z;
        vec2 ax=texture2D(graniteN,q.zy).rg*2.-1.;
        vec2 ay=texture2D(graniteN,q.xz).rg*2.-1.;
        vec2 az=texture2D(graniteN,q.xy).rg*2.-1.;
        vec3 slope=vec3(0.,ax.yx)*wt.x+vec3(ay.x,0.,ay.y)*wt.y+vec3(az,0.)*wt.z;
        vec3 N=normalize(n+1.12*(slope-n*dot(n,slope)));
        float wet=max(.92*rain,.88*(1.-smoothstep(-.19,-.038,wp.y+.075*(ah.b-.5))));
        float rough=clamp(ah.g-.36*wet,.29,.97);
        vec3 V=normalize(cameraPosition-wp),L=normalize(vec3(-.2,.72,-.9));
        vec3 H=normalize(V+L);
        float scatter=.74+.48*max(dot(N,L),0.);
        float glint=pow(max(0.,dot(N,H)),mix(76.,9.,rough));
        float nearLamp=exp(-1.24*dot(wp-lamp,wp-lamp));
        c*=clamp(salt*vec3(2.42,2.42,2.83),vec3(.39),vec3(1.87));
        c*=scatter*(.53+.47*ah.r+.25*(ah.b-.5))*(1.-.19*wet);
        c+=vec3(.017,.046,.078)*glint*(.48+wet)*(1.3-rough);
        c+=vec3(.21,.095,.028)*nearLamp*max(0.,dot(N,normalize(lamp-wp)))*(.3+.7*ah.r);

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
     ${ie}
   }`,{side:Ue,uniforms:{cedar:{value:e.sugi},granite:{value:e.andesite},graniteN:{value:e.andesite_n},graniteR:{value:e.andesite_r}}});function B(q=0){let G=[],ne=[],J=[],te=[],Se=[];function Ve(se,ce=[1,1,1],ue=0,me=0,Ce=q){return G.push(Ce),ne.push(se.x,se.y,se.z),J.push(...ce),te.push(ue,me),ne.length/3-1}function we(se,ce,ue){Se.push(se,ce,ue)}function ge(se,ce,ue,me,Ce,Re=Ce){let je=Ve(se,Ce);Ve(ce,Ce,1),Ve(ue,Re,1,1),Ve(me,Re,0,1),we(je,je+1,je+2),we(je,je+2,je+3)}function be(se,ce,ue=1){let me=new Oe;return me.setAttribute("position",new Ke(ne,3)),me.setAttribute("tint",new Ke(J,3)),ce===I?me.setAttribute("kind",new Ke(G,1)):me.setAttribute("uv",new Ke(te,2)),me.setIndex(Se),ce===I&&G.includes(1)&&me.computeVertexNormals(),H(se,me,ce,ue)}return{tri:we,quad:ge,v:Ve,put:be}}let v=(q,G)=>q.map(ne=>ne*G),$=B(),L=B(2),h=B(2),b=B(3);function F(q,G,ne,J,te,Se,Ve){let we=J>te?b:h,ge=q-J*.5,be=q+J*.5,se=ne+Se*.5,ce=ne-Se*.5,ue=G-te*.5,me=G+te*.5;we.quad(t(ge,ue,se),t(be,ue,se),t(be,me,se),t(ge,me,se),Ve),we.quad(t(be,ue,se),t(be,ue,ce),t(be,me,ce),t(be,me,se),v(Ve,.72)),we.quad(t(ge,ue,ce),t(ge,ue,se),t(ge,me,se),t(ge,me,ce),v(Ve,1.35)),we.quad(t(ge,me,se),t(be,me,se),t(be,me,ce),t(ge,me,ce),v(Ve,1.61)),we.quad(t(ge,ue,se),t(be,ue,se),t(be,ue,ce),t(ge,ue,ce),v(Ve,.49))}function r(q,G,ne,J,te,Se=6){let Ve=new f().subVectors(G,q).normalize(),we=new f().crossVectors(Ve,Math.abs(Ve.z)>.94?t(1,0,0):t(0,0,1)).normalize(),ge=new f().crossVectors(Ve,we),be;for(let se=0;se<Se;se++){let ce=we.clone().multiplyScalar(Math.cos(2*T*se/Se)).addScaledVector(ge,Math.sin(2*T*se/Se)),ue=v(te,.67+Math.abs(ce.y)*.13+Math.max(0,-ce.z)*1.5+n()*.16),me=X.clone().sub(q),Ce=Math.max(0,ce.dot(me.normalize()))*Math.exp(-.76*X.distanceToSquared(q));ue[0]+=Ce*.136,ue[1]+=Ce*.062,ue[2]+=Ce*.021;let Re=L.v(q.clone().addScaledVector(ce,ne),ue);L.v(G.clone().addScaledVector(ce,J),ue),se||(be=Re);let je=se===Se-1?be:Re+2;L.tri(Re,je,Re+1),L.tri(Re+1,je,je+1)}}let u=Fa({low:m,shader:oe,add:H,finish:ie,texture:C});function c(q,G,ne,J,te,Se,Ve=0){let we=a(-.63,.63)*J;u.cluster(q,G,ne,J,te,Se,Ve,we)}let S=[.008,.016,.027],W=Ca({vec:t,shader:oe,texture:C,add:H,finish:ie,low:m,kind:"jp"});function A(q,G,ne,J,te){d=Math.abs(Math.floor(G*271353));let Se=Math.sign(q),Ve=ce=>ce;function we(ce,ue,me,Ce,Re){let je=t(Math.sin(ue),Math.cos(ue),a(-.34,.34)).normalize(),Le=Ve(ce.clone().addScaledVector(je,me));if(Re>1){let l=ce.clone().lerp(Le,.52);l.x+=Math.cos(Le.y*17.13)*me*.047,l.z-=Math.sin(Le.x*11.37)*me*.067,r(ce,l,Ce,Ce*.79,S,6),r(l,Le,Ce*.79,Ce*.66,S,6)}else r(ce,Le,Ce,Ce*(Re?.66:.18),S,4);if(Re>0)for(let l=-1;l<=1;l++){let he=ce.clone().lerp(Le,l===0?1:a(.63,.99));we(he,ue*.74+a(-.35,.35)+l*a(.26,.86),me*a(.58,.8),Ce*a(.49,.71),Re-1)}if(Re===0||Re===1){let l=a(.44,1.51),he=v([.005,.046,.054],l),ye=a(.61,1.23)*ne/6*(m?1.18:1),Me=G>-8;Me&&W.spray(ce,Le,ne,Re),c(Le.x,Le.y+.08,Le.z,ye*(Me?.9:1),ye*(Me?.69:.82),he,n()*.12)}}let ge=t(q,-.4,G),be=t(q+te*.53,ne*.35,G+.09),se=ge.clone().lerp(be,.68);se.x+=.052,se.z-=.12,r(ge,se,J,J*.84,S,9),r(se,be,J*.84,J*.74,S,9);for(let ce=-1;ce<2;ce++){let ue=se.clone().lerp(be,ce===0?1:a(.3,1));we(ue,te*.38+ce*a(.31,.77),ne*a(.19,.285),J*.59,m?2:3)}}let X=t(-.392,.53,-3.22),Y=Da({materials:e,texture:C,shader:oe,add:H,finish:ie,branch:r,vec:t,low:m,lunarCrown:W});A(-2.87,-5.45,3.28,.14,-.38),A(4.53,-5.77,3.92,.17,-.28),A(3.21,-10.65,4.87,.25,.13),A(-4.68,-9.41,5.66,.25,.28),W.submit(Y),d=2831;for(let q=0;q<165;q++){let G=a(-14,14),ne=a(-15,-11),J=a(2.07,3.56)*(Math.abs(G)<1.7?.81:1);c(G,J*.47,ne,J*1.12,J,v([.004,.012,.029],a(.41,.86)))}for(let q=0;q<111;q++){let G=a(-5,5),ne=a(-6.7,-5.72),J=a(.41,1.82);c(G,J*.42-.36,ne,J*1.16,J,v([.009,.061,.063],a(.31,.91)))}F(0,.52,-6.97,20,2,.08,[.006,.013,.022]);for(let q of[-1,1])F(6.11*q,.52,-3,.14,2,8,[.003,.009,.013]);for(let q=-110;q<=110;q++){let G=q%24===0;F(q*.062,.57,-6.86+n()*.015,G?.108:.058,G?2.16:2+n()*.03,G?.177:.066,v([.012,.03,.044],a(.42,1.03)))}for(let q of[.15,.88,1.59])F(0,q,-6.76,13.8,.064,.08,[.006,.019,.027]);F(0,1.635,-6.78,13.8,.015,.1,[.041,.116,.14]);let D=1.69,P=-3.87,pe=-.188;function K(q,G=1){let ne=(1+.087*Math.sin(3*q+.57)+.069*Math.cos(4*q-.28)+.044*Math.cos(7*q))*G,J=D+1.79*ne*Math.cos(q),te=P+2.42*ne*Math.sin(q),Se=pe-.041+Math.min(1,(G-1)*7)*(.137+.037*Math.cos(q*7)+.021*Math.cos(q*24)+.037*Math.sin(te*1.8+J));return t(J,Se,te)}for(let q=0;q<20;q++){let G=q===19?6:1+q*.0667;for(let ne=0;ne<148;ne++){let J=ne/148*T*2,te=J+T/74,Se=[.008,.044,.036],Ve=we=>v(Se,.86+.13*Math.cos(J*74)+.51*Math.sin(we*9+J*13));$.quad(K(J,G),K(te,G),K(te,G+.0667),K(J,G+.0667),Ve(G),Ve(G+.0667))}}F(0,-.73,-3,26,.36,20,[.001,.008,.01]);let ae=Array.from({length:5},()=>new We(0,0,-10)),g=0;function V(q){ae[g++%5].set(q.x,q.z,U.value)}function i(q){let G=(q.x-D)/1.79,ne=(q.z-P)/2.42,J=Math.atan2(ne,G);return Math.hypot(G,ne)<=1+.087*Math.sin(3*J+.57)+.069*Math.cos(4*J-.28)+.044*Math.cos(7*J)}let y=Ba({T:He,add:H,shader:oe,world:de,finish:ie,waves:ae,eventTime:U,cx:D,cz:P,wy:pe,low:m}),O=y.water;function Z(q,G,ne,J,te,Se,Ve=!0){y.contact(q,ne,J,Se,.89);let we=a(.55,1.15),ge=11,be=[],se=X.distanceToSquared(t(q,G,ne)),ce=Array.from({length:ge},()=>a(.84,1.13));for(let ue=0;ue<=5;ue++){let me=ue*T/5,Ce=Math.sin(me),Re=Math.cos(me);for(let je=0;je<ge;je++){let Le=je*2*T/ge,l=Ce*ce[je],he=l*Math.cos(Le),ye=l*Math.sin(Le),Me=v(Ve&&Re>.65?[.018,.108,.072]:[.052,.114,.152],we*(.19+.57*Math.max(0,Re-ye+he*.32))*a(.77,1.13));Me[0]+=.15*Math.exp(-se*2.7)*Math.max(0,Re),Me[1]+=.06*Math.exp(-se*2.7)*Math.max(0,Re),be.push($.v(t(q+J*he,G+te*(Re+n()*.113),ne+Se*ye),Me,0,0,1))}}for(let ue=0;ue<5;ue++)for(let me=0;me<ge;me++){let Ce=ue*ge+me,Re=ue*ge+(me+1)%ge;$.tri(be[Ce],be[Re],be[Ce+ge]),$.tri(be[Re],be[Re+ge],be[Ce+ge])}}for(let q=0;q<71;q++){let G=a(0,2*T),ne=K(G,a(.99,1.25)),J=a(.09,.48);ne.z>-1.47||ne.z>-2.53&&ne.x<1.6||Z(ne.x,pe-.02,ne.z,J,J*.8,J*.81)}for(let q=0;q<8;q++){let G=-1.24-q*.39;Z(.63+.31*Math.sin(q*.87),-.179-q*.008,G,.28,.126,.22,!1)}Z(-.392,-.28,-3.22,.57,.316,.48);for(let q=0;q<81;q++){let G=K(a(0,6.28),a(.46,.96)),ne=a(.029,.119),J=pe+.003+n()*.003,te=v([.041,.133,.132],a(.63,1.18)),Se=n()*6.28;y.contact(G.x,G.z,ne,ne,.52);let Ve=$.v(t(G.x,J,G.z),v(te,.42));for(let we=0;we<16;we++){let ge=Se+6.01*we/15,be=$.v(t(G.x+Math.sin(ge)*ne,J+.001+Math.cos(ge*3)*.001,G.z+Math.cos(ge)*ne),v(te,1+n()*.14));we&&$.tri(Ve,be-1,be)}if(q%22===0)for(let we=0;we<16;we++){let ge=we*2.4,be=Math.sin(ge),se=Math.cos(ge),ce=.027+.03*we/16,ue=.061-.038*we/16;$.quad(t(G.x,J,G.z),t(G.x+be*ue*.47+se*.013,J+.022,G.z+se*ue*.47-be*.013),t(G.x+be*ue,J+ce,G.z+se*ue),t(G.x+be*ue*.47-se*.013,J+.022,G.z+se*ue*.47+be*.013),[.145,.044,.05],[.58,.397,.341])}}let re=B(),ee=oe(`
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
      ${ie}
    }`,{side:Ue});function fe(q,G,ne,J,te,Se){let Ve=Math.sin(Se*86.31),we=Math.cos(Se*21.43),ge=m||q.z<-3.4?7:13,be;for(let se=0;se<=ge;se++){let ce=se/ge,ue=Math.sin(ce*T),me=Math.pow(Math.max(0,ue),.79)*J*(.344-.103*ce)*(se%2?.918:1.04),Ce=J*(.253*ue-ce*(.192+.211*Ve)),Re=q.clone().add(t(G*ce*J,Ce,ne*ce*J)),je=.56+.57*ce+.11*ue,Le=re.v(Re,v(te,je*1.14),0,ce);for(let l of[-1,1]){let he=l*me,ye=Re.clone().add(t(-ne*he,me*(.19+we*l*.44),G*he));re.v(ye,v(te,je*(.89+l*we*.21)),l,ce)}if(se)for(let l of[1,2])re.tri(Le,Le+l,be),re.tri(Le+l,be,be+l);be=Le}}let Pe=B();function ke(q,G,ne,J){for(let te=0;te<226;te++){let Se=a(0,6.28),Ve=n(),we=J*Math.sqrt(1-Ve*Ve),ge=t(q+Math.cos(Se)*we,G+J*Ve,ne+we*Math.sin(Se)),be=Se+a(-1.3,1.3),se=Math.cos(be),ce=Math.sin(be),ue=a(.087,.245),me=v([.015,.082,.069],(.28+Ve)*a(.4,1.1)),Ce=.5+.5*Math.sin(te*12.7+Ve*5);me[0]*=.83+.69*Ce,me[2]*=.84+.31*Ce,(ge.y>pe+.106||!i(ge))&&fe(ge,se,ce,ue,me,Se)}for(let te=0;te<13;te++){let Se=2.4*te,Ve=.39+te/21,we=(J+.09)*Math.sqrt(1-Ve*Ve),ge=t(q+Math.cos(Se)*we,G+(J+.09)*Ve,ne+we*Math.sin(Se)),be=v(s([[.056,.082,.38],[.102,.074,.29],[.058,.167,.41]]),Ve*a(.6,1.27)),se=a(.071,.117);for(let ce=0;ce<67;ce++){let ue=ce/66,me=2.4*ce,Ce=Math.sqrt(1-ue*ue),Re=t(Ce*Math.sin(me),ue,Ce*Math.cos(me)),je=ge.clone().addScaledVector(Re,se*a(.93,1.08)),Le=t(Math.cos(me),0,-Math.sin(me)),l=t(0,0,0).crossVectors(Le,Re),he=v(be,(.31+ue*.88)*a(.56,1.25)),ye=se*.205,Me=Pe.v(je,v(he,.4));for(let ze=0;ze<4;ze++){let _e=Pe.v(je.clone().addScaledVector(Le,-ye*.51).addScaledVector(l,ye*.64),he);Pe.v(je.clone().addScaledVector(l,ye).addScaledVector(Re,.01),v(he,1.49)),Pe.v(je.clone().addScaledVector(Le,ye*.51).addScaledVector(l,ye*.64),he),Pe.tri(Me,_e,_e+1),Pe.tri(Me,_e+1,_e+2);let Ee=Le;Le=l,l=Ee.negate()}}}}for(let q of[[-1.11,-.26,-1.69,.55],[-1.88,-.16,-2.61,.62],[2.5,-.21,-1.85,.49],[3.29,-.16,-4.97,1.06],[1.92,-.05,-6.03,.53],[-.91,-.2,-4.29,.43]])ke(...q);re.put("\u041B\u0438\u0441\u0442\u044C\u044F \u0433\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",ee);let De=Pe.put("\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",I);for(let q=0;q<48;q++){let G=K(n()*6.28,a(1.09,1.49));if(!(G.z>-1.48||G.z>-3.3&&G.x>-.28&&G.x<1.6)){u.fern(G);for(let ne=0;ne<126;ne++)n()}}h.put("\u0418\u0437\u0433\u043E\u0440\u043E\u0434\u044C",I),b.put("\u0420\u0435\u0439\u043A\u0438",I),L.put("\u041A\u043B\u0451\u043D\u044B",I),$.put("\u0414\u043E\u0440\u043E\u0436\u043A\u0430, \u0441\u043A\u0430\u043B\u044B \u0438 \u0431\u0435\u0440\u0435\u0433",I),u.canopy();let Fe=B();for(let q=0;q<(m?680:1790);q++){let G=a(-5,5),ne=a(-7.3,-1.07),J=a(0,4.7),te=t(G,J,ne),Se=n();Fe.quad(te,te.clone().add(t(.0021,0,0)),te.clone().add(t(.013,.146,0)),te.clone().add(t(.011,.146,0)),[Se,J,1],[Se,J,1])}let Ae=oe(`
  uniform float t;attribute vec3 tint;varying float alpha;
  void main(){
    vec3 p=position;p.y=p.y-tint.g+mod(tint.g-t*(2.9+tint.r),4.7)-.46;
    p.x+=.048*p.y;alpha=tint.r;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,"varying float alpha;void main(){gl_FragColor=vec4(.34,.61,.86,.34*rain*smoothstep(1.-max(.001,rain),1.,alpha));}",{transparent:!0,side:Ue,depthWrite:!1}),Be=Fe.put("\u0414\u043E\u0436\u0434\u044C",Ae);u.bank(K),d=93501;let Te=B();for(let q=0;q<64;q++){let G=a(-2.2,3.8),ne=a(-.14,1.65),J=a(-6.48,-1.2),te=a(.016,.029),Se=[n(),n(),n()];Te.quad(t(G-te,ne-te,J),t(G+te,ne-te,J),t(G+te,ne+te,J),t(G-te,ne+te,J),Se)}for(let q=0;q<34;q++){let G=a(.47,2.81),ne=a(-5.41,-2.31),J=pe+a(.07,.34),te=a(.008,.015),Se=[n(),n(),n()];Te.quad(t(G-te,J-te,ne),t(G+te,J-te,ne),t(G+te,J+te,ne),t(G-te,J+te,ne),Se)}let Ie=oe(`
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
      ${ie}
    }`,{transparent:!0,blending:Vt,depthWrite:!1,side:Ue});Te.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",Ie,2);let{strip:Ne,inside:Ye}=Ra({shader:oe,add:H,finish:ie,low:m,bank:K});function it(q,G,ne,J,te,Se){Ne.visible=te!==!1,Ye.value=Se,J||(_.value=q),Be.visible=ne>.01,j.value=ne,U.value+=G}function ot(){y.dispose(),o.removeFromParent();for(let q of[...x,...M,...k])q.dispose()}return{group:o,pond:y,water:O,flowers:De,submerged:i,splash:V,update:it,dispose:ot}}function ja(e,o,f,t){let{part:T,paint:d,mesh:n,mat:a,box:s,ball:m,ring:x,rod:M,turned:k,combine:C,smudge:N,wear:_}=e,j=a(13869925,{roughness:.52}),U=T(.416,.362,-.031,o);U.rotation.y=.2,U.name="\u56E3\u6247",N(U,0,1e-4,0,.369,.407,.94),N(U,0,2e-4,.165,.058,.245,.85),s(0,.005,.171,.02,.009,.176,j,.004,U);for(let w of[.118,.125,.23,.234])s(0,.005,w,.021,.01,.002,t,8e-4,U);let E=d(768,768,w=>{let p=w.createLinearGradient(0,0,0,730);p.addColorStop(0,"#1b3853"),p.addColorStop(.59,"#366780"),p.addColorStop(1,"#88a79d"),w.fillStyle=p,w.fillRect(0,0,768,768);function R(z,I,B,v){w.beginPath(),w.arc(z,I,B,0,7),w.fillStyle=v,w.fill()}R(492,236,103,"#f9dfac"),w.strokeStyle="#e2d7b3",w.lineWidth=3;for(let z=0;z<7;z++)w.beginPath(),w.moveTo(0,383+z*9),w.bezierCurveTo(320,277+z*12,390,538+z*6,768,315+z*10),w.stroke();for(let z=0;z<10;z++){w.strokeStyle=z%3?"#1f3939":"#b8bf91",w.lineWidth=4,w.beginPath(),w.moveTo(253,760);let I=179+172*Math.sin(z*23),B=174+z*39;w.quadraticCurveTo(301,460,I,B),w.stroke();for(let v=0;v<15;v++)w.beginPath(),w.moveTo(I+(301-I)*v*.002,B+v*2),w.lineTo(I-16+v%2*30,B+v*2-33),w.stroke()}for(let z=0;z<16;z++)R(352+257*Math.sin(z*34),305+167*Math.cos(z*2.7),3+z%3,"#f7d686");for(let z=0;z<25e3;z++)w.fillStyle=z%2?"#36231e14":"#fffde919",w.fillRect(768*Math.abs(Math.sin(z*173.6)),z*1.319%768,1,3);w.strokeStyle="#efdcb2",w.lineWidth=22,w.beginPath(),w.arc(384,384,381,0,7),w.stroke()}),Q=new Qo(1,96,0,Math.PI*2),ie=Q.attributes.position;for(let w=0;w<ie.count;w++){let p=ie.getX(w),R=ie.getY(w);ie.setXYZ(w,.123*p*(1+.114*R),.008+.004*p*p+.002*Math.cos(p*7),-.126*R-.022)}Q.computeVertexNormals(),n(Q,a(16777215,{map:E,side:Ue,roughness:.91}),0,0,0,U);for(let w=-16;w<=16;w++){let p=w*.081;M([w*46e-5,.005,.135],[.119*Math.sin(p),.006,.003-.118*Math.cos(p)],83e-5,j,U)}C(U);let oe=T(-.366,.362,.054,o);oe.name="\u7DF4\u308A\u5207\u308A",oe.rotation.y=-.34,N(oe,0,2e-4,0,.277,.277,.89),k([[0,.001],[.05,.001],[.051,.005],[.085,.015],[.099,.025],[.098,.029],[.092,.027],[.066,.015],[.045,.012],[0,.012]],f,0,0,0,oe);for(let w of[.098,.094,.069])x(0,w===.069?.016:.028,0,w,.0013,t,oe);let H=a(15308947),de=a(10073957),le=a(14789185);for(let w=0;w<6;w++){let p=w*Math.PI/3,R=m(-.029+.014*Math.sin(p),.032,.012+.014*Math.cos(p),.011,.016,.018,H,oe);R.rotation.y=p}m(-.029,.048,.012,.008,.004,.008,le,oe),m(.031,.033,-.009,.026,.018,.025,de,oe);for(let w=0;w<9;w++){let p=w*2*Math.PI/9;m(.031+.016*Math.sin(p),.035,-.009+.016*Math.cos(p),.009,.02,.013,de,oe).rotation.y=p}m(.031,.056,-.009,.005,.003,.005,le,oe),M([-.057,.029,.074],[.072,.029,.069],.0026,j,oe),C(oe)}function La(e,o){let{part:f,box:t,cyl:T,ring:d,mat:n,wear:a,smudge:s,combine:m}=e,x=f(-.259,.469,.168,o);x.rotation.y=-.28;let M=n(8069144,{roughness:.31}),k=n(15642970,{metalness:.43}),C=n(12923419),N=n(16177054);a(M,"lacquer"),a(k,"metal"),s(x,0,0,0,.21,.169,.84),T(-.024,.012,0,.042,.036,.023,M,x),T(-.024,.024,0,.035,.035,.003,C,x),d(-.024,.024,0,.039,.0016,k,x),T(.042,.029,.005,.012,.013,.057,N,x),T(.042,.003,.005,.012,.012,.005,M,x),d(.042,.048,.005,.012,.0013,k,x),t(.042,.043,.017,.004,.004,.001,M,3e-4,x),m(x)}function Ia(e,o){let{scene:f,maps:t,rand:T,paint:d,mat:n,add:a,box:s,mesh:m,cyl:x,ring:M,ball:k,rod:C,thread:N,turned:_,smudge:j,combine:U,ivory:E,brass:Q,black:ie,porcelain:oe,part:H,plank:de,wood:le,cedar:w,walnut:p,washi:R,wall:z,target:I}=e,B=Math.PI,v=o(!0),$=H(.258,1.121,4.711);$.rotation.y=B,s(0,0,0,4.56,2.095,.046,n(14998986,{...qe(t,"washi",.28,1),map:v}),0,$);for(let i of[-1,1])de(0,1.05*i,.024,4.61,.062,.07,w,$);for(let i=-2;i<=2;i++){if(de(i*1.124,0,.03,.046,2.09,.046,w,$),i===2)continue;let y=(i+.5)*1.124+(i%2?.39:-.39);x(y,-.11,.041,.067,.067,.017,ie,$).rotation.x=B/2,M(y,-.11,.051,.07,.005,Q,$).rotation.x=B/2}U($);let L=[4804705,7945515,4809308,3686747,6965300,9793348,3617858].map(i=>n(i,{map:t.plafond})),h=n(14348520,qe(t,"celadon",.27,.334)),b=n(6525080,qe(t,"celadon",.35,.312)),F=n(1052954,{roughness:.3}),r=n(14337445,{map:t.enamel});function u(i,y,O,Z,re,ee,fe,Pe){s(y,O+ee/2,Z,re,ee-.007,fe,r,.003,i);for(let ke of[.002,ee-.002])s(y,O+ke,Z,re+.015,.004,fe+.007,Pe,0,i);s(y-re/2-.002,O+ee/2,Z,.012,ee,fe+.009,Pe,.003,i),s(y+re/4,O+ee+.001,Z-.02,re*.16,.002,fe*.64,r,0,i)}let c=I("book",-1.108,0,4.193);c.rotation.y=B,de(0,.442,0,1.416,.052,.636,p,c,.012);for(let i of[-1,1])de(.603*i,.227,0,.055,.414,.552,w,c,.008),de(.603*i,.026,0,.118,.043,.614,p,c,.006);de(0,.385,-.17,1.203,.107,.041,w,c);for(let i=0;i<4;i++)u(c,-.475,.468+i*.038,-.05,.24,.038,.339,L[i]);let S=d(864,528,(i,y,O)=>{i.fillStyle="#ffedd0",i.fillRect(0,0,y,O),i.globalAlpha=.16,i.drawImage(t.washi.image,0,0,y,O),i.globalAlpha=1;let Z=i.createLinearGradient(y*.36,0,y*.64,0);Z.addColorStop(0,"#80562e00"),Z.addColorStop(.51,"#80562e77"),Z.addColorStop(1,"#80562e00"),i.fillStyle=Z,i.fillRect(0,0,y,O),i.fillStyle="#2d302f",i.font="36px serif";let re=["\u6708\u306E\u5EAD","\u98A8\u304C\u904B\u3076","\u9234\u3072\u3068\u3064"];for(let ee=0;ee<3;ee++)[...re[ee]].forEach((fe,Pe)=>i.fillText(fe,751-ee*87,105+Pe*46));i.fillStyle="#9f3c25",i.fillRect(548,368,28,31),i.globalAlpha=.78,i.drawImage(v.image,0,0,850,1224,51,67,326,403)});s(.029,.476,.106,.477,.014,.286,F,.004,c);let W=new st(.467,.278,54,1);for(let i=0;i<W.attributes.position.count;i++){let y=W.attributes.position.getX(i);W.attributes.position.setZ(i,.015*Math.sin(Math.pow(Math.abs(y)/.234,.59)*B))}W.computeVertexNormals(),m(W,n(16775923,{map:S}),.029,.485,.106,c).rotation.x=-B/2;for(let i=0;i<5;i++){let y=i*1.257,O=.489+.025*Math.cos(y),Z=-.129+.022*Math.sin(y);C([.49,.481,-.131],[O+.043*Math.cos(y),.73+.052*T(),Z+.046*Math.sin(y)],.006,le,c)}_([[0,0],[.052,0],[.056,.014],[.056,.119],[.051,.146],[.046,.139],[.043,.011]],b,.49,.468,-.13,c),s(.414,.481,.091,.115,.024,.195,F,.009,c),x(.414,.495,.056,.043,.044,.006,ie,c),C([.33,.478,.197],[.543,.486,.25],.006,w,c),La(e,c);let A=I("clock",.117,.581,-.157,c);x(0,0,0,.106,.106,.058,le,A).rotation.x=B/2;let X=d(512,512,i=>{i.fillStyle="#e2d5b9",i.fillRect(0,0,512,512),i.translate(256,256),i.fillStyle="#463434";for(let y=0;y<60;y++){let O=y%5?2:6;i.fillRect(-O/2,-225,O,O*4.4),i.rotate(Math.PI/30)}});x(0,0,.029,.092,.092,.006,n(16772825,{map:X}),A).rotation.x=B/2;let Y=H(0,0,.035,A),D=H(0,0,.036,A);s(0,.023,0,.007,.063,.002,ie,0,Y),s(0,.03,0,.004,.087,.002,ie,0,D),k(0,0,.039,.006,.006,.006,Q,A);for(let i of[-1,1])k(.05*i,-.099,0,.014,.012,.02,Q,A);U(c);let P=H(2.35,0,3.073);P.rotation.y=-B/2;for(let i of[-.968,.968])de(i,.823,0,.054,1.646,.408,w,P,.005);for(let i of[.054,.597,1.078,1.628])de(0,i,0,1.956,.054,.424,p,P,.004);de(0,.84,-.186,1.926,1.57,.026,p,P),de(.224,1.112,0,.042,.98,.361,le,P);for(let i=0;i<2;i++)for(let y of[-1,1]){let O=.461*y,Z=.201+.243*i;de(O,Z,.173,.914,.237,.047,w,P,.004);for(let re of[-1,1])k(O+re*.058,Z,.209,.017,.017,.016,Q,P);C([O-.056,Z,.219],[O+.056,Z,.219],.006,Q,P)}function pe(i,y,O,Z,re,ee,fe=P){_([[0,0],[.62,0],[.63,.068],[.88,.189],[1,.5],[.93,.62],[.74,.71],[.39,.81],[.26,.94],[.37,1],[.28,1],[.223,.922],[.244,.83]].map(([ke,De])=>[ke*Z,De*re]),ee,i,y,O,fe),M(i,y+re*.94,O,Z*.266,.003,Q,fe)}pe(.518,1.105,0,.14,.394,h),pe(.789,1.105,.056,.074,.229,b);for(let i=0;i<12;i++){let y=-.855+.053*i,O=.19+T()*.16;s(y,1.105+O/2,0,.049,O,.234,L[i%7],.004,P),s(y,1.102+O-.061,.118,.026,.067,.002,r,0,P)}for(let i=0;i<3;i++)u(P,-.023,1.105+.052*i,.01,.238,.052,.236,L[i+3]);for(let i=0;i<3;i++)for(let y=0;y<3;y++){let O=.334+.213*i;_([[0,0],[.04,0],[.047,.015],[.081,.058],[.089,.094],[.084,.093],[.071,.058],[.039,.021],[0,.016]],i===0?h:i===1?oe:b,O,.628+y*.042,.056,P),M(O,.72+y*.042,.056,.089,.002,Q,P)}let K=I("music",-.381,.622,.016,P);s(0,.058,0,.638,.107,.304,p,.014,K),s(0,.06,.154,.597,.077,.009,ie,.009,K);let ae=n(14713922,{emissive:16751183,emissiveIntensity:.23});s(-.116,.062,.16,.263,.026,.004,ae,0,K);for(let i=0;i<24;i++)s(-.239+i*.01068,.057,.163,.0015,i%6?.011:.019,.002,ie,0,K);s(-.078,.062,.164,.004,.026,.003,E,0,K);for(let i=0;i<2;i++)s(.068+i*.034,.06,.162,.024,.014,.017,Q,.002,K);let g=H(-.087,.129,0,K);x(0,0,0,.139,.138,.016,F,g),x(0,.009,0,.048,.048,.002,L[1],g);for(let i=0;i<8;i++)M(0,.008,0,.063+i*.009,9e-4,F,g);k(.024,.012,0,.009,.001,.005,E,g),x(0,.015,0,.004,.004,.016,Q,g);for(let i of[.168,.231])x(i,.059,.166,.024,.024,.024,Q,K).rotation.x=B/2;x(.12,.139,-.086,.027,.027,.057,Q,K),C([.12,.166,-.086],[.041,.149,.061],.006,E,K),s(.04,.137,.056,.024,.018,.036,ie,0,K),U(g),U(K),U(P);let V=H(2.565,1.552,1.252);return V.rotation.y=-B/2,s(0,0,.004,.643,.851,.046,le,.007,V),s(0,0,.033,.591,.793,.02,E,0,V),s(0,0,.045,.477,.659,.005,n(16446702,{map:o()}),0,V),(i,y)=>{let O=new Date;D.rotation.z=-O.getMinutes()*B/30,Y.rotation.z=D.rotation.z/12-O.getHours()*B/6,ae.emissiveIntensity=y.music?.91:.048,y.music&&(g.rotation.y=i*3.48)}}function qa(e){let{scene:o,maps:f,rand:t,paint:T,mat:d,add:n,box:a,mesh:s,cyl:m,ring:x,ball:M,rod:k,thread:C,turned:N,smudge:_,combine:j,ivory:U,brass:E,black:Q,porcelain:ie,ceiling:oe,part:H,plank:de,wood:le,cedar:w,walnut:p,washi:R,wall:z,target:I}=e,B=Math.PI,v=I("tea",.587,0,1.58),$=d(11764326,{...qe(f,"straight",.44,1),aoMap:f.straight_r,aoMapIntensity:.77});St(a(0,.334,0,1.155,.054,.78,$,.014,v),1.155,.054,.78,2.32,.56,!1,t(),t());for(let g of[-.465,.465])for(let V of[-.286,.286])de(g,.158,V,.084,.307,.084,w,v,.008);for(let g of[-1,1]){de(0,.277,.286*g,.908,.067,.028,w,v,.005),de(.465*g,.277,0,.032,.066,.531,w,v,.005);for(let V of[1,-1])de(.465*g,.025,.286*V,.099,.039,.099,w,v,.009),_(v,.465*g,.004,.286*V,.32,.32,.98)}_(v,0,.003,0,1.92,1.47,.96);let L=d(16244679,qe(f,"urushi",.19,.401)),h=d(4924681,{roughness:.104}),b=d(11060920,qe(f,"celadon",.21,.428)),F=d(3229289,{roughness:.39}),r=d(16051938,qe(f,"enamel",.085,.462)),u=H(.018,.362,.024,v);u.rotation.y=-.19,a(0,.01,0,.482,.017,.264,L,.012,u);for(let g of[-1,1])a(.236*g,.023,0,.009,.017,.249,L,.004,u),a(0,.023,.127*g,.475,.017,.009,L,.004,u);_(v,.021,.363,.032,.794,.425,.97,-.19);let c=H(.073,.021,-.015,u);c.rotation.y=.31,N([[0,.001],[.053,0],[.054,.012],[.074,.024],[.086,.041],[.089,.061],[.084,.089],[.069,.107],[.043,.114],[.041,.121],[0,.121]],b,0,0,0,c),x(0,.118,0,.051,.003,E,c),N([[.056,.118],[.054,.124],[.025,.134],[0,.134]],b,0,0,0,c),M(0,.139,0,.014,.011,.014,b,c);let S=N([[.029,-.035],[.023,-.01],[.014,.019],[.016,.063],[.013,.064],[.011,.036],[0,.035]],b,-.092,.079,0,c);S.rotation.z=.82,M(-.138,.122,0,.009,.0015,.01,Q,c).rotation.z=.82,C([[-.069,.064,0],[-.074,.117,0],[-.062,.193,0],[0,.218,0],[.064,.194,0],[.085,.129,0],[.077,.065,0]],.007,w,c);for(let g=-16;g<=16;g++){let V=g/25;x(.101*Math.sin(V),.219-.107*(1-Math.cos(V)),0,.0078,.00164,le,c).rotation.set(0,0,V+B/2)}let W=[];for(let[g,V]of[[-.122,.052],[-.072,-.063]]){m(g,.024,V,.056,.046,.009,Q,u);let i=H(g,.029,V,u);N([[0,.001],[.024,.001],[.024,.008],[.033,.016],[.039,.044],[.04,.062],[.037,.065],[.035,.056],[.026,.018],[0,.013]],r,0,0,0,i);for(let y of[.035,.039,.059])x(0,y,0,y>.044?.039:.0378,.0014,F,i);m(0,.054,0,.036,.035,.002,h,i);for(let y=0;y<13;y++){let O=new Ho({map:e.ambient,transparent:!0,opacity:.08,depthWrite:!1,blending:Vt,color:12310501}),Z=n(new $o(O),0,.1,0,i);W.push([Z,y/13+g*2])}}e.wear($,"tea"),e.wear(L,"lacquer"),ja(e,v,r,F),j(c),j(v),j(u);function A(g,V,i,y){let O=i==="#91413e"?"beni":"orinuno",Z=T(768,768,(Ae,Be,Te)=>{Ae.drawImage(f[O].image,0,0,Be,Te),Ae.scale(1.5,1.5),Ae.strokeStyle="#e3cfb2",Ae.globalAlpha=.14,Ae.lineWidth=1.5;for(let Ie=0;Ie<20;Ie++)for(let Ne=-1;Ne<17;Ne++)for(let Ye of[5,10,15])Ae.beginPath(),Ae.arc(Ne*32+Ie%2*16,Ie*25.6,Ye,B,2*B),Ae.stroke()}),re=d(16777215,{...qe(f,O,.57,1),map:Z,side:Ue}),ee=new st(1,1,62,62),fe=ee.attributes.position,Pe=d(7886154),ke=H(g,.053,V);ke.rotation.y=y;for(let Ae=0;Ae<fe.count;Ae++){let Be=fe.getX(Ae)*2,Te=fe.getY(Ae)*2,Ie=Math.sqrt(Be*Be+Te*Te),Ne=Math.atan2(Te,Be),Ye=Math.pow(Math.max(0,(1-Be*Be)*(1-Te*Te)),.37),it=Math.sin(11*Ne+.7*Math.sin(5*Ne)+Ie*1.35),ot=.063*Ye*(1-.572*Math.exp(-32*Ie*Ie)+it*.057*Math.exp(-3.64*Ie)+.031*Math.sin(Be*26+Math.cos(32*Te))*Math.abs(Te));fe.setXYZ(Ae,.281*Be*(1-.047*Te*Te),ot,.265*Te*(1-.04*Be*Be))}ee.computeVertexNormals(),s(ee,re,0,0,0,ke);let De=s(ee.clone(),re,0,0,0,ke);De.scale.y=-.85;let Fe=[];for(let Ae of[[1,-1],[1,1],[-1,1],[-1,-1]])for(let Be=0;Be<8;Be++){let Te=Ae[0],Ie=Ae[1];Te===Ie?Te*=1-Be/4:Ie*=1-Be/4,Fe.push([.281*Te*(1-.047*Ie*Ie),0,.265*Ie*(1-.04*Te*Te)])}C(Fe,.003,Pe,ke,!0),M(0,.028,0,.013,.005,.013,Pe,ke),_(o,g,.005,V,.93,.87,1,y)}A(-.297,1.72,"#91413e",-.15),A(1.448,1.654,"#263f52",.088);function X(g=!1){return T(g?2048:640,1280,(V,i,y)=>{V.fillStyle="#ded1b2",V.fillRect(0,0,i,y),V.globalAlpha=.54,V.drawImage(f.washi.image,0,0,i,y),V.globalAlpha=1;let O=(re,ee,fe,Pe)=>{V.fillStyle=Pe,V.beginPath(),V.arc(re,ee,fe,0,B*2),V.fill()};O(i*.63,296,g?109:71,"#a4412ec4");function Z(re,ee,fe,Pe,ke){let De=re+fe*Math.sin(Pe),Fe=ee-fe*Math.cos(Pe);if(V.beginPath(),V.moveTo(re,ee),V.quadraticCurveTo(re+(De-re)*.37-4*t(),.5*(Fe+ee),De,Fe),V.lineWidth=fe*.056,V.strokeStyle="#313b36c7",V.stroke(),ke>0)for(let Ae of[-1,0,1])Z(De,Fe,fe*(.51+t()*.32),Pe*.78+Ae*(t()*.46+.52),ke-1);else for(let Ae=0;Ae<139;Ae++)O(De+(t()+t()-1)*21,Fe+(t()+t()-1)*9,t()*1.69,"#1a302984")}for(let re=0;re<6;re++){let ee=t()*8,fe=t(),Pe=Fe=>Math.abs(Fe/i-fe),ke=341+re*144,De=ke;for(let Fe=0;Fe<i;Fe++){let Ae=ke+Math.sin(Fe*.012+ee)*49+Math.sin(Fe*.003+ee)*107+Math.sin(Fe*.043+ee)*14+Math.sin(Fe*.13+ee)*6+45*Pe(Fe);De+=(Ae-De)*.34+t()*6-3;let Be=V.createLinearGradient(0,De,0,De+221);Be.addColorStop(0,"rgba(39,53,52,"+(.146+re*.084+t()*.041)+")"),Be.addColorStop(.83,"rgba(68,77,66,.025)"),Be.addColorStop(1,"#39413500"),V.fillStyle=Be,V.fillRect(Fe,De,1,222),t()>.82&&O(Fe,De,t()*4,"#22403021")}}Z(45,1187,214,.27,4),Z(i-60,1206,127,-.51,3),g&&Z(i*.673,1165,152,-.23,4),V.strokeStyle="#29352c",V.lineWidth=2;for(let re=0;re<5;re++){let ee=i*.16+re*37,fe=256+t()*78;V.beginPath(),V.moveTo(ee-17,fe-5),V.quadraticCurveTo(ee-6,fe-7,ee,fe),V.quadraticCurveTo(ee+10,fe-11,ee+20,fe-12),V.stroke()}V.fillStyle="#aa3928",V.fillRect(i-82,1121,37,42),V.strokeStyle="#f6d5aa",V.strokeRect(i-78,1125,29,34);for(let re=0;re<5;re++)V.fillRect(i-75+re*5,1133,2,14);for(let re=0;re<i*57;re++)O(t()*i,t()*y,t()*1.1,"#664c3821")})}let Y=I("scroll",-2.423,1.176,.883);Y.rotation.y=B/2;let D=d(6845795,qe(f,"linen",.266,1));a(0,0,0,.634,1.401,.015,D,0,Y),a(0,0,.009,.507,1.04,.002,d(16775920,{...qe(f,"washi",.29,1),map:X()}),0,Y);for(let g of[-1,1])m(0,.701*g,.005,.017,.017,.702,p,Y).rotation.z=B/2,a(0,.538*g,.009,.61,.009,.003,E,0,Y);C([[-.274,.712,0],[0,.91,-.007],[.274,.712,0]],.002,E,Y);let P=H(-2.223,.116,.937,Y.parent);P.rotation.y=B/2,a(0,.032,0,.696,.028,.287,L,.012,P);for(let g of[-1,1])de(.266*g,.011,0,.046,.023,.24,p,P);N([[0,.049],[.06,.049],[.072,.064],[.078,.111],[.065,.149],[.032,.179],[.021,.239],[.034,.261],[.027,.262],[.016,.226]],b,0,0,0,P);let pe=d(16429466,{map:f.plafond,roughness:.72});for(let[g,V,i]of[[-.306,.441,.008],[.215,.586,-.068],[.282,.388,.043],[.045,.64,.082],[-.149,.351,.126]]){let y=[[0,.223,0],[g*.33,.235+.27*(V-.235),i*.49],[g*.56,.244+.66*(V-.235),i*.73],[g,V,i]];C(y,.004,w,P);for(let O=0;O<5;O++){let Z=g*(1-O*.115)+t()*.034,re=V-(V-.235)*.099*O+t()*.036,ee=i+t()*.05;k([g*(1-O*.119),V-(V-.235)*.113*O,i*.89],[Z,re,ee],.0018,w,P),M(Z,re,ee,.008,.007,.008,E,P);for(let fe=0;fe<5;fe++)M(Z+.012*Math.sin(fe*1.257),re+.012*Math.cos(fe*1.257),ee,.011,.014,.006,pe,P).rotation.z=-fe*1.257}}j(P),j(Y);let K=T(64,64,g=>{let V=g.createRadialGradient(32,32,1,32,32,32);V.addColorStop(0,"white"),V.addColorStop(1,"#ffffff00"),g.fillStyle=V,g.fillRect(0,0,64,64)});for(let[g]of W)g.material.map=K;let ae=Ia(e,X);return(g,V,i)=>{ae(g,V);for(let[y,O]of W){let Z=(g*.47+O+4)%1;y.position.set(.011*Math.sin(Z*7+g*.97)+Z*.016*Math.cos(g),.063+.193*Z,.011*Math.cos(Z*11+g)),y.scale.set(.026+.048*Z,.071+Z*.037,1),y.material.opacity=.031*Math.sin(Z*B)*(1-.5*V.sleep)}}}async function Ea(e,o,f,t){let T=await xa(e,o,f,t),{maps:d,rand:n,paint:a,mat:s,add:m,box:x,mesh:M,cyl:k,ring:C,ball:N,rod:_,thread:j,turned:U,smudge:E,combine:Q,ivory:ie,brass:oe,black:H,porcelain:de,ceiling:le}=T,w=Math.PI;function p(l,he,ye){return{...qe(d,l,he,ye),aoMap:d[l+"_r"],aoMapIntensity:.91}}let R=s(9594967,p("frame",.66,1)),z=s(13014648,p("trim",.62,1)),I=s(13014648,qe(d,"hinoki",.32,.596)),B=s(14927016,qe(d,"kuri",.37,.538)),v=s(9594967,qe(d,"sugi",.42,.594)),$=s(11701106,qe(d,"sugi",.21,.797)),L=s(14734792,qe(d,"sugi",.348,.35)),h=s(14337713,p("tsuchi",.84,1)),b=s(16775923,{...qe(d,"washi",.31,1),emissive:1979464,emissiveMap:d.washi}),F=s(9616343,{transparent:!0,opacity:.085,depthWrite:!1,roughness:.16,side:Ue}),r=(l,he,ye,Me)=>m(new Ct,l,he,ye,Me),u=(l,he,ye,Me,ze,_e,Ee=I,kt,to=0)=>St(x(l,he,ye,Me,ze,_e,Ee,to,kt),Me,ze,_e,Ee===I||Ee===z?1.33:Ee===B?1.13:Ee===$?2.54:1.87,Ee===I||Ee===z?.327:.52,ze>Me&&ze>_e,n(),n()),c=new Map;function S(l,he,ye,Me,ze){let _e=r(he,ye,Me,ze);return c.set(_e,l),_e}for(let l=0;l<8448;l++)n();let W=s(16776436,{...qe(d,"tatami",.82,1),aoMap:d.tatami_r,aoMapIntensity:.91}),A=a(128,512,(l,he,ye)=>{l.fillStyle="#242e31",l.fillRect(0,0,he,ye);for(let Me=0;Me<=128;Me+=64)for(let ze=0;ze<=512;ze+=64){l.strokeStyle="#626555",l.lineWidth=2;for(let _e of[24,30])l.beginPath(),l.moveTo(Me,ze-_e),l.lineTo(Me+_e,ze),l.lineTo(Me,ze+_e),l.lineTo(Me-_e,ze),l.closePath(),l.stroke()}l.fillStyle="#867557";for(let Me of[3,123])l.fillRect(Me,0,2,512)}),X=s(15131097,{...qe(d,"orinuno",.25,1),map:A});for(let l=0;l<5;l++)for(let[he,ye]of l%2?[[-1.65,.94],[-.235,1.89],[1.655,1.89]]:[[-1.175,1.89],[.715,1.89],[2.13,.94]]){let Me=.528+l*.95;St(x(he,-.034,Me,ye-.003,.066,.949,W,.005),ye,.066,.95,.31,.24,!1,n(),n());for(let ze of[-1,1])St(x(he,3e-4,Me+.451*ze,ye-.002,.004,.046,X,.001),ye,.004,.046,.16,.046)}x(.25,-.091,2.4,4.92,.074,4.99,H),u(.24,-.11,-.54,5.75,.081,1.095,v);for(let l=0;l<7;l++)u(.24,-.035,-.106-l*.151,5.75,.066,.147,L,o,.0015);for(let l of[.052,.025,-.008,-.032])u(.23,.003,l,4.74,.01,.024,I);function Y(l,he,ye,Me,ze,_e){return St(x(l,he,ye,Me,ze,_e,h),Me,ze,_e,1.69,1.57,!1,.18,.091)}Y(-2.145,1.31,3.39,.107,2.71,3.02),Y(2.65,1.31,2.43,.107,2.71,4.98),Y(-2.5,1.31,.91,.107,2.71,2.06);for(let l of[0,1.881])Y(-2.29,1.31,l,.44,2.71,.077);u(-2.24,.058,.909,.495,.118,1.87,v),u(-2.24,2.22,.909,.5,.118,1.89,v),Y(-2.24,2.49,.909,.48,.44,1.89),Y(.25,1.3,4.83,4.86,2.72,.1),Y(.25,2.485,0,4.87,.57,.091);for(let l=0;l<18;l++)u(.25,2.684,-.19+l*.29,4.91,.068,.288,$);for(let l=0;l<9;l++)u(-2.075+l*.583,2.61,2.43,.047,.097,4.9,v);for(let l of[0,2.421,4.731]){u(.25,2.55,l,4.94,.127,.13,v);for(let he of[-2.06,2.56])u(he,1.31,l,.118,2.68,.125,v)}for(let l of[-2.067,2.57]){for(let he of[.052,2.24,2.55])u(l,he,2.4,.109,.103,4.82,v);for(let he of[1.872,3.682])u(l,1.31,he,.092,2.66,.102,v)}for(let l of[2.228,2.576])u(.28,l,.038,4.9,.114,.137,v);for(let l of[-2.04,-.79,.415,1.633,2.61])u(l,2.443,0,.066,.343,.142,v);for(let l=0;l<18;l++)u(-3.3+l*.424,2.375,-.56,.055,.107,1.26,v);u(0,2.457,-.59,7.8,.062,1.28,I),u(0,2.403,-.98,7.9,.068,.089,v);for(let l of[-2.55,2.98])u(l,1.16,-1.01,.14,2.32,.14,I);for(let[l,he]of[[-2.09,-.76],[1.6,2.65]]){let ye=(l+he)/2,Me=he-l;u(ye,.212,0,Me,.424,.044,z),St(x(ye,1.833,-.016,Me,.713,.008,b),Me,.713,.008,.48,.57).castShadow=!1,x(ye,.953,-.017,Me,1.049,.005,F).castShadow=!1;for(let ze=0;ze<4;ze++){let _e=ze===0||ze===3,Ee=_e?.06:.023;u(l+.03+(Me-.06)*ze/3,1.1,.009,Ee,2.2,_e?.082:.054,R)}for(let ze=0;ze<6;ze++)u(ye,.425+.349*ze,.017,Me,ze===0?.049:.025,.049,R);u(ye,.042,.01,Me,.063,.071,R)}let D=S("blind",-.34,2.16,-.065),P=s(12164985,qe(d,"hinoki",.3,.76));for(let l=0;l<61;l++)u(0,-.011-l*.009,0,.715,.0079,.007,P,D);for(let l=0;l<8;l++)x(l*.095-.332,-.279,.004,.004,.545,.015,H,0,D);let pe=S("blind",-.34,1.59,-.068);k(0,0,0,.033,.033,.732,I,pe).rotation.z=w/2;for(let l of[-.33,-.105,.105,.33])C(l,0,0,.033,.003,H,pe).rotation.z=w/2;j([[-.291,0,.033],[-.299,-.131,.041],[-.28,-.158,.048],[-.264,-.115,.044],[-.26,0,.033]],.002,oe,pe);let K=S("bell",1.334,2.207,-.27),ae=s(12381439,{transparent:!0,opacity:.31,side:Ue,roughness:.13,emissive:2249080}),g=s(13697023,{emissive:4684697,roughness:.19});_([0,0,0],[0,-.356,0],.0018,ie,K),U([[.045,-.264],[.067,-.237],[.071,-.208],[.063,-.175],[.049,-.156],[.027,-.143],[0,-.139]],ae,0,0,0,K),C(0,-.263,0,.046,.0026,g,K),C(0,-.148,0,.024,.002,g,K),N(0,-.249,0,.014,.026,.014,oe,K);for(let l=0;l<5;l++){let he=l*1.257;for(let ye=0;ye<5;ye++)N(.07*Math.cos(he)+.008*Math.sin(ye*1.257),-.214+.008*Math.cos(ye*1.257),.07*Math.sin(he),.004,.005,.004,ie,K)}let V=a(128,512,(l,he,ye)=>{l.drawImage(d.washi.image,0,0,he,ye),l.fillStyle="#32586a";for(let Me=0;Me<4;Me++)l.font="46px serif",l.fillText("\u98A8\u9234\u306E\u97F3"[Me],41,116+Me*66);l.fillStyle="#af4036",l.fillRect(81,428,23,23),l.fillStyle="#eee4c6",l.fillRect(87,432,9,13)});x(0,-.446,0,.061,.209,.002,s(15138815,{map:V,emissiveMap:V,emissive:3625828}),0,K);let i=S("lamp",-1.32,0,.42),y=a(384,512,(l,he,ye)=>{let Me=l.createRadialGradient(195,312,0,195,312,353);for(let[ze,_e]of[[0,"#fffada"],[.46,"#ffcb71"],[1,"#ba5322"]])Me.addColorStop(ze,_e);l.fillStyle=Me,l.fillRect(0,0,he,ye),l.globalCompositeOperation="multiply",l.drawImage(d.washi.image,0,0,he,ye),l.globalCompositeOperation="source-over",l.globalAlpha=.045;for(let ze=0;ze<21e3;ze++)l.fillStyle=ze%2?"#ffffff":"#443424",l.fillRect(n()*he,n()*ye,n()*3,.8)}),O=s(16773326,{...qe(d,"washi",.29,1),emissiveMap:y,emissive:16770753});x(0,.325,0,.251,.421,.251,O,.004,i).castShadow=!1;for(let l of[-.132,.132])for(let he of[-.132,.132])u(l,.282,he,.017,.564,.017,v,i,.002);for(let l of[.112,.218,.323,.428,.538])for(let he of[-1,1]){let ye=l<.15||l>.5?.016:.004;x(.129*he,l,0,.008,ye,.26,I,0,i),x(0,l,.129*he,.26,ye,.008,I,0,i)}for(let l of[-1,1])x(.128*l,.326,0,.005,.417,.005,I,0,i),x(0,.326,.128*l,.005,.417,.005,I,0,i);j([[-.082,.54,0],[-.082,.616,0],[0,.62,0],[.082,.616,0],[.082,.54,0]],.007,v,i),E(o,-1.32,.004,.42,.49,.48);let Z=S("tv",2.129,.603,.646);Z.rotation.y=-.698,Z.scale.setScalar(.689),x(0,0,0,.944,.615,.499,B,.036,Z),x(-.061,0,.235,.714,.517,.099,H,.049,Z);for(let l of[.103,.207])k(.365,l,.259,.042,.046,.026,H,Z).rotation.x=w/2,x(.365,l,.276,.01,.054,.005,oe,.002,Z).rotation.z=l*11;for(let l=0;l<13;l++)x(.364,-.212+l*.018,.251,.123,.006,.009,H,0,Z);for(let l of[-1,1])x(l*.34,-.324,0,.06,.036,.34,H,0,Z);for(let l of[-.377,-.849])x(0,l,0,1.076,.05,.67,v,.005,Z);for(let l of[-1,1])x(.503*l,-.6,0,.047,.45,.61,v,.005,Z),x(.244*l,-.613,.26,.465,.408,.023,h,0,Z),N(.09*l,-.566,.284,.029,.029,.01,H,Z);Q(Z);let re=ba(Z);i.traverse(l=>{l.castShadow=!1});for(let l of Z.children)l.castShadow=!1;let ee=S("gardenLamp",-.392,.023,-3.22),fe=s(16776179,p("andesite",.89,1)),Pe=s(14911038,{emissive:16760154,emissiveIntensity:2});U([[0,-.08],[.215,-.06],[.218,.059],[.187,.09],[.084,.119],[.089,.173],[.12,.195],[.084,.29],[.171,.322],[.21,.347],[.206,.39],[.145,.408],[0,.409]],fe,0,0,0,ee,12);for(let l=0;l<6;l++)u(.14*Math.sin(l*w/3+.5),.51,.14*Math.cos(l*w/3+.5),.036,.233,.036,fe,ee);k(0,.499,0,.073,.065,.158,Pe,ee),U([[0,.608],[.19,.608],[.221,.643],[.295,.642],[.255,.675],[.18,.695],[.087,.767],[.066,.822],[0,.824]],fe,0,0,0,ee,8),N(0,.88,0,.067,.078,.067,fe,ee);let ke=_a(d);o.add(ke.group),c.set(ke.water,"water"),c.set(ke.flowers,"flowers");let De=await za(d);De.group.position.set(1.04,.001,-.468),De.group.scale.setScalar(1.164),o.add(De.group),c.set(De.group,"cat"),E(o,1.045,.002,-.54,.833,.591,.99),E(o,1.018,.003,-.52,.653,.395,.99),E(o,1.4,.001,-.42,.51,.237,.81,-.32);let Fe=da(a);for(let l of[I,B,v,R,z])Fe(l,"wood");Fe(L,"floor"),Fe(oe,"metal"),Fe(W,"cloth"),Fe(X,"cloth");let Ae=qa({...T,wear:Fe,part:r,plank:u,wood:I,cedar:v,walnut:B,washi:b,wall:h,target:S});for(let l of[i,D,pe,K,ee,o])Q(l);let Be=m(new na(9943807,9599337,.183),0,1,0),Te=(l,he,ye,Me,ze,_e)=>m(new lo(l,he,ye,2),Me,ze,_e),Ie=Te(16756565,1.5,4.07,-1.32,.314,.42),Ne=Te(16760713,.81,1.58,1.563,1.27,2.78),Ye=Te(16766619,.249,1.28,-.864,1.18,3.914),it=m(new ko(9555711,.185),-.51,1.76,-1.62);Te(15129037,.352,1.61,.388,1.04,2.17),Te(16761491,.163,1.87,-1.61,1.23,1.35);let ot=Te(16757864,.17,1.45,-.392,.51,-3.22),q=Te(7786239,1.23,4.3,.57,1.49,-.253),G=Te(12446463,.86,1.91,.85,1.12,-1.06),ne=Te(10477567,.45,2.3,.73,.94,.62),J=Te(10930167,.432,2.74,2.23,1.44,-.68),te=Te(16764557,.34,2.4,-1.11,1.12,.92),Se=Te(16758117,.45,3.55,-.39,1.08,1.96),Ve=Te(16764066,1.32,3.8,-1.25,1.55,3.82),we=m(new ko(8509166,2.27),-.63,3.99,-7.01);o.add(we.target);function ge(l,he,ye,Me,ze){l.castShadow=!0;let _e=l.shadow;_e.mapSize.set(he,he),_e.radius=ye,_e.bias=-36e-5,_e.normalBias=ze,_e.camera.near=.026,_e.camera.far=Me,_e.camera.updateProjectionMatrix()}Object.assign(we.shadow.camera,{left:-3.7,right:3.7,top:3.6,bottom:-3.6}),ge(we,1536,6,16,.008),ge(Ie,512,3,4.3,.003),e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let be=[];o.traverse(l=>{l.isMesh&&(!l.material.transparent||l.material===ae)&&(!ke.group.getObjectById(l.id)||c.has(l))&&be.push(l)});let se=new sa,ce=Aa(e,o,f,n),ue=0,me=1,Ce=0,Re=0,je=0,Le=0;return{pick(l,he,ye=!1){se.setFromCamera(new Qe(l*2-1,1-he*2),f);let ze=se.intersectObjects(be,!1)[0],_e=2*Math.tan(f.fov*w/360)/Math.max(1,e.domElement.clientHeight);for(let Ee of[K,pe]){let kt=Ee.localToWorld(new We(0,Ee===K?-.225:0,0)),to=se.ray.origin.distanceTo(kt);if(ze&&ze.distance<to-.19)continue;let ln=Math.min(.187,(ye?19:7)*_e*to),fn=Ee.localToWorld(new We(Ee===K?0:-.34,Ee===K?-.17:0,0)),pn=Ee.localToWorld(new We(Ee===K?0:.34,Ee===K?-.542:0,0));if(se.ray.distanceSqToSegment(fn,pn)<Math.pow(.046+ln,2))return{key:c.get(Ee),point:kt}}if(ye){let Ee=_e,kt=De.touch(se.ray,Ee,ze?.distance??1/0);if(kt)return{key:"cat",point:kt}}if(!(!ze||ze.object===ke.water&&!ke.submerged(ze.point))){for(let Ee=ze.object;Ee;Ee=Ee.parent)if(c.has(Ee))return{key:c.get(Ee),point:ze.point}}},pet(){ue=1},splash(l){ke.splash(l)},strike(){je=1},draw(l,he){let ye=he.still;ye||(Ce+=l);let Me=_e=>1-Math.exp(-l*_e);me+=(+he.lamp-me)*Me(3.1),Re+=(+he.blind-Re)*Me(3),Le+=(he.rain/3-Le)*Me(1.52),D.scale.y=1-.916*Re,pe.position.y=2.16-.567*D.scale.y;let ze=.5+.5*Math.sin(.43*Ce-.37+.38*Math.sin(.71*Ce));K.rotation.z=.038+.155*ze*ze+(.036+.072*ze)*Math.sin(Ce*1.52+.4*Math.sin(.52*Ce))+.36*je*Math.sin(5*w*(1-je)),K.rotation.y=(.17+.27*ze)*Math.sin(Ce*1.21-.56)+je*.8,je=Math.max(0,je-l*.42),T.illumination.set(me,1-.46*Le),Ne.intensity=.27+me*.72,Ye.intensity=.061+me*.27,Se.intensity=me*.34,Ie.intensity=me*1.22,O.emissiveIntensity=me*2.03,te.intensity=me*.24,Ve.intensity=.33+me*.96,we.intensity=1.42*(1-.46*Le),q.intensity=1.66*(1-.35*Le),ot.intensity=.286+.009*Math.sin(Ce*3),re(Ce,l,he.tv,ye,me),ke.update(Ce,l,Le,ye,he.plants,me),De.update(Ce,l,ue,he.sleep,ye,me),Ae(Ce,he,me),ue=Math.max(0,ue-l*.25),ke.pond.reflect(e,o,f,ke.group,ee,he.savePower),ce(Ce,me,Le,ue,he.fx,!1)}}}function Wa(e,o,f){let t,T,d,n,a,s=0,m=0,x,M=!1,k,C=new Map,N=new Map,_=new Map;function j(p,R=0){let z=t.createGain();return z.gain.value=R,z.connect(p),z}function U(p,R,z=.14){let I=t.currentTime,B=p.gain;if(B.cancelAndHoldAtTime)B.cancelAndHoldAtTime(I);else{let v=B.value;B.cancelScheduledValues(I),B.setValueAtTime(v,I)}B.linearRampToValueAtTime(R,I+z)}function E(p,R){if(s=p,m=R,!T)return;let z=T.gain,I=t.currentTime,B=(p-Date.now())/1e3;if(z.cancelAndHoldAtTime)z.cancelAndHoldAtTime(I);else{let L=z.value;z.cancelScheduledValues(I),z.setValueAtTime(L,I)}if(!p){z.linearRampToValueAtTime(1,I+1.6);return}if(B<=0){z.setValueAtTime(0,I);return}let v=Math.min(1.25,B*.05),$=Math.max(0,B-R/1e3);z.linearRampToValueAtTime(Math.min(1,(B-v)*1e3/R),I+v),$>v&&z.setValueAtTime(1,I+$),z.linearRampToValueAtTime(0,I+B)}function Q(){if(!t){t=new AudioContext({latencyHint:"playback",sampleRate:32e3});let p=t.createDynamicsCompressor();p.threshold.value=-12,p.knee.value=6,p.ratio.value=5,p.attack.value=.012,p.release.value=.64,p.connect(t.destination),T=j(p,1),d=j(T),n=j(T);let R=t.createBiquadFilter();R.type="lowpass",R.frequency.value=2650,R.Q.value=-.1,R.connect(d),a=j(R);let z=t.createBuffer(1,t.sampleRate*3,t.sampleRate),I=z.getChannelData(0);for(let v=0;v<I.length;v++)I[v]=Math.random()-.5;let B=t.createBufferSource();B.buffer=z,B.loop=!0,B.connect(a),B.start(),E(s,m)}t.state!=="running"&&t.resume().catch(()=>f("device"))}async function ie(p,R,z){let I=p==="purr"?.65:1.75,B=C.get(p);if(B&&R){B.level=R,B.gain&&U(B.gain,R,.75);return}if(!R){if(!B)return;if(C.delete(p),B.node){let $=t.currentTime;_.set(p,($-B.began)%B.node.buffer.duration),U(B.gain,0,I),B.node.stop($+I+.01),B.node.onended=()=>{B.node.disconnect(),B.gain.disconnect()}}return}let v={level:R};C.set(p,v);try{if(!N.has(p)){let b=fetch(e("room/"+p+".mp3")).then(F=>F.arrayBuffer()).then(F=>t.decodeAudioData(F));N.set(p,b)}let $=await N.get(p);if(p!=="music"&&!$.faded){let b=Math.floor($.sampleRate*.012);for(let F=0;F<$.numberOfChannels;F++){let r=$.getChannelData(F);for(let u=0;u<b;u++){let c=.5-.5*Math.cos(Math.PI*u/b);r[u]*=c,r[r.length-u-1]*=c}}$.faded=!0}if(C.get(p)!==v)return;let L=t.createBufferSource();L.buffer=$,L.loop=!0,v.gain=j(z),L.connect(v.gain),v.node=L;let h=_.get(p)||0;v.began=t.currentTime-h,L.start(0,h),U(v.gain,v.level,I)}catch{N.delete(p),C.get(p)===v&&(C.delete(p),f(p))}}function oe(){t&&(U(d,o.sound?o.ambience*.007:0,.32),U(n,o.music?o.volume*.0075:0,.55))}function H(){if(t){oe(),clearTimeout(k),!o.sound&&!o.music&&(k=setTimeout(()=>{!o.sound&&!o.music&&t.state==="running"&&t.suspend().catch(()=>{})},2150)),ie("music",o.music?1:0,n),ie("night1",o.sound?o.rain?.13:.32:0,d),ie("purr",o.sound&&M?.96:0,d);for(let p=1;p<=3;p++)ie("rain"+p,o.sound&&p===o.rain?[0,.86,1.51,1.22][p]:0,d);U(a,o.sound&&o.tv?.013:0,.42)}}function de(p,R,z,I){if(!t||!o.sound)return;let B=j(d),v=t.createOscillator(),$=t.currentTime;v.frequency.setValueAtTime(p,$),v.frequency.exponentialRampToValueAtTime(R,$+z),B.gain.setValueAtTime(1e-5,$),B.gain.linearRampToValueAtTime(I,$+.011),B.gain.exponentialRampToValueAtTime(1e-5,$+z),v.connect(B),v.start(),v.stop($+z+.01),v.onended=()=>{B.disconnect(),v.disconnect()}}let le=-10;async function w(){if(!(!o.sound||t.currentTime-le<.83)){le=t.currentTime;try{N.has("chime")||N.set("chime",fetch(e("room/chime.mp3")).then(I=>I.arrayBuffer()).then(I=>t.decodeAudioData(I)));let p=await N.get("chime");if(!o.sound)return;let R=t.createBufferSource(),z=j(d,.24);R.buffer=p,R.connect(z),R.onended=()=>{R.disconnect(),z.disconnect()},R.start()}catch{N.delete("chime"),de(1216,1215,.76,.024)}}}return{init:Q,sync:H,levels:oe,schedule:E,chime:w,pet(){o.sound&&(M||(M=!0,H()),clearTimeout(x),x=setTimeout(()=>{M=!1,H()},4300))},plop(){de(309,805,.28,.046),de(215,370,.25,.034)},click(){de(845,477,.038,.019),de(285,115,.084,.043)},finish(){clearTimeout(x),M=!1,s=0,m=0,t&&(T.gain.cancelScheduledValues(t.currentTime),T.gain.setValueAtTime(0,t.currentTime),H(),_.clear())},wake(){E(s,m)}}}var ve=e=>document.querySelector(e),rt=e=>Array.from(document.querySelectorAll(e)),xo=window.localAsset||(e=>e),ft=ve("#world"),bo=$e.clamp,vt=parent!==window&&new URLSearchParams(location.search).get("preview")==="1",Bt=0,Ao=0,Xa=vt?0:performance.now()+6200,Po=!1;function Ya(){Xa=performance.now()+6200}if(vt)addEventListener("message",e=>{e.origin!==location.origin||e.source!==parent||(e.data==="tn:pause"&&(Po=!0,So()),e.data==="tn:resume"&&(Po=!1,Je()))});else for(let e of["pointermove","pointerdown","wheel","keydown"])addEventListener(e,Ya,{passive:!0,capture:!0});var Kt=matchMedia("(pointer:coarse)"),jt=matchMedia("(prefers-reduced-motion: reduce)"),Ft={};try{Ft=JSON.parse(localStorage.getItem("engawaIro01"))||{}}catch{}var xe={brightness:92,ambience:39,volume:44,still:jt.matches,savePower:!1,keepPanel:!1,fx:1},Ha=Object.keys(xe);for(let e of Ha)typeof Ft[e]==typeof xe[e]&&(e==="fx"&&![0,.57,1].includes(Ft[e])||(xe[e]=typeof Ft[e]=="number"?bo(Ft[e],e==="brightness"?10:0,100):Ft[e]));Object.assign(xe,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function Bo(){try{localStorage.setItem("engawaIro01",JSON.stringify(Object.fromEntries(Ha.map(e=>[e,xe[e]]))))}catch{}}function Ot(e,o){e.querySelector("svg")||e.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),e.querySelector("use").setAttribute("href","#i-"+o)}rt("[data-i]").forEach(e=>Ot(e,e.dataset.i));var bt=document.body,Jt=document.createElement("div");Jt.id="dimmer";bt.appendChild(Jt);Kt.matches&&(ve("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043A\u043E\u0442\u0430, \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\u0430 \u0438\u043B\u0438 \u043F\u0440\u0443\u0434\u0430. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0448\u0442\u043E\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C \u0438\u043B\u0438 \u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0435\u0451.");var Ua,et=!1,ho=!1,Ga,Vo=!1,Fo=!1,tt=null,yt=new Set,mo=-50,dt=()=>ve("dialog[open]");function zt(e,o=2500){clearTimeout(Ga);let f=ve("#notice");f.textContent=e,f.style.opacity=1,Ga=setTimeout(()=>{f.style.opacity=0},o)}function wt(e=6800){clearTimeout(Ua),bt.classList.remove("idle"),!xe.keepPanel&&(Ua=setTimeout(()=>{!dt()&&!tt&&!ve("button:focus-visible")&&!et&&(bt.classList.add("idle"),ve("#tip").hidden=!0)},e))}function yo(e){if(e==="gallery")for(let o of document.querySelectorAll(".views img[data-src]"))o.src=o.dataset.src,delete o.dataset.src;et||dt()||(tt=null,yt.clear(),ve("#tip").hidden=!0,ve("#"+e).showModal(),wt())}rt("dialog").forEach(e=>{e.addEventListener("click",o=>{(o.target===e||o.target.closest("[data-close]"))&&e.close()}),e.addEventListener("close",()=>{wt(),e.id==="air"&&clearInterval(Qa)})});ve("#adjust").onclick=()=>yo("mix");ve("#views").onclick=()=>yo("gallery");ve("#full").hidden=!document.fullscreenEnabled;ve("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{zt("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let e=!!document.fullscreenElement;Ot(ve("#full"),e?"small":"full"),ve("#full").ariaLabel=e?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});var at=Wa(xo,xe,e=>{(e==="music"||e==="device")&&(xe.music=!1),e!=="music"&&(xe.sound=!1),wo(),at.sync(),zt("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),$a=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function wo(){for(let e of["lamp","tv","rain","sound","music"])ve("#"+e).setAttribute("aria-pressed",!!xe[e]);ve("#rain").dataset.level=xe.rain,ve("#rain").ariaLabel=$a[xe.rain],Ot(ve("#sound"),xe.sound?"audio":"quiet");for(let e of rt("[data-bus]")){let o=e.dataset.bus;Ot(e,o==="music"?xe.music?"stop":"play":xe.sound?"audio":"quiet"),e.setAttribute("aria-pressed",xe[o])}ve("#sound").ariaLabel=xe.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",ve("#record").textContent=xe.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",Ot(ve(".disc"),xe.music?"stop":"play"),ve("#music").ariaLabel="\u041B\u0443\u043D\u043D\u0430\u044F \u0442\u0440\u043E\u043F\u0430 \xB7 "+(xe.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function _o(e){if(!et){if(e==="rain"?(xe.rain=(xe.rain+1)%4,zt($a[xe.rain])):xe[e]=!xe[e],e==="music"||e==="sound"){if(xe[e])try{at.init()}catch{xe[e]=!1,zt("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}e==="sound"&&zt(xe.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(e==="lamp"||e==="tv")&&at.click(),wo(),at.sync(),Je()}}for(let e of["lamp","tv","sound","rain","music"])ve("#"+e).onclick=()=>_o(e);rt("[data-bus]").forEach(e=>e.onclick=()=>_o(e.dataset.bus));wo();function Qt(){ve("#shade").style.opacity=1-xe.brightness/100,bt.style.setProperty("--ui-bright",Math.min(1,.54+xe.brightness/174)),bt.classList.toggle("still",xe.still),ve("#keepPanel").checked=xe.keepPanel,ve("#still").checked=xe.still,ve("#savePower").checked=xe.savePower;for(let e of rt("[data-fx]"))e.setAttribute("aria-pressed",Number(e.dataset.fx)===xe.fx)}for(let e of rt(".levels input")){e.value=xe[e.id];let o=e.nextElementSibling;o.value=e.value+"%",e.oninput=()=>{xe[e.id]=+e.value,o.value=e.value+"%",Qt(),at.levels(),Bo()}}for(let e of rt("[data-fx]"))e.onclick=()=>{xe.fx=Number(e.dataset.fx),Qt(),Bo(),Je()};for(let e of["still","savePower","keepPanel"])ve("#"+e).onchange=o=>{xe[e]=o.target.checked,Qt(),Bo(),wt(),e==="savePower"&&Lo(),Je()};jt.addEventListener("change",()=>{xe.still=jt.matches,Qt(),Je()});Qt();var xt=0,$t=0,Za=0,Ja=0,Qa=0;function en(){dt()?.close(),et=!0,yt.clear(),tt=null,ve("#tip").hidden=!0,ve("#wake").hidden=!1,ve("#wake").focus({preventScroll:!0}),ve("#stage").inert=!0,rt(".chrome").forEach(e=>e.inert=!0),So()}function tn(){et&&(et=!1,ve("#wake").hidden=!0,ve("#stage").inert=!1,rt(".chrome").forEach(e=>e.inert=!1),ho&&(ho=!1,at.wake(),xe.sleep=0,Jt.style.opacity=0),wt(),Je())}ve("#dark").onclick=en;ve("#wake").onclick=tn;function Lt(){let e=xt-Date.now(),o=xt>0;if(o&&e<=0){on();return}let f=Math.max(0,Math.ceil(e/1e3)),t=Math.floor(f/60)+":"+String(f%60).padStart(2,"0");ve("#timer span").textContent=o?t:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ve("#timer").ariaLabel=o?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+t:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ve("#timer").classList.toggle("selected",o),ve("#timeinfo").textContent=o?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+t+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",ve("#cancel").hidden=!o,ve("#choose button").textContent=o?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",xe.sleep=o?bo(1-e/$t,0,1):0,ho||(Jt.style.opacity=xe.sleep),dt()&&(dt().style.opacity=1-xe.sleep*.78)}function jo(){clearTimeout(Za),clearInterval(Ja),xt=$t=0;for(let e of rt("dialog"))e.style.opacity=""}function on(){xt&&(jo(),ho=!0,xe.music=xe.sound=!1,at.finish(),wo(),Jt.style.opacity=1,en(),Lt())}function an(e){jo();let o=Math.round(e*6e4);xt=Date.now()+o,$t=Math.min(6e4,o*.65),at.schedule(xt,$t),Za=setTimeout(on,o),Ja=setInterval(Lt,500),Lt(),ve("#timing").close(),zt("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+e+" \u043C\u0438\u043D")}ve("#timer").onclick=()=>{Lt(),yo("timing")};for(let e of rt("#minutes button"))e.ariaLabel=e.textContent+" \u043C\u0438\u043D\u0443\u0442",e.onclick=()=>{ve("#amount").value=e.textContent,an(+e.textContent)};ve("#choose").onsubmit=e=>{e.preventDefault(),an(+ve("#amount").value)};ve("#cancel").onclick=()=>{jo(),Lt(),at.schedule(0,0),ve("#timing").close(),zt("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};ve("#breath").onclick=()=>{yo("air");let e=performance.now(),o="",f=()=>{let t=(performance.now()-e)/1e3%10,T=t<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";T!==o&&(o=T,ve("#phase").textContent=T);let d=t<4?t/4:(10-t)/6;ve("#halo").style.transform="scale("+(xe.still?.82:.61+.37*(.5-.5*Math.cos(d*Math.PI)))+")"};f(),Qa=setInterval(f,50)};var Xt,nt,Na,lt,eo=0,Yt=0,nn=0,Pt=0,gt=0,Mo=0,Co=44,Ka,It=1;function gn(e){if(e>=16){let s=Wt[e];return[...s.slice(1,6),It<1?e===18?91:e===19?57:79:s[6]]}let[o,f,t,T,d,n,a]=Wt[e];return It<1&&([f,t,T,d,n,a]=Ut[e]),[f,t,T,d,n,a]}var To=!0;xe.plants=!0;function xn(){let e=document.getElementById("tilt3"),o=document.getElementById("still"),f={apply(){},reset(){},active:!1};if(vt||!navigator.maxTouchPoints||!window.isSecureContext)return f;let t=window.DeviceMotionEvent||window.DeviceOrientationEvent;if(!t)return f;let T=e.parentElement,d=document.getElementById("tiltHint");T.parentElement.hidden=!1;let n={ru:["\u041D\u0430\u043A\u043B\u043E\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u0414\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u043F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],uk:["\u041D\u0430\u0445\u0438\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u041F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u0445\u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043A\u0430\u043C\u0435\u0440\u0443.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],en:["Phone tilt","Tilt your phone gently to look around.","Sensor unavailable. Swipe to look around."],es:["Inclinaci\xF3n del m\xF3vil","Inclina el m\xF3vil para mirar alrededor.","Sensor no disponible. Desliza el dedo."],pt:["Inclina\xE7\xE3o do celular","Incline o celular para olhar ao redor.","Sensor indispon\xEDvel. Deslize o dedo."],de:["Handy neigen","Neige das Handy, um dich umzusehen.","Sensor nicht verf\xFCgbar. Wische stattdessen."],fr:["Inclinaison du t\xE9l\xE9phone","Incline le t\xE9l\xE9phone pour regarder autour de toi.","Capteur indisponible. Glisse le doigt."],ja:["\u7AEF\u672B\u306E\u50BE\u304D","\u30B9\u30DE\u30DB\u3092\u3086\u3063\u304F\u308A\u50BE\u3051\u3066\u898B\u56DE\u305B\u307E\u3059\u3002","\u30BB\u30F3\u30B5\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],ko:["\uD734\uB300\uD3F0 \uAE30\uC6B8\uC774\uAE30","\uD734\uB300\uD3F0\uC744 \uCC9C\uCC9C\uD788 \uAE30\uC6B8\uC5EC \uB458\uB7EC\uBCF4\uC138\uC694.","\uC13C\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uC4F8\uC5B4\uBCF4\uC138\uC694."],zh:["\u503E\u659C\u624B\u673A","\u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5373\u53EF\u73AF\u987E\u56DB\u5468\u3002","\u4F20\u611F\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6ED1\u52A8\u5C4F\u5E55\u3002"]},a=new URLSearchParams(location.search).get("lang")||document.documentElement.lang,s=n[a]||n.en;T.querySelector("label").textContent=s[0],d.textContent=s[1];let m=null,x=0,M=0,k=0,C=0,N,_=0,j=0,U,E=!1,Q=Math.PI/180;function ie(){m=null,x=M=0}function oe(le=!1){j++,E=e.checked=!1,clearTimeout(U),ie(),removeEventListener("devicemotion",H),removeEventListener("deviceorientation",H),d.textContent=s[le?2:1],k=C=0}function H(le){if(!E||document.hidden||et||xe.still||xe.sleep)return;let w,p,R;if(le.type==="devicemotion"){let h=le.accelerationIncludingGravity;if(!h||![h.x,h.y,h.z].every(Number.isFinite))return;let b=/Android/i.test(navigator.userAgent)?-1:1;w=h.x*b,p=h.y*b,R=h.z*b}else{if(!Number.isFinite(le.beta)||!Number.isFinite(le.gamma))return;let h=le.beta*Q,b=le.gamma*Q;w=Math.sin(b)*Math.cos(h),p=-Math.sin(h),R=-Math.cos(b)*Math.cos(h)}let z=Math.hypot(w,p,R);if(z<.7||z>13)return;clearTimeout(U);let I=(screen.orientation?.angle??window.orientation??0)*Q,B=(w*Math.cos(I)-p*Math.sin(I))/z,v=(w*Math.sin(I)+p*Math.cos(I))/z,$=performance.now();(!m||N!==I||$-_>1250)&&(m=[B,v,R/z],N=I),_=$;let L=h=>Math.sign(h)*Math.max(0,Math.abs(h)-.019);x=-.25*Math.tanh(2.3*L(B-m[0])),M=.16*Math.tanh(2.5*L((v-m[1])*m[2]-(R/z-m[2])*m[1]))}e.onchange=async()=>{if(!e.checked)return oe();let le=++j;try{if(typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted"){le===j&&oe(!0);return}if(le!==j||xe.still)return;E=!0,ie(),d.textContent=s[1],addEventListener(window.DeviceMotionEvent?"devicemotion":"deviceorientation",H,{passive:!0}),U=setTimeout(()=>{!document.hidden&&!m&&oe(!0)},5e3)}catch{le===j&&oe(!0)}};function de(){e.disabled=xe.still,xe.still&&oe(),T.style.opacity=xe.still?".55":"1"}return de(),o.addEventListener("change",()=>queueMicrotask(de)),jt.addEventListener("change",()=>queueMicrotask(de)),addEventListener("pagehide",()=>oe()),document.addEventListener("visibilitychange",ie),{reset:ie,get active(){return E},apply(le,w){if(!E)return;if(xe.still||xe.sleep){oe();return}if(tt||dt())return;let p=1-Math.exp(-w*5.2);k+=(x-k)*p,C+=(M-C)*p,le.rotation.y+=k,le.rotation.x+=C}}}var Do=xn();function vo(e){Do.reset(),Bt=0,vt||Ya(),eo=e,To=!0,[Yt,nn,Pt,gt,Mo,Co]=gn(e);for(let[o,f]of rt(".views button").entries())f.setAttribute("aria-current",+f.dataset.view===e);lt&&(lt.fov=rn(),lt.updateProjectionMatrix()),Je()}function rn(){if(It<1)return Co;let e=Math.max(1,Math.min(1.33,1.67/It));return $e.radToDeg(2*Math.atan(Math.tan($e.degToRad(Co/2))*e))}function _t(e){if(nt){if(yt.clear(),tt=null,ve("#tip").hidden=!0,dt()?.close(),clearTimeout(Ka),xe.still){vo(e),ve("#curtain").style.opacity=0;return}ve("#curtain").style.opacity=1,Ka=setTimeout(()=>{vo(e),requestAnimationFrame(()=>requestAnimationFrame(()=>ve("#curtain").style.opacity=0))},395)}}for(let[e,[o]]of Wt.entries()){let f=document.createElement("button"),t=new Image;t.alt="",t.decoding="async",t.dataset.src=xo("room/v"+e+".jpg"),f.append(t,o),f.title=e>=16?o:o+" \xB7 "+(e<10?(e+1)%10:["P","I","U","Y","K","H"][e-10]),f.dataset.view=e,f.onclick=()=>_t(e),ve(".views").append(f)}var bn=rt(".views button");ve(".views").replaceChildren(...[0,18,19,20,16,17,14,12,1,2,3,4,5,6,7,8,9,10,11,13,15].map(e=>bn[e]));function Lo(){if(It=innerWidth/innerHeight,!Xt||!lt)return;To&&vo(eo),lt.aspect=It,lt.fov=rn(),lt.updateProjectionMatrix();let e=vt?96e4:xe.savePower?89e4:Kt.matches?13e5:31e5,o=Math.min(xe.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(e/(innerWidth*innerHeight)));Xt.setPixelRatio(o),Xt.setSize(innerWidth,innerHeight,!1),Je()}addEventListener("resize",Lo);function sn(e,o){if(eo>=16)return;To=!1;let f=Yt-Math.sin(gt)*e+Math.cos(gt)*o,t=Pt-Math.cos(gt)*e-Math.sin(gt)*o,T=(d,n)=>d>-1.83&&d<2.31&&n>-.88&&n<4.42&&!(n<.35&&(d<-.53||d>1.38))&&!(d>1.66&&n<1.32)&&!(d>1.94&&n>1.93&&n<4.2)&&!(d>-.29&&d<1.38&&n>.99&&n<2.47)&&!(d<-1.08&&n<1.09)&&!(d<-.34&&n>3.75);T(f,Pt)&&(Yt=f),(T(Yt,t)||Pt<=-.88&&t>Pt)&&(Pt=t)}function go(e){return nt?.pick(e.clientX/innerWidth,e.clientY/innerHeight,e.pointerType==="touch"||e.pointerType==="pen")}var yn={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A",tea:"\u041A \u0447\u0430\u044E",bell:"\u0422\u0440\u043E\u043D\u0443\u0442\u044C \u0444\u0443\u0440\u0438\u043D",blind:"\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u0430\u044F \u0448\u0442\u043E\u0440\u0430",clock:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",water:"\u041A\u043E\u0441\u043D\u0443\u0442\u044C\u0441\u044F \u0432\u043E\u0434\u044B",tv:"\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",scroll:"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0432\u0438\u0442\u043E\u043A",gardenLamp:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0444\u043E\u043D\u0430\u0440\u044C",flowers:"\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435"};function Zt(e){if(!e)return;let o=e.key;if(o==="cat"){nt.pet(),at.pet(),Je();return}if(o==="water"){nt.splash(e.point),at.plop(),Je();return}if(o==="bell"){nt.strike(),at.chime(),Je();return}if(o==="clock"){ve("#timer").click();return}let f={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[o];if(f!=null){_t(eo===f?0:f);return}["lamp","tv","music","blind"].includes(o)&&_o(o)}ft.onpointerdown=e=>{if(tt||!nt||e.button!==0||et||e.defaultPrevented)return;ve("#tip").hidden=!0,ft.setPointerCapture(e.pointerId);let o=go(e);tt={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:gt,pitch:Mo,hit:o,moved:!1},o?.key==="cat"&&Zt(o)};ft.onpointermove=e=>{let o=tt;if(!o){if(e.pointerType!=="mouse"||e.timeStamp-mo<64)return;mo=e.timeStamp;let T=go(e)?.key;ft.style.cursor=T?"pointer":"grab";let d=ve("#tip");if(d.hidden=!T,!T)return;d.textContent=yn[T],d.style.left=Math.min(e.clientX+16,innerWidth-d.offsetWidth-12)+"px",d.style.top=Math.max(9,e.clientY-47)+"px";return}if(e.pointerId!==o.id)return;let f=e.clientX-o.x,t=e.clientY-o.y;if(Math.hypot(f,t)>6&&(o.moved=!0),o.hit?.key==="cat"){e.timeStamp-mo>80&&go(e)?.key==="cat"&&(mo=e.timeStamp,Zt(o.hit));return}o.moved&&(To=!1,gt=o.yaw+f*Math.min(.005,2.8/innerHeight),Mo=bo(o.pitch+t*Math.min(.004,2/innerHeight),-1.27,1.22),Je())};ft.onpointerleave=()=>{ve("#tip").hidden=!0};ft.onpointercancel=ft.onlostpointercapture=e=>{tt?.id===e.pointerId&&(tt=null)};ft.onpointerup=e=>{let o=tt;e.pointerId===o?.id&&(tt=null,!o.moved&&o.hit&&o.hit.key!=="cat"&&Math.hypot(e.clientX-o.x,e.clientY-o.y)<9&&go(e)?.key===o.hit.key&&Zt(o.hit))};ft.onwheel=e=>{nt&&!e.ctrlKey&&(sn(bo(-e.deltaY*.0012,-.18,.18),0),Je())};for(let e of["pointermove","pointerdown","wheel","focusin"])addEventListener(e,o=>{et||(e==="pointerdown"&&bt.classList.contains("idle")&&o.preventDefault(),wt())},{passive:e!=="pointerdown",capture:!0});addEventListener("keydown",e=>{if(et){e.preventDefault(),e.repeat||tn();return}if(wt(),e.metaKey||e.altKey||e.ctrlKey||dt()||e.repeat)return;if(e.code==="Escape"){ve("#tip").hidden=!0,bt.classList.add("idle");return}if(e.code==="Space"&&e.target.closest("button"))return;let o={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[e.code];if(o){e.preventDefault();let f=ve("#"+o);f.hidden||f.click();return}if(/^Digit[0-9]$/.test(e.code)){_t((+e.code.slice(-1)+9)%10);return}if(e.code==="KeyK"||e.code==="KeyH"){_t(e.code==="KeyK"?14:15);return}if(e.code==="KeyU"||e.code==="KeyY"){_t(e.code==="KeyU"?12:13);return}if(e.code==="KeyP"||e.code==="KeyI"){_t(e.code==="KeyP"?10:11);return}if(e.code==="KeyG"&&nt){Zt({key:"bell"});return}if(e.code==="KeyC"&&nt){Zt({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&(yt.add(e.code),e.preventDefault(),Je())});addEventListener("keyup",e=>yt.delete(e.code));addEventListener("blur",()=>{yt.clear(),tt=null});var Rt=(...e)=>Number(e.some(o=>yt.has(o))),ht=0,Nt=0,Ro=0,Io=0;function Je(){Ro=performance.now()+5300,nt&&!et&&!document.hidden&&!ht&&!Fo&&(clearTimeout(Io),ht=requestAnimationFrame(Ht))}function So(){cancelAnimationFrame(ht),ht=0,Nt=0,clearTimeout(Io)}function Ht(e){if(ht=0,Po||et||!nt||document.hidden||Fo)return;let o=Nt?(e-Nt)*.001:.05,f=bt.classList.contains("idle")||!!dt();if(Nt&&o<.96/(vt?20:xe.savePower?f?12:18:f?24:Kt.matches?30:48)){ht=requestAnimationFrame(Ht);return}Nt=e;let t=Rt("KeyW","ArrowUp")-Rt("KeyS","ArrowDown"),T=Rt("KeyD")-Rt("KeyA"),d=Rt("ArrowLeft")-Rt("ArrowRight"),n=Math.min(.09,o);(t||T||d)&&(gt+=d*n*1.14,sn(t*n*1.03,T*n*1.03),Ro=e+1500),lt.position.set(Yt,nn,Pt);let a=!Do.active&&!xe.still&&!jt.matches&&!xe.sleep&&(vt||!Kt.matches&&!tt&&!dt()&&!yt.size&&e>Xa);Bt+=(Number(a)-Bt)*(1-Math.exp(-n*(a?.54:1.55))),(xe.still||jt.matches)&&(Bt=0),Ao+=n*(vt?.214:.163)*Bt;let s=Bt*(vt?1.38:1)*(eo===0?1:.48);if(lt.rotation.set(Mo+s*.009*Math.sin(.71*Ao+.35),gt+s*.022*Math.sin(Ao),0,"YXZ"),Do.apply(lt,n),nt.draw(Math.min(o,.13),xe),Vo||(cn(),requestAnimationFrame(()=>requestAnimationFrame(()=>wt(Kt.matches?11800:8400)))),xe.still&&e>Ro&&Vo){Io=setTimeout(()=>{!et&&!document.hidden&&!ht&&(ht=requestAnimationFrame(Ht))},Math.min(6e4,60030-Date.now()%6e4));return}ht=requestAnimationFrame(Ht)}document.addEventListener("visibilitychange",()=>{if(document.hidden){So(),yt.clear();return}xt&&(Lt(),xt&&at.schedule(xt,$t)),et||(wt(),Je())});function cn(){Vo=!0,bt.classList.add("ready"),setTimeout(()=>ve("#load").hidden=!0,875)}function Oa(){Fo=!0,So(),ft.hidden=!0,ve("#stage").style.backgroundImage='url("'+xo("room/poster.jpg")+'")';for(let e of["views","lamp","tv","rain","looks","still","savePower"]){let o=ve("#"+e);o.matches("input")?o.parentNode.hidden=!0:o.hidden=!0}ve(".caption").hidden=!0,cn(),wt(),zt("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function wn(){window.roomProgress(15);try{lt=new ra(44,1,.025,80),Na=new no,Xt=new la({canvas:ft,antialias:!0,powerPreference:"default"}),ft.addEventListener("webglcontextlost",e=>{e.preventDefault(),Oa()}),Lo(),window.roomProgress(19),nt=await Ea(Xt,Na,lt,xo),window.roomProgress(89),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),vo(0),Ht(performance.now())}catch(e){console.error(e),Oa()}}wn();
