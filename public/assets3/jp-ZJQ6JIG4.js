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
import{a as da}from"./shared-OPC3ENSQ.js";import{a as pa,b as ua}from"./shared-M6T22STJ.js";import{$ as io,A as Yo,B as ro,C as Ho,E as pt,H as Ke,I as $o,J as Oe,M as Zo,N as Jo,P as Tt,Q as Je,V as Qo,W as ut,X as ea,Y as Bt,Z as ta,_ as oa,a as Eo,c as Wo,d as We,da as aa,e as Dt,f as Uo,fa as st,g as ao,ga as so,h as Go,ha as na,i as At,ia as ra,ja as mt,ka as co,l as Ko,la as lo,m as Oo,ma as ia,n as Xo,na as sa,o as Pt,p as Mt,pa as fo,q as $e,qa as ca,r as Ze,ra as Po,t as Ie,ta as la,u as Et,ua as po,v as no,va as fa,w as Ao,wa as He,z as Lt}from"./shared-IRGWGYLC.js";function Xe(e,[t,f,o],[M,p,r],a){return[e,t,f,o,Math.atan2(t-M,o-r),Math.atan2(p-f,Math.hypot(M-t,r-o)),a]}var Wt=[["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0434\u043E\u043C",1.65,1.055,3.87,.342,-.011,42.4],Xe("\u0427\u0430\u0439 \u043D\u0430 \u0434\u0432\u043E\u0438\u0445",[.94,.885,2.56],[.58,.453,1.615],32),Xe("\u0424\u0443\u0440\u0438\u043D",[1.35,1.65,.88],[1.276,1.887,-.27],36),Xe("\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0444\u043E\u043D\u0430\u0440\u044C",[.762,.679,-1.68],[-.372,.493,-3.22],35),Xe("\u0413\u043E\u0440\u043D\u0430\u044F \u0442\u0440\u043E\u043F\u0430",[-.91,1.12,1.42],[-2.41,1.036,.87],65),Xe("\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",[1.16,.81,1.93],[2.12,.64,.76],38),Xe("\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",[.12,.58,-.55],[-1.03,.095,-1.7],38),Xe("\u0411\u0443\u043C\u0430\u0436\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A",[-.41,.63,1.43],[-1.32,.37,.42],41),Xe("\u0421\u043A\u0432\u043E\u0437\u044C \u0431\u0430\u043C\u0431\u0443\u043A",[.22,1.397,1.07],[-.268,1.696,-.08],57),Xe("\u0417\u0430 \u043F\u0438\u0441\u044C\u043C\u043E\u043C",[-.24,1.12,3.19],[-1.11,.61,4.27],38),Xe("\u0421 \u043F\u043E\u0440\u043E\u0433\u0430",[.44,1.35,-.65],[.03,.72,3.67],61),Xe("\u041F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u0435\u043B\u044C",[1.13,1.115,2.331],[2.272,.782,2.758],44),Xe("\u0423 \u043F\u0440\u0443\u0434\u0430",[.74,.94,-.98],[.79,.27,-3.89],56),Xe("\u0422\u0430\u0442\u0430\u043C\u0438",[-1.68,.78,2.94],[.93,.74,.03],55),Xe("\u041A\u043E\u0442 \u043D\u0430 \u044D\u043D\u0433\u0430\u0432\u0435",[.73,.463,.621],[1.048,.248,-.47],37),Xe("\u0412\u0435\u0441\u044C \u0434\u043E\u043C",[1.48,1.74,4.28],[.22,.91,.35],57),Xe("\u0418\u0440\u0438\u0441\u044B \u0443 \u0432\u043E\u0434\u044B",[1.43,.39,-2.14],[-.05,.252,-3.54],50),Xe("\u041B\u0435\u0441\u043D\u043E\u0439 \u0431\u0435\u0440\u0435\u0433",[1.96,.29,-3.61],[.06,.165,-4.78],56),Xe("\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u043A\u043B\u0451\u043D",[.52,1.05,-.13],[-.87,1.43,-3.69],54),Xe("\u041F\u043E\u0434 \u0432\u0435\u0442\u043A\u0430\u043C\u0438",[-.55,1.26,-2.12],[-.49,1.81,-3.53],31),Xe("\u0421 \u0431\u0435\u0440\u0435\u0433\u0430",[2.07,.6,-1.92],[-.98,1.44,-3.64],56)],Ut=Wt.map((e,t)=>[...e.slice(1,6),Math.min(96,e[6]*1.57)]);Ut[0]=[1.16,1.014,4.14,.279,-.074,80];Ut[14]=[.72,.45,.61,-.324,-.166,71];Ut[1]=[.86,1.04,2.83,.213,-.33,82];function ma(e){let t=3151,f=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=512,M=e(o,o,a=>{a.fillStyle="#00bf80",a.fillRect(0,0,o,o);for(let n=0;n<925;n++){let d=f()*o,v=f()*o,b=4+f()**3*108,k=a.createRadialGradient(d,v,0,d,v,b);k.addColorStop(0,"rgba(0,"+(f()>.5?255:74)+","+Math.floor(f()*255)+",.44)"),k.addColorStop(1,"transparent"),a.fillStyle=k,a.fillRect(d-b,v-b,b*2,b*2)}for(let n=0;n<1240;n++){let d=f()*o,v=f()*o,b=1+f()**6*58,k=f()**4*3-.09;a.strokeStyle=n%6?"rgba(75,248,184,.28)":"rgba(250,255,140,.67)",a.lineWidth=.25+f()*.85,a.beginPath(),a.moveTo(d,v),a.lineTo(d+b*Math.cos(k),v+b*Math.sin(k)),a.stroke()}});M.colorSpace=Pt;let p=new Map;function r(a,n){if(!a||a.userData.worn)return;if(a.userData.worn=!0,!a.roughnessMap){let b=a.map||n;if(!p.has(b)){let k=e(o,o,A=>{A.drawImage(M.image,0,0),a.map?.image&&(A.globalAlpha=.23,A.drawImage(a.map.image,0,0,o,o));let G=A.getImageData(0,0,o,o),D=G.data;for(let B=0;B<D.length;B+=4)D[B]=D[B+1]=D[B+2]=Math.min(255,22+1.02*D[B+1]+(f()-.5)*(n==="cloth"?34:12));A.putImageData(G,0,0)});k.colorSpace=Pt,a.map&&(k.repeat.copy(a.map.repeat),k.wrapS=a.map.wrapS,k.wrapT=a.map.wrapT),p.set(b,k)}a.roughnessMap=p.get(b),a.roughness=Math.min(1,a.roughness*1.27)}let d=a.onBeforeCompile,v=a.customProgramCacheKey()+"-age-"+n;a.customProgramCacheKey=()=>v,a.onBeforeCompile=function(b,k){d.call(this,b,k),b.uniforms.patinaField={value:M};let A=a.normalMap?.name==="tatami_n",G=n==="tea"||n==="novel",D=n==="cloth",B=n==="metal",W=n==="floor",ee=G?`
 vec2 q=`+(n==="tea"?"p.xz-vec2(.587,1.58)":"mat2(.9928,-.11971,.11971,.9928)*(p.xz-vec2(.99,2.79))")+`;
 float d=length(q-`+(n==="tea"?"vec2(-.156,.231)":"vec2(-.261,.119)")+`);
 float ringAA=max(.001,fwidth(d));
 float track=(1.-smoothstep(.0008,.0027+ringAA,abs(d-`+(n==="tea"?".041":".052")+`+.0019*(f.b-.5))))*smoothstep(.27,.64,f.b)*ay;
 diffuseColor.rgb*=1.-track*vec3(.17,.24,.31);
 wearLevel+=track*.86;
 `:"";b.fragmentShader=`uniform sampler2D patinaField;
`+b.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 {
 vec3 p=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 vec3 a=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 float ay=smoothstep(.83,.99,a.y);
 vec3 f=texture2D(patinaField,vec2(p.x+p.y*.63,p.z+p.y*.87+p.x*.18)*`+(B?"7.3":D?"1.35":"1.91")+`).rgb;
 float bevel=smoothstep(.012,.19,1.-max(max(a.x,a.y),a.z));
 float wearLevel=`+(W?"ay*(.24+.56*smoothstep(.35,.68,f.b))":D?"(.25+.55*ay)*smoothstep(.21,.76,f.b)":"bevel*smoothstep(.29,.69,f.b)+f.r*.62")+`;
 `+ee+`
 diffuseColor.rgb*=1.+(f.b-.5)*.24;
 diffuseColor.rgb=mix(diffuseColor.rgb,`+(D?"vec3(.47,.35,.27)":B?"vec3(.55,.38,.18)":n==="lacquer"?"vec3(.34,.048,.023)":"vec3(.54,.277,.118)")+",clamp(wearLevel*"+(D?".092":W?".048":B?".19":".32")+`,0.,.48));
 roughnessFactor=clamp(roughnessFactor+(f.g-.72)*.32+f.r*.096+wearLevel*`+(W||B||D?"-.133":".159")+","+(A?".63":D?".79":".105")+`,.99);
 }
 `)}}return r}var dn=`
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
`,ha=`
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
`,mn=`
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
`;function va(e,t){let f=e.normalMap?.name,o=f==="celadon_n"||f==="enamel_n",M=`
 float shallow=texelRoughness.b-.502;
 float cavity=1.-texelRoughness.r;
 diffuseColor.rgb*=1.+.21*shallow-.21*cavity;
 roughnessFactor=clamp(roughnessFactor-.104*shallow+.16*cavity,.28,.97);
 `,p=f==="tatami_n"?M+dn:["straight_n","frame_n","trim_n"].includes(f)?M+ha:["tsuchi_n","andesite_n"].includes(f)?M:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(f)?ha:null;if(!o&&!p)return;let r=e.onBeforeCompile,a=e.customProgramCacheKey()+"-detail-"+f;e.customProgramCacheKey=()=>a,e.userData.glaze=o,e.onBeforeCompile=function(n,d){r.call(this,n,d),o?(n.uniforms.roomLight={value:t},n.fragmentShader=`uniform vec2 roomLight;
`+n.fragmentShader.replace("#include <opaque_fragment>",mn+`
#include <opaque_fragment>`)):n.fragmentShader=n.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",p+`
#include <clearcoat_normal_fragment_begin>`)}}var Gt=new Ie;function ct(e,t,f,o,M,p){let r=2*Math.PI*M/4,a=Math.max(p-2*M,0),n=Math.PI/4;Gt.copy(t),Gt[o]=0,Gt.normalize();let d=.5*r/(r+a),v=1-Gt.angleTo(e)/n;return Math.sign(Gt[f])===1?v*d:a/(r+a)+d+d*(1-v)}var uo=class e extends Bt{constructor(t=1,f=1,o=1,M=2,p=.1){let r=M*2+1;if(p=Math.min(t/2,f/2,o/2,p),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:f,depth:o,segments:M,radius:p},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let n=new Ie,d=new Ie,v=new Ie(t,f,o).divideScalar(2).subScalar(p),b=this.attributes.position.array,k=this.attributes.normal.array,A=this.attributes.uv.array,G=b.length/6,D=new Ie,B=.5/r;for(let W=0,I=0;W<b.length;W+=3,I+=2)switch(n.fromArray(b,W),d.copy(n),d.x-=Math.sign(d.x)*B,d.y-=Math.sign(d.y)*B,d.z-=Math.sign(d.z)*B,d.normalize(),b[W+0]=v.x*Math.sign(n.x)+d.x*p,b[W+1]=v.y*Math.sign(n.y)+d.y*p,b[W+2]=v.z*Math.sign(n.z)+d.z*p,k[W+0]=d.x,k[W+1]=d.y,k[W+2]=d.z,Math.floor(W/G)){case 0:D.set(1,0,0),A[I+0]=ct(D,d,"z","y",p,o),A[I+1]=1-ct(D,d,"y","z",p,f);break;case 1:D.set(-1,0,0),A[I+0]=1-ct(D,d,"z","y",p,o),A[I+1]=1-ct(D,d,"y","z",p,f);break;case 2:D.set(0,1,0),A[I+0]=1-ct(D,d,"x","z",p,t),A[I+1]=ct(D,d,"z","x",p,o);break;case 3:D.set(0,-1,0),A[I+0]=1-ct(D,d,"x","z",p,t),A[I+1]=1-ct(D,d,"z","x",p,o);break;case 4:D.set(0,0,1),A[I+0]=1-ct(D,d,"x","y",p,t),A[I+1]=1-ct(D,d,"y","x",p,f);break;case 5:D.set(0,0,-1),A[I+0]=ct(D,d,"x","y",p,t),A[I+1]=1-ct(D,d,"y","x",p,f);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};var ga=["bark","frame","trim","urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function xa(e,t){let f={},M=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(r=>[r+"_n",r+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",...ga.flatMap(r=>[r,r+"_n",r+"_r"])],p=0;return await Promise.all(M.map(async(r,a,n)=>{let d=t("room/"+r+".webp"),v=await e.loadAsync(d).catch(()=>e.loadAsync(d+"?v=night2")),b=r.split("_")[0];v.name=r,v.anisotropy=6,v.wrapS=v.wrapT=ga.includes(b)||r==="weft"?ao:At,v.colorSpace=/_([nr])$/.test(r)||r==="weft"?Pt:Mt,r==="weft"&&v.repeat.set(.5,.5),f[r]=v,window.roomProgress(Math.round(19+57*++p/n.length))})),f}function Ne(e,t,f,o){return{map:e[t],normalMap:e[t+"_n"],normalScale:new Ze(f,f),roughnessMap:e[t+"_r"],roughness:o}}function St(e,t,f,o,M,p,r=!1,a=0,n=0){let d=e.geometry.attributes.uv,v=["frame","trim","sugi","hinoki","kuri"].includes(e.material.map?.name);for(let b=0;b<d.count;b++){let k=Math.floor(3*b/d.count),A=d.getX(b)*(k===0?o:t),G=d.getY(b)*(k===1?o:f),D=r&&k!==1||v&&k===1&&o>t;d.setXY(b,a+(D?G:A)/M,n+(D?A:G)/p)}return e}async function ba(e,t,f,o){let M=Math.PI,p=$e.clamp,r={value:0};e.shadowMap.enabled=!0,e.shadowMap.type=Eo,e.toneMapping=Uo,e.toneMappingExposure=.96,t.background=new Yo(1057602);let a=213,n=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,d=new Ze(1,1);function v(_,h={}){let x=new co({color:_,roughness:.73,...h});return h.normalMap?.wrapS===At&&(x.onBeforeCompile=q=>{let i=po.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");q.fragmentShader=q.fragmentShader.replace("#include <normal_fragment_maps>",i)}),va(x,d),x}let b="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",k=0;function A(_,h,x,q,i=t){return _.position.set(h,x,q),_.name=b+"_"+ ++k,i.add(_),_}function G(_,h,x,q,i,u){let c=A(new Je(_,h),x,q,i,u);return c.castShadow=c.receiveShadow=!0,c}let D=(_,h,x,q,i,u,c,z=0,N)=>G(z?new uo(q,i,u,2,z):new Bt(q,i,u),c,_,h,x,N),B=(_,h,x,q,i,u,c,z)=>G(new oa(q,i,u,24),c,_,h,x,z),W=(_,h,x,q,i,u,c,z)=>{let N=G(new so(1,16,10),c,_,h,x,z);return N.scale.set(q,i,u),N},I=(_,h,x,q,i,u,c)=>{let z=G(new na(q,i,8,56),u,_,h,x,c);return z.rotation.x=M/2,z};function ee(_,h,x,q,i){let u=new Ie(..._),c=new Ie(...h),z=c.clone().sub(u),N=B(...u.lerp(c,.5).toArray(),x,x,z.length(),q,i);return N.quaternion.setFromUnitVectors(new Ie(0,1,0),z.normalize()),N}function ie(_,h,x){let q=document.createElement("canvas");q.width=_,q.height=h,x(q.getContext("2d"),_,h);let i=new ut(q);return i.colorSpace=Mt,i.anisotropy=8,i.wrapS=i.wrapT=At,i}let ae=new lo,$=await xa(ae,o),de=v(16775406,Ne($,"enamel",.084,.58)),le=v(16774365,{...Ne($,"brass",.11,.436),metalness:.54}),w=v(11974847,Ne($,"bakelite",.091,.57)),m=v(16776436,Ne($,"enamel",.079,.49)),L=v(16775666,Ne($,"plafond",.049,1.15));function S(_,h,x,q,i,u,c=48){if(h.userData.glaze){c=96;for(let N=0;N<2;N++){let C=[_[0]];for(let Y=1;Y<_.length;Y++){let[X,R]=_[Y-1],[P,me]=_[Y];for(let H of[.18,.82])C.push([X+(P-X)*H,R+(me-R)*H])}C.push(_.at(-1)),_=C}}let z=new aa(_.map(([N,C])=>new Ze(N,C)),c);return G(z,h,x,q,i,u)}function F(_,h,x,q,i=!1){let u=new io(_.map(c=>new Ie(...c)),i);return G(new ra(u,Math.max(28,_.length*2),h,6,i),x,0,0,0,q)}let j=ie(256,256,_=>{let h=_.createRadialGradient(128,128,0,128,128,128);h.addColorStop(0,"#000e"),h.addColorStop(1,"#0000"),_.fillStyle=h,_.fillRect(0,0,256,256)});function y(_,h,x,q,i,u,c=.78,z=0){let N=G(new st(i,u),new Tt({map:j,transparent:!0,opacity:c,depthWrite:!1}),h,x,q,_);return N.rotation.set(-M/2,z,0,"YXZ"),N.castShadow=N.receiveShadow=!1,N.renderOrder=1,N}function U(_){let h=new Map;for(let x of _.children){if(!x.isMesh||!x.geometry.attributes.uv||x.material.transparent||x.material.vertexColors)continue;let q=x.material.uuid+"_"+x.castShadow+"_"+x.receiveShadow;h.has(q)||h.set(q,[]),h.get(q).push(x)}for(let x of h.values()){if(x.length<3)continue;let q=x.reduce((C,Y)=>C+Y.geometry.attributes.position.count,0),i=new Oe,u=[];for(let[C,Y]of[["position",3],["normal",3],["uv",2]])i.setAttribute(C,new pt(new Float32Array(q*Y),Y));let c=0;for(let C of x){C.updateMatrix();let Y=C.geometry;Y.applyMatrix4(C.matrix);for(let P in i.attributes)i.attributes[P].array.set(Y.attributes[P].array,c*i.attributes[P].itemSize);let X=Y.attributes.position.count,R=Y.index?.array;for(let P=0;P<(R?.length||X);P++)u.push(c+(R?R[P]:P));c+=X,C.removeFromParent(),Y.dispose()}i.setIndex(u);let z=x[0],N=new Je(i,z.material);N.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+z.name,N.castShadow=z.castShadow,N.receiveShadow=z.receiveShadow,_.add(N)}}return{illumination:d,scene:t,maps:$,rand:n,paint:ie,mat:v,add:A,box:D,mesh:G,cyl:B,ring:I,ball:W,rod:ee,thread:F,turned:S,ambient:j,smudge:y,combine:U,ivory:de,brass:le,black:w,porcelain:m,ceiling:L}}function ya(e){let t=document.createElement("canvas");t.width=512,t.height=384;let f=t.getContext("2d"),o=new ut(t);o.colorSpace=Mt,o.anisotropy=4;let M="";function p(){let A=new Date,G=[A.getHours(),A.getMinutes()].map(B=>String(B).padStart(2,"0")).join(":");if(G===M)return;M=G;function D(B,W,I){B.forEach((ee,ie)=>{f.fillStyle="#"+ee,f.fillRect(ie*512/B.length,W,512/B.length+1,I)})}D(["c0c0c0","c0c000","00c0c0","00c000","c000c0","c00000","0000c0"],0,258),D(["0000c0","101010","c000c0","101010","00c0c0","101010","c0c0c0"],257,32),D(["0b3d8c","e8e8e8","5a14a8","303030","181818","484848"],288,96),f.fillStyle="#0c1019",f.fillRect(136,78,240,97),f.fillStyle="#f9fbff",f.font="bold 62px monospace",f.textAlign="center",f.textBaseline="middle",f.fillText(G,256,130),o.needsUpdate=!0}p();let r=new st(.652,.465,42,30),a=r.attributes.position;for(let A=0;A<a.count;A++)a.setZ(A,.021*(1-(a.getX(A)/.326)**2)*(1-(a.getY(A)/.2325)**2));r.computeVertexNormals();let n={signal:{value:o},warm:{value:1},power:{value:0},tick:{value:0}},d=new mt({uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 }`}),v=new Je(r,d);v.position.set(-.061,0,.286),e.add(v);let b=new fo(7839743,0,2.95,1.7);b.position.set(0,.01,.59),e.add(b);let k=new Je(new so(.009,12,8),new Tt({color:16612407}));return k.position.set(.366,.044,.263),e.add(k),(A,G,D,B,W)=>{n.warm.value=W,n.power.value+=(+D-n.power.value)*(1-Math.exp(-G*8)),n.tick.value=B?0:A,D&&p(),b.intensity=n.power.value*(B?1.38:1.38+.044*Math.sin(A*8.15)),k.material.color.set(D?10350247:10172192)}}var Ue=new Ho,mo=new Ie,wa=new Ze,Ma=new Ze,Ta=new Ze,ho=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,f=this.positionAttribute,o=this.weightAttribute,M=t?t.count/3:f.count/3,p=new Float32Array(M);for(let n=0;n<M;n++){let d=1,v=3*n,b=3*n+1,k=3*n+2;t&&(v=t.getX(v),b=t.getX(b),k=t.getX(k)),o&&(d=o.getX(v)+o.getX(b)+o.getX(k)),Ue.a.fromBufferAttribute(f,v),Ue.b.fromBufferAttribute(f,b),Ue.c.fromBufferAttribute(f,k),d*=Ue.getArea(),p[n]=d}let r=new Float32Array(M),a=0;for(let n=0;n<M;n++)a+=p[n],r[n]=a;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,f,o,M){let p=this._sampleFaceIndex();return this._sampleFace(p,t,f,o,M)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let f=this.distribution,o=0,M=f.length-1,p=-1;for(;o<=M;){let r=Math.ceil((o+M)/2);if(r===0||f[r-1]<=t&&f[r]>t){p=r;break}else t<f[r]?M=r-1:o=r+1}return p}_sampleFace(t,f,o,M,p){let r=this.randomFunction(),a=this.randomFunction();r+a>1&&(r=1-r,a=1-a);let n=this.indexAttribute,d=t*3,v=t*3+1,b=t*3+2;return n&&(d=n.getX(d),v=n.getX(v),b=n.getX(b)),Ue.a.fromBufferAttribute(this.positionAttribute,d),Ue.b.fromBufferAttribute(this.positionAttribute,v),Ue.c.fromBufferAttribute(this.positionAttribute,b),f.set(0,0,0).addScaledVector(Ue.a,r).addScaledVector(Ue.b,a).addScaledVector(Ue.c,1-(r+a)),o!==void 0&&(this.normalAttribute!==void 0?(Ue.a.fromBufferAttribute(this.normalAttribute,d),Ue.b.fromBufferAttribute(this.normalAttribute,v),Ue.c.fromBufferAttribute(this.normalAttribute,b),o.set(0,0,0).addScaledVector(Ue.a,r).addScaledVector(Ue.b,a).addScaledVector(Ue.c,1-(r+a)).normalize()):Ue.getNormal(o)),M!==void 0&&this.colorAttribute!==void 0&&(Ue.a.fromBufferAttribute(this.colorAttribute,d),Ue.b.fromBufferAttribute(this.colorAttribute,v),Ue.c.fromBufferAttribute(this.colorAttribute,b),mo.set(0,0,0).addScaledVector(Ue.a,r).addScaledVector(Ue.b,a).addScaledVector(Ue.c,1-(r+a)),M.r=mo.x,M.g=mo.y,M.b=mo.z),p!==void 0&&this.uvAttribute!==void 0&&(wa.fromBufferAttribute(this.uvAttribute,d),Ma.fromBufferAttribute(this.uvAttribute,v),Ta.fromBufferAttribute(this.uvAttribute,b),p.set(0,0).addScaledVector(wa,r).addScaledVector(Ma,a).addScaledVector(Ta,1-(r+a))),this}};function Sa(e,t,f){let o=e.getObjectByProperty("isMesh",!0),M={value:0},p={value:new Ie().copy(t.position).normalize()},r={value:new Ie().copy(f.position).normalize()},a=o.material;a.onBeforeCompile=$=>{Object.assign($.uniforms,{mode:M,moon:p,sun:r}),$.fragmentShader=`uniform float mode;uniform vec3 moon,sun;
`+$.fragmentShader.replace("#include <opaque_fragment>",`
 if(mode>.5){
 vec3 smoothN=normalize(vNormal);
 vec3 vn=normalize(mix(smoothN,normal,.22));
 vec3 view=normalize(vViewPosition);
 float fuzz=pow(1.-clamp(dot(vn,view),0.,1.),2.5);
 float blue=smoothstep(-.26,.68,dot(vn,mat3(viewMatrix)*moon));
 float gold=smoothstep(.04,.87,dot(vn,mat3(viewMatrix)*sun));
 outgoingLight+=sqrt(diffuseColor.rgb)*fuzz*(vec3(.22,.62,1.04)*blue+vec3(.52,.28,.13)*gold);
 }
 #include <opaque_fragment>`)};let n=93121,d=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,v=new ho(o).setRandomGenerator(d).build(),b=[],k=[],A=[],G=[],D=[],B=new Ie,W=new Ie,I=new Ie;for(let $=0;$<14900;$++){if(v.sample(B,W),B.y<.024&&B.x<.32||B.y>.709||B.y>.55&&B.z>.184)continue;let de=B.x>.32,le=B.y<.289&&!de;I.set((d()-.5)*.51,-1,de?.58:-.32+d()*.45),I.addScaledVector(W,-I.dot(W)).normalize().multiplyScalar(.74).addScaledVector(W,.84).normalize();let w=(.009+d()**2*.017)*(de?.86:le?.48:1);for(let[m,L]of[[-1,0],[1,0],[d()-.5,1]])b.push(...B.toArray()),k.push(...W.toArray()),A.push(...I.toArray()),G.push(w),D.push(m,L)}let ee=new Oe;for(let[$,de,le]of[["position",b,3],["normal",k,3],["direction",A,3],["len",G,1],["uv",D,2]])ee.setAttribute($,new Ke(de,le));let ie=new mt({transparent:!0,side:We,depthWrite:!1,forceSinglePass:!0,uniforms:{moon:p,sun:r},vertexShader:`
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
 }`}),ae=new Je(ee,ie);return ae.visible=!1,o.add(ae),$=>{M.value=$,ae.visible=$===2}}var za=`uniform vec4 pose,life,ears,lean;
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
`;async function ka(){let[e,t]=await Promise.all([fetch(window.localAsset("cat.bin")).then(R=>R.arrayBuffer()),new lo().loadAsync(window.localAsset("snow.webp"))]),f=Ie,o=new Lt,M=new Oe,p=!1,r=!1;o.name="\u0421\u043D\u0435\u0436\u043E\u043A";let a=p?.54:r?.51:.548,n=27805,d=new Float32Array(e,288444,n*3),v=new Int16Array(e,288444+n*16,n*3),b=new Float32Array(n*3),k=new f,A=new f,G=new f(0,1,0);for(let R=0;R<n;R++){let P=R*3;k.fromArray(d,P),A.fromArray(v,P).normalize();let me=k.x+.088,H=k.y-.294,te=k.z-.376,g=.49757*me-.86742*te,V=.86742*me+.49757*te,s=g-(g<0?-.034:.052),T=.99453*H-.10443*V+.051-Math.sign(g)*s*.36;b.set([s,T,V],P);let K=.10443*V-.99453*H,Q=$e.smoothstep(K,.052,.127)*$e.smoothstep(V,.013,.095),re=.01*Q;if(k.x-=.86742*re,k.z-=.49757*re,k.y+=.0065*Q,k.applyAxisAngle(G,-1.32).add(new f(.122,.395,.165)),A.applyAxisAngle(G,-1.32),p&&k.x>.31&&k.z>.293){let fe=k.z-.293,Ce=Math.min(fe/.119,Math.PI/2),we=.119+k.y-.055;k.y=.055-.119+Math.cos(Ce)*we-Math.max(0,fe-.119*Math.PI/2),k.z=.293+Math.sin(Ce)*we,A.applyAxisAngle(new f(1,0,0),Ce)}if(r&&k.x>.34){let J=Math.atan2(k.z-.245,k.x-.41),fe=$e.smoothstep(J,-1.62,1.35),Ce=$e.smoothstep(k.x,.34,.414),we=J>0?1:Ce,De=.196+.019*Math.sin(J),_e=.17+.025*$e.smoothstep(J,-1.38,-.16)+.014*$e.smoothstep(J,.24,1.05),Ae=J+.18*$e.smoothstep(J,.42,1.84),Be=Math.hypot(k.x-.41,k.z-.245)+De-_e,ke=we*$e.smoothstep(J,-1.86,-.68);k.x+=ke*(.41+Be*Math.cos(Ae)-k.x),k.z+=ke*(.245+Be*Math.sin(Ae)+.038*fe-k.z),k.y-=we*(.046*$e.smoothstep(J,-.91,1.04)+.009*Math.exp(-4*(J+.24)**2)),A.applyAxisAngle(G,-ke*(Ae-J))}k.toArray(d,P),A.multiplyScalar(32767).toArray(v,P)}M.setIndex(new pt(new Uint16Array(e,0,144222),1)),M.setAttribute("position",new pt(d,3)),M.setAttribute("normal",new pt(v,3,!0)),M.setAttribute("uv",new pt(new Uint16Array(e,288444+n*12,n*2),2,!0)),M.setAttribute("eye",new pt(b,3)),t.flipY=!1,t.colorSpace=Mt,t.anisotropy=4;let D=new co({map:t,roughness:.82}),B=new Je(M,D);B.scale.setScalar(a),B.castShadow=!0,B.receiveShadow=!0,o.add(B);let W={value:1},I={value:new Et},ee={value:new Et},ie={value:new Et},ae={value:new Et},$={pose:I,life:ee,ears:ie,lamp:W,lean:ae};Sa(o,{position:new f(.82,.74,-1)},{position:new f(-1,1,.6)})(2);let le=B.children[0];Object.assign(le.material.uniforms,$),le.material.vertexShader=za+`
`+le.material.vertexShader.replace("vec3 N=normalize(normalMatrix*normal);","vec3 nn=normal;vec3 pp=animateCat(position,nn);vec3 N=normalize(normalMatrix*nn);").replace("vec4(position,1.)","vec4(pp,1.)").replace("vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*direction);","vec3 strand=direction;animateCat(position,strand);vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*strand);");let w=document.createElement("canvas");w.width=w.height=256;let m=w.getContext("2d");function L(R,P,me,H,te){m.save(),m.translate((R+.48)*200,(P+.64)*200),m.scale(me*200,H*200);let g=m.createRadialGradient(0,0,0,0,0,1);for(let V of[0,.38,.76,1])g.addColorStop(V,"rgba(4,5,16,"+te*Math.pow(1-V*V,3)+")");m.fillStyle=g,m.fillRect(-1,-1,2,2),m.restore()}L(.03,.01,.46,.36,.78),L(-.256,.055,.101,.091,.87),L(-.19,.166,.11,.081,.87),L(.065,.015,.296,.26,.88);for(let[R,P]of[[.33,.048],[.445,.081],[.546,.122],[.599,.204],[.602,.282],[.568,.362],[.477,.411],[.39,.42]])(!p&&!r||P<.24)&&L(R,P,.143,.096,.52);let S=new Je(new st(1.28,1.28),new Tt({map:new ut(w),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));S.raycast=()=>{},S.rotation.x=-Math.PI/2,S.position.set(.16*a,.002,0),S.scale.setScalar(a),o.add(S);let F=D.onBeforeCompile;D.onBeforeCompile=(R,P)=>{F.call(D,R,P),Object.assign(R.uniforms,$),R.vertexShader=za+`
attribute vec3 eye;varying vec3 vEye;
`+R.vertexShader.replace("#include <beginnormal_vertex>",`
 #include <beginnormal_vertex>
 vEye=eye;
 float eyelid=(1.-smoothstep(.018,.031,abs(eye.x)))*(1.-smoothstep(.011,.026,abs(eye.y)))*smoothstep(.052,.073,eye.z);
 vec3 q=position;
 q.y-=eyelid*ears.z*eye.y*.24;
 vec3 moved=animateCat(q,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=moved;"),R.fragmentShader=`uniform vec4 ears;uniform float lamp;varying vec3 vEye;
`+R.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float lidMask=(1.-smoothstep(.017,.026,abs(vEye.x)))*(1.-smoothstep(.009,.020,abs(vEye.y)))*smoothstep(.061,.079,vEye.z)*(1.-smoothstep(.098,.108,vEye.z));
 float lineY=vEye.y+.004-8.*vEye.x*vEye.x;
 float aa=clamp(fwidth(lineY)*.63,.0005,.003);
 float crease=(1.-smoothstep(.0012-aa,.0018+aa,abs(lineY)))*(1.-smoothstep(.012,.023,abs(vEye.x)));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.58,.55,.53),vec3(.037,.026,.032),crease),lidMask*smoothstep(.12,1.,ears.z));
 `).replace("if(mode>.5){","outgoingLight=outgoingLight*CATPOWER+diffuseColor.rgb*(vec3(.039,.061,.118)+vec3(.063,.037,.011)*lamp);if(mode>.5){").replace("CATPOWER",p?"0.31":"0.63").replace("*gold);","*gold*lamp);")};let j=0,y=20,U=0,_=0,h=0,x=1,q=0,i=0,u=(R,P,me)=>{let H=Math.max(0,Math.min(1,(R-P)/(me-P)));return H*H*H*(10+H*(6*H-15))},c=(R,P,me,H,te)=>u(R,P,me)*(1-u(R,H,te)),z=(R,P)=>c(R,P,P+.135,P+.16,P+.44)-.19*c(R,P+.32,P+.49,P+.52,P+.76);function N(R,P,me=0,H=0,te=!1,g=1){W.value=g,P=Math.max(0,Math.min(.13,P));let V=(ze,Pe,Te)=>ze+(Pe-ze)*-Math.expm1(-P*Te);_=V(_,te?1:0,6),h=V(h,Math.min(1,Number(H)||0),1.6),te||(j+=P),me>.83&&(U<.83||me>U+.003)&&(y>3.7&&(y=0,x*=-1),q=0),U=me,q+=P,y+=P,q<.22&&y>1.18&&y<2.1&&(y=1.18);let s=y,T=j%28,K=1-_,Q=K*(1-h),re=c(T,.91,2.24,3.8,5.62),J=c(T,9.3,10.22,12.4,14.18),fe=c(T,16.3,18.3,20,22.64),Ce=c(T,23.42,24.76,25.55,27.75),we=j%8.4,_e=(c(we,0,1.56,1.61,4.07)+.86*c(we,4.08,5.53,5.6,8.4)-.42)*K*(1-.28*h),Ae=c(s,.04,.64,1.93,3.65),Be=c(s,.26,1.12,1.46,2.74),ke=c(s,0,.24,.25,.62),je=c(s,1.38,1.94,2.1,3.2),Ge=K*(1-.35*h);i=V(i,Ae,7);let Ye=Q*(1-.96*Ae),it=x*Ge,ot=(r?-.03:.014)+Ye*(-.063*re+.038*J+.126*fe-.04*Ce),Ct=-.075+Ye*(-.234*re+.285*J-.074*fe+.091*Ce),E=Ye*(.032*re-.094*J+.048*fe);ot+=Ge*(.048*ke-.161*Ae+.058*je)+.135*h-.012*_e,Ct+=it*(.157*Be-.04*je),E+=it*(.189*Be+.05*Ae-.061*je),I.value.set(ot,Ct,E,Ge*(.01*Ae-.005*ke)-.015*h),ae.value.set(-.024*Ye*re-.031*Ge*Ae,.042*it*i,-.009*it*Be,.015*Ge*i);let O=Math.max(c(T,3.2,3.36,3.54,3.98),c(T,7.56,7.72,7.79,8.07),c(T,13,13.2,13.49,14.07),c(T,17.82,18.32,19.97,21.1),c(T,25.4,25.57,25.74,26.24)),ne=Math.max(O*Q,h,c(s,.055,.34,1.93,2.96));ie.value.set(Ye*(.144*z(T,.56)+.1*z(T,15.2))+Ge*(.113*z(s,.08)+.058*Ae),Ye*(.142*z(T,8.94)+.108*z(T,22.2))+Ge*(.095*z(s,.35)+.051*Ae),.06+.94*ne,0);let Z=Ye*(c(T,1.71,3.42,3.53,5.86)-.73*c(T,11.01,12.91,13.3,15.29)+.5*c(T,22.3,23.88,24.2,26.43)),oe=Ge*(c(s,.42,1.59,1.66,3.19)-.35*c(s,2.44,3.13,3.2,4.05));ee.value.set(_e,(p||r?.03:.079)*(Z+oe),(.108*Z+.203*oe)*(p?.42:r?.56:1),.012*Math.abs(oe)+.004*Math.abs(Z))}N(0,0);let C=new $o,Y=new f;function X(R,P,me){for(let[H,te,g,V]of[[-.26,.63,.17,.159],[-.148,.399,.036,.196],[.035,.373,.002,.164],[.13,.205,-.015,.212],[.458,.071,.15,.077]])if(C.center.set(H,te,g).applyMatrix4(B.matrixWorld),C.radius=V*a*o.scale.x+Math.min(.046,10*P*R.origin.distanceTo(C.center)),R.intersectSphere(C,Y)&&Y.distanceTo(R.origin)<me)return Y.clone()}return{group:o,update:N,touch:X}}function hn(){let e=document.createElement("canvas"),t=e.width=512,f=e.height=512,o=e.getContext("2d"),M=o.createImageData(t,f),p=907,r=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,a=12742,n=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296-.5,d=Float32Array.from({length:2048},n);function v(G){let D=Math.floor(G),B=G-D;return B*=B*(3-2*B),d[D&2047]*(1-B)+d[D+1&2047]*B}let b=G=>Math.min(1,Math.max(0,G)),k=G=>b(G)**2*(3-2*b(G));for(let G=0;G<f;G++)for(let D=0;D<t;D++){let B=D/t,W=G/f,I=Math.hypot((B-.59)*.91,W-.13)-.82,ee=Math.hypot((B-.36)*.96,W-.98)-.92,ie=Math.hypot(B-.21,.82*(W-.52))-.733,ae=Math.hypot(B-.88,.96*(W-.54))-.823,$=Math.max(I,ee,ie,ae),de=Math.atan2(W-.49,B-.51);$+=.019*v(de*4)+.007*v(de*26)+.0023*v(de*71);let le=.39*k(($+.045)/.11)+.61*k(($+.006)/.022),w=.19*v($*197)+.16*v($*417)+.065*v($*69),m=.075*Math.exp(-(($+.009)**2)/52e-6),L=b(le*(.86+.13*v(18*B+22*W)+.21*n())+m+w*k(($+.117)/.12)),S=4*(G*t+D),F=v(de*87+5*$),j=v(de*17+.9),y=r()-.5,U=$+.005+.004*F+.003*y,_=Math.exp(-(U*U)/52e-6),h=Math.exp(-((U-.012)**2)/.00142),x=b(_*(.55+.58*F+.65*j+.75*y)+h*(.12+.2*y)),q=b(h*(.67+.55*F+.5*j)+.54*le),i=r();M.data[S]=x*255,M.data[S+2]=255*q*b((i-.858)*9),M.data[S+1]=L*255,M.data[S+3]=255}o.putImageData(M,0,0);let A=new ut(e);return A.colorSpace=Pt,A.wrapS=A.wrapT=Go,A}var Aa=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,-.76,1.60,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Pa(e,t,f,o){let M=!!e.extensions.has("EXT_color_buffer_float"),p=M?Xo:Ko,r=new no(1,1,{type:p,depthTexture:new ea(1,1,Oo)}),a=e.getContext(),n=i=>Array.from(a.getInternalformatParameter(a.RENDERBUFFER,i,a.SAMPLES)||[]),d=n(M?a.RGBA16F:a.RGBA8),v=n(a.DEPTH_COMPONENT24),b=matchMedia("(pointer:coarse)").matches;function k(i){let u=b?54e5:168e5;return[4,2].find(c=>i*c<=u&&d.includes(c)&&v.includes(c))||0}let A=()=>new no(1,1,{type:p,depthBuffer:!1}),G=Array.from({length:5},()=>[A(),A()]),D=new ro,B=new ca(-1,1,1,-1,0,1),W=new Je(new st(2,2),new Tt);W.frustumCulled=!1,D.add(W);let I=i=>({value:i}),ee={wiped:I(hn()),base:I(r.texture),depthMap:I(r.depthTexture),source:I(null),delta:I(new Ze),stepMode:I(0),time:I(0),lamp:I(1),rain:I(0),strength:I(1),resolution:I(new Ze),inverseP:I(f.projectionMatrixInverse),world:I(f.matrixWorld),pet:I(0)};G.forEach(([i],u)=>ee["b"+u]=I(i.texture));let ie=i=>new mt({depthTest:!1,depthWrite:!1,uniforms:ee,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+i}),ae=ie(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),$=()=>new no(1,1,{type:p,depthBuffer:!1}),de=$(),le=$(),w=!1,m=0;Object.assign(ee,{prev:I(null),prevVP:I(new Ao),invVP:I(new Ao),confidence:I(0),trees:I(null)});let L=ie(`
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
 }`),S=ie(`
 uniform sampler2D wiped,base,depthMap,b0,b1,b2,b3,b4,trees;
 uniform mat4 inverseP,world;
 uniform float lamp,strength,time,rain;
 uniform vec2 resolution;
 ${Aa}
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
 vec3 mist=vec3(.006,.018,.036)*moon*stride*(.97+.03*sin(time*.45))*(1.-.33*rain);
 mist+=vec3(.069,.034,.01)*hot*stride*lamp;
 mist+=vec3(.002,.012,.024)*silver*stride*(1.-.23*rain);
 mist+=vec3(.017,.009,.003)*amber*stride*lamp;
 // Suspended haze picks up the colour of the nearest source. Crossfade at the balcony door.
 vec3 hit=start+dir*interior;
 float gold=exp(-length((hit-vec3(-1.38,.49,.42))*vec3(.8,.5,.75))*.74)*lamp;
 float frost=exp(-length((hit-vec3(.94,.67,.24))*vec3(.64,.6,.66))*.69);
 float mixzone=sqrt(max(0.,gold*frost));
 float extinction=1.-exp(-.019*max(interior-.86,0.));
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
 c+=strength*(1.-.53*rain)*lightPool*vec3(.022,.056,.075);
 float paperGlow=exp(-1.9*abs(surface.x-1.89))*band(surface.y,1.48,2.18,.06)*(1.-smoothstep(.011,.026,abs(surface.z+.016)));
 c+=strength*paperGlow*vec3(.006,.033,.059);
 float gardenDepth=smoothstep(.64,3.8,-surface.z)*(1.-smoothstep(8.,12.,-surface.z));
 c*=mix(vec3(1.),vec3(.84,.9,.68),gardenDepth);
 vec3 lanternDelta=(surface-vec3(-.392,.515,-3.22))*vec3(1.03,1.32,.93);
 float lanternBounce=exp(-dot(lanternDelta,lanternDelta)*1.44);
 c+=lanternBounce*vec3(.032,.019,.004)*strength*(1.-rain*.63);
 float pathLight=beam(surface)*smoothstep(0.,.15,surface.z)*(1.-rain*.61);
c*=1.+strength*pathLight*vec3(.22,.62,.86);
c+=strength*(bloom*vec3(.34,.32,.334)+mist*localAir+halation);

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
c*=mix(vec3(1.),vec3(.91,1.026,1.032),cool);
c+=warm*vec3(.003,.002,.001)*exp(-l*2.);
c=mix(vec3(l),c,1.045);

 c+=vec3(.0017,.002,.006)*strength*exp(-l*5.);
 vec2 r=(v-.5)*vec2(1.13,.91);
 c*=1.-strength*.60*smoothstep(.031,.536,dot(r,r));
 c*=mix(.95,.866,lamp);
 c=max(c,vec3(0.));
 c*=mix(vec3(1.),vec3(.939,.94,1.026),strength*exp(-l*3.));

 vec3 film=ACESFilmicToneMapping(c);
 film+=vec3(.0028,.0022,.0061)*strength;
film+=vec3(.011,.004,.008)*strength*smoothstep(.03,.24,l)*(1.-smoothstep(.26,1.,l));
 gl_FragColor=vec4(film,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=((n-.5)*.009)*strength;
 }`.replace("varying_unused","")),F=new Oe,j=[],y=[];for(let i=0;i<636;i++){let u=i<75,c=i>607;j.push(u?-1.32+(o()-.5)*1.58:o()*5.6-2.8,o()*2.9,c?-o()*2.3-.24:u?.16+o()*1.64:o()*4.86+.04),y.push(o()*6.28,o(),c?1:0)}F.setAttribute("position",new Ke(j,3)),F.setAttribute("seed",new Ke(y,3));let U=new Qo(F,new mt({uniforms:ee,depthWrite:!1,transparent:!0,blending:Dt,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${Aa}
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
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));U.frustumCulled=!1,U.renderOrder=5,t.add(U);function _(i,u){W.material=i,e.setRenderTarget(u),e.render(D,B)}function h(i,u,c,z=!1){ee.source.value=i.texture,ee.delta.value.set(c?1.12/u.width:0,c?0:1.12/u.height),ee.stepMode.value=+z,_(ae,u)}let x=0,q=0;return function(u,c,z,N,C,Y){let X=e.domElement.width,R=e.domElement.height;if((X!==x||R!==q)&&(x=X,q=R,w=!1,de.setSize(X,R),le.setSize(X,R),r.samples=k(X*R),r.setSize(X,R),ee.resolution.value.set(X,R),G.forEach((me,H)=>me.forEach(te=>te.setSize(Math.max(1,X>>H+1),Math.max(1,R>>H+1))))),ee.lamp.value=c,ee.time.value=u,ee.rain.value=z,ee.pet.value=N,ee.strength.value=C,U.visible=!Y&&C>0,Y||C===0){w=!1,e.setRenderTarget(null),e.render(t,f);return}e.setRenderTarget(r),e.render(t,f),ee.invVP.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),ee.prev.value=de.texture,ee.confidence.value=w&&u>m&&u-m<.115?Math.min(1,.044/(u-m)):0,_(L,le),ee.trees.value=le.texture,ee.prevVP.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),[de,le]=[le,de],m=u,w=!0;let P=r;for(let[me,H]of G)h(P,H,!0,P===r),h(H,me,!1),P=me;_(S,null)}}function vn(e){return()=>{let t=e=e+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Va=.42;function gn({albedo:e,orm:t,height:f,n:o},M,p,r,a){let n=o/2,d=2*Va;for(let v=0;v<n;v++)for(let b=v*o+n;b<(v+1)*o;b++)e[b*4+3]=0,f[b]=0;return function(b,k,A,G,D=!1,B=0){let W=Math.hypot(A,G);if(!W)return;let I=D?Math.max(.6/n,p*.018):W*(B?.5:M),ee=D?.68:.78+.36*r(),ie=w=>Math.floor((.5+w/d)*n),ae=Math.max(1,ie(b+Math.min(0,A)-I)),$=Math.min(n-2,ie(b+Math.max(0,A)+I)),de=Math.max(a&&D?0:1,Math.floor((k-I)*n)),le=Math.min(n-2,Math.ceil((k+G+I)*n));for(let w=de;w<=le;w++){let m=(w+.5)/n-k;for(let L=ae;L<=$;L++){let S=((L+.5)/n-.5)*d-b,F=(S*A+m*G)/(W*W),j=.5+(S*G-m*A)/(2*W*I);if(F<0||F>=1||j<0||j>=1||D&&a&&I*(1-.46*F)>.6/n&&Math.abs(j-.5)>.5-.23*F)continue;let y=(Math.floor(F*n)+(B>>1)*n)*o+Math.floor(j*n)+B%2*n,U=D?255:e[4*y+3];if(!U)continue;let _=w*o+n+L;for(let h=0;h<3;h++)e[4*_+h]=(D&&a?a[h]:e[4*y+h])*ee,t[4*_+h]=D&&a?[230,190,0][h]:t[4*y+h];e[4*_+3]=U,f[_]=D?.04:f[y]*p}}}}function Ca(e,t,f,o){let M=vn(e.seed+73129),p=!1,r=t.branchlet||t.spruce||t.pine,a=r?.42:Math.min(.65,(t.width??.36)*(p?1.55:1)),n=e.cardLeaves,d=Math.min(.36,(p||r?1.43:.93)/Math.sqrt(n))*(a<.18?1.12:1),v=[1,3,5].map(B=>parseInt(e.youngBark.slice(B,B+2),16)),b=gn(f,a,d,M,v),k=.98-d,A=(M()-.5)*.12,G=Math.min(10,Math.ceil((n-1)/(p?2:3))),D=[];b(0,0,A,k,!0);for(let B=0;B<G;B++){let W=B%2?1:-1,I=.1+.78*(B+M()*.5)/G,ee=A*I,ie=k*I,ae=W*(.21-.13*I)*(.78+M()*.28)*(p||r?.75:1),$=Math.min(.18,(k-ie)*.76);b(ee,ie,ae,$,!0);let de=Math.ceil((n-1-B)/G);for(let le=0;le<de;le++){let w=(le+1)/de,m=W*((le%2?.06:.91)+.52*(M()-.5)),L=ee+ae*w,S=ie+$*w,F=Math.min(d*(.78+M()*.3),.98-S,(Va-Math.abs(L)-.01)/Math.hypot(Math.sin(m),a));D.push([L,S,F*Math.sin(m),F*Math.cos(m)])}}for(let[B,W,I,ee]of D)b(B,W,I*.19,ee*.19,!0);for(let B of D)b(...B);if(b(A,k,-A,d),o){let B=e.organ!=="native"?e.organDensity:e.season?.45*Math.max(e.season.flowerOpen,e.season.seedFrac):t.bloom??.14,W=e.organ==="native"?.7:Math.min(1,e.organSize*.7);for(let[I,ee,ie,ae]of D)M()<B&&b(I,ee,ie*W,ae*W,!1,2+(M()<.5?0:1))}}function Da({vec:e,shader:t,texture:f,add:o,finish:M,low:p,kind:r}){let{sin:a,cos:n}=Math,d=r==="room",v=r==="jp",b=d?[.017,.166,-.986]:v?[-.162,.188,-.969]:[-.182,.106,-.977],k=[],A=[],G=[],D=[],B=[],W=e(...b).normalize();function I(w,m,L,S,F,j=!1){let y=m.clone().sub(w).normalize(),U=e(-a(L),0,n(L)),_=w.distanceTo(m)+S*1.14;for(let h=0;h<(p||!j&&w.z<-4.3||!j&&w.x>3.5||w.x<-4.85?1:2);h++){let x=U.clone().applyAxisAngle(y,L*13.4+h*1.57),q=x.clone().cross(y),i=D.length/24%4,u=k.length/3;for(let c=0;c<=2;c++)for(let z=-1;z<=1;z++){let N=c/2,C=w.clone().addScaledVector(y,_*N).addScaledVector(x,_*z*.42).addScaledVector(q,-_*z*z*.11);C.y+=.043*c*(2-c)-.037*N*N,j&&(C.x=Math.min(-2.13,C.x)),k.push(...C.toArray()),A.push((i%2+.5+.49*z)/2,((i>>1)+.012+.976*N)/2),B.push(x.dot(W),y.dot(W)),G.push(N,3*w.x+1.6*w.z+w.y,F*(1+.28*x.y),z);let Y=u+3*c+z+1;z>-1&&c>0&&D.push(Y-4,Y-3,Y,Y-4,Y,Y-1)}}}function ee(w){let m=f(512,512,y=>{let h=new Uint8ClampedArray(1048576),x=new Float32Array(512*512),q=new Uint8Array(512*512*4);for(let i=0;i<256;i++)for(let u=0;u<256;u++){let c=i/256,z=u/256*2-1,N=Math.pow(Math.max(0,Math.sin(Math.PI*(c-.085)/.91)),.68)*(1.26-.6*c);if(c<.085||c>.995||Math.abs(z)>N)continue;let C=.64+.29*c+.13*z+.14*Math.exp(-Math.abs(z)*35)+.12*(Math.abs(z)/N)**5+.04*Math.cos(38*(c-Math.abs(z)*.23));h.set([68*C,190*C,164*C,255],4*(i*512+u))}if(w){y.drawImage(w.image,0,0,256,256);let i=y.getImageData(0,0,256,256).data;for(let u=0;u<65536;u++){let c=(Math.floor(u/256)*512+u%256)*4,z=((255-Math.floor(u/256))*256+u%256)*4;h[c+1]=i[z],h[c+3]=i[z+3]}}for(let i=0;i<4;i++){Ca({seed:734+i*23,cardLeaves:(v?8:d?10:11)+i*2,youngBark:"#364545"},{width:v?.455:d?.285:.33},{n:512,albedo:h,height:x,orm:q},!1);let u=y.createImageData(256,256);for(let N=0;N<256;N++)u.data.set(h.subarray((N*512+256)*4,(N*512+512)*4),(255-N)*256*4);let c=u.data,z=(N,C)=>N<0||N>=256||C<0||C>=256?0:c[(C*256+N)*4+3]/255;for(let N=0;N<256;N++)for(let C=0;C<256;C++){let Y=4*(N*256+C);if(!c[Y+3])continue;let X=0,R=0;for(let P=1;P<=5;P++)X+=z(C-P,N)-z(C+P,N),R+=z(C,N+P)-z(C,N-P);c[Y]=128+25*X,c[Y+2]=128+25*R}y.putImageData(u,i%2*256,(1-(i>>1))*256)}}),L=new Oe;for(let[y,U,_]of[["position",k,3],["uv",A,2],["twig",G,4],["sunUV",B,2]])L.setAttribute(y,new Ke(U,_));L.setIndex(D),L.computeVertexNormals();let j=t(`
   uniform float t,rain;attribute vec4 twig;attribute vec2 sunUV;varying vec3 wp;varying vec2 st;varying float light;varying vec2 ray;varying vec3 blade;
   void main(){
    wp=position;st=uv;ray=sunUV;blade=normal;
    float wave=sin(.91*t+twig.y)+.41*sin(1.81*t+twig.y*1.23);
    wp.xz+=vec2(.012,.006)*wave*twig.x*twig.x*(1.+rain);
    wp.y+=.005*twig.x*sin(t*1.32+twig.y);
    light=twig.z*(.66+.6*twig.x+.15*twig.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
   }`,`
   varying vec3 wp;varying vec2 st;varying float light;varying vec2 ray;varying vec3 blade;uniform sampler2D atlas;
   void main(){
    vec4 leaf=texture2D(atlas,st);
    if(leaf.a<.02)discard;
    
    vec3 c=leaf.g*${d?"vec3(.014,.073,.113)":v?"vec3(.038,.093,.092)":"vec3(.019,.084,.085)"}*light;
    float rim=max(0.,dot(2.*leaf.rb-vec2(1.004*leaf.a),ray));
    float exposure=${d?"smoothstep(3.2,6.1,wp.y+.09*wp.x)":v?"smoothstep(1.47,2.95,wp.y-.19*wp.x)":"smoothstep(1.44,3.07,wp.y-.11*wp.x)"};
    c+=vec3(.046,.103,.155)*.67*rim*light*(.12+.88*exposure)*(1.-rain*.6);
    
    // Broad response on the curved spray. The atlas gradient describes edges only.
    vec3 V=normalize(cameraPosition-wp),L=normalize(vec3(-.162,.188,-.969));
    vec3 N=normalize(blade+V*.001);
    if(dot(N,V)<0.)N=-N;
    float thin=smoothstep(.12,.83,leaf.g);
    float rough=clamp(.82-.21*thin-.16*rain,.44,.84);
    float through=max(0.,-dot(N,L))*(.4+.6*max(0.,dot(-V,L)));
    float lobe=pow(max(0.,dot(reflect(-L,N),V)),mix(12.,2.,rough));
    float spec=lobe*(.18+.82*max(0.,dot(N,L)))*(1.-rough);
    float openSky=(.23+.77*exposure)*leaf.g*light;
    c+=openSky*(vec3(.012,.056,.046)*through*(.34+.66*thin)*(1.-.52*rain)
                 +vec3(.054,.103,.155)*spec+vec3(.004,.009,.019));
    
    gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.18),leaf.a*.87);
    ${M}
   }`,{side:We,transparent:!0,depthWrite:!1,uniforms:{atlas:{value:m}}});j.forceSinglePass=!0,o("\u0412\u0435\u0442\u0432\u0438 \u0432 \u043B\u0443\u043D\u043D\u043E\u043C \u0441\u0432\u0435\u0442\u0435",L,j,2)}let ie=172817;function ae(){return(ie=Math.imul(ie,1664525)+1013904223>>>0)/4294967296}function $(w,m,L,S){let F=p?4:S?1:3,j=(d&&m.x>-2.85&&m.x<0?.69:1)*(d?.096:v?.121:.131)*L*(p?1.17:1);for(let y=0;y<F;y++){let U=6.283*ae()+y*2.39;d&&m.x>-2.95&&m.x<0&&n(U)>0&&(U=Math.PI-U);let _=y?w.clone().lerp(m,.38+.62*ae()):m,h=y===0?.37+.34*ae():ae()*.79-.42,x=_.clone().add(e(n(U),h,a(U)).multiplyScalar(j*(.43+.28*ae())));I(_,x,U,j*(.27+.11*ae()),(.41+.43*ae())*(S?.74:1))}}function de(w,m){let L=m.clone().sub(w),S=Math.atan2(L.z,L.x);I(w,m,S,.112,.55+.23*ae(),!0)}function le(w){if(ae()>.42)return;let m=w[2],L=w[3],S=Math.atan2(L.z-m.z,L.x-m.x)+ae()-.5;I(m,L,S,.134,.63+.23*ae())}return{spray:$,apple:de,maple:le,submit:ee}}function La({materials:e,texture:t,shader:f,add:o,finish:M,branch:p,vec:r,low:a,lunarCrown:n}){let d=642795,v=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,{sin:b,cos:k,PI:A}=Math,G=t(512,512,i=>{i.translate(256,329);for(let u=-3;u<=3;u++){i.save(),i.rotate(u*.64);let c=[306,268,217,144][Math.abs(u)],z=c*(u===0?.178:.189);i.beginPath(),i.moveTo(0,0);for(let C=1;C<=48;C++){let Y=C/48,X=z*Math.pow(b(A*Math.pow(Y,.82)),1.54);i.lineTo(X*(C%2?1.09:.94),-c*Y)}for(let C=47;C>=0;C--){let Y=C/48,X=z*Math.pow(b(A*Math.pow(Y,.82)),1.54);i.lineTo(-X*(C%2?1.08:.95),-c*Y)}i.closePath();let N=i.createLinearGradient(0,0,0,-c);N.addColorStop(0,"#705a43"),N.addColorStop(.51,"#a87148"),N.addColorStop(1,"#ffb075"),i.fillStyle=N,i.fill(),i.strokeStyle="#ffcb9c",i.lineWidth=1.5,i.stroke(),i.clip();for(let C=1;C<13;C++)for(let Y of[-1,1])i.strokeStyle="rgba(254,201,125,.74)",i.lineWidth=2.1,i.beginPath(),i.moveTo(0,-c*C/15),i.quadraticCurveTo(Y*z*.7,-c*(C/15+.065),Y*z,-c*(C/15+.24)),i.stroke();i.beginPath(),i.moveTo(0,0),i.lineTo(0,-c),i.strokeStyle="#ffd49a",i.lineWidth=3.1,i.stroke(),i.restore()}i.beginPath(),i.moveTo(0,-4),i.lineTo(0,179),i.lineWidth=7,i.strokeStyle="#aa7540",i.stroke()});G.anisotropy=4;let D=[],B=[],W=[],I=[],ee=[],ie=[.024,.016,.028],ae=r(-1.36,-.4,-3.77),$=r(-1.22,1.04,-3.68),de=[],le=[],w=[],m=[],L=[],S=[];function F(i,u,c){let z=new io(i),N=28,C=12,Y=z.getLength(),X=z.computeFrenetFrames(N,!1);for(let R=0;R<=N;R++){let P=R/N,me=z.getPointAt(P),H=u+(c-u)*P;for(let te=0;te<=C;te++){let g=te*2*A/C,V=X.normals[R].clone().multiplyScalar(k(g)).addScaledVector(X.binormals[R],b(g)),s=me.clone().addScaledVector(V,H*(1+.038*k(g*5+P*5)+.028*b(g*3+P*11))),T=m.length/3,K=T+1,Q=X.normals[R].clone().multiplyScalar(-b(g)).addScaledVector(X.binormals[R],k(g));de.push(te/C,P*Y/.83),le.push(...V.toArray()),w.push(...Q.toArray()),m.push(...s.toArray());let re=r(-.392,.53,-3.22).sub(s),J=Math.max(0,V.dot(re.clone().normalize()))*Math.exp(-.91*re.lengthSq()),fe=Math.max(0,V.dot(r(.46,.51,-.71)));S.push(.011+.135*J+.014*fe,.009+.06*J+.038*fe,.023+.019*J+.085*fe),R>0&&te<C&&L.push(T,K,T-C-1,K,K-C-1,T-C-1)}}return z}let j=F([ae,r(-1.31,.27,-3.82),r(-1.23,.7,-3.79),$,r(-1.36,1.47,-3.67),r(-1.12,1.89,-3.75),r(-1.23,2.24,-3.79)],.117,.028);for(let[i,[u,c,z,N]]of[[.45,3.15,1.43,.43],[.47,-.48,1.6,.47],[.53,1.88,.96,.46],[.56,.54,1.22,.58],[.64,3.7,1.27,.64],[.68,-1.34,1.34,.49],[.71,2.74,1.43,.39],[.76,-.28,1.26,.39],[.78,1.29,.94,.33],[.91,3.49,.95,.43],[.96,.29,.84,.42],[1,-1.49,.71,.32]].entries()){let C=j.getPoint(u),Y=r(k(c),0,b(c)),X=r(-b(c),0,k(c)),R=(H,te,g)=>C.clone().addScaledVector(Y,z*H).addScaledVector(X,te).add(r(0,g,0)),P=R(.52,.05,N*.92);F([C,R(.2,-.05,N*.35),R(.36,.02,N*.78),P],.044,.019);let me=new da;me.options.seed=348+i*63,Object.assign(me.options.branch,{levels:2,length:[8,5.6,3.5],children:[7,5],radius:[.45,.54,.42],sections:[7,4,3],angle:[0,78,56],gnarliness:[.16,.22,.11]});for(let H of me.grow()){let te=H.sections.map(({origin:g})=>P.clone().addScaledVector(Y,g.y*.053*z).addScaledVector(X,g.x*.09).add(r(0,g.z*.041+.041*g.y-.0031*g.y*g.y-.002*g.x*g.x,0)));for(let g=1;g<te.length;g++)p(te[g-1],te[g],H.sections[g-1].radius*.042,H.sections[g].radius*.042,ie,4);if(te.length===4){n.maple(te);for(let g=0;g<11;g++){let V=.13+.87*g/10,s=Math.min(2,Math.floor(V*3)),T=te[s].clone().lerp(te[s+1],V*3-s),K=c+2.4*g+v()*.51,Q=(.096+v()*.069)*(a?1.18:1),re=r(k(K),v()*.85-.68,b(K)).normalize(),J=r(-b(K),v()*.92-.46,k(K)).normalize(),fe=v(),Ce=v(),we=v();a&&we<.35||ee.push({o:T,D:re,W:J,s:Q,variation:fe,local:Ce,u:V})}}}}let y=new Oe;y.setAttribute("position",new Ke(m,3)),y.setAttribute("barkTone",new Ke(S,3)),y.setAttribute("uv",new Ke(de,2)),y.setAttribute("normal",new Ke(le,3)),y.setAttribute("ringT",new Ke(w,3)),y.setIndex(L),o("\u041A\u043B\u0451\u043D \xB7 \u043A\u043E\u0440\u0430",y,f(`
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
  vec3 V=normalize(cameraPosition-wp),L=normalize(vec3(-.162,.188,-.969));
  vec3 light=normalize(lamp-wp);
  float nearL=exp(-.91*dot(lamp-wp,lamp-wp));
  float rough=clamp(surface.g-.17*rain,.49,.98);
  float relief=.81+.33*surface.r+.33*(surface.b-.5);
  vec3 pigment=clamp(vec3(4.75,5.75,6.42)*tex,vec3(.25),vec3(1.83));
  vec3 rgb=c*mix(vec3(1.),pigment,.72)*relief;
  rgb*=max(.41,1.+.68*dot(g-N,L));
  rgb+=vec3(.093,.047,.016)*nearL*max(0.,dot(g,light))*(.45+.55*surface.r);
    rgb+=vec3(.046,.021,.008)*nearL*(1.-rough)*pow(max(0.,dot(reflect(-light,g),V)),5.);
  rgb+=vec3(.027,.069,.119)*(1.-rough)*pow(max(0.,dot(g,normalize(V+L))),12.);
  gl_FragColor=vec4(aerial(rgb*(1.-rain*.18),wp),1.);
  `+M+`
 }`,{side:We,uniforms:{skin:{value:e.bark},grainN:{value:e.bark_n},grainR:{value:e.bark_r}}}));let U=new Map,_=i=>Math.floor(i/.195),h=(i,u,c)=>i+128*(u+128*c);for(let{o:i}of ee){let u=h(_(i.x),_(i.y),_(i.z));U.set(u,(U.get(u)||0)+1)}for(let{o:i,D:u,W:c,s:z,variation:N,local:C,u:Y}of ee){let X=_(i.x),R=_(i.y),P=_(i.z),me=0,H=i.x/.195-X,te=i.z/.195-P,g=i.y/.195-R;for(let T=0;T<2;T++)for(let K=0;K<2;K++)for(let Q=0;Q<2;Q++){let re=(T?H:1-H)*(K?te:1-te)*(Q?g:1-g);for(let J=0;J<4;J++)me+=re*(U.get(h(X+T,R+J+Q,P+K))||0)/(1+J*.36)}let V=(.445+.615*Math.exp(-me*(a?.108:.078)))*(.87+.16*C),s=D.length/3;for(let T=0;T<=2;T++)for(let K of[-1,1]){let Q=T/2,re=i.clone().addScaledVector(u,z*Q).addScaledVector(c,K*.48*z);re.y+=z*(.15*b(Q*A)-.13*Q*Q-.1*K*K*Q),D.push(...re.toArray()),B.push((K+1)/2,Q),W.push(V,N,Y)}for(let T=s;T<s+4;T+=2)I.push(T,T+1,T+2,T+1,T+3,T+2)}let x=new Oe;for(let[i,u,c]of[["position",D,3],["uv",B,2],["tone",W,3]])x.setAttribute(i,new Ke(u,c));x.setIndex(I);let q=f(`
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
   float sky=abs(dot(norm,normalize(vec3(-.162,.188,-.969))));
   vec3 base=mix(vec3(.011,.025,.021),vec3(.024,.056,.031),shade.y);
   vec3 glow=vec3(.31,.232,.081)*lit*(.82+.26*shade.z);
   float mass=.52+.26*sin(4.1*wp.x+wp.y*3.2+wp.z)+.22*cos(wp.x*2.6-4.3*wp.y+wp.z*2.);
   vec3 blue=vec3(.037,.086,.128)*(.14+.33*sky*sky+.25*mass)*smoothstep(1.14,2.49,wp.y);
   vec3 c=(base+glow+blue)*v*shade.x*(.86+.26*mass)+vec3(.003,.006,.02);

   float margin=1.-smoothstep(.0,.97,m.a);
   float rim=smoothstep(.15,.83,sky)*smoothstep(1.45,2.6,wp.y-.14*wp.x);
   vec3 L=normalize(vec3(-.162,.188,-.969)),V=normalize(cameraPosition-wp);
   if(dot(norm,V)<0.)norm=-norm;
   float wetGloss=(.16+.18*rain+.17*m.r)*pow(max(0.,dot(reflect(-L,norm),V)),4.);
   float thinLeaf=(.42+.58*v)*max(0.,-dot(norm,L));
   c+=shade.x*(vec3(.018,.049,.071)*rim*(.19+margin)
      +vec3(.018,.054,.043)*thinLeaf*(.32+.68*mass)*(1.-rain*.5)
      +vec3(.028,.057,.091)*wetGloss
      +vec3(.094,.047,.012)*lit*max(0.,-dot(norm,light))); 
   gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.24),alpha);
   `+M+`
 }`,{side:We,alphaToCoverage:!0,uniforms:{leaf:{value:G}}});return o("\u041A\u043B\u0451\u043D \xB7 \u043B\u0435\u0442\u043D\u044F\u044F \u043A\u0440\u043E\u043D\u0430",x,q),G}function Ba({shader:e,add:t,finish:f,low:o,bank:M}){let p=552914,r=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,{sin:a,cos:n,hypot:d}=Math,v=new Map,b=[],k=0,A=0;function G(m,L,S,F,j="mid",y=1,U=0){let _=Math.floor(r()*Math.min(4,pa[m].variants)),h=6.283*r(),x=.79+.35*r(),q=r();if(o&&(m==="meadow"&&q<.31||q<.23&&m!=="whiteWaterLily"&&m!=="yellowIris"))return;let i=o?j==="near"?"mid":"far":m==="redClover"||m==="plantain"||m==="sedge"?"far":j,u=m+_+i;v.has(u)||v.set(u,ua(m,{variant:_,lod:i,maturity:.64}));let c=v.get(u);m==="meadow"&&q<.14||(b.push({name:m,shape:c,x:L,z:S,y:U,scale:F,width:y,yaw:h,gain:x}),k+=c.attributes.organ.length,A+=c.index.length)}function D(m,L,S,F,j="mid",y=1){let U=M(L,S);G(m,U.x,U.z,F,j,y,U.y-.014)}for(let[m,L]of[[2.34,.31],[2.98,.17],[3.57,.26],[4.39,.49],[.77,.56],[1.38,.22]]){for(let S=0;S<8;S++)D("sedge",m+L*(r()-.5),1.01+r()*.16,.37+r()*.33,"far");for(let S=0;S<4;S++)D("woodFern",m+L*(r()-.5),1.16+r()*.136,.48+r()*.37,"mid");for(let S=0;S<3;S++)D("arrowhead",m+L*(r()-.5),1+r()*.04,.49+r()*.36,"mid")}for(let[m,L]of[[2.34,4],[2.82,3],[3.59,4],[4.36,5],[.86,4],[1.4,3]]){for(let S=0;S<L;S++)D("yellowIris",m+.046*(S-L*.5),1.019+r()*.046,.39+.32*r(),"near",1.04);for(let S=0;S<3;S++)D("floweringRush",m-.115+r()*.12,1+r()*.048,.41+.22*r(),"mid")}for(let m of[2.28,3.54,3.73,4.2,.89])D("butterbur",m,1.22,.55,"far"),D("hartsTongue",m-.07,1.13,.77,"far");for(let[m,L,S]of[[.82,-3.28,.75],[.69,-3.54,.47],[1.59,-4.41,.84],[1.88,-4.55,.59],[2.57,-2.61,.71]])G("whiteWaterLily",m,L,S,"near",1,-.18);let B=new Oe;function W(m,L){let S=new Float32Array(k*L);return B.setAttribute(m,new pt(S,L)),S}let I=W("position",3),ee=W("pigment",3),ie=W("sway",1),ae=k>65535?new Uint32Array(A):new Uint16Array(A),$=0,de=0;for(let{name:m,shape:L,x:S,z:F,y:j,scale:y,width:U,yaw:_,gain:h}of b){let{position:x,normal:q,color:i,organ:u}=L.attributes,c=n(_),z=a(_),N=Math.max(.02,L.bounds.max[1]);for(let C=0;C<u.length;C++){let Y=C*3,X=3*(C+$),R=x[Y+1],P=Math.max(0,R/N),me=x[Y]*U*y,H=x[Y+2]*U*y;if(m==="meadow"){let K=(C^1)*3,Q=.73-.96*Math.pow(P,3);me+=(x[Y]-x[K])*Q*U*y,H+=(x[Y+2]-x[K+2])*Q*U*y,R*=.74+.18*h}I[X]=S+c*me-z*H,I[X+1]=j+R*y,I[X+2]=F+z*me+c*H;let te=u[C]===3,g=(.36+.61*Math.min(1,P*1.6))*(.76+.24*Math.abs(q[Y+1]))*h,V=i[Y],s=i[Y+1],T=i[Y+2];if(ee[X]=g*(te?V*.3+.045*T:.046*V+.012*s),ee[X+1]=g*(te?s*.38+.049*T:.238*s),ee[X+2]=g*(te?T*.434+.08*s:.22*T+.152*s),te&&m==="yellowIris"&&(ee[X]=g*(.31*V+.051*s),ee[X+1]=g*(.266*V+.045*s),ee[X+2]=g*(.16*V+.11*s)),te&&m==="chicory"&&(ee[X+1]+=.063*g,ee[X+2]+=.143*g),m==="whiteWaterLily"&&!te){let K=.72+.27*Math.abs(q[Y+1])+.11*Math.sin(52*me+31*H);ee[X]=.023*K,ee[X+1]=(.079+.172*s)*K,ee[X+2]=(.074+.226*s)*K}ie[C+$]=m==="whiteWaterLily"?0:P*P*Math.min(.029,y*N*.045)}for(let C of L.index)ae[de++]=$+C;$+=u.length}B.setIndex(new pt(ae,1));let le=e(`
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
 }`,{side:We,uniforms:{inside:{value:1}}});return{strip:t("\u0421\u0430\u0434 \u0438\u0440\u0438\u0441\u043E\u0432 \xB7 WeedsJS",B,le),inside:le.uniforms.inside}}function Ra({T:e,add:t,shader:f,world:o,finish:M,waves:p,eventTime:r,cx:a,cz:n,wy:d,low:v}){let b=new e.PerspectiveCamera,k=new e.Matrix4,A=new e.Vector4,G=new e.Vector4,D=new e.Plane,B=new e.Vector3(0,1,0),W=new e.Vector3,I=new e.Frustum,ee=new e.WebGLRenderTarget(1,1,{depthBuffer:!0}),ie=512,ae=new Uint8Array(ie*ie),$=new e.DataTexture(ae,ie,ie,e.RedFormat);$.magFilter=e.LinearFilter,$.minFilter=e.LinearMipmapLinearFilter,$.generateMipmaps=!0,$.needsUpdate=!0;function de(L,S,F,j,y){let U=((L-a)/5.2+.5)*ie,_=((S-n)/6.1+.5)*ie,h=F*ie/5.2,x=j*ie/6.1;for(let q=Math.max(0,Math.floor(_-x*2));q<Math.min(ie,_+x*2);q++)for(let i=Math.max(0,Math.floor(U-h*2));i<Math.min(ie,U+h*2);i++){let u=Math.hypot((i-U)/h,(q-_)/x),c=y*Math.exp(-4.6*Math.max(0,u-.81)**2),z=q*ie+i;ae[z]=Math.round(255-(255-ae[z])*(1-c))}}let le=t("\u0412\u043E\u0434\u0430",new e.PlaneGeometry(5.2,6.1),f(o,`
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
     vec3 reflected=env*vec3(1.18,1.31,1.21);
     vec3 deepWater=vec3(.0015,.006,.014)+deep*vec3(.001,.003,.006);
     vec3 lake=deepWater+reflected*(.85+.91*fres);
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
     ${M}
   }`,{uniforms:{rings:{value:p},now:r,reflection:{value:ee.texture},mirrorVP:{value:k},shade:{value:$}}}));le.rotation.x=-Math.PI/2,le.position.set(a,d,n);let w=new e.Box3(new e.Vector3(a-2.53,d-.01,n-3.04),new e.Vector3(a+2.53,d+.01,n+3.04));function m(L,S,F,j,y,U){if(F.updateMatrixWorld(),I.setFromProjectionMatrix(k.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),!I.intersectsBox(w)||F.position.y<=d)return;let _=L.domElement,h=Math.min(.78,(v||U?640:1376)/Math.max(_.width,_.height));ee.setSize(Math.max(1,Math.round(_.width*h)),Math.max(1,Math.round(_.height*h))),b.position.copy(F.position),b.position.y=2*d-F.position.y,F.getWorldDirection(W),W.y*=-1,b.up.set(0,1,0).applyQuaternion(F.quaternion),b.up.y*=-1,b.lookAt(W.add(b.position)),b.updateMatrixWorld();let x=b.projectionMatrix.copy(F.projectionMatrix);D.set(B,-d-.001).applyMatrix4(b.matrixWorldInverse),A.set(D.normal.x,D.normal.y,D.normal.z,D.constant),G.set(Math.sign(A.x),Math.sign(A.y),1,1).applyMatrix4(F.projectionMatrixInverse),A.multiplyScalar(2/A.dot(G));let q=x.elements;q[2]=A.x,q[6]=A.y,q[10]=A.z+1,q[14]=A.w,b.projectionMatrixInverse.copy(x).invert(),k.multiplyMatrices(x,b.matrixWorldInverse);let i=L.getRenderTarget(),u=L.shadowMap.enabled,c=S.children.filter(z=>z.visible&&z!==j&&z!==y&&!z.isLight);try{le.visible=!1;for(let z of c)z.visible=!1;L.shadowMap.enabled=!1,L.setRenderTarget(ee),L.render(S,b)}finally{L.setRenderTarget(i),L.shadowMap.enabled=u,le.visible=!0;for(let z of c)z.visible=!0}}return{water:le,contact:de,reflect:m,dispose(){ee.dispose(),$.dispose()}}}function _a({low:e,shader:t,add:f,finish:o,texture:M}){let p=814225;function r(){return(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296}let a=(h,x)=>h+(x-h)*r(),{sin:n,cos:d,sqrt:v,exp:b,PI:k}=Math,A=k*2,G=(h,x)=>[h[0]*x,h[1]*x,h[2]*x],D=t(`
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
     ${o}
   }`,{side:We});function B(){let h=[],x=[],q=[],i=[];function u(C,Y,X,R,P,me){return h.push(C,Y,X),x.push(R[0]*P,R[1]*P,R[2]*P),q.push(me),q.length-1}function c(C,Y,X){i.push(C,Y,X)}function z(C,Y){i.push(C,C+1,Y,Y,C+1,Y+1)}function N(C){let Y=new Oe;for(let[X,R,P]of[["position",h,3],["pigment",x,3],["flex",q,1]])Y.setAttribute(X,new Ke(R,P));Y.setIndex(i),Y.computeBoundingSphere(),Y.boundingSphere.radius+=.05,f(C,Y,D,1),h.length=x.length=q.length=i.length=0}return{v:u,face:c,strip:z,put:N}}let W=B(),I=B(),ee=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function ie(h,x,q,i,u,c,z,N,C,Y,X){let R=d(i),P=n(i),me=a(-.63,.63),H=W.v;function te(g,V,s){let T=c*(N*g+.41*g*(1-g)+V*me*.46-.12*Math.abs(V));return H(h+R*c*g-P*z*V,x+T,q+P*c*g+R*z*V,C,s,Y*(1+.14*g))}if(X){let g=te(.32,0,.91);for(let[V,s]of ee)te(V,s,.68+.48*V+.12*s+.11*u);for(let V=0;V<12;V++)W.face(g,g+V+1,g+(V+1)%12+1)}else{let g=te(0,0,.54);te(.43,-.62,.77),te(.45,0,1.05),te(.45,.62,.87),te(1,0,1.17),W.face(g,g+1,g+2),W.face(g,g+2,g+3),W.face(g+1,g+4,g+2),W.face(g+2,g+4,g+3)}}let ae=[],$=[],de=[],le=[],w=M(512,512,h=>{function x(i,u,c,z,N){let C=i+z*d(c),Y=u+z*n(c);if(h.beginPath(),h.moveTo(i,u),h.lineTo(C,Y),h.lineWidth=N*.81,h.strokeStyle="rgba(36,36,36,.87)",h.stroke(),N>0)for(let X=-1;X<=1;X++){let R=X===0?1:a(.57,.98);x(i+(C-i)*R,u+(Y-u)*R,c+X*a(.44,.9)+a(-.17,.17),z*a(.46,.79),N-1)}if(N<2)for(let X=0;X<12;X++){let R=A*r(),P=a(3,24),me=C+d(R)*P,H=Y+n(R)*P*.69,te=Math.floor(a(119,193)*(.55+.47*(1-H/512)));h.fillStyle="rgb("+te+","+te+","+te+")",h.beginPath(),h.ellipse(me,H,a(5,12),a(2.4,6.3),R*.72,0,A),h.fill()}}for(let i=0;i<16;i++)x(256,351,a(-k-.32,.36),a(53,99),3);h.globalCompositeOperation="destination-in",h.translate(256,256),h.scale(1,.95);let q=h.createRadialGradient(0,0,172,0,0,249);q.addColorStop(0,"white"),q.addColorStop(.77,"rgba(255,255,255,.82)"),q.addColorStop(1,"#ffffff00"),h.fillStyle=q,h.fillRect(-256,-270,512,540)}),m=t(`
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
      
      // Rounded outer volume, attenuated under the crown.
      vec3 sight=normalize(cameraPosition-wp),sunDir=normalize(vec3(-.162,.188,-.969));
      vec2 uvC=2.*st-1.;
      vec3 skyN=normalize(vec3(uvC.x*.82,uvC.y,.94-.41*dot(uvC,uvC)));
      float back=max(0.,dot(-sight,sunDir));
      float sideLight=smoothstep(-.46,.86,dot(skyN,normalize(sunDir+vec3(0.,.42,.83))));
      float passLight=(.31+.69*back*back)*(.31+.69*sideLight);
      float skyGloss=pow(max(0.,dot(reflect(-sunDir,skyN),sight)),4.);
      leaf+=smoothstep(.24,1.66,wp.y)*(.24+.76*b.r)*smoothstep(.14,.86,st.y)*
         (vec3(.012,.045,.052)*passLight*(1.-rain*.55)+vec3(.009,.021,.041)*skyGloss*(.67+.55*rain));
gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),b.a);
      ${o}
    }`,{side:We,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:w}}});m.forceSinglePass=!0;function L(h,x,q,i,u,c,z,N){let C=q<-8;!C&&x<1&&(u*=.84,x-=.06,c=Math.min(c,.72)),C&&x<1.9&&(x-=.16,u*=.83);let X=r()*A;for(let R=0;R<(C||e?2:3);R++){let P=R===0?Math.atan2(N,i):X+R*2.39,me=d(P),H=n(P),te=R===0?0:a(.07,.21),g=R===0?1.18:a(.67,.97),V=h+te*H*i,s=x+a(-.075,.134)*u,T=q-te*me*c,K=a(-.27,.27);for(let Q=0;Q<=2;Q++)for(let re=0;re<=2;re++){let J=ae.length/3,fe=(re-1)*.5*g,Ce=(Q-1)*.5*g,we=.34*(1-2.8*fe*fe-2.8*Ce*Ce);ae.push(V+i*(fe*me-H*we),s+u*(Ce+K*fe+.105*we),T+c*(fe*H+me*we)),$.push(re*.5,Q*.5);let De=(.81+.42*Ce+.13*fe)*(.71+R*.114);de.push(z[0]*De,z[1]*De,z[2]*De),re&&Q&&le.push(J-4,J-3,J,J-4,J,J-1)}}}function S(){let h=new Oe;for(let[x,q,i]of[["position",ae,3],["pigment",de,3],["uv",$,2]])h.setAttribute(x,new Ke(q,i));h.setIndex(le),f("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",h,m,0),ae.length=$.length=de.length=le.length=0}function F(h,x,q,i,u,c,z,N){let C=z===.026,Y=q<-8,X=q>-4.7;h+=z*.45;let R=i*.74+Math.abs(N)*.48,P=.5+.5*n(h*3.8+q*2+x*4.3),me=(Y?.21:X?1:.56)*(.81+.24*P),H=C?.91+P*.09+.06*d(3*x+q*4):.97,te=[c[0]*H*.86,c[1]*H,c[2]*H*(.89+.14*P)];if(C){let s=.72+.13*d(x*6.6+h*2.7+q*2.9)+.12*n(h*5.2-x*3.1+q*.44);te[0]=.6*te[0]+.4*s*.026,te[1]=.54*te[1]+.46*s*.11,te[2]=.57*te[2]+.43*s*.114}if(!C){let s=p;p=Math.abs(Math.floor(q*41235+h*71276+x*419))%4294967296,L(h,x,q,i,u,R,te,N),p=s;return}let g=e?12:19,V=r()*A;for(let s=0;s<g;s++){let T=V+2.39996*s+a(-.34,.34),K=d(T),Q=n(T),re=a(.035,.321),J=a(-.19,.25)-.51*(re-.19),fe=Math.min(.103,i*a(.19,.331)),Ce=.74+.49*J+.12*K-.054*Q,we=a(.82,1.12),De=G(te,Math.max(.4,Ce)*a(.94,1.13));De[2]*=we,De[0]*=1.99-we,ie(h+K*i*re,x+u*J,q+Q*R*re,T+a(-.67,.67),K,fe,fe*a(.55,.78),a(-.71,.15),De,me,!e||s%3===0)}}function j(){S(),W.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function y(h,x,q,i,u,c,z,N,C,Y,X,R){let P=d(i),me=n(i),H=a(-.94,.94),te=a(-.38,.38),g=I.v,V;for(let s=0;s<=X;s++){let T=s/X,K=c*(.36*T+.64*T*T),Q=u*T*(1+N*(1-T)),re=h+P*K,J=q+me*K,fe=x+Q,Ce=i+H*T+te,we=z*(.69+.75*T)*(1-T*T),De=-n(Ce)*we,_e=d(Ce)*we,Ae=Y*(.23+.82*T+.16*n(k*T)),Be=-R*T*T;if(s===X){let ke=g(re,fe,J,C,Ae,Be);I.face(V,V+1,ke)}else{let ke=g(re-De,fe,J-_e,C,Ae*.86,Be);g(re+De,fe+.29*we,J+_e,C,Ae*1.12,Be),s&&I.strip(V,ke),V=ke}}}function U(h){p=51610;for(let x=0;x<(e?805:1350);x++){let q=r()*A,i=a(1.035,1.96),{x:u,y:c,z}=h(q,i);if(z>-1.26||z<-6.94||u>4.95)continue;let N=z>-4.1&&u<2.1,C=.5+.5*n(2.61*u+2.17*z+.35*d(z*5.7)),Y=a(.126,.237)*(.81+.62*C),X=r()*A,R=.5+.5*d(u*4.5-2*z),P=G([.014+.012*R,.088+.018*R,.104-.027*R],a(.59,1.09)),me=N?e?7:11:7,H=a(.007,.015)*(e?1.22:1);for(let te=0;te<me;te++){let g=X+2.4*te+a(-.27,.27),V=(te+1)/me,s=Y*(.21+V*.67),T=Y*(1.12-.57*V)*a(.8,1.24),K=d(g),Q=n(g);y(u+K*.028,c-.033,z+Q*.028,g,T,s,H*a(.6,1.1),.15+V*1.67,P,a(.72,1.14)*(.86+.14*K),N?6:4,2.1*T)}}I.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function _(h){if(h.z<-6.8)return;let x=I.v;for(let q=0;q<(e?5:8);q++){let i=q*2.39996+h.x,u=d(i),c=n(i),z=a(.27,.48),N=G([.029,.11,.08],a(.54,.97)),C=e?7:10,Y;for(let X=0;X<=C;X++){let R=X/C,P=z*R,me=z*(.51*n(2.71*R)+.11*R),H=h.x+u*P,te=h.z+c*P,g=h.y+me-.013,V=.0037*(1-R*.77),s=-.54*R*R,T=.36+.64*n(R*2.12),K=x(H-c*V,g,te+u*V,N,T,s);if(x(H+c*V,g,te-u*V,N,T,s),X&&I.strip(Y,K),Y=K,X!==0)for(let Q of[-1,1]){let re=Q*z*(.047+.17*n(R*k))*a(.83,1.1),J=(.165-.061*R)*z,fe=H+u*J-c*re,Ce=te+c*J+u*re,we=g+.039*z+.37*(1-R)*J,De=T*a(.87,1.14),_e=z*.044,Ae=K;for(let Be=1;Be<=3;Be++){let ke=Be*.25,je=_e*n(ke*k)*(.78+.36*ke),Ge=H+(fe-H)*ke,Ye=g+(we-g)*ke+je*.68,it=te+(Ce-te)*ke,ot=x(Ge-u*je,Ye,it-c*je,N,De*(.61+.28*ke),s);x(Ge+u*je,Ye-je*.45,it+c*je,N,De*(.82+.26*ke),s),Be===1?I.face(Ae,ot,ot+1):I.strip(Ae,ot),Ae=ot}I.face(Ae,Ae+1,x(fe,we,Ce,N,De*.88,s))}}}}return{cluster:F,canopy:j,bank:U,fern:_}}function Fa(e){let t=new Lt;t.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let f=Ie,o=(...E)=>new f(...E),M=Math.PI,p=19770624,r=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,a=(E,O)=>E+(O-E)*r(),n=E=>E[Math.floor(r()*E.length)],d=matchMedia("(pointer:coarse)").matches,v=[],b=[],k=[];function A(E,O,ne,Z=!1){let oe=document.createElement("canvas");oe.width=E,oe.height=O,ne(oe.getContext("2d"),E,O);let ze=new ut(oe);return Z&&(ze.wrapS=ze.wrapT=ao),v.push(ze),ze}let G=A(256,256,(E,O,ne)=>{let Z=E.createImageData(O,ne);for(let oe=0;oe<Z.data.length;oe+=4)Z.data[oe]=r()*256,Z.data[oe+1]=r()*256,Z.data[oe+2]=r()*256,Z.data[oe+3]=255;E.putImageData(Z,0,0)},!0),D={value:0},B={value:0},W={value:0},I={t:D,rain:B,noiseTex:{value:G}},ee=`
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
      float fog=farAir*(.35+.224*layer+.081*rain);
      vec3 tint=mix(vec3(.006,.017,.041),vec3(.008,.024,.044),halo);
      float emit=smoothstep(.094,.76,max(c.r,c.g));
      return mix(c,tint,fog*(1.-.76*emit));
    }
 `,ie=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function ae(E,O,ne={}){let Z=new mt({...ne,uniforms:{...I,...ne.uniforms},vertexShader:E,fragmentShader:ee+O});return k.push(Z),Z}function $(E,O,ne,Z=0){let oe=new Je(O,ne);return oe.name=E,oe.renderOrder=Z,oe.receiveShadow=oe.castShadow=!1,t.add(oe),b.push(O),oe}let de=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,w={value:A(512,512,(E,O,ne)=>{let Z=E.createImageData(O,ne),oe=Z.data,ze=7429,Pe=Float32Array.from({length:65536},()=>(ze=Math.imul(ze,1664525)+1013904223>>>0)/4294967296-.5);function Te(be,ge,ce){be*=ce,ge*=ce;let se=Math.floor(be),pe=Math.floor(ge),ue=se&ce-1,Ve=se+1&ce-1,Le=(pe&ce-1)*256,Fe=(pe+1&ce-1)*256;return be-=se,ge-=pe,be*=be*(3-2*be),ge*=ge*(3-2*ge),(Pe[Le+ue]*(1-be)+Pe[Le+Ve]*be)*(1-ge)+(Pe[Fe+ue]*(1-be)+Pe[Fe+Ve]*be)*ge}for(let be=0;be<ne;be++)for(let ge=0;ge<O;ge++){let ce=ge/O,se=be/ne,pe=4*(ge+be*O),ue=Te(ce,se,8)*.051+Te(ce,se,32)*.013,Ve=Te(se,ce,8)*.055+Te(se,ce,32)*.012;ce+=ue,se+=Ve;let Le=Te(ce,se,8)*.78+.49*Te(ce,se,16)+.28*Te(ce,se,32)+.17*Te(ce,se,64)+.095*Te(ce,se,128)+.055*Te(ce,se,256);oe[pe]=oe[pe+1]=oe[pe+2]=128+208*Le,oe[pe+3]=255}E.putImageData(Z,0,0)},!0)},m=ae(`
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
   }`,{side:Wo,depthWrite:!1,depthTest:!0,uniforms:{vapor:w}}),L=$("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new Bt(2,2,2),m,98);L.position.y=-250,L.frustumCulled=!1,L.raycast=()=>{};let F=ae(`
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
   }`,{side:We,uniforms:{cedar:{value:e.sugi},granite:{value:e.andesite},graniteN:{value:e.andesite_n},graniteR:{value:e.andesite_r}}}),j=F.clone();j.uniforms=F.uniforms,j.vertexShader=`varying vec3 treeNormal;
`+F.vertexShader.replace("vTint=tint;","vTint=tint;treeNormal=normal;"),j.fragmentShader=`varying vec3 treeNormal;
`+F.fragmentShader.replace("c=aerial(c,wp);",`
     vec3 Vb=normalize(cameraPosition-wp),Lb=normalize(vec3(-.162,.188,-.969));
     vec3 Nb=normalize(treeNormal+.0001*Vb);
     if(dot(Nb,Vb)<0.)Nb=-Nb;
     vec2 barkST=vec2(wp.x+.67*wp.z,wp.y);
     float furrow=noiseAt(barkST*vec2(23.,3.2));
     float roughB=clamp(.94-.19*furrow-.22*rain,.51,.97);
     float facingB=max(0.,dot(Nb,Lb));
     float sideB=pow(1.-clamp(dot(Nb,Vb),0.,1.),2.);
     float glossB=pow(max(0.,dot(reflect(-Lb,Nb),Vb)),mix(12.,2.,roughB));
     c*=.84+.28*furrow;
     c+=vec3(.019,.046,.078)*(.22+.78*furrow)*(.18+.82*smoothstep(.02,1.5,wp.y))*
        ((.22+.66*sideB)*smoothstep(-.38,.56,dot(Nb,Lb))*(1.-.55*rain)
        +(.27+.73*facingB)*glossB*(1.-roughB));
c=aerial(c,wp);`);function y(E=0){let O=[],ne=[],Z=[],oe=[],ze=[];function Pe(ce,se=[1,1,1],pe=0,ue=0,Ve=E){return O.push(Ve),ne.push(ce.x,ce.y,ce.z),Z.push(...se),oe.push(pe,ue),ne.length/3-1}function Te(ce,se,pe){ze.push(ce,se,pe)}function be(ce,se,pe,ue,Ve,Le=Ve){let Fe=Pe(ce,Ve);Pe(se,Ve,1),Pe(pe,Le,1,1),Pe(ue,Le,0,1),Te(Fe,Fe+1,Fe+2),Te(Fe,Fe+2,Fe+3)}function ge(ce,se,pe=1){let ue=new Oe;return ue.setAttribute("position",new Ke(ne,3)),ue.setAttribute("tint",new Ke(Z,3)),se===F?ue.setAttribute("kind",new Ke(O,1)):ue.setAttribute("uv",new Ke(oe,2)),ue.setIndex(ze),ce==="\u041A\u043B\u0451\u043D\u044B"&&(ue.computeVertexNormals(),se=j),se===F&&O.includes(1)&&ue.computeVertexNormals(),$(ce,ue,se,pe)}return{tri:Te,quad:be,v:Pe,put:ge}}let U=(E,O)=>E.map(ne=>ne*O),_=y(),h=y(2),x=y(2),q=y(3);function i(E,O,ne,Z,oe,ze,Pe){let Te=Z>oe?q:x,be=E-Z*.5,ge=E+Z*.5,ce=ne+ze*.5,se=ne-ze*.5,pe=O-oe*.5,ue=O+oe*.5;Te.quad(o(be,pe,ce),o(ge,pe,ce),o(ge,ue,ce),o(be,ue,ce),Pe),Te.quad(o(ge,pe,ce),o(ge,pe,se),o(ge,ue,se),o(ge,ue,ce),U(Pe,.72)),Te.quad(o(be,pe,se),o(be,pe,ce),o(be,ue,ce),o(be,ue,se),U(Pe,1.35)),Te.quad(o(be,ue,ce),o(ge,ue,ce),o(ge,ue,se),o(be,ue,se),U(Pe,1.61)),Te.quad(o(be,pe,ce),o(ge,pe,ce),o(ge,pe,se),o(be,pe,se),U(Pe,.49))}function u(E,O,ne,Z,oe,ze=6){let Pe=new f().subVectors(O,E).normalize(),Te=new f().crossVectors(Pe,Math.abs(Pe.z)>.94?o(1,0,0):o(0,0,1)).normalize(),be=new f().crossVectors(Pe,Te),ge;for(let ce=0;ce<ze;ce++){let se=Te.clone().multiplyScalar(Math.cos(2*M*ce/ze)).addScaledVector(be,Math.sin(2*M*ce/ze)),pe=U(oe,.67+Math.abs(se.y)*.13+Math.max(0,-se.z)*1.5+r()*.16),ue=X.clone().sub(E),Ve=Math.max(0,se.dot(ue.normalize()))*Math.exp(-.76*X.distanceToSquared(E));pe[0]+=Ve*.136,pe[1]+=Ve*.062,pe[2]+=Ve*.021;let Le=h.v(E.clone().addScaledVector(se,ne),pe);h.v(O.clone().addScaledVector(se,Z),pe),ce||(ge=Le);let Fe=ce===ze-1?ge:Le+2;h.tri(Le,Fe,Le+1),h.tri(Le+1,Fe,Fe+1)}}let c=_a({low:d,shader:ae,add:$,finish:ie,texture:A});function z(E,O,ne,Z,oe,ze,Pe=0){let Te=a(-.63,.63)*Z;c.cluster(E,O,ne,Z,oe,ze,Pe,Te)}let N=[.008,.016,.027],C=Da({vec:o,shader:ae,texture:A,add:$,finish:ie,low:d,kind:"jp"});function Y(E,O,ne,Z,oe){p=Math.abs(Math.floor(O*271353));let ze=Math.sign(E),Pe=se=>se;function Te(se,pe,ue,Ve,Le){let Fe=o(Math.sin(pe),Math.cos(pe),a(-.34,.34)).normalize(),qe=Pe(se.clone().addScaledVector(Fe,ue));if(Le>1){let l=se.clone().lerp(qe,.52);l.x+=Math.cos(qe.y*17.13)*ue*.047,l.z-=Math.sin(qe.x*11.37)*ue*.067,u(se,l,Ve,Ve*.79,N,6),u(l,qe,Ve*.79,Ve*.66,N,6)}else u(se,qe,Ve,Ve*(Le?.66:.18),N,4);if(Le>0)for(let l=-1;l<=1;l++){let he=se.clone().lerp(qe,l===0?1:a(.63,.99));Te(he,pe*.74+a(-.35,.35)+l*a(.26,.86),ue*a(.58,.8),Ve*a(.49,.71),Le-1)}if(Le===0||Le===1){let l=a(.44,1.51),he=U([.005,.046,.054],l),ye=a(.61,1.23)*ne/6*(d?1.18:1),Me=O>-8;Me&&C.spray(se,qe,ne,Le),z(qe.x,qe.y+.08,qe.z,ye*(Me?.9:1),ye*(Me?.69:.82),he,r()*.12)}}let be=o(E,-.4,O),ge=o(E+oe*.53,ne*.35,O+.09),ce=be.clone().lerp(ge,.68);ce.x+=.052,ce.z-=.12,u(be,ce,Z,Z*.84,N,9),u(ce,ge,Z*.84,Z*.74,N,9);for(let se=-1;se<2;se++){let pe=ce.clone().lerp(ge,se===0?1:a(.3,1));Te(pe,oe*.38+se*a(.31,.77),ne*a(.19,.285),Z*.59,d?2:3)}}let X=o(-.392,.53,-3.22),R=La({materials:e,texture:A,shader:ae,add:$,finish:ie,branch:u,vec:o,low:d,lunarCrown:C});Y(-2.87,-5.45,3.28,.14,-.38),Y(4.53,-5.77,3.92,.17,-.28),Y(3.21,-10.65,4.87,.25,.13),Y(-4.68,-9.41,5.66,.25,.28),C.submit(R),p=2831;for(let E=0;E<165;E++){let O=a(-14,14),ne=a(-15,-11),Z=a(2.07,3.56)*(Math.abs(O)<1.7?.81:1);z(O,Z*.47,ne,Z*1.12,Z,U([.004,.012,.029],a(.41,.86)))}for(let E=0;E<111;E++){let O=a(-5,5),ne=a(-6.7,-5.72),Z=a(.41,1.82);z(O,Z*.42-.36,ne,Z*1.16,Z,U([.009,.061,.063],a(.31,.91)))}i(0,.52,-6.97,20,2,.08,[.006,.013,.022]);for(let E of[-1,1])i(6.11*E,.52,-3,.14,2,8,[.003,.009,.013]);for(let E=-110;E<=110;E++){let O=E%24===0;i(E*.062,.57,-6.86+r()*.015,O?.108:.058,O?2.16:2+r()*.03,O?.177:.066,U([.012,.03,.044],a(.42,1.03)))}for(let E of[.15,.88,1.59])i(0,E,-6.76,13.8,.064,.08,[.006,.019,.027]);i(0,1.635,-6.78,13.8,.015,.1,[.041,.116,.14]);let P=1.69,me=-3.87,H=-.188;function te(E,O=1){let ne=(1+.087*Math.sin(3*E+.57)+.069*Math.cos(4*E-.28)+.044*Math.cos(7*E))*O,Z=P+1.79*ne*Math.cos(E),oe=me+2.42*ne*Math.sin(E),ze=H-.041+Math.min(1,(O-1)*7)*(.137+.037*Math.cos(E*7)+.021*Math.cos(E*24)+.037*Math.sin(oe*1.8+Z));return o(Z,ze,oe)}for(let E=0;E<20;E++){let O=E===19?6:1+E*.0667;for(let ne=0;ne<148;ne++){let Z=ne/148*M*2,oe=Z+M/74,ze=[.008,.044,.036],Pe=Te=>U(ze,.86+.13*Math.cos(Z*74)+.51*Math.sin(Te*9+Z*13));_.quad(te(Z,O),te(oe,O),te(oe,O+.0667),te(Z,O+.0667),Pe(O),Pe(O+.0667))}}i(0,-.73,-3,26,.36,20,[.001,.008,.01]);let g=Array.from({length:5},()=>new Ie(0,0,-10)),V=0;function s(E){g[V++%5].set(E.x,E.z,W.value)}function T(E){let O=(E.x-P)/1.79,ne=(E.z-me)/2.42,Z=Math.atan2(ne,O);return Math.hypot(O,ne)<=1+.087*Math.sin(3*Z+.57)+.069*Math.cos(4*Z-.28)+.044*Math.cos(7*Z)}let K=Ra({T:He,add:$,shader:ae,world:de,finish:ie,waves:g,eventTime:W,cx:P,cz:me,wy:H,low:d}),Q=K.water;function re(E,O,ne,Z,oe,ze,Pe=!0){K.contact(E,ne,Z,ze,.89);let Te=a(.55,1.15),be=11,ge=[],ce=X.distanceToSquared(o(E,O,ne)),se=Array.from({length:be},()=>a(.84,1.13));for(let pe=0;pe<=5;pe++){let ue=pe*M/5,Ve=Math.sin(ue),Le=Math.cos(ue);for(let Fe=0;Fe<be;Fe++){let qe=Fe*2*M/be,l=Ve*se[Fe],he=l*Math.cos(qe),ye=l*Math.sin(qe),Me=U(Pe&&Le>.65?[.018,.108,.072]:[.052,.114,.152],Te*(.19+.57*Math.max(0,Le-ye+he*.32))*a(.77,1.13));Me[0]+=.15*Math.exp(-ce*2.7)*Math.max(0,Le),Me[1]+=.06*Math.exp(-ce*2.7)*Math.max(0,Le),ge.push(_.v(o(E+Z*he,O+oe*(Le+r()*.113),ne+ze*ye),Me,0,0,1))}}for(let pe=0;pe<5;pe++)for(let ue=0;ue<be;ue++){let Ve=pe*be+ue,Le=pe*be+(ue+1)%be;_.tri(ge[Ve],ge[Le],ge[Ve+be]),_.tri(ge[Le],ge[Le+be],ge[Ve+be])}}for(let E=0;E<71;E++){let O=a(0,2*M),ne=te(O,a(.99,1.25)),Z=a(.09,.48);ne.z>-1.47||ne.z>-2.53&&ne.x<1.6||re(ne.x,H-.02,ne.z,Z,Z*.8,Z*.81)}for(let E=0;E<8;E++){let O=-1.24-E*.39;re(.63+.31*Math.sin(E*.87),-.179-E*.008,O,.28,.126,.22,!1)}re(-.392,-.28,-3.22,.57,.316,.48);for(let E=0;E<81;E++){let O=te(a(0,6.28),a(.46,.96)),ne=a(.029,.119),Z=H+.003+r()*.003,oe=U([.041,.133,.132],a(.63,1.18)),ze=r()*6.28;K.contact(O.x,O.z,ne,ne,.52);let Pe=_.v(o(O.x,Z,O.z),U(oe,.42));for(let Te=0;Te<16;Te++){let be=ze+6.01*Te/15,ge=_.v(o(O.x+Math.sin(be)*ne,Z+.001+Math.cos(be*3)*.001,O.z+Math.cos(be)*ne),U(oe,1+r()*.14));Te&&_.tri(Pe,ge-1,ge)}if(E%22===0)for(let Te=0;Te<16;Te++){let be=Te*2.4,ge=Math.sin(be),ce=Math.cos(be),se=.027+.03*Te/16,pe=.061-.038*Te/16;_.quad(o(O.x,Z,O.z),o(O.x+ge*pe*.47+ce*.013,Z+.022,O.z+ce*pe*.47-ge*.013),o(O.x+ge*pe,Z+se,O.z+ce*pe),o(O.x+ge*pe*.47-ce*.013,Z+.022,O.z+ce*pe*.47+ge*.013),[.145,.044,.05],[.58,.397,.341])}}let J=y(),fe=ae(`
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
    }`,{side:We});function Ce(E,O,ne,Z,oe,ze){let Pe=Math.sin(ze*86.31),Te=Math.cos(ze*21.43),be=d||E.z<-3.4?7:13,ge;for(let ce=0;ce<=be;ce++){let se=ce/be,pe=Math.sin(se*M),ue=Math.pow(Math.max(0,pe),.79)*Z*(.344-.103*se)*(ce%2?.918:1.04),Ve=Z*(.253*pe-se*(.192+.211*Pe)),Le=E.clone().add(o(O*se*Z,Ve,ne*se*Z)),Fe=.56+.57*se+.11*pe,qe=J.v(Le,U(oe,Fe*1.14),0,se);for(let l of[-1,1]){let he=l*ue,ye=Le.clone().add(o(-ne*he,ue*(.19+Te*l*.44),O*he));J.v(ye,U(oe,Fe*(.89+l*Te*.21)),l,se)}if(ce)for(let l of[1,2])J.tri(qe,qe+l,ge),J.tri(qe+l,ge,ge+l);ge=qe}}let we=y();function De(E,O,ne,Z){for(let oe=0;oe<226;oe++){let ze=a(0,6.28),Pe=r(),Te=Z*Math.sqrt(1-Pe*Pe),be=o(E+Math.cos(ze)*Te,O+Z*Pe,ne+Te*Math.sin(ze)),ge=ze+a(-1.3,1.3),ce=Math.cos(ge),se=Math.sin(ge),pe=a(.087,.245),ue=U([.015,.082,.069],(.28+Pe)*a(.4,1.1)),Ve=.5+.5*Math.sin(oe*12.7+Pe*5);ue[0]*=.83+.69*Ve,ue[2]*=.84+.31*Ve,(be.y>H+.106||!T(be))&&Ce(be,ce,se,pe,ue,ze)}for(let oe=0;oe<13;oe++){let ze=2.4*oe,Pe=.39+oe/21,Te=(Z+.09)*Math.sqrt(1-Pe*Pe),be=o(E+Math.cos(ze)*Te,O+(Z+.09)*Pe,ne+Te*Math.sin(ze)),ge=U(n([[.056,.082,.38],[.102,.074,.29],[.058,.167,.41]]),Pe*a(.6,1.27)),ce=a(.071,.117);for(let se=0;se<67;se++){let pe=se/66,ue=2.4*se,Ve=Math.sqrt(1-pe*pe),Le=o(Ve*Math.sin(ue),pe,Ve*Math.cos(ue)),Fe=be.clone().addScaledVector(Le,ce*a(.93,1.08)),qe=o(Math.cos(ue),0,-Math.sin(ue)),l=o(0,0,0).crossVectors(qe,Le),he=U(ge,(.31+pe*.88)*a(.56,1.25)),ye=ce*.205,Me=we.v(Fe,U(he,.4));for(let Se=0;Se<4;Se++){let Re=we.v(Fe.clone().addScaledVector(qe,-ye*.51).addScaledVector(l,ye*.64),he);we.v(Fe.clone().addScaledVector(l,ye).addScaledVector(Le,.01),U(he,1.49)),we.v(Fe.clone().addScaledVector(qe,ye*.51).addScaledVector(l,ye*.64),he),we.tri(Me,Re,Re+1),we.tri(Me,Re+1,Re+2);let Ee=qe;qe=l,l=Ee.negate()}}}}for(let E of[[-1.11,-.26,-1.69,.55],[-1.88,-.16,-2.61,.62],[2.5,-.21,-1.85,.49],[3.29,-.16,-4.97,1.06],[1.92,-.05,-6.03,.53],[-.91,-.2,-4.29,.43]])De(...E);J.put("\u041B\u0438\u0441\u0442\u044C\u044F \u0433\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",fe);let _e=we.put("\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",F);for(let E=0;E<48;E++){let O=te(r()*6.28,a(1.09,1.49));if(!(O.z>-1.48||O.z>-3.3&&O.x>-.28&&O.x<1.6)){c.fern(O);for(let ne=0;ne<126;ne++)r()}}x.put("\u0418\u0437\u0433\u043E\u0440\u043E\u0434\u044C",F),q.put("\u0420\u0435\u0439\u043A\u0438",F),h.put("\u041A\u043B\u0451\u043D\u044B",F),_.put("\u0414\u043E\u0440\u043E\u0436\u043A\u0430, \u0441\u043A\u0430\u043B\u044B \u0438 \u0431\u0435\u0440\u0435\u0433",F),c.canopy();let Ae=y();for(let E=0;E<(d?680:1790);E++){let O=a(-5,5),ne=a(-7.3,-1.07),Z=a(0,4.7),oe=o(O,Z,ne),ze=r();Ae.quad(oe,oe.clone().add(o(.0021,0,0)),oe.clone().add(o(.013,.146,0)),oe.clone().add(o(.011,.146,0)),[ze,Z,1],[ze,Z,1])}let Be=ae(`
  uniform float t;attribute vec3 tint;varying float alpha;
  void main(){
    vec3 p=position;p.y=p.y-tint.g+mod(tint.g-t*(2.9+tint.r),4.7)-.46;
    p.x+=.048*p.y;alpha=tint.r;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,"varying float alpha;void main(){gl_FragColor=vec4(.34,.61,.86,.34*rain*smoothstep(1.-max(.001,rain),1.,alpha));}",{transparent:!0,side:We,depthWrite:!1}),ke=Ae.put("\u0414\u043E\u0436\u0434\u044C",Be);c.bank(te),p=93501;let je=y();for(let E=0;E<64;E++){let O=a(-2.2,3.8),ne=a(-.14,1.65),Z=a(-6.48,-1.2),oe=a(.016,.029),ze=[r(),r(),r()];je.quad(o(O-oe,ne-oe,Z),o(O+oe,ne-oe,Z),o(O+oe,ne+oe,Z),o(O-oe,ne+oe,Z),ze)}for(let E=0;E<34;E++){let O=a(.47,2.81),ne=a(-5.41,-2.31),Z=H+a(.07,.34),oe=a(.008,.015),ze=[r(),r(),r()];je.quad(o(O-oe,Z-oe,ne),o(O+oe,Z-oe,ne),o(O+oe,Z+oe,ne),o(O-oe,Z+oe,ne),ze)}let Ge=ae(`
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
    }`,{transparent:!0,blending:Dt,depthWrite:!1,side:We});je.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",Ge,2);let{strip:Ye,inside:it}=Ba({shader:ae,add:$,finish:ie,low:d,bank:te});function ot(E,O,ne,Z,oe,ze){Ye.visible=oe!==!1,it.value=ze,Z||(D.value=E),ke.visible=ne>.01,B.value=ne,W.value+=O}function Ct(){K.dispose(),t.removeFromParent();for(let E of[...v,...b,...k])E.dispose()}return{group:t,pond:K,water:Q,flowers:_e,submerged:T,splash:s,update:ot,dispose:Ct}}function ja(e,t,f,o){let{part:M,paint:p,mesh:r,mat:a,box:n,ball:d,ring:v,rod:b,turned:k,combine:A,smudge:G,wear:D}=e,B=a(13869925,{roughness:.52}),W=M(.416,.362,-.031,t);W.rotation.y=.2,W.name="\u56E3\u6247",G(W,0,1e-4,0,.369,.407,.94),G(W,0,2e-4,.165,.058,.245,.85),n(0,.005,.171,.02,.009,.176,B,.004,W);for(let w of[.118,.125,.23,.234])n(0,.005,w,.021,.01,.002,o,8e-4,W);let I=p(768,768,w=>{let m=w.createLinearGradient(0,0,0,730);m.addColorStop(0,"#1b3853"),m.addColorStop(.59,"#366780"),m.addColorStop(1,"#88a79d"),w.fillStyle=m,w.fillRect(0,0,768,768);function L(S,F,j,y){w.beginPath(),w.arc(S,F,j,0,7),w.fillStyle=y,w.fill()}L(492,236,103,"#f9dfac"),w.strokeStyle="#e2d7b3",w.lineWidth=3;for(let S=0;S<7;S++)w.beginPath(),w.moveTo(0,383+S*9),w.bezierCurveTo(320,277+S*12,390,538+S*6,768,315+S*10),w.stroke();for(let S=0;S<10;S++){w.strokeStyle=S%3?"#1f3939":"#b8bf91",w.lineWidth=4,w.beginPath(),w.moveTo(253,760);let F=179+172*Math.sin(S*23),j=174+S*39;w.quadraticCurveTo(301,460,F,j),w.stroke();for(let y=0;y<15;y++)w.beginPath(),w.moveTo(F+(301-F)*y*.002,j+y*2),w.lineTo(F-16+y%2*30,j+y*2-33),w.stroke()}for(let S=0;S<16;S++)L(352+257*Math.sin(S*34),305+167*Math.cos(S*2.7),3+S%3,"#f7d686");for(let S=0;S<25e3;S++)w.fillStyle=S%2?"#36231e14":"#fffde919",w.fillRect(768*Math.abs(Math.sin(S*173.6)),S*1.319%768,1,3);w.strokeStyle="#efdcb2",w.lineWidth=22,w.beginPath(),w.arc(384,384,381,0,7),w.stroke()}),ee=new ta(1,96,0,Math.PI*2),ie=ee.attributes.position;for(let w=0;w<ie.count;w++){let m=ie.getX(w),L=ie.getY(w);ie.setXYZ(w,.123*m*(1+.114*L),.008+.004*m*m+.002*Math.cos(m*7),-.126*L-.022)}ee.computeVertexNormals(),r(ee,a(16777215,{map:I,side:We,roughness:.91}),0,0,0,W);for(let w=-16;w<=16;w++){let m=w*.081;b([w*46e-5,.005,.135],[.119*Math.sin(m),.006,.003-.118*Math.cos(m)],83e-5,B,W)}A(W);let ae=M(-.366,.362,.054,t);ae.name="\u7DF4\u308A\u5207\u308A",ae.rotation.y=-.34,G(ae,0,2e-4,0,.277,.277,.89),k([[0,.001],[.05,.001],[.051,.005],[.085,.015],[.099,.025],[.098,.029],[.092,.027],[.066,.015],[.045,.012],[0,.012]],f,0,0,0,ae);for(let w of[.098,.094,.069])v(0,w===.069?.016:.028,0,w,.0013,o,ae);let $=a(15308947),de=a(10073957),le=a(14789185);for(let w=0;w<6;w++){let m=w*Math.PI/3,L=d(-.029+.014*Math.sin(m),.032,.012+.014*Math.cos(m),.011,.016,.018,$,ae);L.rotation.y=m}d(-.029,.048,.012,.008,.004,.008,le,ae),d(.031,.033,-.009,.026,.018,.025,de,ae);for(let w=0;w<9;w++){let m=w*2*Math.PI/9;d(.031+.016*Math.sin(m),.035,-.009+.016*Math.cos(m),.009,.02,.013,de,ae).rotation.y=m}d(.031,.056,-.009,.005,.003,.005,le,ae),b([-.057,.029,.074],[.072,.029,.069],.0026,B,ae),A(ae)}function qa(e,t){let{part:f,box:o,cyl:M,ring:p,mat:r,wear:a,smudge:n,combine:d}=e,v=f(-.259,.469,.168,t);v.rotation.y=-.28;let b=r(8069144,{roughness:.31}),k=r(15642970,{metalness:.43}),A=r(12923419),G=r(16177054);a(b,"lacquer"),a(k,"metal"),n(v,0,0,0,.21,.169,.84),M(-.024,.012,0,.042,.036,.023,b,v),M(-.024,.024,0,.035,.035,.003,A,v),p(-.024,.024,0,.039,.0016,k,v),M(.042,.029,.005,.012,.013,.057,G,v),M(.042,.003,.005,.012,.012,.005,b,v),p(.042,.048,.005,.012,.0013,k,v),o(.042,.043,.017,.004,.004,.001,b,3e-4,v),d(v)}function Ia(e,t){let{scene:f,maps:o,rand:M,paint:p,mat:r,add:a,box:n,mesh:d,cyl:v,ring:b,ball:k,rod:A,thread:G,turned:D,smudge:B,combine:W,ivory:I,brass:ee,black:ie,porcelain:ae,part:$,plank:de,wood:le,cedar:w,walnut:m,washi:L,wall:S,target:F}=e,j=Math.PI,y=t(!0),U=$(.258,1.121,4.711);U.rotation.y=j,n(0,0,0,4.56,2.095,.046,r(14998986,{...Ne(o,"washi",.28,1),map:y}),0,U);for(let s of[-1,1])de(0,1.05*s,.024,4.61,.062,.07,w,U);for(let s=-2;s<=2;s++){if(de(s*1.124,0,.03,.046,2.09,.046,w,U),s===2)continue;let T=(s+.5)*1.124+(s%2?.39:-.39);v(T,-.11,.041,.067,.067,.017,ie,U).rotation.x=j/2,b(T,-.11,.051,.07,.005,ee,U).rotation.x=j/2}W(U);let _=[4804705,7945515,4809308,3686747,6965300,9793348,3617858].map(s=>r(s,{map:o.plafond})),h=r(14348520,Ne(o,"celadon",.27,.334)),x=r(6525080,Ne(o,"celadon",.35,.312)),q=r(1052954,{roughness:.3}),i=r(14337445,{map:o.enamel});function u(s,T,K,Q,re,J,fe,Ce){n(T,K+J/2,Q,re,J-.007,fe,i,.003,s);for(let we of[.002,J-.002])n(T,K+we,Q,re+.015,.004,fe+.007,Ce,0,s);n(T-re/2-.002,K+J/2,Q,.012,J,fe+.009,Ce,.003,s),n(T+re/4,K+J+.001,Q-.02,re*.16,.002,fe*.64,i,0,s)}let c=F("book",-1.108,0,4.193);c.rotation.y=j,de(0,.442,0,1.416,.052,.636,m,c,.012);for(let s of[-1,1])de(.603*s,.227,0,.055,.414,.552,w,c,.008),de(.603*s,.026,0,.118,.043,.614,m,c,.006);de(0,.385,-.17,1.203,.107,.041,w,c);for(let s=0;s<4;s++)u(c,-.475,.468+s*.038,-.05,.24,.038,.339,_[s]);let z=p(864,528,(s,T,K)=>{s.fillStyle="#ffedd0",s.fillRect(0,0,T,K),s.globalAlpha=.16,s.drawImage(o.washi.image,0,0,T,K),s.globalAlpha=1;let Q=s.createLinearGradient(T*.36,0,T*.64,0);Q.addColorStop(0,"#80562e00"),Q.addColorStop(.51,"#80562e77"),Q.addColorStop(1,"#80562e00"),s.fillStyle=Q,s.fillRect(0,0,T,K),s.fillStyle="#2d302f",s.font="36px serif";let re=["\u6708\u306E\u5EAD","\u98A8\u304C\u904B\u3076","\u9234\u3072\u3068\u3064"];for(let J=0;J<3;J++)[...re[J]].forEach((fe,Ce)=>s.fillText(fe,751-J*87,105+Ce*46));s.fillStyle="#9f3c25",s.fillRect(548,368,28,31),s.globalAlpha=.78,s.drawImage(y.image,0,0,850,1224,51,67,326,403)});n(.029,.476,.106,.477,.014,.286,q,.004,c);let N=new st(.467,.278,54,1);for(let s=0;s<N.attributes.position.count;s++){let T=N.attributes.position.getX(s);N.attributes.position.setZ(s,.015*Math.sin(Math.pow(Math.abs(T)/.234,.59)*j))}N.computeVertexNormals(),d(N,r(16775923,{map:z}),.029,.485,.106,c).rotation.x=-j/2;for(let s=0;s<5;s++){let T=s*1.257,K=.489+.025*Math.cos(T),Q=-.129+.022*Math.sin(T);A([.49,.481,-.131],[K+.043*Math.cos(T),.73+.052*M(),Q+.046*Math.sin(T)],.006,le,c)}D([[0,0],[.052,0],[.056,.014],[.056,.119],[.051,.146],[.046,.139],[.043,.011]],x,.49,.468,-.13,c),n(.414,.481,.091,.115,.024,.195,q,.009,c),v(.414,.495,.056,.043,.044,.006,ie,c),A([.33,.478,.197],[.543,.486,.25],.006,w,c),qa(e,c);let C=F("clock",.117,.581,-.157,c);v(0,0,0,.106,.106,.058,le,C).rotation.x=j/2;let Y=p(512,512,s=>{s.fillStyle="#e2d5b9",s.fillRect(0,0,512,512),s.translate(256,256),s.fillStyle="#463434";for(let T=0;T<60;T++){let K=T%5?2:6;s.fillRect(-K/2,-225,K,K*4.4),s.rotate(Math.PI/30)}});v(0,0,.029,.092,.092,.006,r(16772825,{map:Y}),C).rotation.x=j/2;let X=$(0,0,.035,C),R=$(0,0,.036,C);n(0,.023,0,.007,.063,.002,ie,0,X),n(0,.03,0,.004,.087,.002,ie,0,R),k(0,0,.039,.006,.006,.006,ee,C);for(let s of[-1,1])k(.05*s,-.099,0,.014,.012,.02,ee,C);W(c);let P=$(2.35,0,3.073);P.rotation.y=-j/2;for(let s of[-.968,.968])de(s,.823,0,.054,1.646,.408,w,P,.005);for(let s of[.054,.597,1.078,1.628])de(0,s,0,1.956,.054,.424,m,P,.004);de(0,.84,-.186,1.926,1.57,.026,m,P),de(.224,1.112,0,.042,.98,.361,le,P);for(let s=0;s<2;s++)for(let T of[-1,1]){let K=.461*T,Q=.201+.243*s;de(K,Q,.173,.914,.237,.047,w,P,.004);for(let re of[-1,1])k(K+re*.058,Q,.209,.017,.017,.016,ee,P);A([K-.056,Q,.219],[K+.056,Q,.219],.006,ee,P)}function me(s,T,K,Q,re,J,fe=P){D([[0,0],[.62,0],[.63,.068],[.88,.189],[1,.5],[.93,.62],[.74,.71],[.39,.81],[.26,.94],[.37,1],[.28,1],[.223,.922],[.244,.83]].map(([we,De])=>[we*Q,De*re]),J,s,T,K,fe),b(s,T+re*.94,K,Q*.266,.003,ee,fe)}me(.518,1.105,0,.14,.394,h),me(.789,1.105,.056,.074,.229,x);for(let s=0;s<12;s++){let T=-.855+.053*s,K=.19+M()*.16;n(T,1.105+K/2,0,.049,K,.234,_[s%7],.004,P),n(T,1.102+K-.061,.118,.026,.067,.002,i,0,P)}for(let s=0;s<3;s++)u(P,-.023,1.105+.052*s,.01,.238,.052,.236,_[s+3]);for(let s=0;s<3;s++)for(let T=0;T<3;T++){let K=.334+.213*s;D([[0,0],[.04,0],[.047,.015],[.081,.058],[.089,.094],[.084,.093],[.071,.058],[.039,.021],[0,.016]],s===0?h:s===1?ae:x,K,.628+T*.042,.056,P),b(K,.72+T*.042,.056,.089,.002,ee,P)}let H=F("music",-.381,.622,.016,P);n(0,.058,0,.638,.107,.304,m,.014,H),n(0,.06,.154,.597,.077,.009,ie,.009,H);let te=r(14713922,{emissive:16751183,emissiveIntensity:.23});n(-.116,.062,.16,.263,.026,.004,te,0,H);for(let s=0;s<24;s++)n(-.239+s*.01068,.057,.163,.0015,s%6?.011:.019,.002,ie,0,H);n(-.078,.062,.164,.004,.026,.003,I,0,H);for(let s=0;s<2;s++)n(.068+s*.034,.06,.162,.024,.014,.017,ee,.002,H);let g=$(-.087,.129,0,H);v(0,0,0,.139,.138,.016,q,g),v(0,.009,0,.048,.048,.002,_[1],g);for(let s=0;s<8;s++)b(0,.008,0,.063+s*.009,9e-4,q,g);k(.024,.012,0,.009,.001,.005,I,g),v(0,.015,0,.004,.004,.016,ee,g);for(let s of[.168,.231])v(s,.059,.166,.024,.024,.024,ee,H).rotation.x=j/2;v(.12,.139,-.086,.027,.027,.057,ee,H),A([.12,.166,-.086],[.041,.149,.061],.006,I,H),n(.04,.137,.056,.024,.018,.036,ie,0,H),W(g),W(H),W(P);let V=$(2.565,1.552,1.252);return V.rotation.y=-j/2,n(0,0,.004,.643,.851,.046,le,.007,V),n(0,0,.033,.591,.793,.02,I,0,V),n(0,0,.045,.477,.659,.005,r(16446702,{map:t()}),0,V),(s,T)=>{let K=new Date;R.rotation.z=-K.getMinutes()*j/30,X.rotation.z=R.rotation.z/12-K.getHours()*j/6,te.emissiveIntensity=T.music?.91:.048,T.music&&(g.rotation.y=s*3.48)}}function Na(e){let{scene:t,maps:f,rand:o,paint:M,mat:p,add:r,box:a,mesh:n,cyl:d,ring:v,ball:b,rod:k,thread:A,turned:G,smudge:D,combine:B,ivory:W,brass:I,black:ee,porcelain:ie,ceiling:ae,part:$,plank:de,wood:le,cedar:w,walnut:m,washi:L,wall:S,target:F}=e,j=Math.PI,y=F("tea",.587,0,1.58),U=p(11764326,{...Ne(f,"straight",.44,1),aoMap:f.straight_r,aoMapIntensity:.77});St(a(0,.334,0,1.155,.054,.78,U,.014,y),1.155,.054,.78,2.32,.56,!1,o(),o());for(let g of[-.465,.465])for(let V of[-.286,.286])de(g,.158,V,.084,.307,.084,w,y,.008);for(let g of[-1,1]){de(0,.277,.286*g,.908,.067,.028,w,y,.005),de(.465*g,.277,0,.032,.066,.531,w,y,.005);for(let V of[1,-1])de(.465*g,.025,.286*V,.099,.039,.099,w,y,.009),D(y,.465*g,.004,.286*V,.32,.32,.98)}D(y,0,.003,0,1.92,1.47,.96);let _=p(16244679,Ne(f,"urushi",.19,.401)),h=p(4924681,{roughness:.104}),x=p(11060920,Ne(f,"celadon",.21,.428)),q=p(3229289,{roughness:.39}),i=p(16051938,Ne(f,"enamel",.085,.462)),u=$(.018,.362,.024,y);u.rotation.y=-.19,a(0,.01,0,.482,.017,.264,_,.012,u);for(let g of[-1,1])a(.236*g,.023,0,.009,.017,.249,_,.004,u),a(0,.023,.127*g,.475,.017,.009,_,.004,u);D(y,.021,.363,.032,.794,.425,.97,-.19);let c=$(.073,.021,-.015,u);c.rotation.y=.31,G([[0,.001],[.053,0],[.054,.012],[.074,.024],[.086,.041],[.089,.061],[.084,.089],[.069,.107],[.043,.114],[.041,.121],[0,.121]],x,0,0,0,c),v(0,.118,0,.051,.003,I,c),G([[.056,.118],[.054,.124],[.025,.134],[0,.134]],x,0,0,0,c),b(0,.139,0,.014,.011,.014,x,c);let z=G([[.029,-.035],[.023,-.01],[.014,.019],[.016,.063],[.013,.064],[.011,.036],[0,.035]],x,-.092,.079,0,c);z.rotation.z=.82,b(-.138,.122,0,.009,.0015,.01,ee,c).rotation.z=.82,A([[-.069,.064,0],[-.074,.117,0],[-.062,.193,0],[0,.218,0],[.064,.194,0],[.085,.129,0],[.077,.065,0]],.007,w,c);for(let g=-16;g<=16;g++){let V=g/25;v(.101*Math.sin(V),.219-.107*(1-Math.cos(V)),0,.0078,.00164,le,c).rotation.set(0,0,V+j/2)}let N=[];for(let[g,V]of[[-.122,.052],[-.072,-.063]]){d(g,.024,V,.056,.046,.009,ee,u);let s=$(g,.029,V,u);G([[0,.001],[.024,.001],[.024,.008],[.033,.016],[.039,.044],[.04,.062],[.037,.065],[.035,.056],[.026,.018],[0,.013]],i,0,0,0,s);for(let T of[.035,.039,.059])v(0,T,0,T>.044?.039:.0378,.0014,q,s);d(0,.054,0,.036,.035,.002,h,s);for(let T=0;T<13;T++){let K=new Zo({map:e.ambient,transparent:!0,opacity:.08,depthWrite:!1,blending:Dt,color:12310501}),Q=r(new Jo(K),0,.1,0,s);N.push([Q,T/13+g*2])}}e.wear(U,"tea"),e.wear(_,"lacquer"),ja(e,y,i,q),B(c),B(y),B(u);function C(g,V,s,T){let K=s==="#91413e"?"beni":"orinuno",Q=M(768,768,(Ae,Be,ke)=>{Ae.drawImage(f[K].image,0,0,Be,ke),Ae.scale(1.5,1.5),Ae.strokeStyle="#e3cfb2",Ae.globalAlpha=.14,Ae.lineWidth=1.5;for(let je=0;je<20;je++)for(let Ge=-1;Ge<17;Ge++)for(let Ye of[5,10,15])Ae.beginPath(),Ae.arc(Ge*32+je%2*16,je*25.6,Ye,j,2*j),Ae.stroke()}),re=p(16777215,{...Ne(f,K,.57,1),map:Q,side:We}),J=new st(1,1,62,62),fe=J.attributes.position,Ce=p(7886154),we=$(g,.053,V);we.rotation.y=T;for(let Ae=0;Ae<fe.count;Ae++){let Be=fe.getX(Ae)*2,ke=fe.getY(Ae)*2,je=Math.sqrt(Be*Be+ke*ke),Ge=Math.atan2(ke,Be),Ye=Math.pow(Math.max(0,(1-Be*Be)*(1-ke*ke)),.37),it=Math.sin(11*Ge+.7*Math.sin(5*Ge)+je*1.35),ot=.063*Ye*(1-.572*Math.exp(-32*je*je)+it*.057*Math.exp(-3.64*je)+.031*Math.sin(Be*26+Math.cos(32*ke))*Math.abs(ke));fe.setXYZ(Ae,.281*Be*(1-.047*ke*ke),ot,.265*ke*(1-.04*Be*Be))}J.computeVertexNormals(),n(J,re,0,0,0,we);let De=n(J.clone(),re,0,0,0,we);De.scale.y=-.85;let _e=[];for(let Ae of[[1,-1],[1,1],[-1,1],[-1,-1]])for(let Be=0;Be<8;Be++){let ke=Ae[0],je=Ae[1];ke===je?ke*=1-Be/4:je*=1-Be/4,_e.push([.281*ke*(1-.047*je*je),0,.265*je*(1-.04*ke*ke)])}A(_e,.003,Ce,we,!0),b(0,.028,0,.013,.005,.013,Ce,we),D(t,g,.005,V,.93,.87,1,T)}C(-.297,1.72,"#91413e",-.15),C(1.448,1.654,"#263f52",.088);function Y(g=!1){return M(g?2048:640,1280,(V,s,T)=>{V.fillStyle="#ded1b2",V.fillRect(0,0,s,T),V.globalAlpha=.54,V.drawImage(f.washi.image,0,0,s,T),V.globalAlpha=1;let K=(re,J,fe,Ce)=>{V.fillStyle=Ce,V.beginPath(),V.arc(re,J,fe,0,j*2),V.fill()};K(s*.63,296,g?109:71,"#a4412ec4");function Q(re,J,fe,Ce,we){let De=re+fe*Math.sin(Ce),_e=J-fe*Math.cos(Ce);if(V.beginPath(),V.moveTo(re,J),V.quadraticCurveTo(re+(De-re)*.37-4*o(),.5*(_e+J),De,_e),V.lineWidth=fe*.056,V.strokeStyle="#313b36c7",V.stroke(),we>0)for(let Ae of[-1,0,1])Q(De,_e,fe*(.51+o()*.32),Ce*.78+Ae*(o()*.46+.52),we-1);else for(let Ae=0;Ae<139;Ae++)K(De+(o()+o()-1)*21,_e+(o()+o()-1)*9,o()*1.69,"#1a302984")}for(let re=0;re<6;re++){let J=o()*8,fe=o(),Ce=_e=>Math.abs(_e/s-fe),we=341+re*144,De=we;for(let _e=0;_e<s;_e++){let Ae=we+Math.sin(_e*.012+J)*49+Math.sin(_e*.003+J)*107+Math.sin(_e*.043+J)*14+Math.sin(_e*.13+J)*6+45*Ce(_e);De+=(Ae-De)*.34+o()*6-3;let Be=V.createLinearGradient(0,De,0,De+221);Be.addColorStop(0,"rgba(39,53,52,"+(.146+re*.084+o()*.041)+")"),Be.addColorStop(.83,"rgba(68,77,66,.025)"),Be.addColorStop(1,"#39413500"),V.fillStyle=Be,V.fillRect(_e,De,1,222),o()>.82&&K(_e,De,o()*4,"#22403021")}}Q(45,1187,214,.27,4),Q(s-60,1206,127,-.51,3),g&&Q(s*.673,1165,152,-.23,4),V.strokeStyle="#29352c",V.lineWidth=2;for(let re=0;re<5;re++){let J=s*.16+re*37,fe=256+o()*78;V.beginPath(),V.moveTo(J-17,fe-5),V.quadraticCurveTo(J-6,fe-7,J,fe),V.quadraticCurveTo(J+10,fe-11,J+20,fe-12),V.stroke()}V.fillStyle="#aa3928",V.fillRect(s-82,1121,37,42),V.strokeStyle="#f6d5aa",V.strokeRect(s-78,1125,29,34);for(let re=0;re<5;re++)V.fillRect(s-75+re*5,1133,2,14);for(let re=0;re<s*57;re++)K(o()*s,o()*T,o()*1.1,"#664c3821")})}let X=F("scroll",-2.423,1.176,.883);X.rotation.y=j/2;let R=p(6845795,Ne(f,"linen",.266,1));a(0,0,0,.634,1.401,.015,R,0,X),a(0,0,.009,.507,1.04,.002,p(16775920,{...Ne(f,"washi",.29,1),map:Y()}),0,X);for(let g of[-1,1])d(0,.701*g,.005,.017,.017,.702,m,X).rotation.z=j/2,a(0,.538*g,.009,.61,.009,.003,I,0,X);A([[-.274,.712,0],[0,.91,-.007],[.274,.712,0]],.002,I,X);let P=$(-2.223,.116,.937,X.parent);P.rotation.y=j/2,a(0,.032,0,.696,.028,.287,_,.012,P);for(let g of[-1,1])de(.266*g,.011,0,.046,.023,.24,m,P);G([[0,.049],[.06,.049],[.072,.064],[.078,.111],[.065,.149],[.032,.179],[.021,.239],[.034,.261],[.027,.262],[.016,.226]],x,0,0,0,P);let me=p(16429466,{map:f.plafond,roughness:.72});for(let[g,V,s]of[[-.306,.441,.008],[.215,.586,-.068],[.282,.388,.043],[.045,.64,.082],[-.149,.351,.126]]){let T=[[0,.223,0],[g*.33,.235+.27*(V-.235),s*.49],[g*.56,.244+.66*(V-.235),s*.73],[g,V,s]];A(T,.004,w,P);for(let K=0;K<5;K++){let Q=g*(1-K*.115)+o()*.034,re=V-(V-.235)*.099*K+o()*.036,J=s+o()*.05;k([g*(1-K*.119),V-(V-.235)*.113*K,s*.89],[Q,re,J],.0018,w,P),b(Q,re,J,.008,.007,.008,I,P);for(let fe=0;fe<5;fe++)b(Q+.012*Math.sin(fe*1.257),re+.012*Math.cos(fe*1.257),J,.011,.014,.006,me,P).rotation.z=-fe*1.257}}B(P),B(X);let H=M(64,64,g=>{let V=g.createRadialGradient(32,32,1,32,32,32);V.addColorStop(0,"white"),V.addColorStop(1,"#ffffff00"),g.fillStyle=V,g.fillRect(0,0,64,64)});for(let[g]of N)g.material.map=H;let te=Ia(e,Y);return(g,V,s)=>{te(g,V);for(let[T,K]of N){let Q=(g*.47+K+4)%1;T.position.set(.011*Math.sin(Q*7+g*.97)+Q*.016*Math.cos(g),.063+.193*Q,.011*Math.cos(Q*11+g)),T.scale.set(.026+.048*Q,.071+Q*.037,1),T.material.opacity=.031*Math.sin(Q*j)*(1-.5*V.sleep)}}}async function Ea(e,t,f,o){let M=await ba(e,t,f,o),{maps:p,rand:r,paint:a,mat:n,add:d,box:v,mesh:b,cyl:k,ring:A,ball:G,rod:D,thread:B,turned:W,smudge:I,combine:ee,ivory:ie,brass:ae,black:$,porcelain:de,ceiling:le}=M,w=Math.PI;function m(l,he,ye){return{...Ne(p,l,he,ye),aoMap:p[l+"_r"],aoMapIntensity:.91}}let L=n(9594967,m("frame",.66,1)),S=n(13014648,m("trim",.62,1)),F=n(13014648,Ne(p,"hinoki",.32,.596)),j=n(14927016,Ne(p,"kuri",.37,.538)),y=n(9594967,Ne(p,"sugi",.42,.594)),U=n(11701106,Ne(p,"sugi",.21,.797)),_=n(14734792,Ne(p,"sugi",.348,.35)),h=n(14337713,m("tsuchi",.84,1)),x=n(16775923,{...Ne(p,"washi",.31,1),emissive:1979464,emissiveMap:p.washi}),q=n(9616343,{transparent:!0,opacity:.085,depthWrite:!1,roughness:.16,side:We}),i=(l,he,ye,Me)=>d(new Lt,l,he,ye,Me),u=(l,he,ye,Me,Se,Re,Ee=F,kt,oo=0)=>St(v(l,he,ye,Me,Se,Re,Ee,oo,kt),Me,Se,Re,Ee===F||Ee===S?1.33:Ee===j?1.13:Ee===U?2.54:1.87,Ee===F||Ee===S?.327:.52,Se>Me&&Se>Re,r(),r()),c=new Map;function z(l,he,ye,Me,Se){let Re=i(he,ye,Me,Se);return c.set(Re,l),Re}for(let l=0;l<8448;l++)r();let N=n(16776436,{...Ne(p,"tatami",.82,1),aoMap:p.tatami_r,aoMapIntensity:.91}),C=a(128,512,(l,he,ye)=>{l.fillStyle="#242e31",l.fillRect(0,0,he,ye);for(let Me=0;Me<=128;Me+=64)for(let Se=0;Se<=512;Se+=64){l.strokeStyle="#626555",l.lineWidth=2;for(let Re of[24,30])l.beginPath(),l.moveTo(Me,Se-Re),l.lineTo(Me+Re,Se),l.lineTo(Me,Se+Re),l.lineTo(Me-Re,Se),l.closePath(),l.stroke()}l.fillStyle="#867557";for(let Me of[3,123])l.fillRect(Me,0,2,512)}),Y=n(15131097,{...Ne(p,"orinuno",.25,1),map:C});for(let l=0;l<5;l++)for(let[he,ye]of l%2?[[-1.65,.94],[-.235,1.89],[1.655,1.89]]:[[-1.175,1.89],[.715,1.89],[2.13,.94]]){let Me=.528+l*.95;St(v(he,-.034,Me,ye-.003,.066,.949,N,.005),ye,.066,.95,.31,.24,!1,r(),r());for(let Se of[-1,1])St(v(he,3e-4,Me+.451*Se,ye-.002,.004,.046,Y,.001),ye,.004,.046,.16,.046)}v(.25,-.091,2.4,4.92,.074,4.99,$),u(.24,-.11,-.54,5.75,.081,1.095,y);for(let l=0;l<7;l++)u(.24,-.035,-.106-l*.151,5.75,.066,.147,_,t,.0015);for(let l of[.052,.025,-.008,-.032])u(.23,.003,l,4.74,.01,.024,F);function X(l,he,ye,Me,Se,Re){return St(v(l,he,ye,Me,Se,Re,h),Me,Se,Re,1.69,1.57,!1,.18,.091)}X(-2.145,1.31,3.39,.107,2.71,3.02),X(2.65,1.31,2.43,.107,2.71,4.98),X(-2.5,1.31,.91,.107,2.71,2.06);for(let l of[0,1.881])X(-2.29,1.31,l,.44,2.71,.077);u(-2.24,.058,.909,.495,.118,1.87,y),u(-2.24,2.22,.909,.5,.118,1.89,y),X(-2.24,2.49,.909,.48,.44,1.89),X(.25,1.3,4.83,4.86,2.72,.1),X(.25,2.485,0,4.87,.57,.091);for(let l=0;l<18;l++)u(.25,2.684,-.19+l*.29,4.91,.068,.288,U);for(let l=0;l<9;l++)u(-2.075+l*.583,2.61,2.43,.047,.097,4.9,y);for(let l of[0,2.421,4.731]){u(.25,2.55,l,4.94,.127,.13,y);for(let he of[-2.06,2.56])u(he,1.31,l,.118,2.68,.125,y)}for(let l of[-2.067,2.57]){for(let he of[.052,2.24,2.55])u(l,he,2.4,.109,.103,4.82,y);for(let he of[1.872,3.682])u(l,1.31,he,.092,2.66,.102,y)}for(let l of[2.228,2.576])u(.28,l,.038,4.9,.114,.137,y);for(let l of[-2.04,-.79,.415,1.633,2.61])u(l,2.443,0,.066,.343,.142,y);for(let l=0;l<18;l++)u(-3.3+l*.424,2.375,-.56,.055,.107,1.26,y);u(0,2.457,-.59,7.8,.062,1.28,F),u(0,2.403,-.98,7.9,.068,.089,y);for(let l of[-2.55,2.98])u(l,1.16,-1.01,.14,2.32,.14,F);for(let[l,he]of[[-2.09,-.76],[1.6,2.65]]){let ye=(l+he)/2,Me=he-l;u(ye,.212,0,Me,.424,.044,S),St(v(ye,1.833,-.016,Me,.713,.008,x),Me,.713,.008,.48,.57).castShadow=!1,v(ye,.953,-.017,Me,1.049,.005,q).castShadow=!1;for(let Se=0;Se<4;Se++){let Re=Se===0||Se===3,Ee=Re?.06:.023;u(l+.03+(Me-.06)*Se/3,1.1,.009,Ee,2.2,Re?.082:.054,L)}for(let Se=0;Se<6;Se++)u(ye,.425+.349*Se,.017,Me,Se===0?.049:.025,.049,L);u(ye,.042,.01,Me,.063,.071,L)}let R=z("blind",-.34,2.16,-.065),P=n(12164985,Ne(p,"hinoki",.3,.76));for(let l=0;l<61;l++)u(0,-.011-l*.009,0,.715,.0079,.007,P,R);for(let l=0;l<8;l++)v(l*.095-.332,-.279,.004,.004,.545,.015,$,0,R);let me=z("blind",-.34,1.59,-.068);k(0,0,0,.033,.033,.732,F,me).rotation.z=w/2;for(let l of[-.33,-.105,.105,.33])A(l,0,0,.033,.003,$,me).rotation.z=w/2;B([[-.291,0,.033],[-.299,-.131,.041],[-.28,-.158,.048],[-.264,-.115,.044],[-.26,0,.033]],.002,ae,me);let H=z("bell",1.334,2.207,-.27),te=n(12381439,{transparent:!0,opacity:.31,side:We,roughness:.13,emissive:2249080}),g=n(13697023,{emissive:4684697,roughness:.19});D([0,0,0],[0,-.356,0],.0018,ie,H),W([[.045,-.264],[.067,-.237],[.071,-.208],[.063,-.175],[.049,-.156],[.027,-.143],[0,-.139]],te,0,0,0,H),A(0,-.263,0,.046,.0026,g,H),A(0,-.148,0,.024,.002,g,H),G(0,-.249,0,.014,.026,.014,ae,H);for(let l=0;l<5;l++){let he=l*1.257;for(let ye=0;ye<5;ye++)G(.07*Math.cos(he)+.008*Math.sin(ye*1.257),-.214+.008*Math.cos(ye*1.257),.07*Math.sin(he),.004,.005,.004,ie,H)}let V=a(128,512,(l,he,ye)=>{l.drawImage(p.washi.image,0,0,he,ye),l.fillStyle="#32586a";for(let Me=0;Me<4;Me++)l.font="46px serif",l.fillText("\u98A8\u9234\u306E\u97F3"[Me],41,116+Me*66);l.fillStyle="#af4036",l.fillRect(81,428,23,23),l.fillStyle="#eee4c6",l.fillRect(87,432,9,13)});v(0,-.446,0,.061,.209,.002,n(15138815,{map:V,emissiveMap:V,emissive:3625828}),0,H);let s=z("lamp",-1.32,0,.42),T=a(384,512,(l,he,ye)=>{let Me=l.createRadialGradient(195,312,0,195,312,353);for(let[Se,Re]of[[0,"#fffada"],[.46,"#ffcb71"],[1,"#ba5322"]])Me.addColorStop(Se,Re);l.fillStyle=Me,l.fillRect(0,0,he,ye),l.globalCompositeOperation="multiply",l.drawImage(p.washi.image,0,0,he,ye),l.globalCompositeOperation="source-over",l.globalAlpha=.045;for(let Se=0;Se<21e3;Se++)l.fillStyle=Se%2?"#ffffff":"#443424",l.fillRect(r()*he,r()*ye,r()*3,.8)}),K=n(16773326,{...Ne(p,"washi",.29,1),emissiveMap:T,emissive:16770753});v(0,.325,0,.251,.421,.251,K,.004,s).castShadow=!1;for(let l of[-.132,.132])for(let he of[-.132,.132])u(l,.282,he,.017,.564,.017,y,s,.002);for(let l of[.112,.218,.323,.428,.538])for(let he of[-1,1]){let ye=l<.15||l>.5?.016:.004;v(.129*he,l,0,.008,ye,.26,F,0,s),v(0,l,.129*he,.26,ye,.008,F,0,s)}for(let l of[-1,1])v(.128*l,.326,0,.005,.417,.005,F,0,s),v(0,.326,.128*l,.005,.417,.005,F,0,s);B([[-.082,.54,0],[-.082,.616,0],[0,.62,0],[.082,.616,0],[.082,.54,0]],.007,y,s),I(t,-1.32,.004,.42,.49,.48);let Q=z("tv",2.129,.603,.646);Q.rotation.y=-.698,Q.scale.setScalar(.689),v(0,0,0,.944,.615,.499,j,.036,Q),v(-.061,0,.235,.714,.517,.099,$,.049,Q);for(let l of[.103,.207])k(.365,l,.259,.042,.046,.026,$,Q).rotation.x=w/2,v(.365,l,.276,.01,.054,.005,ae,.002,Q).rotation.z=l*11;for(let l=0;l<13;l++)v(.364,-.212+l*.018,.251,.123,.006,.009,$,0,Q);for(let l of[-1,1])v(l*.34,-.324,0,.06,.036,.34,$,0,Q);for(let l of[-.377,-.849])v(0,l,0,1.076,.05,.67,y,.005,Q);for(let l of[-1,1])v(.503*l,-.6,0,.047,.45,.61,y,.005,Q),v(.244*l,-.613,.26,.465,.408,.023,h,0,Q),G(.09*l,-.566,.284,.029,.029,.01,$,Q);ee(Q);let re=ya(Q);s.traverse(l=>{l.castShadow=!1});for(let l of Q.children)l.castShadow=!1;let J=z("gardenLamp",-.392,.023,-3.22),fe=n(16776179,m("andesite",.89,1)),Ce=n(14911038,{emissive:16760691,emissiveIntensity:1.04});W([[0,-.08],[.215,-.06],[.218,.059],[.187,.09],[.084,.119],[.089,.173],[.12,.195],[.084,.29],[.171,.322],[.21,.347],[.206,.39],[.145,.408],[0,.409]],fe,0,0,0,J,12);for(let l=0;l<6;l++)u(.14*Math.sin(l*w/3+.5),.51,.14*Math.cos(l*w/3+.5),.036,.233,.036,fe,J);k(0,.499,0,.073,.065,.158,Ce,J),W([[0,.608],[.19,.608],[.221,.643],[.295,.642],[.255,.675],[.18,.695],[.087,.767],[.066,.822],[0,.824]],fe,0,0,0,J,8),G(0,.88,0,.067,.078,.067,fe,J);let we=Fa(p);t.add(we.group),c.set(we.water,"water"),c.set(we.flowers,"flowers");let De=await ka(p);De.group.position.set(1.04,.001,-.468),De.group.scale.setScalar(1.164),t.add(De.group),c.set(De.group,"cat"),I(t,1.045,.002,-.54,.833,.591,.99),I(t,1.018,.003,-.52,.653,.395,.99),I(t,1.4,.001,-.42,.51,.237,.81,-.32);let _e=ma(a);for(let l of[F,j,y,L,S])_e(l,"wood");_e(_,"floor"),_e(ae,"metal"),_e(N,"cloth"),_e(Y,"cloth");let Ae=Na({...M,wear:_e,part:i,plank:u,wood:F,cedar:y,walnut:j,washi:x,wall:h,target:z});for(let l of[s,R,me,H,J,t])ee(l);let Be=d(new ia(9943807,9599337,.183),0,1,0),ke=(l,he,ye,Me,Se,Re)=>d(new fo(l,he,ye,2),Me,Se,Re),je=ke(16756565,1.5,4.07,-1.32,.314,.42),Ge=ke(16760713,.81,1.58,1.563,1.27,2.78),Ye=ke(16766619,.249,1.28,-.864,1.18,3.914),it=d(new Po(10671103,.192),-.51,1.76,-1.62);ke(15129037,.352,1.61,.388,1.04,2.17),ke(16761491,.163,1.87,-1.61,1.23,1.35);let ot=ke(16757864,.17,1.45,-.392,.51,-3.22),Ct=ke(9819887,1.23,4.3,.57,1.49,-.253),E=ke(12446463,.86,1.91,.85,1.12,-1.06),O=ke(10477567,.45,2.3,.73,.94,.62),ne=ke(10930167,.432,2.74,2.23,1.44,-.68),Z=ke(16764557,.34,2.4,-1.11,1.12,.92),oe=ke(16758117,.45,3.55,-.39,1.08,1.96),ze=ke(16764066,1.32,3.8,-1.25,1.55,3.82),Pe=d(new Po(8509166,2.27),-.63,3.99,-7.01);t.add(Pe.target);function Te(l,he,ye,Me,Se){l.castShadow=!0;let Re=l.shadow;Re.mapSize.set(he,he),Re.radius=ye,Re.bias=-36e-5,Re.normalBias=Se,Re.camera.near=.026,Re.camera.far=Me,Re.camera.updateProjectionMatrix()}Object.assign(Pe.shadow.camera,{left:-3.7,right:3.7,top:3.6,bottom:-3.6}),Te(Pe,1536,6,16,.008),Te(je,512,3,4.3,.003),e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let be=[];t.traverse(l=>{l.isMesh&&(!l.material.transparent||l.material===te)&&(!we.group.getObjectById(l.id)||c.has(l))&&be.push(l)});let ge=new la,ce=Pa(e,t,f,r),se=new Ze(1,1);xn(t,p,se,new Ie(-1.32,.314,.42),new Ie(.48,1.1,-.38));let pe=0,ue=1,Ve=0,Le=0,Fe=0,qe=0;return{pick(l,he,ye=!1){ge.setFromCamera(new Ze(l*2-1,1-he*2),f);let Se=ge.intersectObjects(be,!1)[0],Re=2*Math.tan(f.fov*w/360)/Math.max(1,e.domElement.clientHeight);for(let Ee of[H,me]){let kt=Ee.localToWorld(new Ie(0,Ee===H?-.225:0,0)),oo=ge.ray.origin.distanceTo(kt);if(Se&&Se.distance<oo-.19)continue;let fn=Math.min(.187,(ye?19:7)*Re*oo),pn=Ee.localToWorld(new Ie(Ee===H?0:-.34,Ee===H?-.17:0,0)),un=Ee.localToWorld(new Ie(Ee===H?0:.34,Ee===H?-.542:0,0));if(ge.ray.distanceSqToSegment(pn,un)<Math.pow(.046+fn,2))return{key:c.get(Ee),point:kt}}if(ye){let Ee=Re,kt=De.touch(ge.ray,Ee,Se?.distance??1/0);if(kt)return{key:"cat",point:kt}}if(!(!Se||Se.object===we.water&&!we.submerged(Se.point))){for(let Ee=Se.object;Ee;Ee=Ee.parent)if(c.has(Ee))return{key:c.get(Ee),point:Se.point}}},pet(){pe=1},splash(l){we.splash(l)},strike(){Fe=1},draw(l,he){let ye=he.still;ye||(Ve+=l);let Me=Re=>1-Math.exp(-l*Re);ue+=(+he.lamp-ue)*Me(3.1),se.set(ue,1-.44*qe),Le+=(+he.blind-Le)*Me(3),qe+=(he.rain/3-qe)*Me(1.52),R.scale.y=1-.916*Le,me.position.y=2.16-.567*R.scale.y;let Se=.5+.5*Math.sin(.43*Ve-.37+.38*Math.sin(.71*Ve));H.rotation.z=.038+.155*Se*Se+(.036+.072*Se)*Math.sin(Ve*1.52+.4*Math.sin(.52*Ve))+.36*Fe*Math.sin(5*w*(1-Fe)),H.rotation.y=(.17+.27*Se)*Math.sin(Ve*1.21-.56)+Fe*.8,Fe=Math.max(0,Fe-l*.42),M.illumination.set(ue,1-.46*qe),Ge.intensity=.27+ue*.72,Ye.intensity=.061+ue*.27,oe.intensity=ue*.34,je.intensity=ue*1.13,K.emissiveIntensity=ue*1.82,Z.intensity=ue*.178,ze.intensity=.33+ue*.96,Pe.intensity=1.42*(1-.46*qe),Ct.intensity=1.38*(1-.35*qe),ot.intensity=.335+.009*Math.sin(Ve*3),re(Ve,l,he.tv,ye,ue),we.update(Ve,l,qe,ye,he.plants,ue),De.update(Ve,l,pe,he.sleep,ye,ue),Ae(Ve,he,ue),pe=Math.max(0,pe-l*.25),we.pond.reflect(e,t,f,we.group,J,he.savePower),ce(Ve,ue,qe,pe,he.fx,!1)}}}function xn(e,t,f,o,M){let p={brass:[.39,.94,.62],enamel:[.27,.91,0],celadon:[.34,.97,0],bakelite:[.24,.99,0],washi:[.39,1,0]},r=new Set;e.traverse(a=>{if(!(!a.isMesh||!a.geometry.attributes.uv))for(let n of Array.isArray(a.material)?a.material:[a.material]){if(!n?.isMeshStandardMaterial||r.has(n)||n.transparent)continue;let d=n.map?.name;if(n.normalMap?.name&&n.normalMap.name!==d+"_n"||!Object.hasOwn(p,d)||t[d]!==n.map)continue;r.add(n);let[v,b,k]=p[d];n.normalMap=t[d+"_n"],n.normalScale.set(v,v),n.roughnessMap=t[d+"_r"],n.roughness=b,n.aoMap=n.roughnessMap,n.aoMapIntensity=.56,n.metalness=k,n.bumpMap=null;let A=n.onBeforeCompile,G=n.customProgramCacheKey();n.customProgramCacheKey=()=>G+"-local-reflection-"+d,n.onBeforeCompile=function(D,B){A.call(this,D,B),D.uniforms.nightLevel={value:f},D.uniforms.roomBulb={value:o},D.uniforms.skyPanel={value:M};let W=D.fragmentShader;n.normalMap.wrapS===At&&(W=W.replace("#include <normal_fragment_maps>",po.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale*(1.-2.*mod(floor(vNormalMapUv),2.));"))),D.fragmentShader=`uniform vec2 nightLevel;uniform vec3 roomBulb,skyPanel;
`+W.replace("#include <opaque_fragment>",`
    {
     float pore=texelRoughness.b-.5;
     outgoingLight*=1.+pore*.115;
     ${d==="washi"?`
     outgoingLight*=.95+.12*texelRoughness.b;
     `:`
     vec3 V=normalize(vViewPosition);
     vec3 viewR=inverseTransformDirection(reflect(-V,normal),viewMatrix);
     vec3 P=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
     vec3 W=skyPanel-P, A=roomBulb-P;
     float d2=max(dot(A,A),.03);
     float blur=max(.01,roughnessFactor*roughnessFactor);
     float mDot=clamp(dot(V,normal),0.,1.);
     vec3 f0=mix(vec3(.045),diffuseColor.rgb,metalnessFactor);
     vec3 fres=f0+(1.-f0)*pow(1.-mDot,5.);
     float lambert=max(0.,dot(viewR,A*inversesqrt(d2)));
     float glint=exp2((lambert-1.)*3.1/(.045/d2+blur))*.88/(.48+d2);
     float facing=clamp(dot(viewR,normalize(W)),0.,1.);
     float skyLobe=exp2((facing-1.)*2.35/(blur+.28));
     outgoingLight+=fres*(1.-.78*roughnessFactor)*(glint*vec3(2.2,1.12,.47)*nightLevel.x+skyLobe*vec3(.123,.245,.37)*nightLevel.y);
     `}
    }
    #include <opaque_fragment>`)}}})}function Wa(e,t,f){let o,M,p,r,a,n=0,d=0,v,b=!1,k,A=new Map,G=new Map,D=new Map;function B(m,L=0){let S=o.createGain();return S.gain.value=L,S.connect(m),S}function W(m,L,S=.14){let F=o.currentTime,j=m.gain;if(j.cancelAndHoldAtTime)j.cancelAndHoldAtTime(F);else{let y=j.value;j.cancelScheduledValues(F),j.setValueAtTime(y,F)}j.linearRampToValueAtTime(L,F+S)}function I(m,L){if(n=m,d=L,!M)return;let S=M.gain,F=o.currentTime,j=(m-Date.now())/1e3;if(S.cancelAndHoldAtTime)S.cancelAndHoldAtTime(F);else{let _=S.value;S.cancelScheduledValues(F),S.setValueAtTime(_,F)}if(!m){S.linearRampToValueAtTime(1,F+1.6);return}if(j<=0){S.setValueAtTime(0,F);return}let y=Math.min(1.25,j*.05),U=Math.max(0,j-L/1e3);S.linearRampToValueAtTime(Math.min(1,(j-y)*1e3/L),F+y),U>y&&S.setValueAtTime(1,F+U),S.linearRampToValueAtTime(0,F+j)}function ee(){if(!o){o=new AudioContext({latencyHint:"playback",sampleRate:32e3});let m=o.createDynamicsCompressor();m.threshold.value=-12,m.knee.value=6,m.ratio.value=5,m.attack.value=.012,m.release.value=.64,m.connect(o.destination),M=B(m,1),p=B(M),r=B(M);let L=o.createBiquadFilter();L.type="lowpass",L.frequency.value=2650,L.Q.value=-.1,L.connect(p),a=B(L);let S=o.createBuffer(1,o.sampleRate*3,o.sampleRate),F=S.getChannelData(0);for(let y=0;y<F.length;y++)F[y]=Math.random()-.5;let j=o.createBufferSource();j.buffer=S,j.loop=!0,j.connect(a),j.start(),I(n,d)}o.state!=="running"&&o.resume().catch(()=>f("device"))}async function ie(m,L,S){let F=m==="purr"?.65:1.75,j=A.get(m);if(j&&L){j.level=L,j.gain&&W(j.gain,L,.75);return}if(!L){if(!j)return;if(A.delete(m),j.node){let U=o.currentTime;D.set(m,(U-j.began)%j.node.buffer.duration),W(j.gain,0,F),j.node.stop(U+F+.01),j.node.onended=()=>{j.node.disconnect(),j.gain.disconnect()}}return}let y={level:L};A.set(m,y);try{if(!G.has(m)){let x=fetch(e("room/"+m+".mp3")).then(q=>q.arrayBuffer()).then(q=>o.decodeAudioData(q));G.set(m,x)}let U=await G.get(m);if(m!=="music"&&!U.faded){let x=Math.floor(U.sampleRate*.012);for(let q=0;q<U.numberOfChannels;q++){let i=U.getChannelData(q);for(let u=0;u<x;u++){let c=.5-.5*Math.cos(Math.PI*u/x);i[u]*=c,i[i.length-u-1]*=c}}U.faded=!0}if(A.get(m)!==y)return;let _=o.createBufferSource();_.buffer=U,_.loop=!0,y.gain=B(S),_.connect(y.gain),y.node=_;let h=D.get(m)||0;y.began=o.currentTime-h,_.start(0,h),W(y.gain,y.level,F)}catch{G.delete(m),A.get(m)===y&&(A.delete(m),f(m))}}function ae(){o&&(W(p,t.sound?t.ambience*.007:0,.32),W(r,t.music?t.volume*.0075:0,.55))}function $(){if(o){ae(),clearTimeout(k),!t.sound&&!t.music&&(k=setTimeout(()=>{!t.sound&&!t.music&&o.state==="running"&&o.suspend().catch(()=>{})},2150)),ie("music",t.music?1:0,r),ie("night1",t.sound?t.rain?.13:.32:0,p),ie("purr",t.sound&&b?.96:0,p);for(let m=1;m<=3;m++)ie("rain"+m,t.sound&&m===t.rain?[0,.86,1.51,1.22][m]:0,p);W(a,t.sound&&t.tv?.013:0,.42)}}function de(m,L,S,F){if(!o||!t.sound)return;let j=B(p),y=o.createOscillator(),U=o.currentTime;y.frequency.setValueAtTime(m,U),y.frequency.exponentialRampToValueAtTime(L,U+S),j.gain.setValueAtTime(1e-5,U),j.gain.linearRampToValueAtTime(F,U+.011),j.gain.exponentialRampToValueAtTime(1e-5,U+S),y.connect(j),y.start(),y.stop(U+S+.01),y.onended=()=>{j.disconnect(),y.disconnect()}}let le=-10;async function w(){if(!(!t.sound||o.currentTime-le<.83)){le=o.currentTime;try{G.has("chime")||G.set("chime",fetch(e("room/chime.mp3")).then(F=>F.arrayBuffer()).then(F=>o.decodeAudioData(F)));let m=await G.get("chime");if(!t.sound)return;let L=o.createBufferSource(),S=B(p,.24);L.buffer=m,L.connect(S),L.onended=()=>{L.disconnect(),S.disconnect()},L.start()}catch{G.delete("chime"),de(1216,1215,.76,.024)}}}return{init:ee,sync:$,levels:ae,schedule:I,chime:w,pet(){t.sound&&(b||(b=!0,$()),clearTimeout(v),v=setTimeout(()=>{b=!1,$()},4300))},plop(){de(309,805,.28,.046),de(215,370,.25,.034)},click(){de(845,477,.038,.019),de(285,115,.084,.043)},finish(){clearTimeout(v),b=!1,n=0,d=0,o&&(M.gain.cancelScheduledValues(o.currentTime),M.gain.setValueAtTime(0,o.currentTime),$(),D.clear())},wake(){I(n,d)}}}var ve=e=>document.querySelector(e),rt=e=>Array.from(document.querySelectorAll(e)),yo=window.localAsset||(e=>e),ft=ve("#world"),wo=$e.clamp,vt=parent!==window&&new URLSearchParams(location.search).get("preview")==="1",_t=0,Vo=0,Ya=vt?0:performance.now()+6200,Co=!1;function Ha(){Ya=performance.now()+6200}if(vt)addEventListener("message",e=>{e.origin!==location.origin||e.source!==parent||(e.data==="tn:pause"&&(Co=!0,ko()),e.data==="tn:resume"&&(Co=!1,Qe()))});else for(let e of["pointermove","pointerdown","wheel","keydown"])addEventListener(e,Ha,{passive:!0,capture:!0});var Ot=matchMedia("(pointer:coarse)"),qt=matchMedia("(prefers-reduced-motion: reduce)"),Ft={};try{Ft=JSON.parse(localStorage.getItem("engawaIro01"))||{}}catch{}var xe={brightness:92,ambience:39,volume:44,still:qt.matches,savePower:!1,keepPanel:!1,fx:1},$a=Object.keys(xe);for(let e of $a)typeof Ft[e]==typeof xe[e]&&(e==="fx"&&![0,.57,1].includes(Ft[e])||(xe[e]=typeof Ft[e]=="number"?wo(Ft[e],e==="brightness"?10:0,100):Ft[e]));Object.assign(xe,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function _o(){try{localStorage.setItem("engawaIro01",JSON.stringify(Object.fromEntries($a.map(e=>[e,xe[e]]))))}catch{}}function Xt(e,t){e.querySelector("svg")||e.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),e.querySelector("use").setAttribute("href","#i-"+t)}rt("[data-i]").forEach(e=>Xt(e,e.dataset.i));var bt=document.body,Qt=document.createElement("div");Qt.id="dimmer";bt.appendChild(Qt);Ot.matches&&(ve("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043A\u043E\u0442\u0430, \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\u0430 \u0438\u043B\u0438 \u043F\u0440\u0443\u0434\u0430. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0448\u0442\u043E\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C \u0438\u043B\u0438 \u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0435\u0451.");var Ua,et=!1,go=!1,Ga,Do=!1,Fo=!1,tt=null,yt=new Set,vo=-50,dt=()=>ve("dialog[open]");function zt(e,t=2500){clearTimeout(Ga);let f=ve("#notice");f.textContent=e,f.style.opacity=1,Ga=setTimeout(()=>{f.style.opacity=0},t)}function wt(e=6800){clearTimeout(Ua),bt.classList.remove("idle"),!xe.keepPanel&&(Ua=setTimeout(()=>{!dt()&&!tt&&!ve("button:focus-visible")&&!et&&(bt.classList.add("idle"),ve("#tip").hidden=!0)},e))}function Mo(e){if(e==="gallery")for(let t of document.querySelectorAll(".views img[data-src]"))t.src=t.dataset.src,delete t.dataset.src;et||dt()||(tt=null,yt.clear(),ve("#tip").hidden=!0,ve("#"+e).showModal(),wt())}rt("dialog").forEach(e=>{e.addEventListener("click",t=>{(t.target===e||t.target.closest("[data-close]"))&&e.close()}),e.addEventListener("close",()=>{wt(),e.id==="air"&&clearInterval(en)})});ve("#adjust").onclick=()=>Mo("mix");ve("#views").onclick=()=>Mo("gallery");ve("#full").hidden=!document.fullscreenEnabled;ve("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{zt("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let e=!!document.fullscreenElement;Xt(ve("#full"),e?"small":"full"),ve("#full").ariaLabel=e?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});var at=Wa(yo,xe,e=>{(e==="music"||e==="device")&&(xe.music=!1),e!=="music"&&(xe.sound=!1),To(),at.sync(),zt("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),Za=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function To(){for(let e of["lamp","tv","rain","sound","music"])ve("#"+e).setAttribute("aria-pressed",!!xe[e]);ve("#rain").dataset.level=xe.rain,ve("#rain").ariaLabel=Za[xe.rain],Xt(ve("#sound"),xe.sound?"audio":"quiet");for(let e of rt("[data-bus]")){let t=e.dataset.bus;Xt(e,t==="music"?xe.music?"stop":"play":xe.sound?"audio":"quiet"),e.setAttribute("aria-pressed",xe[t])}ve("#sound").ariaLabel=xe.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",ve("#record").textContent=xe.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",Xt(ve(".disc"),xe.music?"stop":"play"),ve("#music").ariaLabel="\u041B\u0443\u043D\u043D\u0430\u044F \u0442\u0440\u043E\u043F\u0430 \xB7 "+(xe.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function jo(e){if(!et){if(e==="rain"?(xe.rain=(xe.rain+1)%4,zt(Za[xe.rain])):xe[e]=!xe[e],e==="music"||e==="sound"){if(xe[e])try{at.init()}catch{xe[e]=!1,zt("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}e==="sound"&&zt(xe.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(e==="lamp"||e==="tv")&&at.click(),To(),at.sync(),Qe()}}for(let e of["lamp","tv","sound","rain","music"])ve("#"+e).onclick=()=>jo(e);rt("[data-bus]").forEach(e=>e.onclick=()=>jo(e.dataset.bus));To();function eo(){ve("#shade").style.opacity=1-xe.brightness/100,bt.style.setProperty("--ui-bright",Math.min(1,.54+xe.brightness/174)),bt.classList.toggle("still",xe.still),ve("#keepPanel").checked=xe.keepPanel,ve("#still").checked=xe.still,ve("#savePower").checked=xe.savePower;for(let e of rt("[data-fx]"))e.setAttribute("aria-pressed",Number(e.dataset.fx)===xe.fx)}for(let e of rt(".levels input")){e.value=xe[e.id];let t=e.nextElementSibling;t.value=e.value+"%",e.oninput=()=>{xe[e.id]=+e.value,t.value=e.value+"%",eo(),at.levels(),_o()}}for(let e of rt("[data-fx]"))e.onclick=()=>{xe.fx=Number(e.dataset.fx),eo(),_o(),Qe()};for(let e of["still","savePower","keepPanel"])ve("#"+e).onchange=t=>{xe[e]=t.target.checked,eo(),_o(),wt(),e==="savePower"&&Io(),Qe()};qt.addEventListener("change",()=>{xe.still=qt.matches,eo(),Qe()});eo();var xt=0,Zt=0,Ja=0,Qa=0,en=0;function tn(){dt()?.close(),et=!0,yt.clear(),tt=null,ve("#tip").hidden=!0,ve("#wake").hidden=!1,ve("#wake").focus({preventScroll:!0}),ve("#stage").inert=!0,rt(".chrome").forEach(e=>e.inert=!0),ko()}function on(){et&&(et=!1,ve("#wake").hidden=!0,ve("#stage").inert=!1,rt(".chrome").forEach(e=>e.inert=!1),go&&(go=!1,at.wake(),xe.sleep=0,Qt.style.opacity=0),wt(),Qe())}ve("#dark").onclick=tn;ve("#wake").onclick=on;function It(){let e=xt-Date.now(),t=xt>0;if(t&&e<=0){an();return}let f=Math.max(0,Math.ceil(e/1e3)),o=Math.floor(f/60)+":"+String(f%60).padStart(2,"0");ve("#timer span").textContent=t?o:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ve("#timer").ariaLabel=t?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+o:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ve("#timer").classList.toggle("selected",t),ve("#timeinfo").textContent=t?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+o+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",ve("#cancel").hidden=!t,ve("#choose button").textContent=t?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",xe.sleep=t?wo(1-e/Zt,0,1):0,go||(Qt.style.opacity=xe.sleep),dt()&&(dt().style.opacity=1-xe.sleep*.78)}function qo(){clearTimeout(Ja),clearInterval(Qa),xt=Zt=0;for(let e of rt("dialog"))e.style.opacity=""}function an(){xt&&(qo(),go=!0,xe.music=xe.sound=!1,at.finish(),To(),Qt.style.opacity=1,tn(),It())}function nn(e){qo();let t=Math.round(e*6e4);xt=Date.now()+t,Zt=Math.min(6e4,t*.65),at.schedule(xt,Zt),Ja=setTimeout(an,t),Qa=setInterval(It,500),It(),ve("#timing").close(),zt("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+e+" \u043C\u0438\u043D")}ve("#timer").onclick=()=>{It(),Mo("timing")};for(let e of rt("#minutes button"))e.ariaLabel=e.textContent+" \u043C\u0438\u043D\u0443\u0442",e.onclick=()=>{ve("#amount").value=e.textContent,nn(+e.textContent)};ve("#choose").onsubmit=e=>{e.preventDefault(),nn(+ve("#amount").value)};ve("#cancel").onclick=()=>{qo(),It(),at.schedule(0,0),ve("#timing").close(),zt("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};ve("#breath").onclick=()=>{Mo("air");let e=performance.now(),t="",f=()=>{let o=(performance.now()-e)/1e3%10,M=o<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";M!==t&&(t=M,ve("#phase").textContent=M);let p=o<4?o/4:(10-o)/6;ve("#halo").style.transform="scale("+(xe.still?.82:.61+.37*(.5-.5*Math.cos(p*Math.PI)))+")"};f(),en=setInterval(f,50)};var Yt,nt,Ka,lt,to=0,Ht=0,rn=0,Vt=0,gt=0,So=0,Lo=44,Oa,Nt=1;function bn(e){if(e>=16){let n=Wt[e];return[...n.slice(1,6),Nt<1?e===18?91:e===19?57:79:n[6]]}let[t,f,o,M,p,r,a]=Wt[e];return Nt<1&&([f,o,M,p,r,a]=Ut[e]),[f,o,M,p,r,a]}var zo=!0;xe.plants=!0;function yn(){let e=document.getElementById("tilt3"),t=document.getElementById("still"),f={apply(){},reset(){},active:!1};if(vt||!navigator.maxTouchPoints||!window.isSecureContext)return f;let o=window.DeviceMotionEvent||window.DeviceOrientationEvent;if(!o)return f;let M=e.parentElement,p=document.getElementById("tiltHint");M.parentElement.hidden=!1;let r={ru:["\u041D\u0430\u043A\u043B\u043E\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u0414\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u043F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],uk:["\u041D\u0430\u0445\u0438\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u041F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u0445\u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043A\u0430\u043C\u0435\u0440\u0443.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],en:["Phone tilt","Tilt your phone gently to look around.","Sensor unavailable. Swipe to look around."],es:["Inclinaci\xF3n del m\xF3vil","Inclina el m\xF3vil para mirar alrededor.","Sensor no disponible. Desliza el dedo."],pt:["Inclina\xE7\xE3o do celular","Incline o celular para olhar ao redor.","Sensor indispon\xEDvel. Deslize o dedo."],de:["Handy neigen","Neige das Handy, um dich umzusehen.","Sensor nicht verf\xFCgbar. Wische stattdessen."],fr:["Inclinaison du t\xE9l\xE9phone","Incline le t\xE9l\xE9phone pour regarder autour de toi.","Capteur indisponible. Glisse le doigt."],ja:["\u7AEF\u672B\u306E\u50BE\u304D","\u30B9\u30DE\u30DB\u3092\u3086\u3063\u304F\u308A\u50BE\u3051\u3066\u898B\u56DE\u305B\u307E\u3059\u3002","\u30BB\u30F3\u30B5\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],ko:["\uD734\uB300\uD3F0 \uAE30\uC6B8\uC774\uAE30","\uD734\uB300\uD3F0\uC744 \uCC9C\uCC9C\uD788 \uAE30\uC6B8\uC5EC \uB458\uB7EC\uBCF4\uC138\uC694.","\uC13C\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uC4F8\uC5B4\uBCF4\uC138\uC694."],zh:["\u503E\u659C\u624B\u673A","\u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5373\u53EF\u73AF\u987E\u56DB\u5468\u3002","\u4F20\u611F\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6ED1\u52A8\u5C4F\u5E55\u3002"]},a=new URLSearchParams(location.search).get("lang")||document.documentElement.lang,n=r[a]||r.en;M.querySelector("label").textContent=n[0],p.textContent=n[1];let d=null,v=0,b=0,k=0,A=0,G,D=0,B=0,W,I=!1,ee=Math.PI/180;function ie(){d=null,v=b=0}function ae(le=!1){B++,I=e.checked=!1,clearTimeout(W),ie(),removeEventListener("devicemotion",$),removeEventListener("deviceorientation",$),p.textContent=n[le?2:1],k=A=0}function $(le){if(!I||document.hidden||et||xe.still||xe.sleep)return;let w,m,L;if(le.type==="devicemotion"){let h=le.accelerationIncludingGravity;if(!h||![h.x,h.y,h.z].every(Number.isFinite))return;let x=/Android/i.test(navigator.userAgent)?-1:1;w=h.x*x,m=h.y*x,L=h.z*x}else{if(!Number.isFinite(le.beta)||!Number.isFinite(le.gamma))return;let h=le.beta*ee,x=le.gamma*ee;w=Math.sin(x)*Math.cos(h),m=-Math.sin(h),L=-Math.cos(x)*Math.cos(h)}let S=Math.hypot(w,m,L);if(S<.7||S>13)return;clearTimeout(W);let F=(screen.orientation?.angle??window.orientation??0)*ee,j=(w*Math.cos(F)-m*Math.sin(F))/S,y=(w*Math.sin(F)+m*Math.cos(F))/S,U=performance.now();(!d||G!==F||U-D>1250)&&(d=[j,y,L/S],G=F),D=U;let _=h=>Math.sign(h)*Math.max(0,Math.abs(h)-.019);v=-.25*Math.tanh(2.3*_(j-d[0])),b=.16*Math.tanh(2.5*_((y-d[1])*d[2]-(L/S-d[2])*d[1]))}e.onchange=async()=>{if(!e.checked)return ae();let le=++B;try{if(typeof o.requestPermission=="function"&&await o.requestPermission()!=="granted"){le===B&&ae(!0);return}if(le!==B||xe.still)return;I=!0,ie(),p.textContent=n[1],addEventListener(window.DeviceMotionEvent?"devicemotion":"deviceorientation",$,{passive:!0}),W=setTimeout(()=>{!document.hidden&&!d&&ae(!0)},5e3)}catch{le===B&&ae(!0)}};function de(){e.disabled=xe.still,xe.still&&ae(),M.style.opacity=xe.still?".55":"1"}return de(),t.addEventListener("change",()=>queueMicrotask(de)),qt.addEventListener("change",()=>queueMicrotask(de)),addEventListener("pagehide",()=>ae()),document.addEventListener("visibilitychange",ie),{reset:ie,get active(){return I},apply(le,w){if(!I)return;if(xe.still||xe.sleep){ae();return}if(tt||dt())return;let m=1-Math.exp(-w*5.2);k+=(v-k)*m,A+=(b-A)*m,le.rotation.y+=k,le.rotation.x+=A}}}var Bo=yn();function xo(e){Bo.reset(),_t=0,vt||Ha(),to=e,zo=!0,[Ht,rn,Vt,gt,So,Lo]=bn(e);for(let[t,f]of rt(".views button").entries())f.setAttribute("aria-current",+f.dataset.view===e);lt&&(lt.fov=sn(),lt.updateProjectionMatrix()),Qe()}function sn(){if(Nt<1)return Lo;let e=Math.max(1,Math.min(1.33,1.67/Nt));return $e.radToDeg(2*Math.atan(Math.tan($e.degToRad(Lo/2))*e))}function jt(e){if(nt){if(yt.clear(),tt=null,ve("#tip").hidden=!0,dt()?.close(),clearTimeout(Oa),xe.still){xo(e),ve("#curtain").style.opacity=0;return}ve("#curtain").style.opacity=1,Oa=setTimeout(()=>{xo(e),requestAnimationFrame(()=>requestAnimationFrame(()=>ve("#curtain").style.opacity=0))},395)}}for(let[e,[t]]of Wt.entries()){let f=document.createElement("button"),o=new Image;o.alt="",o.decoding="async",o.dataset.src=yo("room/v"+e+".jpg"),f.append(o,t),f.title=e>=16?t:t+" \xB7 "+(e<10?(e+1)%10:["P","I","U","Y","K","H"][e-10]),f.dataset.view=e,f.onclick=()=>jt(e),ve(".views").append(f)}var wn=rt(".views button");ve(".views").replaceChildren(...[0,18,19,20,16,17,14,12,1,2,3,4,5,6,7,8,9,10,11,13,15].map(e=>wn[e]));function Io(){if(Nt=innerWidth/innerHeight,!Yt||!lt)return;zo&&xo(to),lt.aspect=Nt,lt.fov=sn(),lt.updateProjectionMatrix();let e=vt?96e4:xe.savePower?89e4:Ot.matches?13e5:31e5,t=Math.min(xe.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(e/(innerWidth*innerHeight)));Yt.setPixelRatio(t),Yt.setSize(innerWidth,innerHeight,!1),Qe()}addEventListener("resize",Io);function cn(e,t){if(to>=16)return;zo=!1;let f=Ht-Math.sin(gt)*e+Math.cos(gt)*t,o=Vt-Math.cos(gt)*e-Math.sin(gt)*t,M=(p,r)=>p>-1.83&&p<2.31&&r>-.88&&r<4.42&&!(r<.35&&(p<-.53||p>1.38))&&!(p>1.66&&r<1.32)&&!(p>1.94&&r>1.93&&r<4.2)&&!(p>-.29&&p<1.38&&r>.99&&r<2.47)&&!(p<-1.08&&r<1.09)&&!(p<-.34&&r>3.75);M(f,Vt)&&(Ht=f),(M(Ht,o)||Vt<=-.88&&o>Vt)&&(Vt=o)}function bo(e){return nt?.pick(e.clientX/innerWidth,e.clientY/innerHeight,e.pointerType==="touch"||e.pointerType==="pen")}var Mn={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A",tea:"\u041A \u0447\u0430\u044E",bell:"\u0422\u0440\u043E\u043D\u0443\u0442\u044C \u0444\u0443\u0440\u0438\u043D",blind:"\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u0430\u044F \u0448\u0442\u043E\u0440\u0430",clock:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",water:"\u041A\u043E\u0441\u043D\u0443\u0442\u044C\u0441\u044F \u0432\u043E\u0434\u044B",tv:"\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",scroll:"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0432\u0438\u0442\u043E\u043A",gardenLamp:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0444\u043E\u043D\u0430\u0440\u044C",flowers:"\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0438\u0438",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435"};function Jt(e){if(!e)return;let t=e.key;if(t==="cat"){nt.pet(),at.pet(),Qe();return}if(t==="water"){nt.splash(e.point),at.plop(),Qe();return}if(t==="bell"){nt.strike(),at.chime(),Qe();return}if(t==="clock"){ve("#timer").click();return}let f={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[t];if(f!=null){jt(to===f?0:f);return}["lamp","tv","music","blind"].includes(t)&&jo(t)}ft.onpointerdown=e=>{if(tt||!nt||e.button!==0||et||e.defaultPrevented)return;ve("#tip").hidden=!0,ft.setPointerCapture(e.pointerId);let t=bo(e);tt={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:gt,pitch:So,hit:t,moved:!1},t?.key==="cat"&&Jt(t)};ft.onpointermove=e=>{let t=tt;if(!t){if(e.pointerType!=="mouse"||e.timeStamp-vo<64)return;vo=e.timeStamp;let M=bo(e)?.key;ft.style.cursor=M?"pointer":"grab";let p=ve("#tip");if(p.hidden=!M,!M)return;p.textContent=Mn[M],p.style.left=Math.min(e.clientX+16,innerWidth-p.offsetWidth-12)+"px",p.style.top=Math.max(9,e.clientY-47)+"px";return}if(e.pointerId!==t.id)return;let f=e.clientX-t.x,o=e.clientY-t.y;if(Math.hypot(f,o)>6&&(t.moved=!0),t.hit?.key==="cat"){e.timeStamp-vo>80&&bo(e)?.key==="cat"&&(vo=e.timeStamp,Jt(t.hit));return}t.moved&&(zo=!1,gt=t.yaw+f*Math.min(.005,2.8/innerHeight),So=wo(t.pitch+o*Math.min(.004,2/innerHeight),-1.27,1.22),Qe())};ft.onpointerleave=()=>{ve("#tip").hidden=!0};ft.onpointercancel=ft.onlostpointercapture=e=>{tt?.id===e.pointerId&&(tt=null)};ft.onpointerup=e=>{let t=tt;e.pointerId===t?.id&&(tt=null,!t.moved&&t.hit&&t.hit.key!=="cat"&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<9&&bo(e)?.key===t.hit.key&&Jt(t.hit))};ft.onwheel=e=>{nt&&!e.ctrlKey&&(cn(wo(-e.deltaY*.0012,-.18,.18),0),Qe())};for(let e of["pointermove","pointerdown","wheel","focusin"])addEventListener(e,t=>{et||(e==="pointerdown"&&bt.classList.contains("idle")&&t.preventDefault(),wt())},{passive:e!=="pointerdown",capture:!0});addEventListener("keydown",e=>{if(et){e.preventDefault(),e.repeat||on();return}if(wt(),e.metaKey||e.altKey||e.ctrlKey||dt()||e.repeat)return;if(e.code==="Escape"){ve("#tip").hidden=!0,bt.classList.add("idle");return}if(e.code==="Space"&&e.target.closest("button"))return;let t={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[e.code];if(t){e.preventDefault();let f=ve("#"+t);f.hidden||f.click();return}if(/^Digit[0-9]$/.test(e.code)){jt((+e.code.slice(-1)+9)%10);return}if(e.code==="KeyK"||e.code==="KeyH"){jt(e.code==="KeyK"?14:15);return}if(e.code==="KeyU"||e.code==="KeyY"){jt(e.code==="KeyU"?12:13);return}if(e.code==="KeyP"||e.code==="KeyI"){jt(e.code==="KeyP"?10:11);return}if(e.code==="KeyG"&&nt){Jt({key:"bell"});return}if(e.code==="KeyC"&&nt){Jt({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&(yt.add(e.code),e.preventDefault(),Qe())});addEventListener("keyup",e=>yt.delete(e.code));addEventListener("blur",()=>{yt.clear(),tt=null});var Rt=(...e)=>Number(e.some(t=>yt.has(t))),ht=0,Kt=0,Ro=0,No=0;function Qe(){Ro=performance.now()+5300,nt&&!et&&!document.hidden&&!ht&&!Fo&&(clearTimeout(No),ht=requestAnimationFrame($t))}function ko(){cancelAnimationFrame(ht),ht=0,Kt=0,clearTimeout(No)}function $t(e){if(ht=0,Co||et||!nt||document.hidden||Fo)return;let t=Kt?(e-Kt)*.001:.05,f=bt.classList.contains("idle")||!!dt();if(Kt&&t<.96/(vt?20:xe.savePower?f?12:18:f?24:Ot.matches?30:48)){ht=requestAnimationFrame($t);return}Kt=e;let o=Rt("KeyW","ArrowUp")-Rt("KeyS","ArrowDown"),M=Rt("KeyD")-Rt("KeyA"),p=Rt("ArrowLeft")-Rt("ArrowRight"),r=Math.min(.09,t);(o||M||p)&&(gt+=p*r*1.14,cn(o*r*1.03,M*r*1.03),Ro=e+1500),lt.position.set(Ht,rn,Vt);let a=!Bo.active&&!xe.still&&!qt.matches&&!xe.sleep&&(vt||!Ot.matches&&!tt&&!dt()&&!yt.size&&e>Ya);_t+=(Number(a)-_t)*(1-Math.exp(-r*(a?.54:1.55))),(xe.still||qt.matches)&&(_t=0),Vo+=r*(vt?.214:.163)*_t;let n=_t*(vt?1.38:1)*(to===0?1:.48);if(lt.rotation.set(So+n*.009*Math.sin(.71*Vo+.35),gt+n*.022*Math.sin(Vo),0,"YXZ"),Bo.apply(lt,r),nt.draw(Math.min(t,.13),xe),Do||(ln(),requestAnimationFrame(()=>requestAnimationFrame(()=>wt(Ot.matches?11800:8400)))),xe.still&&e>Ro&&Do){No=setTimeout(()=>{!et&&!document.hidden&&!ht&&(ht=requestAnimationFrame($t))},Math.min(6e4,60030-Date.now()%6e4));return}ht=requestAnimationFrame($t)}document.addEventListener("visibilitychange",()=>{if(document.hidden){ko(),yt.clear();return}xt&&(It(),xt&&at.schedule(xt,Zt)),et||(wt(),Qe())});function ln(){Do=!0,bt.classList.add("ready"),setTimeout(()=>ve("#load").hidden=!0,875)}function Xa(){Fo=!0,ko(),ft.hidden=!0,ve("#stage").style.backgroundImage='url("'+yo("room/poster.jpg")+'")';for(let e of["views","lamp","tv","rain","looks","still","savePower"]){let t=ve("#"+e);t.matches("input")?t.parentNode.hidden=!0:t.hidden=!0}ve(".caption").hidden=!0,ln(),wt(),zt("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function Tn(){window.roomProgress(15);try{lt=new sa(44,1,.025,80),Ka=new ro,Yt=new fa({canvas:ft,antialias:!0,powerPreference:"default"}),ft.addEventListener("webglcontextlost",e=>{e.preventDefault(),Xa()}),Io(),window.roomProgress(19),nt=await Ea(Yt,Ka,lt,yo),window.roomProgress(89),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),xo(0),$t(performance.now())}catch(e){console.error(e),Xa()}}Tn();
