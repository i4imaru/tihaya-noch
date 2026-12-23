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
import{$ as Vt,A as kt,B as xo,C as ca,E as ut,H as Be,I as la,J as Fe,M as fa,N as ua,P as pt,Q as tt,R as pa,T as ma,U as da,V as ha,W as Gt,X as va,Y as Pt,_ as ga,a as ea,c as ta,d as Ye,da as xa,e as mo,f as oa,fa as ot,g as Wt,ga as ba,h as aa,ha as ya,i as Bt,ia as bo,ja as Lt,ka as Kt,l as na,la as yo,m as ra,ma as wa,n as sa,na as Ma,o as ho,oa as Ta,p as Ut,pa as Ft,q as Ue,qa as Sa,r as Ee,ra as Aa,t as Me,ta as za,u as eo,ua as wo,v as vo,va as ka,w as No,x as go,y as ia,z as ft}from"./shared-IRGWGYLC.js";function mt(e,[o,h,f],[p,y,x],c){return[e,o,h,f,Math.atan2(o-p,f-x),Math.atan2(y-h,Math.hypot(p-o,x-f)),c]}var Rt=[mt("\u0414\u0432\u043E\u0440 \u0441 \u0442\u043E\u043F\u0447\u0430\u043D\u043E\u043C",[.06,1.26,4.29],[-.016,1.021,0],47),mt("\u0427\u0430\u0439 \u0432 \u043F\u0438\u0430\u043B\u0430\u0445",[-.41,.907,2.85],[-1.013,.511,1.72],33),mt("\u0421\u044E\u0437\u0430\u043D\u0435",[-.41,1.18,2.48],[-1.576,.92,.62],50),mt("\u041F\u043E\u0434 \u043B\u043E\u0437\u043E\u0439",[.82,1.33,1.64],[1.16,1.13,-2.33],53),mt("\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0442",[1.08,.67,2.21],[.74,.34,.81],39),mt("\u0410\u0431\u0430\u0436\u0443\u0440",[-.054,1.55,2.57],[-.76,1.73,1.22],37),mt("\u0423 \u0430\u0440\u044B\u043A\u0430",[1.6,.81,.32],[.56,.69,-3.68],48),mt("\u0421\u0438\u043D\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",[1.74,1.23,-1.28],[4.57,1.3,-8.5],36),mt("\u041D\u0430 \u0442\u043E\u043F\u0447\u0430\u043D\u0435",[-1.71,.97,2.47],[.74,1.08,.27],52),mt("\u041B\u0443\u043D\u043D\u0430\u044F \u043D\u043E\u0447\u044C",[.29,1.1,3.04],[1.18,1.53,-1.3],43)],qo=Rt.map(e=>[...e.slice(1,6),Math.min(89,e[6]*1.65)]);qo[0]=[-.15,1.29,4.42,-.082,-.071,83];function Pa(e,o){let{sin:h,cos:f,PI:p}=Math,y=e.maps.lime,x=e.mat(14537403,{roughness:1,map:y,normalMap:e.maps.lime_n,normalScale:new Ee(.65,.65),roughnessMap:e.maps.lime_r,aoMap:e.maps.lime_r,aoMapIntensity:.72});x.customProgramCacheKey=()=>"whitewash-tatami",x.onBeforeCompile=t=>{t.uniforms.phaseLight={value:e.illumination},t.fragmentShader=`uniform vec2 phaseLight;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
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
 #include <opaque_fragment>`)};function c(t,u,k,A,C,j=!1,ee=.34){let H=k-t,J=A-u,Z=Math.hypot(H,J),q=-J/Z,ye=H/Z,pe=new Fe,Y=[],E=[],le=[],O=Math.ceil(Z*19),de=[[0,-.17],[0,.16],[0,.51],[0,.95],[0,1.48],[0,C-.12],[.006,C-.067],[.027,C-.028],[.062,C-.006],[ee*.49,C],[ee-.045,C-.016],[ee,C-.087],[ee,-.17]],P=de.length;for(let Q=0;Q<=O;Q++){let F=Q/O,w=Z*F,R=(.022*h(w*3.1+t)+.009*f(w*8.6+u)+.005*h(21*w)+.052*h(w*1.32+u))*(j?.33:1);for(let I=0;I<P;I++){let[X,T]=de[I];T+=R*Math.min(1,Math.max(0,T-.8)),X+=j?0:.013*h(w*4.4+T*7.4)+.007*f(w*11.9-T*3.2),Y.push(t+H*F-q*X,T,u+J*F-ye*X),E.push(w/2.1,(T+X)/2.1);let s=Q*P+I;Q&&I&&le.push(s-P-1,s-1,s,s-P-1,s,s-P)}}pe.setAttribute("position",new Be(Y,3)),pe.setAttribute("uv",new Be(E,2)),pe.setIndex(le),pe.computeVertexNormals(),e.mesh(pe,x,0,0,0,o)}c(-2.74,-8.34,3.81,-8.34,2.087),c(5.79,-8.34,8.2,-8.34,2.09),c(8.15,-8.37,3.2,-1.84,2.12),c(3.2,-1.85,3.2,3.39,2.15,!0),c(-2.56,1,-2.56,-8.46,2.08),o.userData.lintel||(o.userData.lintel=!0,e.box(4.8,2.039,-8.443,2.14,.161,.365,x,.056,o));for(let t of[3.79,5.81]){let u=e.box(t,1.04,-8.448,.314,2.341,.49,x,.112,o),k=u.geometry.attributes.position;for(let A=0;A<k.count;A++)k.setX(A,k.getX(A)+.016*h(k.getY(A)*3.1+t));u.geometry.computeVertexNormals()}}function Va(e,o=3.2){let{sin:h,cos:f,PI:p}=Math,y=812,x=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296,c=new ft;e.scene.add(c);let t=e.mat(5784362,{roughness:.92}),u=[],k=[],A=[],C=[[0,-.24],[.24,-.54],[.28,-.48],[.54,-.54],[.55,-.41],[.76,-.35],[.66,-.28],[.72,-.15],[.41,-.078],[.72,-.04],[.69,.06],[.91,.23],[.81,.26],[.84,.39],[.68,.37],[.61,.53],[.37,.37],[.29,.34],[.39,.58],[.28,.6],[.26,.78],[.18,.74],[0,1.08]],j=[...C,...C.slice(1,-1).reverse().map(([F,w])=>[-F,w])],ee=-1.75,H=2.9,J=2.143,Z=document.createElement("canvas");Z.width=1536,Z.height=720;let q=Z.getContext("2d");function ye(F,w=0){q.beginPath();for(let[R,I,X]of F){let T=o-R;q.lineTo((X+.78*T-ee)*Z.width/(H-ee),(1-(I-.84*T)/J)*Z.height)}w?(q.lineWidth=w*680,q.stroke()):q.fill()}function pe(F,w){let R=new Vt(F.map(X=>new Me(...X))),I=new bo(R,F.length===3?3:F.length,w,w<.003?3:5,!1);e.mesh(I,t,0,0,0,c).castShadow=!1,ye(F,w)}function Y(F,w,R){let[I,X,T]=F,s=w*(.29+x()*.84),a=(x()-.5)*1.6,n=new go(s,a,.25+x()*.66,"XZY"),d=new Me(I-.045,X-.059,T+w*R*.57),l=new kt([5011757,3432754,2644027,5798451,5799490][Math.floor(x()*5)]),i=u.length/3;function v(m,U){u.push(m.x,m.y,m.z),k.push(l.r*U,l.g*U,l.b*U)}pe([F,[I-.019,X-.017,T+w*R*.37],d.toArray()],.0023),v(d,1.43);let z=[];for(let m=0;m<j.length;m++){let[U,V]=j[m],M=x()*.13-.065,_=.26*Math.abs(U)+.31*V*V+.077*h(9*U+3*V),he=new Me(_,-V,U).multiplyScalar(R*(1+M)).applyEuler(n).add(d);he.x=Math.min(o-.035,he.x),v(he,.8+.21*f(5*Math.atan2(U,V))+.1*x()),z.push(he.toArray()),A.push(i,i+m+1,i+1+(m+1)%j.length)}ye(z)}function E(F,w,R,I,X,T){let s=a=>[o-X-.054*h(5*a+T),2.29-w*a+.028*h(10*a),F+R*a+.079*h(8*a+T)];pe(Array.from({length:18},(a,n)=>s(n/17)),.0068);for(let a=0;a<I;a++){let n=(a+x()*.48)/I,d=a%2?1:-1;if(Y(s(n),d,(.081+.068*x())*(1-.39*n*n)),a%4===2){let[l,i,v]=s(n);pe(Array.from({length:22},(z,m)=>{let U=m/21;return[l+.042*U,i-.09*U+.03*h(U*12),v-d*(.13*Math.min(U*2.35,1)+.022*(1-f(U*12)))]}),.00155)}}}E(1.69,1.56,-.49,13,.29,1.3),E(1.24,1.11,.48,10,.21,2.1),E(1.29,.72,-.69,9,.35,1.9),E(2.4,.95,-.37,8,.23,.7),E(-1.36,.97,.36,9,.29,.45),E(-1.28,.58,.66,7,.21,2.4),E(-.29,.43,.72,8,.24,.8),E(.58,1.31,-.44,12,.31,.12),E(-.07,.86,.27,9,.24,2.4);let le=new Fe;le.setAttribute("position",new Be(u,3)),le.setAttribute("color",new Be(k,3)),le.setIndex(A),le.computeVertexNormals();let O=e.mat(16777215,{vertexColors:!0,side:Ye,roughness:.84,emissive:398857});e.mesh(le,O,0,0,0,c).castShadow=!1,e.combine(c);let de=e.paint(1536,720,(F,w,R)=>{for(let[X,T]of[[12,.61],[3,.83]])F.filter="blur("+X+"px)",F.globalAlpha=T,F.drawImage(Z,0,0);F.filter="none",F.globalAlpha=1,F.globalCompositeOperation="destination-in";let I=F.createLinearGradient(0,0,w,0);for(let[X,T]of[[0,"transparent"],[.04,"black"],[.92,"black"],[1,"transparent"]])I.addColorStop(X,T);F.fillStyle=I,F.fillRect(0,0,w,R)});de.wrapS=de.wrapT=aa;let P=new pt({map:de,opacity:.84,transparent:!0,depthWrite:!1}),Q=e.mesh(new ot(H-ee,J),P,o-.007,J/2,(ee+H)/2,c);Q.rotation.y=-p/2,Q.castShadow=Q.receiveShadow=!1,c.name="\u0412\u0438\u043D\u043E\u0433\u0440\u0430\u0434 \u043D\u0430 \u0441\u0430\u0434\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u0435"}function Da(e,o,h,f,p,y,x,c,t){let{mat:u,paint:k,rand:A,box:C,ball:j,cyl:ee,thread:H,smudge:J,add:Z,turned:q,ring:ye,scene:pe}=e,Y=k(512,512,(w,R,I)=>{w.fillStyle="#b8af97",w.fillRect(0,0,R,I);for(let X=0;X<3200;X++){let T=A()*R,s=A()*I,a=A()**3*44+1;w.fillStyle=A()<.52?"rgba(152,94,58,.028)":"rgba(105,135,156,.032)",w.beginPath(),w.ellipse(T,s,a,.71*a,A()*3,0,Math.PI*2),w.fill()}for(let X=0;X<11e3;X++)w.fillStyle=A()<.4?"rgba(92,54,23,.18)":"rgba(245,231,201,.24)",w.fillRect(A()*R,A()*I,A()*2.2+.45,A()*1.14+.52)});for(let w of[f,p,t,...y]){let R=w.onBeforeCompile,I=w.customProgramCacheKey();w.customProgramCacheKey=()=>I+"-supa-clay",w.onBeforeCompile=function(X,T){R.call(this,X,T),X.uniforms.clayField={value:Y},X.fragmentShader=`uniform sampler2D clayField;
`+X.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 cc=texture2D(clayField,vMapUv*1.35).rgb;diffuseColor.rgb*=clamp(vec3(1.)+1.35*(cc-vec3(.39,.34,.25)),.68,1.22);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.34*(cc.g-.355),.2,1.);`)}}let E=u(5520687),le=u(6440759),O=(w,R,I)=>j(w,R,I,.006,.006,.008,c,o);for(let w of[.22,2.1])for(let R of[.139,2.26])O(R,w,.143);for(let w of[.139,2.26]){for(let R of[-1,1]){let I=C(w+.169*R,2.19,.079,.063,.436,.089,x,.008,o);I.rotation.z=-R*.84}for(let R=0;R<6;R++)ye(w,.92+R*.016,.062,.105,.006,le,o)}let de=u(6834745,{transparent:!0,opacity:.32,depthWrite:!1});for(let[w,R,I,X]of[[-.19,.677,.028,.24],[-.65,.674,.031,.13],[-.88,.521,.032,.124]]){let T=[];for(let s=0;s<13;s++)T.push([w-.078*s/12+A()*.025,R-s/12*X,I+A()*.001]);H(T,.0017,de,h)}for(let w of[3.7,5.9])J(o,w,.001,-8.22,.84,1.05,.74);let P=u(2697776);C(5.83,1.05,-15,6,2.24,1.7,P,0,o),C(5.83,2.13,-14.075,6.27,.108,.54,x,.02,o);let Q=u(16764056,{emissive:16755803,emissiveIntensity:.225});for(let w of[4.67,6.97]){C(w,.897,-14.043,.92,.07,.238,x,.008,o),C(w,1.43,-14.13,.73,1.11,.07,x,.01,o);for(let R of[-.15,.15])for(let I of[-.21,.21])C(w+R,1.43+I,-14.076,.259,.387,.01,Q,0,o)}let F=u(8411965);C(-1.682,1.018,.341,.046,.105,.126,F,.008,h),ee(-1.645,1.029,.34,.027,.027,.039,e.ivory,h).rotation.z=Math.PI/2,H([[-1.679,1.065,.34],[-1.689,1.36,.34],[-1.686,1.86,.34],[-1.69,2.22,.34],[-1.67,2.447,.34]],.004,E,h)}var wn=`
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
`,Mn=`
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
`,Tn=`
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
`;function Ca(e,o){let h=e.normalMap?.name,f=h==="celadon_n"||h==="enamel_n",p=h==="tatami_n"?wn:["straight_n","hinoki_n","kuri_n","sugi_n"].includes(h)?Mn:null;if(!f&&!p)return;let y=e.onBeforeCompile,x=e.customProgramCacheKey()+"-detail-"+h;e.customProgramCacheKey=()=>x,e.userData.glaze=f,e.onBeforeCompile=function(c,t){y.call(this,c,t),f?(c.uniforms.roomLight={value:o},c.fragmentShader=`uniform vec2 roomLight;
`+c.fragmentShader.replace("#include <opaque_fragment>",Tn+`
#include <opaque_fragment>`)):c.fragmentShader=c.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",p+`
#include <clearcoat_normal_fragment_begin>`)}}var to=new Me;function nt(e,o,h,f,p,y){let x=2*Math.PI*p/4,c=Math.max(y-2*p,0),t=Math.PI/4;to.copy(o),to[f]=0,to.normalize();let u=.5*x/(x+c),k=1-to.angleTo(e)/t;return Math.sign(to[h])===1?k*u:c/(x+c)+u+u*(1-k)}var Mo=class e extends Pt{constructor(o=1,h=1,f=1,p=2,y=.1){let x=p*2+1;if(y=Math.min(o/2,h/2,f/2,y),super(1,1,1,x,x,x),this.type="RoundedBoxGeometry",this.parameters={width:o,height:h,depth:f,segments:p,radius:y},x===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let t=new Me,u=new Me,k=new Me(o,h,f).divideScalar(2).subScalar(y),A=this.attributes.position.array,C=this.attributes.normal.array,j=this.attributes.uv.array,ee=A.length/6,H=new Me,J=.5/x;for(let Z=0,q=0;Z<A.length;Z+=3,q+=2)switch(t.fromArray(A,Z),u.copy(t),u.x-=Math.sign(u.x)*J,u.y-=Math.sign(u.y)*J,u.z-=Math.sign(u.z)*J,u.normalize(),A[Z+0]=k.x*Math.sign(t.x)+u.x*y,A[Z+1]=k.y*Math.sign(t.y)+u.y*y,A[Z+2]=k.z*Math.sign(t.z)+u.z*y,C[Z+0]=u.x,C[Z+1]=u.y,C[Z+2]=u.z,Math.floor(Z/ee)){case 0:H.set(1,0,0),j[q+0]=nt(H,u,"z","y",y,f),j[q+1]=1-nt(H,u,"y","z",y,h);break;case 1:H.set(-1,0,0),j[q+0]=1-nt(H,u,"z","y",y,f),j[q+1]=1-nt(H,u,"y","z",y,h);break;case 2:H.set(0,1,0),j[q+0]=1-nt(H,u,"x","z",y,o),j[q+1]=nt(H,u,"z","x",y,f);break;case 3:H.set(0,-1,0),j[q+0]=1-nt(H,u,"x","z",y,o),j[q+1]=1-nt(H,u,"z","x",y,f);break;case 4:H.set(0,0,1),j[q+0]=1-nt(H,u,"x","y",y,o),j[q+1]=1-nt(H,u,"y","x",y,h);break;case 5:H.set(0,0,-1),j[q+0]=nt(H,u,"x","y",y,o),j[q+1]=1-nt(H,u,"y","x",y,h);break}}static fromJSON(o){return new e(o.width,o.height,o.depth,o.segments,o.radius)}};var _a=["loam","lime","urushi","kuri","sugi","hinoki","washi","tatami","orinuno","beni","tsuchi","andesite","celadon"];async function Ba(e,o){let h={},f={loam:"/assets3/c79d3cb59ec743e5.webp",loam_n:"/assets3/d791b529877c740b.webp",loam_r:"/assets3/709c896a8d3f361b.webp",lime:"/assets3/c79d3cb59ec743e5.webp",lime_n:"/assets3/d791b529877c740b.webp",lime_r:"/assets3/709c896a8d3f361b.webp",kuri:"/assets3/a4e933a6cd384abc.webp",kuri_n:"/assets3/ff4f48f1c53b923f.webp",kuri_r:"/assets3/41fd3c6278332cbc.webp",straight:"/assets3/c612849a848fdf52.webp",straight_n:"/assets3/4e4ccf9dc7696c09.webp",straight_r:"/assets3/cae6e105a190f8c2.webp",linen:"/assets3/a100386b9a079767.webp",linen_n:"/assets3/3e3b4aaccbbaa9d6.webp",linen_r:"/assets3/ab4a8c6a8e1886ba.webp",tsuchi:"/assets3/c79d3cb59ec743e5.webp",tsuchi_n:"/assets3/d791b529877c740b.webp",tsuchi_r:"/assets3/709c896a8d3f361b.webp",andesite:"/assets3/9cb9cebec524ce89.webp",andesite_n:"/assets3/f3eaf6e3331101c8.webp",andesite_r:"/assets3/0c11b49855712b9a.webp",sugi:"/assets3/b5653e8eb749f056.webp",sugi_n:"/assets3/982522a0b997302e.webp",sugi_r:"/assets3/2d97177518c30fdf.webp"};async function p(t){let u=o("room/"+t+".webp");try{return await e.loadAsync(u)}catch{if(u.startsWith("data:"))throw Error("Invalid embedded texture "+t);console.warn("Retry courtyard texture",t);try{return await e.loadAsync(u+"?v=ca2")}catch{if(f[t]&&f[t]!==u)try{return await e.loadAsync(f[t])}catch{}console.warn("Neutral material fallback",t);let k=t.endsWith("_n")?[128,128,255]:t.endsWith("_r")?[255,206,128]:[180,169,152],A=new pa(new Uint8Array([...k,255]),1,1);return A.needsUpdate=!0,A}}}let x=[...["straight","plafond","enamel","brass","bakelite","linen"].flatMap(t=>[t+"_n",t+"_r"]),"straight","muzzle","tabby","flank","plafond","enamel","linen","bakelite","brass","weft",..._a.flatMap(t=>[t,t+"_n",t+"_r"])],c=0;return await Promise.all(x.map(async(t,u,k)=>{let A=await p(t),C=t.split("_")[0];A.name=t,A.anisotropy=6,A.wrapS=A.wrapT=_a.includes(C)||t==="weft"?Wt:Bt,A.colorSpace=/_([nr])$/.test(t)||t==="weft"?ho:Ut,t==="weft"&&A.repeat.set(.5,.5),h[t]=A,window.roomProgress(Math.round(19+57*++c/k.length))})),h}function xt(e,o,h,f){return{map:e[o],normalMap:e[o+"_n"],normalScale:new Ee(h,h),roughnessMap:e[o+"_r"],roughness:f,...["kuri","straight","sugi","tsuchi"].includes(o)?{aoMap:e[o+"_r"],aoMapIntensity:.74}:{}}}function Eo(e,o,h,f,p,y,x=!1,c=0,t=0){let u=e.geometry.attributes.uv,k=["sugi","hinoki","kuri"].includes(e.material.map?.name);for(let A=0;A<u.count;A++){let C=Math.floor(3*A/u.count),j=u.getX(A)*(C===0?f:o),ee=u.getY(A)*(C===1?f:h),H=x&&C!==1||k&&C===1&&f>o;u.setXY(A,c+(H?ee:j)/p,t+(H?j:ee)/y)}return e}async function La(e,o,h,f){let p=Math.PI,y=Ue.clamp,x={value:0};e.shadowMap.enabled=!0,e.shadowMap.type=ea,e.toneMapping=oa,e.toneMappingExposure=.96,o.background=new kt(1057602);let c=213,t=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=new Ee(1,1);function k(T,s={}){let a=new Kt({color:T,roughness:.73,...s});return s.normalMap?.wrapS===Bt&&(a.onBeforeCompile=n=>{let d=wo.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1.0 - 2.0 * mod(floor(vNormalMapUv),2.0));");n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",d)}),Ca(a,u),a}let A="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",C=0;function j(T,s,a,n,d=o){return T.position.set(s,a,n),T.name=A+"_"+ ++C,d.add(T),T}function ee(T,s,a,n,d,l){let i=j(new tt(T,s),a,n,d,l);return i.castShadow=i.receiveShadow=!0,i}let H=(T,s,a,n,d,l,i,v=0,z)=>ee(v?new Mo(n,d,l,2,v):new Pt(n,d,l),i,T,s,a,z),J=(T,s,a,n,d,l,i,v)=>ee(new ga(n,d,l,24),i,T,s,a,v),Z=(T,s,a,n,d,l,i,v)=>{let z=ee(new ba(1,16,10),i,T,s,a,v);return z.scale.set(n,d,l),z},q=(T,s,a,n,d,l,i)=>{let v=ee(new ya(n,d,8,56),l,T,s,a,i);return v.rotation.x=p/2,v};function ye(T,s,a,n,d){let l=new Me(...T),i=new Me(...s),v=i.clone().sub(l),z=J(...l.lerp(i,.5).toArray(),a,a,v.length(),n,d);return z.quaternion.setFromUnitVectors(new Me(0,1,0),v.normalize()),z}function pe(T,s,a){let n=document.createElement("canvas");n.width=T,n.height=s,a(n.getContext("2d"),T,s);let d=new Gt(n);return d.colorSpace=Ut,d.anisotropy=8,d.wrapS=d.wrapT=Bt,d}let Y=new yo,E=await Ba(Y,f),le=k(16775406,xt(E,"enamel",.084,.58)),O=k(16774365,{...xt(E,"brass",.11,.436),metalness:.54}),de=k(11974847,xt(E,"bakelite",.091,.57)),P=k(16776436,xt(E,"enamel",.079,.49)),Q=k(16775666,xt(E,"plafond",.049,1.15));function F(T,s,a,n,d,l,i=48){if(s.userData.glaze){i=96;for(let z=0;z<2;z++){let m=[T[0]];for(let U=1;U<T.length;U++){let[V,M]=T[U-1],[_,he]=T[U];for(let fe of[.18,.82])m.push([V+(_-V)*fe,M+(he-M)*fe])}m.push(T.at(-1)),T=m}}let v=new xa(T.map(([z,m])=>new Ee(z,m)),i);return ee(v,s,a,n,d,l)}function w(T,s,a,n,d=!1){let l=new Vt(T.map(i=>new Me(...i)),d);return ee(new bo(l,Math.max(28,T.length*2),s,6,d),a,0,0,0,n)}let R=pe(256,256,T=>{let s=T.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,"#000e"),s.addColorStop(1,"#0000"),T.fillStyle=s,T.fillRect(0,0,256,256)});function I(T,s,a,n,d,l,i=.78,v=0){let z=ee(new ot(d,l),new pt({map:R,transparent:!0,opacity:i,depthWrite:!1}),s,a,n,T);return z.rotation.set(-p/2,v,0,"YXZ"),z.castShadow=z.receiveShadow=!1,z.renderOrder=1,z}function X(T){let s=new Map;for(let a of T.children){if(!a.isMesh||!a.geometry.attributes.uv||a.material.transparent||a.material.vertexColors)continue;let n=a.material.uuid+"_"+a.castShadow+"_"+a.receiveShadow;s.has(n)||s.set(n,[]),s.get(n).push(a)}for(let a of s.values()){if(a.length<3)continue;let n=a.reduce((m,U)=>m+U.geometry.attributes.position.count,0),d=new Fe,l=[];for(let[m,U]of[["position",3],["normal",3],["uv",2]])d.setAttribute(m,new ut(new Float32Array(n*U),U));let i=0;for(let m of a){m.updateMatrix();let U=m.geometry;U.applyMatrix4(m.matrix);for(let _ in d.attributes)d.attributes[_].array.set(U.attributes[_].array,i*d.attributes[_].itemSize);let V=U.attributes.position.count,M=U.index?.array;for(let _=0;_<(M?.length||V);_++)l.push(i+(M?M[_]:_));i+=V,m.removeFromParent(),U.dispose()}d.setIndex(l);let v=a[0],z=new tt(d,v.material);z.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+v.name,z.castShadow=v.castShadow,z.receiveShadow=v.receiveShadow,T.add(z)}}return{illumination:u,scene:o,maps:E,rand:t,paint:pe,mat:k,add:j,box:H,mesh:ee,cyl:J,ring:q,ball:Z,rod:ye,thread:w,turned:F,ambient:R,smudge:I,combine:X,ivory:le,brass:O,black:de,porcelain:P,ceiling:Q}}var Re=new ca,To=new Me,Fa=new Ee,Ra=new Ee,ja=new Ee,So=class{constructor(o){this.geometry=o.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(o){return this.weightAttribute=o?this.geometry.getAttribute(o):null,this}build(){let o=this.indexAttribute,h=this.positionAttribute,f=this.weightAttribute,p=o?o.count/3:h.count/3,y=new Float32Array(p);for(let t=0;t<p;t++){let u=1,k=3*t,A=3*t+1,C=3*t+2;o&&(k=o.getX(k),A=o.getX(A),C=o.getX(C)),f&&(u=f.getX(k)+f.getX(A)+f.getX(C)),Re.a.fromBufferAttribute(h,k),Re.b.fromBufferAttribute(h,A),Re.c.fromBufferAttribute(h,C),u*=Re.getArea(),y[t]=u}let x=new Float32Array(p),c=0;for(let t=0;t<p;t++)c+=y[t],x[t]=c;return this.distribution=x,this}setRandomGenerator(o){return this.randomFunction=o,this}sample(o,h,f,p){let y=this._sampleFaceIndex();return this._sampleFace(y,o,h,f,p)}_sampleFaceIndex(){let o=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*o)}_binarySearch(o){let h=this.distribution,f=0,p=h.length-1,y=-1;for(;f<=p;){let x=Math.ceil((f+p)/2);if(x===0||h[x-1]<=o&&h[x]>o){y=x;break}else o<h[x]?p=x-1:f=x+1}return y}_sampleFace(o,h,f,p,y){let x=this.randomFunction(),c=this.randomFunction();x+c>1&&(x=1-x,c=1-c);let t=this.indexAttribute,u=o*3,k=o*3+1,A=o*3+2;return t&&(u=t.getX(u),k=t.getX(k),A=t.getX(A)),Re.a.fromBufferAttribute(this.positionAttribute,u),Re.b.fromBufferAttribute(this.positionAttribute,k),Re.c.fromBufferAttribute(this.positionAttribute,A),h.set(0,0,0).addScaledVector(Re.a,x).addScaledVector(Re.b,c).addScaledVector(Re.c,1-(x+c)),f!==void 0&&(this.normalAttribute!==void 0?(Re.a.fromBufferAttribute(this.normalAttribute,u),Re.b.fromBufferAttribute(this.normalAttribute,k),Re.c.fromBufferAttribute(this.normalAttribute,A),f.set(0,0,0).addScaledVector(Re.a,x).addScaledVector(Re.b,c).addScaledVector(Re.c,1-(x+c)).normalize()):Re.getNormal(f)),p!==void 0&&this.colorAttribute!==void 0&&(Re.a.fromBufferAttribute(this.colorAttribute,u),Re.b.fromBufferAttribute(this.colorAttribute,k),Re.c.fromBufferAttribute(this.colorAttribute,A),To.set(0,0,0).addScaledVector(Re.a,x).addScaledVector(Re.b,c).addScaledVector(Re.c,1-(x+c)),p.r=To.x,p.g=To.y,p.b=To.z),y!==void 0&&this.uvAttribute!==void 0&&(Fa.fromBufferAttribute(this.uvAttribute,u),Ra.fromBufferAttribute(this.uvAttribute,k),ja.fromBufferAttribute(this.uvAttribute,A),y.set(0,0).addScaledVector(Fa,x).addScaledVector(Ra,c).addScaledVector(ja,1-(x+c))),this}};function Ia(e,o,h){let f=e.getObjectByProperty("isMesh",!0),p={value:0},y={value:new Me().copy(o.position).normalize()},x={value:new Me().copy(h.position).normalize()},c=f.material;c.onBeforeCompile=E=>{Object.assign(E.uniforms,{mode:p,moon:y,sun:x}),E.fragmentShader=`uniform float mode;uniform vec3 moon,sun;
`+E.fragmentShader.replace("#include <opaque_fragment>",`
 if(mode>.5){
 vec3 smoothN=normalize(vNormal);
 vec3 vn=normalize(mix(smoothN,normal,.22));
 vec3 view=normalize(vViewPosition);
 float fuzz=pow(1.-clamp(dot(vn,view),0.,1.),2.5);
 float blue=smoothstep(-.26,.68,dot(vn,mat3(viewMatrix)*moon));
 float gold=smoothstep(.04,.87,dot(vn,mat3(viewMatrix)*sun));
 outgoingLight+=sqrt(diffuseColor.rgb)*fuzz*(vec3(.22,.62,1.04)*blue+vec3(.52,.28,.13)*gold);
 }
 #include <opaque_fragment>`)};let t=93121,u=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,k=new So(f).setRandomGenerator(u).build(),A=[],C=[],j=[],ee=[],H=[],J=new Me,Z=new Me,q=new Me;for(let E=0;E<14900;E++){if(k.sample(J,Z),J.y<.024&&J.x<.32||J.y>.709||J.y>.55&&J.z>.184)continue;let le=J.x>.32,O=J.y<.289&&!le;q.set((u()-.5)*.51,-1,le?.58:-.32+u()*.45),q.addScaledVector(Z,-q.dot(Z)).normalize().multiplyScalar(.74).addScaledVector(Z,.84).normalize();let de=(.009+u()**2*.017)*(le?.86:O?.48:1);for(let[P,Q]of[[-1,0],[1,0],[u()-.5,1]])A.push(...J.toArray()),C.push(...Z.toArray()),j.push(...q.toArray()),ee.push(de),H.push(P,Q)}let ye=new Fe;for(let[E,le,O]of[["position",A,3],["normal",C,3],["direction",j,3],["len",ee,1],["uv",H,2]])ye.setAttribute(E,new Be(le,O));let pe=new Lt({transparent:!0,side:Ye,depthWrite:!1,forceSinglePass:!0,uniforms:{moon:y,sun:x},vertexShader:`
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
 }`}),Y=new tt(ye,pe);return Y.visible=!1,f.add(Y),E=>{p.value=E,Y.visible=E===2}}var Na=`uniform vec4 pose,life,ears,lean;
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
`;async function qa(){let[e,o]=await Promise.all([fetch(window.localAsset("cat.bin")).then(M=>M.arrayBuffer()),new yo().loadAsync(window.localAsset("snow.webp"))]),h=Me,f=new ft,p=new Fe,y=!1,x=!1;f.name="\u0421\u043D\u0435\u0436\u043E\u043A";let c=y?.54:x?.51:.548,t=27805,u=new Float32Array(e,288444,t*3),k=new Int16Array(e,288444+t*16,t*3),A=new Float32Array(t*3),C=new h,j=new h,ee=new h(0,1,0);for(let M=0;M<t;M++){let _=M*3;C.fromArray(u,_),j.fromArray(k,_).normalize();let he=C.x+.088,fe=C.y-.294,re=C.z-.376,ie=.49757*he-.86742*re,ge=.86742*he+.49757*re,me=ie-(ie<0?-.034:.052),xe=.99453*fe-.10443*ge+.051-Math.sign(ie)*me*.36;A.set([me,xe,ge],_);let Te=.10443*ge-.99453*fe,Se=Ue.smoothstep(Te,.052,.127)*Ue.smoothstep(ge,.013,.095),ze=.01*Se;if(C.x-=.86742*ze,C.z-=.49757*ze,C.y+=.0065*Se,C.applyAxisAngle(ee,-1.32).add(new h(.122,.395,.165)),j.applyAxisAngle(ee,-1.32),y&&C.x>.31&&C.z>.293){let Ae=C.z-.293,Pe=Math.min(Ae/.119,Math.PI/2),Ve=.119+C.y-.055;C.y=.055-.119+Math.cos(Pe)*Ve-Math.max(0,Ae-.119*Math.PI/2),C.z=.293+Math.sin(Pe)*Ve,j.applyAxisAngle(new h(1,0,0),Pe)}if(x&&C.x>.34){let we=Math.atan2(C.z-.245,C.x-.41),Ae=Ue.smoothstep(we,-1.62,1.35),Pe=Ue.smoothstep(C.x,.34,.414),Ve=we>0?1:Pe,Le=.196+.019*Math.sin(we),_e=.17+.025*Ue.smoothstep(we,-1.38,-.16)+.014*Ue.smoothstep(we,.24,1.05),De=we+.18*Ue.smoothstep(we,.42,1.84),Ie=Math.hypot(C.x-.41,C.z-.245)+Le-_e,Ce=Ve*Ue.smoothstep(we,-1.86,-.68);C.x+=Ce*(.41+Ie*Math.cos(De)-C.x),C.z+=Ce*(.245+Ie*Math.sin(De)+.038*Ae-C.z),C.y-=Ve*(.046*Ue.smoothstep(we,-.91,1.04)+.009*Math.exp(-4*(we+.24)**2)),j.applyAxisAngle(ee,-Ce*(De-we))}C.toArray(u,_),j.multiplyScalar(32767).toArray(k,_)}p.setIndex(new ut(new Uint16Array(e,0,144222),1)),p.setAttribute("position",new ut(u,3)),p.setAttribute("normal",new ut(k,3,!0)),p.setAttribute("uv",new ut(new Uint16Array(e,288444+t*12,t*2),2,!0)),p.setAttribute("eye",new ut(A,3)),o.flipY=!1,o.colorSpace=Ut,o.anisotropy=4;let H=new Kt({map:o,roughness:.82}),J=new tt(p,H);J.scale.setScalar(c),J.castShadow=!0,J.receiveShadow=!0,f.add(J);let Z={value:1},q={value:new eo},ye={value:new eo},pe={value:new eo},Y={value:new eo},E={pose:q,life:ye,ears:pe,lamp:Z,lean:Y};Ia(f,{position:new h(.82,.74,-1)},{position:new h(-1,1,.6)})(2);let O=J.children[0];Object.assign(O.material.uniforms,E),O.material.vertexShader=Na+`
`+O.material.vertexShader.replace("vec3 N=normalize(normalMatrix*normal);","vec3 nn=normal;vec3 pp=animateCat(position,nn);vec3 N=normalize(normalMatrix*nn);").replace("vec4(position,1.)","vec4(pp,1.)").replace("vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*direction);","vec3 strand=direction;animateCat(position,strand);vec3 V=normalize(-P.xyz),D=normalize(normalMatrix*strand);");let de=document.createElement("canvas");de.width=de.height=256;let P=de.getContext("2d");function Q(M,_,he,fe,re){P.save(),P.translate((M+.48)*200,(_+.64)*200),P.scale(he*200,fe*200);let ie=P.createRadialGradient(0,0,0,0,0,1);for(let ge of[0,.38,.76,1])ie.addColorStop(ge,"rgba(4,5,16,"+re*Math.pow(1-ge*ge,3)+")");P.fillStyle=ie,P.fillRect(-1,-1,2,2),P.restore()}Q(.03,.01,.46,.36,.78),Q(-.256,.055,.101,.091,.87),Q(-.19,.166,.11,.081,.87),Q(.065,.015,.296,.26,.88);for(let[M,_]of[[.33,.048],[.445,.081],[.546,.122],[.599,.204],[.602,.282],[.568,.362],[.477,.411],[.39,.42]])(!y&&!x||_<.24)&&Q(M,_,.143,.096,.52);let F=new tt(new ot(1.28,1.28),new pt({map:new Gt(de),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));F.raycast=()=>{},F.rotation.x=-Math.PI/2,F.position.set(.16*c,.002,0),F.scale.setScalar(c),f.add(F);let w=H.onBeforeCompile;H.onBeforeCompile=(M,_)=>{w.call(H,M,_),Object.assign(M.uniforms,E),M.vertexShader=Na+`
attribute vec3 eye;varying vec3 vEye;
`+M.vertexShader.replace("#include <beginnormal_vertex>",`
 #include <beginnormal_vertex>
 vEye=eye;
 float eyelid=(1.-smoothstep(.018,.031,abs(eye.x)))*(1.-smoothstep(.011,.026,abs(eye.y)))*smoothstep(.052,.073,eye.z);
 vec3 q=position;
 q.y-=eyelid*ears.z*eye.y*.24;
 vec3 moved=animateCat(q,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=moved;"),M.fragmentShader=`uniform vec4 ears;uniform float lamp;varying vec3 vEye;
`+M.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float lidMask=(1.-smoothstep(.017,.026,abs(vEye.x)))*(1.-smoothstep(.009,.020,abs(vEye.y)))*smoothstep(.061,.079,vEye.z)*(1.-smoothstep(.098,.108,vEye.z));
 float lineY=vEye.y+.004-8.*vEye.x*vEye.x;
 float aa=clamp(fwidth(lineY)*.63,.0005,.003);
 float crease=(1.-smoothstep(.0012-aa,.0018+aa,abs(lineY)))*(1.-smoothstep(.012,.023,abs(vEye.x)));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.58,.55,.53),vec3(.037,.026,.032),crease),lidMask*smoothstep(.12,1.,ears.z));
 `).replace("if(mode>.5){","outgoingLight=outgoingLight*CATPOWER+diffuseColor.rgb*(vec3(.039,.061,.118)+vec3(.063,.037,.011)*lamp);if(mode>.5){").replace("CATPOWER",y?"0.31":"0.63").replace("*gold);","*gold*lamp);")};let R=0,I=20,X=0,T=0,s=0,a=1,n=0,d=0,l=(M,_,he)=>{let fe=Math.max(0,Math.min(1,(M-_)/(he-_)));return fe*fe*fe*(10+fe*(6*fe-15))},i=(M,_,he,fe,re)=>l(M,_,he)*(1-l(M,fe,re)),v=(M,_)=>i(M,_,_+.135,_+.16,_+.44)-.19*i(M,_+.32,_+.49,_+.52,_+.76);function z(M,_,he=0,fe=0,re=!1,ie=1){Z.value=ie,_=Math.max(0,Math.min(.13,_));let ge=(L,W,oe)=>L+(W-L)*-Math.expm1(-_*oe);T=ge(T,re?1:0,6),s=ge(s,Math.min(1,Number(fe)||0),1.6),re||(R+=_),he>.83&&(X<.83||he>X+.003)&&(I>3.7&&(I=0,a*=-1),n=0),X=he,n+=_,I+=_,n<.22&&I>1.18&&I<2.1&&(I=1.18);let me=I,xe=R%28,Te=1-T,Se=Te*(1-s),ze=i(xe,.91,2.24,3.8,5.62),we=i(xe,9.3,10.22,12.4,14.18),Ae=i(xe,16.3,18.3,20,22.64),Pe=i(xe,23.42,24.76,25.55,27.75),Ve=R%8.4,_e=(i(Ve,0,1.56,1.61,4.07)+.86*i(Ve,4.08,5.53,5.6,8.4)-.42)*Te*(1-.28*s),De=i(me,.04,.64,1.93,3.65),Ie=i(me,.26,1.12,1.46,2.74),Ce=i(me,0,.24,.25,.62),Xe=i(me,1.38,1.94,2.1,3.2),Ne=Te*(1-.35*s);d=ge(d,De,7);let je=Se*(1-.96*De),ct=a*Ne,Ke=(x?-.03:.014)+je*(-.063*ze+.038*we+.126*Ae-.04*Pe),It=-.075+je*(-.234*ze+.285*we-.074*Ae+.091*Pe),qe=je*(.032*ze-.094*we+.048*Ae);Ke+=Ne*(.048*Ce-.161*De+.058*Xe)+.135*s-.012*_e,It+=ct*(.157*Ie-.04*Xe),qe+=ct*(.189*Ie+.05*De-.061*Xe),q.value.set(Ke,It,qe,Ne*(.01*De-.005*Ce)-.015*s),Y.value.set(-.024*je*ze-.031*Ne*De,.042*ct*d,-.009*ct*Ie,.015*Ne*d);let Nt=Math.max(i(xe,3.2,3.36,3.54,3.98),i(xe,7.56,7.72,7.79,8.07),i(xe,13,13.2,13.49,14.07),i(xe,17.82,18.32,19.97,21.1),i(xe,25.4,25.57,25.74,26.24)),g=Math.max(Nt*Se,s,i(me,.055,.34,1.93,2.96));pe.value.set(je*(.144*v(xe,.56)+.1*v(xe,15.2))+Ne*(.113*v(me,.08)+.058*De),je*(.142*v(xe,8.94)+.108*v(xe,22.2))+Ne*(.095*v(me,.35)+.051*De),.06+.94*g,0);let S=je*(i(xe,1.71,3.42,3.53,5.86)-.73*i(xe,11.01,12.91,13.3,15.29)+.5*i(xe,22.3,23.88,24.2,26.43)),B=Ne*(i(me,.42,1.59,1.66,3.19)-.35*i(me,2.44,3.13,3.2,4.05));ye.value.set(_e,(y||x?.03:.079)*(S+B),(.108*S+.203*B)*(y?.42:x?.56:1),.012*Math.abs(B)+.004*Math.abs(S))}z(0,0);let m=new la,U=new h;function V(M,_,he){for(let[fe,re,ie,ge]of[[-.26,.63,.17,.159],[-.148,.399,.036,.196],[.035,.373,.002,.164],[.13,.205,-.015,.212],[.458,.071,.15,.077]])if(m.center.set(fe,re,ie).applyMatrix4(J.matrixWorld),m.radius=ge*c*f.scale.x+Math.min(.046,10*_*M.origin.distanceTo(m.center)),M.intersectSphere(m,U)&&U.distanceTo(M.origin)<he)return U.clone()}return{group:f,update:z,touch:V}}var Ea=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.18,.49)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,.1,1.18,w);
 float v=band(q.y,.013,2.2,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function Wa(e,o,h,f,p,y,x){let c=!!e.extensions.has("EXT_color_buffer_float"),t=c?sa:na,u=new vo(1,1,{type:t,depthTexture:new va(1,1,ra)}),k=e.getContext(),A=v=>Array.from(k.getInternalformatParameter(k.RENDERBUFFER,v,k.SAMPLES)||[]),C=A(c?k.RGBA16F:k.RGBA8),j=A(k.DEPTH_COMPONENT24),ee=matchMedia("(pointer:coarse)").matches;function H(v){let z=ee?54e5:168e5;return(ee?[4,2]:[4,2]).find(m=>v*m<=z&&C.includes(m)&&j.includes(m))||0}let J=()=>new vo(1,1,{type:t,depthBuffer:!1}),Z=Array.from({length:5},()=>[J(),J()]),q=new xo,ye=new Sa(-1,1,1,-1,0,1),pe=new tt(new ot(2,2),new pt);pe.frustumCulled=!1,q.add(pe);let Y=v=>({value:v}),E={wiped:Y(x),useDrops:Y(0),waterField:Y(y?.map||p),paneMap:Y(p),base:Y(u.texture),depthMap:Y(u.depthTexture),source:Y(null),delta:Y(new Ee),stepMode:Y(0),time:Y(0),gate:Y(0),lamp:Y(1),rain:Y(0),strength:Y(1),resolution:Y(new Ee),inverseP:Y(h.projectionMatrixInverse),world:Y(h.matrixWorld),pet:Y(0)};Z.forEach(([v],z)=>E["b"+z]=Y(v.texture));let le=v=>new Lt({depthTest:!1,depthWrite:!1,uniforms:E,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+v}),O=le(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),de=()=>new vo(1,1,{type:t,depthBuffer:!1}),P=de(),Q=de(),F=!1,w=0;Object.assign(E,{prev:Y(null),prevVP:Y(new No),invVP:Y(new No),confidence:Y(0),trees:Y(null)});let R=le(`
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
 }`),I=le(`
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
 ${Ea}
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
 mist+=vec3(.159,.087,.032)*hot*stride*lamp;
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
c*=1.-shade*vec3(.59,.53,.42);
float edgeBlue=exp(-length((S-vec3(-1.68,1.33,.012))*vec3(3.,1.4,3.)));
c+=vec3(.029,.067,.135)*edgeBlue*(1.-.6*rain);
float yard=smoothstep(.06,.72,-S.z)*(1.-smoothstep(10.,14.,-S.z));
float yardMist=yard*smoothstep(1.1,8.5,-S.z)*(1.-smoothstep(2.42,4.6,S.y));
 c=mix(c,vec3(.039,.081,.148),yardMist*.123*(1.+rain*.44));
 c+=vec3(.021,.017,.016)*porch*lamp*shade;
 vec2 tile=(S.xz-vec2(.24,1.21))*vec2(.89,.74);
 float tileWeight=exp(-dot(tile,tile))*(1.-smoothstep(.008,.066,abs(S.y)));
 c*=vec3(1.)-tileWeight*vec3(.36,.34,.29);
 vec3 bnc=(S-vec3(-1.35,1.25,1.36))*vec3(1.28,.97,1.21);
 c+=strength*vec3(.04,.026,.014)*lamp*exp(-dot(bnc,bnc));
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
c+=strength*(bloom*vec3(.47,.45,.43)+mist*.79*localAir+halation);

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
c*=mix(vec3(1.),vec3(.94,1.025,1.065),cool);
c+=warm*vec3(.002,.001,.0005)*exp(-l*2.);
c=mix(vec3(l),c,1.051);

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
 }`.replace("varying_unused","")),X=new Fe,T=[],s=[];for(let v=0;v<636;v++){let z=v<75,m=v>607;T.push(z?-.65+(f()-.5)*1.58:f()*5.6-2.8,f()*2.9,m?-f()*2.3-.24:z?.74+f()*1.64:f()*4.86+.04),s.push(f()*6.28,f(),m?1:0)}X.setAttribute("position",new Be(T,3)),X.setAttribute("seed",new Be(s,3));let a=new ha(X,new Lt({uniforms:E,depthWrite:!1,transparent:!0,blending:mo,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${Ea}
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
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));a.frustumCulled=!1,a.renderOrder=5,o.add(a);function n(v,z){pe.material=v,e.setRenderTarget(z),e.render(q,ye)}function d(v,z,m,U=!1){E.source.value=v.texture,E.delta.value.set(m?1.12/z.width:0,m?0:1.12/z.height),E.stepMode.value=+U,n(O,z)}let l=0,i=0;return function(z,m,U,V,M,_,he=0){let fe=e.domElement.width,re=e.domElement.height;if((fe!==l||re!==i)&&(l=fe,i=re,F=!1,P.setSize(fe,re),Q.setSize(fe,re),u.samples=H(fe*re),u.setSize(fe,re),E.resolution.value.set(fe,re),Z.forEach((ge,me)=>ge.forEach(xe=>xe.setSize(Math.max(1,fe>>me+1),Math.max(1,re>>me+1))))),E.useDrops.value=!_&&M>0&&y?.draw(z,U)?1:0,E.gate.value=he,E.lamp.value=m,E.time.value=z,E.rain.value=U,E.pet.value=V,E.strength.value=M,a.visible=!_&&M>0,_||M===0){F=!1,e.setRenderTarget(null),e.render(o,h);return}e.setRenderTarget(u),e.render(o,h),E.invVP.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),E.prev.value=P.texture,E.confidence.value=F&&z>w&&z-w<.115?Math.min(1,.044/(z-w)):0,n(R,Q),E.trees.value=Q.texture,E.prevVP.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),[P,Q]=[Q,P],w=z,F=!0;let ie=u;for(let[ge,me]of Z)d(ie,me,!0,ie===u),d(me,ge,!1),ie=ge;n(I,null)}}function Sn(e){return()=>{let o=e=e+1831565813|0;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Ua=.42;function An({albedo:e,orm:o,height:h,n:f},p,y,x,c){let t=f/2,u=2*Ua;for(let k=0;k<t;k++)for(let A=k*f+t;A<(k+1)*f;A++)e[A*4+3]=0,h[A]=0;return function(A,C,j,ee,H=!1,J=0){let Z=Math.hypot(j,ee);if(!Z)return;let q=H?Math.max(.6/t,y*.018):Z*(J?.5:p),ye=H?.68:.78+.36*x(),pe=de=>Math.floor((.5+de/u)*t),Y=Math.max(1,pe(A+Math.min(0,j)-q)),E=Math.min(t-2,pe(A+Math.max(0,j)+q)),le=Math.max(c&&H?0:1,Math.floor((C-q)*t)),O=Math.min(t-2,Math.ceil((C+ee+q)*t));for(let de=le;de<=O;de++){let P=(de+.5)/t-C;for(let Q=Y;Q<=E;Q++){let F=((Q+.5)/t-.5)*u-A,w=(F*j+P*ee)/(Z*Z),R=.5+(F*ee-P*j)/(2*Z*q);if(w<0||w>=1||R<0||R>=1||H&&c&&q*(1-.46*w)>.6/t&&Math.abs(R-.5)>.5-.23*w)continue;let I=(Math.floor(w*t)+(J>>1)*t)*f+Math.floor(R*t)+J%2*t,X=H?255:e[4*I+3];if(!X)continue;let T=de*f+t+Q;for(let s=0;s<3;s++)e[4*T+s]=(H&&c?c[s]:e[4*I+s])*ye,o[4*T+s]=H&&c?[230,190,0][s]:o[4*I+s];e[4*T+3]=X,h[T]=H?.04:h[I]*y}}}}function Ga(e,o,h,f){let p=Sn(e.seed+73129),y=!1,x=o.branchlet||o.spruce||o.pine,c=x?.42:Math.min(.65,(o.width??.36)*(y?1.55:1)),t=e.cardLeaves,u=Math.min(.36,(y||x?1.43:.93)/Math.sqrt(t))*(c<.18?1.12:1),k=[1,3,5].map(J=>parseInt(e.youngBark.slice(J,J+2),16)),A=An(h,c,u,p,k),C=.98-u,j=(p()-.5)*.12,ee=Math.min(10,Math.ceil((t-1)/(y?2:3))),H=[];A(0,0,j,C,!0);for(let J=0;J<ee;J++){let Z=J%2?1:-1,q=.1+.78*(J+p()*.5)/ee,ye=j*q,pe=C*q,Y=Z*(.21-.13*q)*(.78+p()*.28)*(y||x?.75:1),E=Math.min(.18,(C-pe)*.76);A(ye,pe,Y,E,!0);let le=Math.ceil((t-1-J)/ee);for(let O=0;O<le;O++){let de=(O+1)/le,P=Z*((O%2?.06:.91)+.52*(p()-.5)),Q=ye+Y*de,F=pe+E*de,w=Math.min(u*(.78+p()*.3),.98-F,(Ua-Math.abs(Q)-.01)/Math.hypot(Math.sin(P),c));H.push([Q,F,w*Math.sin(P),w*Math.cos(P)])}}for(let[J,Z,q,ye]of H)A(J,Z,q*.19,ye*.19,!0);for(let J of H)A(...J);if(A(j,C,-j,u),f){let J=e.organ!=="native"?e.organDensity:e.season?.45*Math.max(e.season.flowerOpen,e.season.seedFrac):o.bloom??.14,Z=e.organ==="native"?.7:Math.min(1,e.organSize*.7);for(let[q,ye,pe,Y]of H)p()<J&&A(q,ye,pe*Z,Y*Z,!1,2+(p()<.5?0:1))}}function Ka({low:e,shader:o,add:h,finish:f,texture:p}){let y=814225;function x(){return(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296}let c=(s,a)=>s+(a-s)*x(),{sin:t,cos:u,sqrt:k,exp:A,PI:C}=Math,j=C*2,ee=(s,a)=>[s[0]*a,s[1]*a,s[2]*a],H=o(`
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
     ${f}
   }`,{side:Ye});function J(){let s=[],a=[],n=[],d=[];function l(m,U,V,M,_,he){return s.push(m,U,V),a.push(M[0]*_,M[1]*_,M[2]*_),n.push(he),n.length-1}function i(m,U,V){d.push(m,U,V)}function v(m,U){d.push(m,m+1,U,U,m+1,U+1)}function z(m){let U=new Fe;for(let[V,M,_]of[["position",s,3],["pigment",a,3],["flex",n,1]])U.setAttribute(V,new Be(M,_));U.setIndex(d),U.computeBoundingSphere(),U.boundingSphere.radius+=.05,h(m,U,H,1),s.length=a.length=n.length=d.length=0}return{v:l,face:i,strip:v,put:z}}let Z=J(),q=J(),ye=[[.34,-.81],[.35,-.32],[.78,-.63],[.55,-.17],[1,0],[.55,.17],[.78,.63],[.35,.32],[.34,.81],[.13,.21],[0,0],[.13,-.21]];function pe(s,a,n,d,l,i,v,z,m,U,V){let M=u(d),_=t(d),he=c(-.63,.63),fe=Z.v;function re(ie,ge,me){let xe=i*(z*ie+.41*ie*(1-ie)+ge*he*.46-.12*Math.abs(ge));return fe(s+M*i*ie-_*v*ge,a+xe,n+_*i*ie+M*v*ge,m,me,U*(1+.14*ie))}if(V){let ie=re(.32,0,.91);for(let[ge,me]of ye)re(ge,me,.68+.48*ge+.12*me+.11*l);for(let ge=0;ge<12;ge++)Z.face(ie,ie+ge+1,ie+(ge+1)%12+1)}else{let ie=re(0,0,.54);re(.43,-.62,.77),re(.45,0,1.05),re(.45,.62,.87),re(1,0,1.17),Z.face(ie,ie+1,ie+2),Z.face(ie,ie+2,ie+3),Z.face(ie+1,ie+4,ie+2),Z.face(ie+2,ie+4,ie+3)}}let Y=[],E=[],le=[],O=[],de=p(512,512,s=>{function a(d,l,i,v,z){let m=d+v*u(i),U=l+v*t(i);if(s.beginPath(),s.moveTo(d,l),s.lineTo(m,U),s.lineWidth=z*.81,s.strokeStyle="rgba(36,36,36,.87)",s.stroke(),z>0)for(let V=-1;V<=1;V++){let M=V===0?1:c(.57,.98);a(d+(m-d)*M,l+(U-l)*M,i+V*c(.44,.9)+c(-.17,.17),v*c(.46,.79),z-1)}if(z<2)for(let V=0;V<12;V++){let M=j*x(),_=c(3,24),he=m+u(M)*_,fe=U+t(M)*_*.69,re=Math.floor(c(119,193)*(.55+.47*(1-fe/512)));s.fillStyle="rgb("+re+","+re+","+re+")",s.beginPath(),s.ellipse(he,fe,c(7,15),c(4.1,8.2),M*.72,0,j),s.fill()}}for(let d=0;d<13;d++)a(256,338,c(-C-.32,.36),c(53,99),3);s.globalCompositeOperation="destination-in",s.translate(256,256),s.scale(1,.95);let n=s.createRadialGradient(0,0,172,0,0,249);n.addColorStop(0,"white"),n.addColorStop(.77,"rgba(255,255,255,.82)"),n.addColorStop(1,"#ffffff00"),s.fillStyle=n,s.fillRect(-256,-270,512,540)}),P=o(`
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
      leaf+=vec3(.007,.028,.041)*fringe*(.29+crown)*smoothstep(.2,1.3,wp.y);
      // Rounded outer volume, attenuated under the crown.
      vec3 sight=normalize(cameraPosition-wp),sunDir=normalize(vec3(.338,.144,-.93));
      vec2 uvC=2.*st-1.;
      vec3 skyN=normalize(vec3(uvC.x*.82,uvC.y,.94-.41*dot(uvC,uvC)));
      float back=max(0.,dot(-sight,sunDir));
      float sideLight=smoothstep(-.46,.86,dot(skyN,normalize(sunDir+vec3(0.,.42,.83))));
      float passLight=(.31+.69*back*back)*(.31+.69*sideLight);
      float skyGloss=pow(max(0.,dot(reflect(-sunDir,skyN),sight)),4.);
      leaf+=smoothstep(.24,1.66,wp.y)*(.24+.76*b.r)*smoothstep(.14,.86,st.y)*
         (vec3(.012,.045,.052)*passLight*(1.-rain*.55)+vec3(.009,.021,.041)*skyGloss*(.67+.55*rain));
gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),b.a*smoothstep(-.068,.135,wp.y));
      ${f}
    }`,{side:Ye,transparent:!0,depthWrite:!1,uniforms:{arbor:{value:de}}});P.forceSinglePass=!0;function Q(s,a,n,d,l,i,v,z){let m=n<-8;!m&&a<1&&(l*=.84,a-=.06,i=Math.min(i,.72)),m&&a<1.9&&(a-=.16,l*=.83);let V=x()*j;for(let M=0;M<(m||e?2:3);M++){let _=M===0?Math.atan2(z,d):V+M*2.39,he=u(_),fe=t(_),re=M===0?0:c(.07,.21),ie=M===0?1.18:c(.67,.97),ge=s+re*fe*d,me=a+c(-.075,.134)*l,xe=n-re*he*i,Te=c(-.27,.27);for(let Se=0;Se<=2;Se++)for(let ze=0;ze<=2;ze++){let we=Y.length/3,Ae=(ze-1)*.5*ie,Pe=(Se-1)*.5*ie,Ve=.34*(1-2.8*Ae*Ae-2.8*Pe*Pe);Y.push(ge+d*(Ae*he-fe*Ve),me+l*(Pe+Te*Ae+.105*Ve),xe+i*(Ae*fe+he*Ve)),E.push(ze*.5,Se*.5);let Le=(.81+.42*Pe+.13*Ae)*(.71+M*.114);le.push(v[0]*Le,v[1]*Le,v[2]*Le),ze&&Se&&O.push(we-4,we-3,we,we-4,we,we-1)}}}function F(){let s=new Fe;for(let[a,n,d]of[["position",Y,3],["pigment",le,3],["uv",E,2]])s.setAttribute(a,new Be(n,d));s.setIndex(O),h("\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u044F \u0438 \u043A\u0443\u0441\u0442\u044B",s,P,0),Y.length=E.length=le.length=O.length=0}function w(s,a,n,d,l,i,v,z){let m=v===.026,U=n<-8,V=n>-4.7;s+=v*.45;let M=d*.74+Math.abs(z)*.48,_=.5+.5*t(s*3.8+n*2+a*4.3),he=(U?.21:V?1:.56)*(.81+.24*_),fe=m?.91+_*.09+.06*u(3*a+n*4):.97,re=[i[0]*fe*.86,i[1]*fe,i[2]*fe*(.89+.14*_)];if(m){let me=.72+.13*u(a*6.6+s*2.7+n*2.9)+.12*t(s*5.2-a*3.1+n*.44);re[0]=.6*re[0]+.4*me*.026,re[1]=.54*re[1]+.46*me*.11,re[2]=.57*re[2]+.43*me*.114}if(!m){let me=y;y=Math.abs(Math.floor(n*41235+s*71276+a*419))%4294967296,Q(s,a,n,d,l,M,re,z),y=me;return}let ie=e?12:19,ge=x()*j;for(let me=0;me<ie;me++){let xe=ge+2.39996*me+c(-.34,.34),Te=u(xe),Se=t(xe),ze=c(.035,.321),we=c(-.19,.25)-.51*(ze-.19),Ae=Math.min(.103,d*c(.19,.331)),Pe=.74+.49*we+.12*Te-.054*Se,Ve=c(.82,1.12),Le=ee(re,Math.max(.4,Pe)*c(.94,1.13));Le[2]*=Ve,Le[0]*=1.99-Ve,pe(s+Te*d*ze,a+l*we,n+Se*M*ze,xe+c(-.67,.67),Te,Ae,Ae*c(.55,.78),c(-.71,.15),Le,he,!e||me%3===0)}}function R(){F(),Z.put("\u041A\u043B\u0451\u043D\u044B \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u043A\u0440\u043E\u043D\u044B")}function I(s,a,n,d,l,i,v,z,m,U,V,M){let _=u(d),he=t(d),fe=c(-.94,.94),re=c(-.38,.38),ie=q.v,ge;for(let me=0;me<=V;me++){let xe=me/V,Te=i*(.36*xe+.64*xe*xe),Se=l*xe*(1+z*(1-xe)),ze=s+_*Te,we=n+he*Te,Ae=a+Se,Pe=d+fe*xe+re,Ve=v*(.69+.75*xe)*(1-xe*xe),Le=-t(Pe)*Ve,_e=u(Pe)*Ve,De=U*(.23+.82*xe+.16*t(C*xe)),Ie=-M*xe*xe;if(me===V){let Ce=ie(ze,Ae,we,m,De,Ie);q.face(ge,ge+1,Ce)}else{let Ce=ie(ze-Le,Ae,we-_e,m,De*.86,Ie);ie(ze+Le,Ae+.29*Ve,we+_e,m,De*1.12,Ie),me&&q.strip(ge,Ce),ge=Ce}}}function X(s){y=51610;for(let a=0;a<(e?805:1350);a++){let n=x()*j,d=c(1.035,1.96),{x:l,y:i,z:v}=s(n,d);if(v>-1.26||v<-6.94||l>4.95)continue;let z=v>-4.1&&l<2.1,m=.5+.5*t(2.61*l+2.17*v+.35*u(v*5.7)),U=c(.126,.237)*(.81+.62*m),V=x()*j,M=.5+.5*u(l*4.5-2*v),_=ee([.014+.012*M,.088+.018*M,.104-.027*M],c(.59,1.09)),he=z?e?7:11:7,fe=c(.007,.015)*(e?1.22:1);for(let re=0;re<he;re++){let ie=V+2.4*re+c(-.27,.27),ge=(re+1)/he,me=U*(.21+ge*.67),xe=U*(1.12-.57*ge)*c(.8,1.24),Te=u(ie),Se=t(ie);I(l+Te*.028,i-.033,v+Se*.028,ie,xe,me,fe*c(.6,1.1),.15+ge*1.67,_,c(.72,1.14)*(.86+.14*Te),z?6:4,2.1*xe)}}q.put("\u041E\u0441\u043E\u043A\u0430 \u0438 \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438 \u0443 \u043F\u0440\u0443\u0434\u0430")}function T(s){if(s.z<-6.8)return;let a=q.v;for(let n=0;n<(e?5:8);n++){let d=n*2.39996+s.x,l=u(d),i=t(d),v=c(.27,.48),z=ee([.029,.11,.08],c(.54,.97)),m=e?7:10,U;for(let V=0;V<=m;V++){let M=V/m,_=v*M,he=v*(.51*t(2.71*M)+.11*M),fe=s.x+l*_,re=s.z+i*_,ie=s.y+he-.013,ge=.0037*(1-M*.77),me=-.54*M*M,xe=.36+.64*t(M*2.12),Te=a(fe-i*ge,ie,re+l*ge,z,xe,me);if(a(fe+i*ge,ie,re-l*ge,z,xe,me),V&&q.strip(U,Te),U=Te,V!==0)for(let Se of[-1,1]){let ze=Se*v*(.047+.17*t(M*C))*c(.83,1.1),we=(.165-.061*M)*v,Ae=fe+l*we-i*ze,Pe=re+i*we+l*ze,Ve=ie+.039*v+.37*(1-M)*we,Le=xe*c(.87,1.14),_e=v*.044,De=Te;for(let Ie=1;Ie<=3;Ie++){let Ce=Ie*.25,Xe=_e*t(Ce*C)*(.78+.36*Ce),Ne=fe+(Ae-fe)*Ce,je=ie+(Ve-ie)*Ce+Xe*.68,ct=re+(Pe-re)*Ce,Ke=a(Ne-l*Xe,je,ct-i*Xe,z,Le*(.61+.28*Ce),me);a(Ne+l*Xe,je-Xe*.45,ct+i*Xe,z,Le*(.82+.26*Ce),me),Ie===1?q.face(De,Ke,Ke+1):q.strip(De,Ke),De=Ke}q.face(De,De+1,a(Ae,Ve,Pe,z,Le*.88,me))}}}}return{cluster:w,canopy:R,bank:X,fern:T}}function Xa(e){let o=e.maps,h=new ft;h.name="\u0421\u0430\u0434 \u043F\u043E\u0434 \u043B\u0443\u043D\u043E\u0439";let f=Me,p=(...g)=>new f(...g),y=Math.PI,x=19770624,c=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,t=(g,S)=>g+(S-g)*c(),u=g=>g[Math.floor(c()*g.length)],k=matchMedia("(pointer:coarse)").matches,A=[],C=[],j=[];function ee(g,S,B,L=!1){let W=document.createElement("canvas");W.width=g,W.height=S,B(W.getContext("2d"),g,S);let oe=new Gt(W);return L&&(oe.wrapS=oe.wrapT=Wt),A.push(oe),oe}let H=ee(256,256,(g,S,B)=>{let L=g.createImageData(S,B);for(let W=0;W<L.data.length;W+=4)L.data[W]=c()*256,L.data[W+1]=c()*256,L.data[W+2]=c()*256,L.data[W+3]=255;g.putImageData(L,0,0)},!0),J={value:0},Z={value:0},q={value:0},ye={t:J,rain:Z,noiseTex:{value:H}},pe=`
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
 `,Y=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function E(g,S,B={}){let L=new Lt({...B,uniforms:{...ye,...B.uniforms},vertexShader:g,fragmentShader:pe+S});return j.push(L),L}function le(g,S,B,L=0){let W=new tt(S,B);return W.name=g,W.renderOrder=L,W.receiveShadow=W.castShadow=!1,h.add(W),C.push(S),W}let O=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,P={value:ee(512,512,(g,S,B)=>{let L=g.createImageData(S,B),W=L.data,oe=7429,se=Float32Array.from({length:65536},()=>(oe=Math.imul(oe,1664525)+1013904223>>>0)/4294967296-.5);function ae(ne,$,G){ne*=G,$*=G;let N=Math.floor(ne),r=Math.floor($),b=N&G-1,D=N+1&G-1,K=(r&G-1)*256,ce=(r+1&G-1)*256;return ne-=N,$-=r,ne*=ne*(3-2*ne),$*=$*(3-2*$),(se[K+b]*(1-ne)+se[K+D]*ne)*(1-$)+(se[ce+b]*(1-ne)+se[ce+D]*ne)*$}for(let ne=0;ne<B;ne++)for(let $=0;$<S;$++){let G=$/S,N=ne/B,r=4*($+ne*S),b=ae(G,N,8)*.051+ae(G,N,32)*.013,D=ae(N,G,8)*.055+ae(N,G,32)*.012;G+=b,N+=D;let K=ae(G,N,8)*.78+.49*ae(G,N,16)+.28*ae(G,N,32)+.17*ae(G,N,64)+.095*ae(G,N,128)+.055*ae(G,N,256);W[r]=W[r+1]=W[r+2]=128+208*K,W[r+3]=255}g.putImageData(L,0,0)},!0)},Q=E(`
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
     ${Y}
   }`,{side:ta,depthWrite:!1,depthTest:!0,uniforms:{vapor:P}}),F=le("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new Pt(2,2,2),Q,98);F.position.y=-250,F.frustumCulled=!1,F.raycast=()=>{};let R=E(`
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
        c+=vec3(.002,.005,.009)*pow(1.-abs(dot(nn,normalize(cameraPosition-wp))),2.)*(.44+split);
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
     ${Y}
   }`,{side:Ye,uniforms:{cedar:{value:o.sugi},granite:{value:o.andesite},rockR:{value:o.andesite_r}}}),I=R.clone();I.uniforms=R.uniforms,I.vertexShader=`varying vec3 treeNormal;
`+R.vertexShader.replace("vTint=tint;","vTint=tint;treeNormal=normal;"),I.fragmentShader=`varying vec3 treeNormal;
`+R.fragmentShader.replace("c=aerial(c,wp);",`
     vec3 Vb=normalize(cameraPosition-wp),Lb=normalize(vec3(.338,.144,-.93));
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
c=aerial(c,wp);`);function X(g=0){let S=[],B=[],L=[],W=[],oe=[];function se(G,N=[1,1,1],r=0,b=0,D=g){return S.push(D),B.push(G.x,G.y,G.z),L.push(...N),W.push(r,b),B.length/3-1}function ae(G,N,r){oe.push(G,N,r)}function ne(G,N,r,b,D,K=D){let ce=se(G,D);se(N,D,1),se(r,K,1,1),se(b,K,0,1),ae(ce,ce+1,ce+2),ae(ce,ce+2,ce+3)}function $(G,N,r=1){let b=new Fe;return b.setAttribute("position",new Be(B,3)),b.setAttribute("tint",new Be(L,3)),N===R?b.setAttribute("kind",new Be(S,1)):b.setAttribute("uv",new Be(W,2)),b.setIndex(oe),G==="\u0410\u0431\u0440\u0438\u043A\u043E\u0441\u044B"&&(b.computeVertexNormals(),N=I),le(G,b,N,r)}return{tri:ae,quad:ne,v:se,put:$}}let T=(g,S)=>g.map(B=>B*S),s=X(),a=X(2),n=X(2),d=X(3);function l(g,S,B,L,W,oe=6){if(B>.038&&g.distanceTo(S)>.28){let G=new Vt([0,.31,.64,1].map((D,K)=>{let ce=g.clone().lerp(S,D),te=K===1||K===2?Math.min(.064,B*.35):0;return ce.x+=te*Math.sin(g.x*12+K*1.32+S.z),ce.z+=te*Math.sin(g.z*11+K*1.76),ce})),N=8,r=G.computeFrenetFrames(N,!1),b=[];for(let D=0;D<=N;D++){let K=[],ce=G.getPointAt(D/N);for(let te=0;te<14;te++){let be=te*2*y/14,ke=r.normals[D].clone().multiplyScalar(Math.cos(be)).addScaledVector(r.binormals[D],Math.sin(be)),Ge=(B+(L-B)*D/N)*(1+.058*Math.sin(5*be+D*.36)+.24*Math.exp(-Math.max(0,ce.y)*5)),Oe=.61+Math.max(0,-ke.z)*1.01+.36*Math.abs(ke.x)+.16*Math.sin(be*4+D*.44);K.push(a.v(ce.clone().addScaledVector(G.getTangentAt(D/N),D===0?-B*.38:D===N?L*.42:0).addScaledVector(ke,Ge),T(W,Oe),0,0,4))}if(b.push(K),D)for(let te=0;te<14;te++){let be=(te+1)%14,ke=b[D-1];a.tri(ke[te],K[te],K[be]),a.tri(ke[te],K[be],ke[be])}}for(let D=0;D<oe;D++)c();return}let se=new f().subVectors(S,g).normalize(),ae=new f().crossVectors(se,Math.abs(se.z)>.94?p(1,0,0):p(0,0,1)).normalize(),ne=new f().crossVectors(se,ae),$;for(let G=0;G<oe;G++){let N=ae.clone().multiplyScalar(Math.cos(2*y*G/oe)).addScaledVector(ne,Math.sin(2*y*G/oe)),r=T(W,.67+Math.abs(N.y)*.13+Math.max(0,-N.z)*1.5+c()*.16),b=_.clone().sub(g),D=Math.max(0,N.dot(b.normalize()))*Math.exp(-.76*_.distanceToSquared(g));r[0]+=D*.136,r[1]+=D*.062,r[2]+=D*.021;let K=a.v(g.clone().addScaledVector(N,B),r);a.v(S.clone().addScaledVector(N,L),r),G||($=K);let ce=G===oe-1?$:K+2;a.tri(K,ce,K+1),a.tri(K+1,ce,ce+1)}}let i=Ka({low:k,shader:E,add:le,finish:Y,texture:ee});function v(g,S,B,L,W,oe,se=0){let ae=t(-.63,.63)*L;i.cluster(g,S,B,L,W,oe,se,ae)}let z=[],m=[.018,.027,.039];function U(g,S,B,L,W){x=Math.abs(Math.floor(S*271353));let oe=Math.sign(g),se=N=>(g>3&&S>-2&&(N.x=Math.max(N.x,3.19)),g<-4&&S>0&&(N.x=Math.min(N.x,-3.96)),N);function ae(N,r,b,D,K){let ce=p(Math.sin(r),Math.cos(r),t(-.34,.34)).normalize(),te=se(N.clone().addScaledVector(ce,b));if(K>1){let be=N.clone().lerp(te,.52);be.x+=Math.cos(te.y*17.13)*b*.047,be.z-=Math.sin(te.x*11.37)*b*.067,l(N,be,D,D*.79,m,6),l(be,te,D*.79,D*.66,m,6)}else l(N,te,D,D*(K?.66:.18),m,4);if(K>0)for(let be=-1;be<=1;be++){let ke=N.clone().lerp(te,be===0?1:t(.63,.99));ae(ke,r*.74+t(-.35,.35)+be*t(.26,.86),b*t(.58,.8),D*t(.49,.71),K-1)}if(K===0||K===1){z.push([N,te,K,g===1]);let be=t(.44,1.51),ke=T([.005,.046,.054],be),Ge=t(.61,1.23)*B/6*(k?1.18:1);if(v(te.x,te.y+.08,te.z,Ge*(g===1?1.02:1.23),Ge*(g===1?.79:.99),ke,c()*.12),g===-.55&&K===0&&te.z>-2.88&&te.y>1.43&&te.y<3.12&&c()<.46&&he++<14){let Oe=.041+.013*c();l(te,te.clone().add(p(0,-.116,0)),.0033,.0021,m,4),me(te.x,te.y-.132,te.z,Oe,Oe*1.05,Oe,[.21,.072,.018],!0)}}}let ne=p(g,-.4,S),$=p(g+W*.53,B*.35,S+.09),G=ne.clone().lerp($,.68);G.x+=.052,G.z-=.12,l(ne,G,L,L*.84,m,9),l(G,$,L*.84,L*.74,m,9);for(let N=-1;N<2;N++){let r=G.clone().lerp($,N===0?1:t(.3,1));ae(r,W*.38+N*t(.31,.77),B*t(.19,.285),L*.59,k?2:3)}}let{sin:V,cos:M}=Math,_=p(-1.07,2.1,1.3),he=0;U(-.55,-2.6,2.85,.15,-.31),U(5.85,-1.89,4.23,.154,.22),U(1,-6.23,2.97,.086,-.24),U(6.87,-8.93,3.55,.14,.12);let fe=E(O,`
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
  ${Y}
 }`,{uniforms:{gravel:{value:o.andesite},loam:{value:o.loam},loamN:{value:o.loam_n},loamR:{value:o.loam_r},gravelN:{value:o.andesite_n}}}),re=le("\u0421\u0430\u0434\u043E\u0432\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430",new ot(24,9.29),fe);re.rotation.x=-y/2,re.position.set(1,-.068,-4.55);for(let[g,S,B,L]of[[-.31,2.38,-2.14,1],[-.83,2.26,-2.34,-1],[-1.28,2.79,-2.53,-1]]){let W=p(g,S,B),oe=p(g+L*.37,S+.026,B+.25),se=p(g+L*.61,S-.109,B+.36);l(W,oe,.024,.014,m),l(oe,se,.013,.003,m),v(se.x,se.y+.137,se.z,.61,.41,[.011,.061,.063],.02);for(let ae=0;ae<(g<-1?1:2);ae++){let ne=se.clone().lerp(oe,.52*ae),$=t(.045,.054),G=ne.clone().add(p(.015*ae,-.056-.073*ae,.061));l(ne,G,.004,.002,m,4),me(G.x,G.y-.026,G.z,$,$*1.04,$,[.244,.086,.016],!0)}}let ie=g=>1.1-.4353*g+.165*V(g*1.46),ge=g=>.18-.297*g+.042*V(2.1*g);function me(g,S,B,L,W,oe,se,ae=!1){let ne=ae?10:7,$=ae?7:4,G=c()*6.28,N;for(let r=0;r<=$;r++){let b=[],D=y*(r/$-.5);for(let K=0;K<ne;K++){let ce=y*2*K/ne,te=M(D)*(ae?1:t(.82,1.12)),be=.59+.43*V(D)+.23*M(ce-1.6)*te,ke=T(se,be);ae&&(ke[1]*=.87+.23*M(ce),ke[2]+=.012),b.push(s.v(p(g+L*te*V(ce+G),S+W*V(D),B+oe*te*M(ce+G)),ke,0,0,ae?0:1)),r&&K&&(s.tri(N[K-1],N[K],b[K]),s.tri(N[K-1],b[K],b[K-1]))}r&&(s.tri(N[ne-1],N[0],b[0]),s.tri(N[ne-1],b[0],b[ne-1])),N=b}}for(let g of[-1,1])for(let S=-.05;S>-8.45;){let B=t(.073,.131);me(ge(S)+g*(.14+B*.63),-.051,S,B,B*.66,B*1.27,T([.038,.073,.105],t(.76,1.19))),S-=B*2.14}for(let g=0;g<60;g++){let S=t(-7.9,-.08),B=ie(S)+u([-1,1])*t(.46,.79),L=t(.017,.046);me(B,-.063,S,L,L*.5,L,[.052,.085,.107])}for(let g=0;g<90;g++){let S=t(-8.2,-.18),B=c()>.51?ie(S)+t(1.08,3.8):ge(S)-t(.51,4),L=t(.37,1.14);v(B,-.08+L*.21,S,L,L*.77,T([.008,.048,.045],t(.45,1.15)))}for(let g=0;g<17;g++){let S=t(-5.4,-.17),B=c()>.52?ie(S)+t(.76,1.2):ge(S)-t(.34,.83);i.fern(p(B,-.062,S))}i.bank((g,S)=>{let B=-.06-6.92*(S-1.035)/.925,L=g<3.14?ie(B)+.69+1.42*(g/3.14)**2:ge(B)-.26-1.86*((g-3.14)/3.14)**2;return p(L,-.054,B)});let xe=x;x=31577;for(let[g,S,B,L,W]of[[-2,-12,2,4.1,2.1],[.5,-13,2.15,3.8,1.66],[1.94,-10.65,2.51,2.3,1.6],[8.68,-11.8,2.26,3.18,2.22],[10.75,-14.7,2.12,3,1.35],[12.87,-10.9,2.53,3.77,2.76],[13.93,-4.7,3.17,4.1,3.4]])for(let oe=0;oe<10;oe++){let se=oe*2.4,ae=Math.sqrt(oe/10),ne=ae*M(se),$=ae*V(se);v(g+ne*L*.39,B+$*W*.38,S+t(-.51,.51),L*t(.43,.75),W*t(.47,.81),T([.005,.023,.05],.87+.28*$))}let Te=[[.98,-7.84,.77,1.93],[2.12,-7.77,1.03,1.31],[3.04,-7.72,.59,.79],[6.38,-7.72,.67,.87],[7.09,-7.66,1.05,1.17],[8.65,-7.11,.58,1.51],[10.6,-7.71,1.48,1.74],[3.45,-3.07,1.04,1.24],[2.96,-1.21,.77,1.14],[11.59,-2.16,1.13,1.05],[11.62,-.69,.55,.88],[5.3,-4.93,.64,1.03],[-1.85,-7.2,2.31,1.63],[-1.04,-7.45,1.64,1.63],[-.18,-7.65,1.21,1.7],[-1.75,-5.45,1.15,1.24],[-1.62,-3.85,.94,1.1],[6.76,-7.78,1.6,1.5]];for(let[g,S,B,L]of Te){let W=g>11;for(let oe=0;oe<11;oe++){let se=t(-.43,.43),ae=t(-.18,.18),ne=B*(.89-.78*Math.abs(se))*t(.61,1.14),$=g+(W?ae:se*L),G=S+(W?se*L:ae);v($,ne*.41,G,L*t(.51,.91),ne*1.52,[.004,.032,.039]),v($,ne*.84,G,L*t(.23,.51),ne*.62,T([.008,.057,.063],t(.7,1.18)))}}for(let g=0;g<25;g++){let S=1.57+g*.329,B=-12.04+.21*M(g*1.76),L=.36+.23*(.5+.5*V(g*1.24))+.17*M(g*.53);v(S,L*.48-.04,B,.59,L+.19,[.014,.055,.073])}x=xe,i.canopy();let Se=X(),ze=ee(128,256,(g,S,B)=>{let L=g.createImageData(S,B);for(let W=0;W<B;W++)for(let oe=0;oe<S;oe++){let se=oe/S,ae=1-W/B,ne=6.4*ae-1.11*se+.58*se*se,$=Math.exp(-150*(ne-Math.floor(ne)-.5)**2)+Math.exp(-se*41),G=.53*V(37*ae+4*V(5*se))+.34*M(22*se+13*ae)+.13*V(785*se+48*ae),N=(oe+W*S)*4;L.data.set([Math.min(255,132+41*G+46*$),Math.min(241,151+24*G+38*$+21*se),Math.min(255,123+65*$+23*G),255],N)}g.putImageData(L,0,0)}),we=E(`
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
      ${Y}
    }`,{side:Ye,uniforms:{cuticle:{value:ze}}});function Ae(g,S,B,L,W,oe,se=!1){let ae=Math.sin(oe*86.31),ne=Math.cos(oe*21.43),$=se?3:k||g.z<-3.4?7:11,G;for(let N=0;N<=$;N++){let r=N/$,b=Math.sin(r*y),D=Math.pow(Math.max(0,b),.79)*L*(.324-.076*r)*(N%2?.97:1.015),K=L*(.22*b-r*(.124+.32*ae)),ce=g.clone().add(p(S*r*L,K,B*r*L)),te=.56+.57*r+.11*b,be=Se.v(ce,T(W,te*1.14),0,r);for(let ke of[-1,1]){let Ge=ke*D,Oe=ce.clone().add(p(-B*Ge,D*(.19+ne*ke*.44),S*Ge));Se.v(Oe,T(W,te*(.89+ke*ne*.21)),ke,r)}if(N)for(let ke of[1,2])Se.tri(be,be+ke,G),Se.tri(be+ke,G,G+ke);G=be}}let Pe=X();function Ve(g,S,B,L,W,oe=null){let se=p(g,S,B),ae=oe||p(g+.055,-.068,B+.037),ne=ae.clone().lerp(se,.63);oe?(ne.y+=.105,l(ae,ne,.012,.005,[.009,.046,.039]),l(ne,se,.005,.0027,[.009,.058,.044])):l(ae,se,.0042,.0027,[.009,.066,.044]);for(let K=0;K<8;K++){let ce=K/9,te=K*2.39+B,be=ce<.63?ae.clone().lerp(ne,ce/.63):ne.clone().lerp(se,(ce-.63)/.37);Ae(be,M(te),V(te),t(.091,.152)*(oe?1.38:1.1),oe?[.009,.053,.052]:[.019,.096,.065],te)}let $=oe?12:14;L*=.91;let G=p(.33*V(3*g+B),.82,.34+.43*M(6*g-B)).normalize(),N=p(0,0,1).cross(G).normalize(),r=G.clone().cross(N),b=k||B<-5?3:4,D=k||B<-5?4:6;for(let K=0;K<$;K++){let ce=K*2.39996+g*17,te=(K+.5)/$,be=N.clone().multiplyScalar(M(ce)).addScaledVector(r,V(ce)),ke=G.clone().cross(be),Ge=.84+.23*ke.z-.16*ke.x+.12*V(K*27),Oe;for(let Je=0;Je<=b;Je++){let We=Je/b,vt=[];for(let Qe=0;Qe<=D;Qe++){let He=Qe*2/D-1,Zt=Math.sqrt(Math.max(0,1-He*He)),uo=(.21+.667*te)*(.05+.95*V(2.12*We)),Jt=(.14+.88*te)*(.015+.94*We+.04*We**4)-.265*He*He*te*We,qt=-.48+We*(1.29-.35*te+.085*V(ce*5))+.31*Zt*We-.24*te*We**4+.046*V(8*He+K)*We**2,_t=se.clone().addScaledVector(be,L*uo*He).addScaledVector(ke,L*Jt).addScaledVector(G,L*qt),gt=(.285+.64*We+.23*te+.21*We**5)*Ge*(1-.18*He*He);vt.push(Pe.v(_t,[W[0]*gt,W[1]*gt+.008*We**4,W[2]*gt+.014*We**3])),Je&&Qe&&(Pe.tri(Oe[Qe-1],Oe[Qe],vt[Qe]),Pe.tri(vt[Qe-1],Oe[Qe-1],vt[Qe]))}Oe=vt}}}for(let[g,S,B,L]of[[2.24,-.61,5,[.28,.157,.18]],[2.98,-1.54,4,[.205,.021,.047]],[.16,-1.74,5,[.227,.026,.057]],[-.59,-.34,4,[.21,.041,.086]],[4.32,-5.22,4,[.222,.124,.166]]])for(let W=0;W<B;W++)Ve(g+t(-.18,.19),t(.18,.56),S+t(-.15,.15),t(.041,.06),L);x=78143;for(let[g,S,B,L]of[[1.82,-7.46,1.08,4],[6.81,-7.27,.92,5],[10.33,-7.23,1.49,4],[3.38,-3.04,1.01,7],[2.86,-1.68,.85,7],[2.84,-.63,.69,6],[5.01,-4.64,.8,4],[-1.13,-6.62,1.6,9],[.16,-6.72,1.04,7],[-1.43,-4.48,1.1,5],[6.42,-7.11,1.61,8],[2.65,-7.02,.71,5]]){let W=p(g,-.06,S);for(let oe=0;oe<L;oe++){let se=Math.sin(oe*2.4)*.43,ae=t(-.18,.18),ne=B*(oe===0?1:t(.48,.91)),$=g<6&&oe%3===0?[.26,.162,.183]:[.295,.016,.047];Ve(g+(g>11?ae:se),ne,S+(g>11?se:ae),t(.054,.084),$,W)}}let Le=x;x=804219;let _e=[],De=[],Ie=[],Ce=[],Xe=[],Ne=p(.338,.144,-.93).normalize();function je(g,S,B,L,W){let oe=S.clone().sub(g).normalize(),se=p(-V(B),0,M(B)),ae=g.distanceTo(S)+L*1.14;for(let ne=0;ne<(k?1:2);ne++){let $=se.clone().applyAxisAngle(oe,B*13.4+ne*1.57),G=$.clone().cross(oe),N=Ce.length/24%4,r=_e.length/3;for(let b=0;b<=2;b++)for(let D=-1;D<=1;D++){let K=b/2,ce=g.clone().addScaledVector(oe,ae*K).addScaledVector($,ae*D*.42).addScaledVector(G,-ae*D*D*.11);ce.y+=.043*b*(2-b)-.037*K*K,_e.push(...ce.toArray()),De.push((N%2+.5+.49*D)/2,((N>>1)+.012+.976*K)/2),Xe.push($.dot(Ne),oe.dot(Ne)),Ie.push(K,3*g.x+1.6*g.z+g.y,W*(1+.28*$.y),D);let te=r+3*b+D+1;D>-1&&b>0&&Ce.push(te-4,te-3,te,te-4,te,te-1)}}}function ct(){let g=ee(512,512,L=>{let se=new Uint8ClampedArray(1048576),ae=new Float32Array(512*512),ne=new Uint8Array(512*512*4);for(let $=0;$<256;$++)for(let G=0;G<256;G++){let N=$/256,r=G/256*2-1,b=Math.pow(Math.max(0,Math.sin(Math.PI*(N-.085)/.91)),.68)*(1.26-.6*N);if(N<.085||N>.995||Math.abs(r)>b)continue;let D=.64+.29*N+.13*r+.14*Math.exp(-Math.abs(r)*35)+.12*(Math.abs(r)/b)**5+.04*Math.cos(38*(N-Math.abs(r)*.23));se.set([68*D,190*D,164*D,255],4*($*512+G))}for(let $=0;$<4;$++){Ga({seed:734+$*23,cardLeaves:12+$*2,youngBark:"#364545"},{width:.33},{n:512,albedo:se,height:ae,orm:ne},!1);let G=L.createImageData(256,256);for(let b=0;b<256;b++)G.data.set(se.subarray((b*512+256)*4,(b*512+512)*4),(255-b)*256*4);let N=G.data,r=(b,D)=>b<0||b>=256||D<0||D>=256?0:N[(D*256+b)*4+3]/255;for(let b=0;b<256;b++)for(let D=0;D<256;D++){let K=4*(b*256+D);if(!N[K+3])continue;let ce=0,te=0;for(let be=1;be<=5;be++)ce+=r(D-be,b)-r(D+be,b),te+=r(D,b+be)-r(D,b-be);N[K]=128+25*ce,N[K+2]=128+25*te}L.putImageData(G,$%2*256,(1-($>>1))*256)}}),S=new Fe;for(let[L,W,oe]of[["position",_e,3],["uv",De,2],["twig",Ie,4],["sunUV",Xe,2]])S.setAttribute(L,new Be(W,oe));S.setIndex(Ce),S.computeVertexNormals();let B=E(`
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
    
    vec3 c=leaf.g*vec3(.01575,.109,.1183)*light;
    float waxiness=clamp(.65-.31*leaf.g+.18*rain,.28,.8);
    float rim=max(0.,dot(2.*leaf.rb-vec2(1.004*leaf.a),ray))*(.62+.69*waxiness);
    float exposure=smoothstep(1.96,3.05,wp.y+.29*(wp.x-.74));
    c+=vec3(.055,.122,.184)*.67*rim*light*(.12+.88*exposure)*(1.-rain*.6);
    
    // Broad response on the curved spray. The atlas gradient describes edges only.
    vec3 V=normalize(cameraPosition-wp),L=normalize(vec3(.338,.144,-.93));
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
    
    gl_FragColor=vec4(aerial(c,wp)*(1.-rain*.18),leaf.a*.93);
    ${Y}
   }`,{side:Ye,transparent:!0,depthWrite:!1,uniforms:{atlas:{value:g}}});B.forceSinglePass=!0,le("\u0412\u0435\u0442\u043E\u0447\u043A\u0438 \u0430\u0431\u0440\u0438\u043A\u043E\u0441\u0430",S,B,2)}function Ke(g,S,B,L,W,oe=!1){let se=g.clone().add(p(M(S)*B,B*t(-.59,.66),V(S)*B)),ae=g.clone().lerp(se,.5);if(ae.y+=.043,oe){je(g,se,S,L,W);for(let ne=0;ne<25;ne++)c();return}l(g,ae,.004,.0029,[.009,.035,.038],4),l(ae,se,.003,.0013,[.01,.042,.044],4);for(let ne=0;ne<6;ne++){let $=(ne+1)/6,G=$<.5?g.clone().lerp(ae,$*2):ae.clone().lerp(se,2*$-1),N=S+(ne===5?0:(ne%2?1:-1)*t(.68,1.35)),r=T([.015,.104,.091],W*t(.51,1.13)*(.76+.41*$));Ae(G,M(N),V(N),L*t(.67,1.12),r,N,!0)}}for(let[g,S,B]of z)if(!(g.z<-8||g.y<.8||g.x>6.6||g.x<-1.45)&&!(B===0&&c()<.56))for(let L=0;L<(B?3:2);L++){let W=g.clone().lerp(S,t(.19,1));Ke(W,t(0,6.28),t(.14,.29),t(.104,.169),.53+.25*c(),!0)}let It=x;x=79123;for(let[g,S,B,L]of z){if(!L||B||S.y<(k?1.64:1.97))continue;let W=k?3:2;for(let oe=0;oe<W;oe++){let se=t(-.76,.76)+(oe%2?Math.PI:0),ae=t(.09,.225),ne=S.clone().add(p(M(se)*ae,t(.083,.254),V(se)*ae+.048));je(S,ne,se,t(.09,.146),t(.42,.82))}}x=It,ct();for(let[g,S,B,L]of Te)if(!(g>7.5||g<-2))for(let W=0;W<(k?6:11);W++){let oe=W*2.4,se=p(g+M(oe)*L*.29,B*t(.24,.81),S+V(oe)*L*.28);l(p(g,-.06,S),se,.005,.002,[.012,.037,.036],4),Ke(se,oe,t(.13,.25),t(.084,.153),.42+.36*c())}for(let g=0;g<(k?170:340);g++){let S=t(-7.93,-.23),B=c()<.52?1:-1,L=ie(S)+B*(.21+.53*Math.sqrt(c()));if(Math.abs(L-ge(S))<.32)continue;let W=t(.004,.024),oe=c()*6.28,se=T(u([[.037,.056,.073],[.094,.109,.126],[.074,.089,.092]]),t(.62,1.27)),ae=s.v(p(L,-.067+W*.36,S),se),ne=[];for(let $=0;$<5;$++){let G=oe+$*1.257,N=W*t(.76,1.37);ne.push(s.v(p(L+N*M(G),-.067,S+.69*N*V(G)),T(se,.57-.27*V(G))))}for(let $=0;$<5;$++)s.tri(ae,ne[$],ne[($+1)%5])}for(let g=0;g<56;g++){let S=t(-7.4,-.17),B=ie(S)+(g%2?1:-1)*t(.4,.8);if(Math.abs(B-ge(S))<.34)continue;let L=c()*6.28,W=t(.029,.086),oe=T(u([[.103,.069,.032],[.033,.061,.039],[.074,.05,.024]]),t(.53,1.29)),se=p(B,-.065,S),ae=p(M(L),0,V(L)),ne=p(-V(L),0,M(L)),$;for(let G=0;G<5;G++){let N=V(G*.7854)*W*.23,r=se.clone().addScaledVector(ae,W*G*.25);r.y+=N*.29;let b=s.v(r,T(oe,1.24));for(let D of[-1,1])s.v(r.clone().addScaledVector(ne,D*N).add(p(0,N*.16,0)),T(oe,.86+.22*D));if(G)for(let D of[1,2])s.tri(b,b+D,$),s.tri(b+D,$,$+D);$=b}}x=Le,Se.put("\u0420\u043E\u0437\u043E\u0432\u044B\u0435 \u043A\u0443\u0441\u0442\u044B",we),Pe.put("\u0427\u0430\u0439\u043D\u044B\u0435 \u0440\u043E\u0437\u044B",R),a.put("\u0410\u0431\u0440\u0438\u043A\u043E\u0441\u044B",R),s.put("\u0420\u0435\u0447\u043D\u044B\u0435 \u043A\u0430\u043C\u043D\u0438 \u0438 \u043F\u043B\u043E\u0434\u044B",R),x=93501;let qe=X();for(let g=0;g<39;g++){let S=t(-2.2,3.8),B=t(-.14,1.65),L=t(-6.48,-1.2),W=t(.016,.029),oe=[c(),c(),c()];qe.quad(p(S-W,B-W,L),p(S+W,B-W,L),p(S+W,B+W,L),p(S-W,B+W,L),oe)}for(let g=0;g<15;g++){let S=t(.47,2.81),B=t(-5.41,-2.31),L=t(.01,.48),W=t(.008,.015),oe=[c(),c(),c()];qe.quad(p(S-W,L-W,B),p(S+W,L-W,B),p(S+W,L+W,B),p(S-W,L+W,B),oe)}let Nt=E(`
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
      ${Y}
    }`,{transparent:!0,blending:mo,depthWrite:!1,side:Ye});return qe.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",Nt,2),e.scene.add(h),{group:h,update(g,S,B,L,W){L||(J.value=g),Z.value=B}}}function Oa(e){let{mat:o,paint:h,maps:f}=e,{PI:p,sin:y,cos:x}=Math,c=784132,t,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,k="#a73939",A="#cb6351",C="#782437",j="#30243a",ee="#253b50",H="#3d6773",J="#779180",Z="#e9cd98",q="#c99055",ye="#723d37",pe="#ceb082";function Y(a,n,d,l,i){t.save(),t.translate(a,n),t.rotate(l),t.scale(d,d),i(),t.restore()}function E(a,n,d,l,i){t.fillStyle=i,t.fillRect(a,n,d,l)}function le(a,n,d,l=1){t.beginPath();for(let i=0;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),a&&(t.fillStyle=a,t.fill()),d&&(t.lineWidth=l,t.strokeStyle=d,t.stroke())}function O(a,n,d=8,l,i=1,v=1){let z=[];for(let m=0;m<d;m++){let U=2*p*m/d,V=a*(m%2?v:1);z.push(x(U)*V,y(U)*V)}le(n,z,l,i)}function de(a,n,d){for(let l=0;l<a;l++)Y(0,0,1,(l+n)*p*2/a,()=>d(l))}function P(a,n,d,l,i){Y(a,n,d/100,0,()=>{O(99,l,16,j,4,.85),O(89,i,16,pe,3,.8),O(79,l,16,j,2,.77),de(8,0,v=>{le(v%2?q:Z,[31,0,56,-12,74,0,56,12],j,2),Q(57,0,8,v%2?k:H)}),O(36,i,8,pe,4),O(29,ee,8,j,3),O(26,A,12,Z,2,.48),O(10,q,6,j,2)})}function Q(a,n,d,l){Y(a,n,d,0,()=>O(1,l,4))}function F(a,n,d,l,i,v,z){for(let m=0;m<4;m++){let U=(m%2?n:a)-2*d,V=Math.max(2,Math.round((U-l)/(1.11*l))),M=(U-l)/V;Y([d,a-d,a-d,d][m],[d,d,n-d,n-d][m],1,p*m/2,()=>{E(0,0,U,l,i),E(0,0,U,l*.075,v),E(0,l*.91,U,l*.07,v);for(let _=0;_<V;_++)Y(l*.5+M*_,l*.49,l/20,0,()=>{O(8,_%2?z:v,4,j,1),O(5,_%2?j:C,4),O(2,v,4),E(9,-1.5,3,3,z)})})}}function w(a,n,d){Y(a,n,d/100,p/4,()=>{let l=[0,-100,30,-100,30,-80,54,-80,54,-54,80,-54,80,-30,100,-30,100,0],i=[];de(4,0,v=>{for(let z=0;z<l.length;z+=2){let m=p*.5*v,U=l[z],V=l[z+1];i.push(U*x(m)-V*y(m),U*y(m)+V*x(m))}}),le(ee,i,j,7),le(null,i,q,3),Y(0,0,.92,0,()=>le(C,i,Z,2)),de(4,0,()=>{le(ee,[0,40,22,66,21,78,8,78,8,69,15,69,0,57,-15,69,-8,69,-8,78,-21,78,-22,66],pe,2),Q(0,74,8,q),Q(0,74,4,j)}),P(0,0,57,H,k)})}function R(a,n,d){E(0,0,a,n,d?C:k);for(let l=0;l<n/46;l++)for(let i=0;i<a/46;i++){let v=(i+.5*(l%2))*46,z=l*46;Y(v,z,1,p/4,()=>{O(19,null,4,d?"#913641":"#ba5144",2),O(9,d?k:C,8,ye,1,.48),O(3,q,4)})}for(let[l,i,v]of[[0,0,0],[a,0,p/2],[a,n,p],[0,n,-p/2]])Y(l,i,1,v,()=>{le(ee,[0,0,284,0,0,284],q,7),le(H,[0,0,238,0,0,238],k,7),P(96,96,39,C,A),P(161,99,16,ee,q),P(99,161,16,ee,q)});if(d){w(288,384,163);for(let l of[-1,1]){P(288,384+l*240,61,ee,q);for(let i of[-1,1])P(288+136*i,384+l*154,38,H,k)}}else{for(let l of[247,512,777]){w(l,256,l===512?135:107);for(let i of[-1,1])P(l,256+i*149,24,ee,k)}for(let l of[380,644])for(let i of[-1,1])P(l,256+i*102,40,j,q),Y(l,256+i*40,1,0,()=>O(26,H,8,pe,2,.5))}E(0,0,a,9,j),E(0,n-9,a,9,j),E(0,0,9,n,j),E(a-9,0,9,n,j),F(a,n,8,13,C,pe,A),F(a,n,23,37,ee,q,A),F(a,n,62,14,ye,Z,H)}function I(){E(0,0,512,512,"#385870"),Y(256,256,1,0,()=>{O(219,null,84,J,6),O(145,null,72,q,4),de(8,.5,a=>{Y(0,171,1,0,()=>{for(let n of[-1,1])t.save(),t.scale(n,1),le(J,[0,33,24,39,47,19,51,-6,32,1,22,22],j,3),le(q,[4,30,31,20,45,2,33,24]),t.restore();P(0,-29,46,a%2?C:k,a%2?q:A)})}),P(0,0,96,C,A)});for(let a of[72,440])for(let n of[72,440])P(a,n,46,C,pe);F(512,512,2,23,C,q,J)}function X(){E(0,0,512,512,"#b06746");for(let a=-1;a<=3;a++)for(let n=-1;n<3;n++)Y(86+a*171,134+n*246+a%2*123,1,0,()=>{for(let[d,l]of[[1,pe],[.9,C],[.74,H],[.59,ee],[.49,k],[.37,q],[.26,j],[.15,J]])Y(0,0,d,0,()=>le(l,[0,-153,24,-65,39,-88,42,-40,72,-23,84,0,54,23,38,79,22,65,0,137,-22,65,-38,79,-54,23,-84,0,-72,-23,-42,-40,-39,-88,-24,-65]))})}function T(){E(0,0,512,512,C);let a=0;for(let n=0;n<3;n++)for(let[d,l]of[[27,k],[4,q],[6,j],[9,Z],[29,H],[4,j],[9,A],[13,q],[3,Z],[11,ye],[3,Z],[5,k],[18,ee],[6,J],[20,C],[4,q]]){if(E(0,a,512,d,l),d>14)for(let i=0;i<32;i++)Q(i*16,a+d*.5,4,l===k?C:q);a+=d}}function s(a,n,d,l=!1){let i=h(a,n,m=>{let U=document.createElement("canvas");U.width=a,U.height=n,t=U.getContext("2d",{willReadFrequently:!0}),t.lineJoin="round",d();let V=t.getImageData(0,0,a,n),M=V.data.slice(),_=V.data,he=Int32Array.from({length:a},(re,ie)=>Math.round((u()-.5)*(l?18:1.55)+1.4*y(ie*.054)+y(ie*.18))),fe=Float32Array.from({length:4096},()=>u()-.5);for(let re=0;re<n;re++){let ie=Math.round(1.3*y(re*.048)+.55*y(re*.18)+u()*1.7-.85),ge=u()*11-5+(re%3===0?-8:3),me=re>>4,xe=re%16/16,Te=me*64,Se=Te+64;for(let ze=0;ze<a;ze++){let we=(ze+re*a)*4,Ae=ze>>4,Pe=ze%16/16,Ve=((1-Pe)*fe[Te+Ae]+Pe*fe[Te+Ae+1])*(1-xe)+((1-Pe)*fe[Se+Ae]+Pe*fe[Se+Ae+1])*xe,Le=(Math.max(0,Math.min(a-1,ze+ie))+a*Math.max(0,Math.min(n-1,re+he[ze])))*4,_e=ge+u()*22-10+((ze+(re>>1&1))%3===0?-8:4);_[we]=M[Le]+_e+Ve*33,_[we+1]=M[Le+1]+_e+Ve*20,_[we+2]=M[Le+2]+_e+Ve*9}}m.putImageData(V,0,0)}),v=o(16777215,{map:i,roughness:.99,normalMap:f.linen_n,roughnessMap:f.linen_r});v.normalScale.set(.43,.43),v.aoMap=f.linen_r,v.aoMapIntensity=.66;let z=v.onBeforeCompile;return v.customProgramCacheKey=()=>"woven-linen-v1",v.onBeforeCompile=(m,U)=>{z.call(v,m,U),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
      float nap=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=reflectedLight.indirectDiffuse*nap*.32;
      #include <opaque_fragment>`)},v}return{rug:s(1024,512,()=>R(1024,512,!1)),wall:s(576,768,()=>R(576,768,!0)),suzani:s(512,512,I),ikat:s(512,512,X,!0),bolster:s(512,512,T)}}function Ya(e,o){let{mat:h,mesh:f,paint:p,maps:y,turned:x,ring:c,ball:t,smudge:u,add:k,combine:A}=e,C=Math.PI,j=k(new ft,0,0,0,o),ee="#173568",H="#f7f0d7",J="#daad60",Z=p(1024,256,(a,n,d)=>{let l=a.createLinearGradient(0,0,0,d);for(let[z,m]of[[0,"#112440"],[.25,"#173970"],[.64,"#204881"],[1,"#0e2451"]])l.addColorStop(z,m);a.fillStyle=l,a.fillRect(0,0,n,d);for(let z of[28,219])a.fillStyle=H,a.fillRect(0,z,1024,6),a.fillStyle=J,a.fillRect(0,z+10,1024,3);function i(z,m=H,U=4){a.strokeStyle=m,a.lineWidth=U,a.stroke(new Path2D(z))}function v(z,m=H){a.fillStyle=m,a.fill(new Path2D(z))}a.lineCap=a.lineJoin="round";for(let z=0;z<4;z++){a.save(),a.translate(128+z*256,130);for(let m of[-1,1])a.save(),a.scale(m,1),i("M 0 77 C 23 30 85 81 110 26 Q 118 3 98 -9 T 80 13 Q 85 22 94 12"),v("M 5 46 Q 24 33 37 15 Q 56 -11 73 -4 Q 54 3 51 20 Q 49 39 5 46"),v("M 53 46 Q 69 44 82 31 Q 76 48 53 46"),i("M 46 -40 Q 72 -69 91 -46 C 120 -13 128 -50 128 -69",H,4.6),v("M 18 -59 Q 36 -82 65 -77 Q 49 -59 18 -59",J),a.restore();v("M 0 34 C -9 23 -34 26 -41 7 C -74 -11 -43 -47 -20 -41 Q 0 -81 20 -41 C 44 -49 72 -11 41 7 C 36 26 9 23 0 34"),i("M 0 27 Q 5 -11 -21 -36 M 0 20 Q 4 -14 21 -36 M 0 21 Q -20 -3 -42 6 M 0 21 Q 20 -3 42 6",ee,3.8),i("M 0 53 Q 0 24 0 16",J,5),a.fillStyle=H;for(let m of[-110,110])a.beginPath(),a.arc(m,57,4,0,2*C),a.fill();a.restore()}});Z.wrapS=Wt;let q={normalMap:y.enamel_n,normalScale:new Ee(.055,.055),roughness:.31,roughnessMap:y.enamel_r},ye=h(1653106,q),pe=h(16777215,{...q,map:Z}),Y=h(16445913,q),E=h(15842415,{roughness:.29,metalness:.45,roughnessMap:y.brass_r}),le=h(14068871,{map:y.brass,normalMap:y.brass_n,normalScale:new Ee(.15,.15),roughness:.59,metalness:.32,roughnessMap:y.brass_r}),O=h(7813401,{roughness:.154,metalness:.05}),de=h(11493415,{roughness:.22});function P(a,n,d,l,i,v,z){let m=x(a,n,d,l,i,j,72),{uv:U,position:V}=m.geometry.attributes;if(n===pe)for(let M=0;M<U.count;M++)U.setY(M,Ue.clamp((V.getY(M)-v)/(z-v),.005,.995));return m}P([[0,0],[.249,0],[.265,.002],[.285,.016],[.289,.022],[.288,.025],[.283,.026],[.28,.019],[.269,.012],[.253,.006],[0,.006]],le,0,0,0);for(let[a,n,d]of[[.285,.024,.0021],[.255,.008,.0013],[.242,.0062,7e-4],[.236,.0062,65e-5]])c(0,n,0,a,d,E,j);let Q=.022,F=-.084,w=.0065,R=(a,n)=>P(a,n,Q,w,F,.009,.166);R([[0,0],[.046,0],[.05,.006],[.049,.011],[.073,.022],[.09,.043],[.099,.071],[.098,.097],[.086,.12],[.065,.139],[.058,.151],[.059,.157],[.063,.16],[.056,.161],[.05,.152],[0,.15]],pe),R([[0,.155],[.054,.155],[.064,.161],[.063,.166],[.046,.173],[.028,.187],[.012,.192],[.009,.199],[0,.198]],ye);for(let[a,n,d]of[[.006,.049,.0017],[.158,.061,.0014],[.166,.0618,.0016],[.189,.021,.0011],[.198,.011,.0014]])c(Q,w+a,F,n,d,E,j);t(Q,w+.207,F,.014,.013,.014,ye,j),t(Q,w+.218,F,.006,.003,.006,E,j);function I(a,n,d){let l=new Vt(a.map(([_,he,fe])=>new Me(_,he,fe))),i=38,v=18,z=l.computeFrenetFrames(i,!1),m=[],U=[],V=[];for(let _=0;_<=i+(d?3:0);_++){let he=Math.min(i,_),fe=l.getPointAt(he/i),re=he/i*(n.length-1),ie=Math.min(Math.floor(re),n.length-2),ge=Ue.lerp(n[ie],n[ie+1],re-ie);_>i&&(ge-=[0,7e-4,.003,.004][_-i],fe.addScaledVector(z.tangents[i],[0,.001,0,-.021][_-i]));for(let me=0;me<=v;me++){let xe=me/v*2*C,Te=fe.clone().addScaledVector(z.normals[he],Math.cos(xe)*ge).addScaledVector(z.binormals[he],Math.sin(xe)*ge);if(m.push(Te.x,Te.y,Te.z),V.push(me/v,_/i),me*_){let Se=_*(v+1)+me;U.push(Se-v-2,Se-v-1,Se,Se-v-2,Se,Se-1)}}}let M=new Fe;if(M.setAttribute("position",new Be(m,3)),M.setAttribute("uv",new Be(V,2)),M.setIndex(U),M.computeVertexNormals(),f(M,ye,Q,w,F,j),d){let _=l.getPointAt(1),he=z.tangents[i];c(Q+_.x,w+_.y,F+_.z,n.at(-1),.0014,E,j).quaternion.setFromUnitVectors(new Me(0,0,1),he)}}I([[-.068,.127,0],[-.125,.149,0],[-.155,.124,0],[-.146,.083,0],[-.077,.036,0]],[.015,.0105,.0108,.0103,.014],!1),I([[.075,.064,0],[.109,.083,0],[.128,.123,0],[.146,.162,0],[.168,.171,0]],[.028,.021,.013,.011,.014],!0),u(j,Q,.0069,F,.27,.25,.92);let X=[[-.152,.019],[-.018,.148],[.149,.058]];for(let[a,n]of X){P([[0,0],[.024,0],[.025,.002],[.024,.008],[.033,.012],[.047,.023],[.055,.038],[.061,.055],[.062,.056],[.061,.057],[.059,.057]],pe,a,.0064,n,.005,.06),P([[.06,.057],[.058,.056],[.051,.039],[.044,.027],[.032,.017],[0,.012]],Y,a,.0064,n);for(let[l,i]of[[.061,.0565],[.024,.003]])c(a,.0064+i,n,l,.001,E,j);P([[.0536,.045],[.051,.044],[0,.044]],O,a,.0064,n),c(a,.0064+.0444,n,.0524,68e-5,de,j),u(j,a,.0064+3e-4,n,.127,.121,.86)}A(j);let T=p(64,64,a=>{let n=a.createRadialGradient(32,32,0,32,32,31);n.addColorStop(0,"#fff"),n.addColorStop(1,"#fff0"),a.fillStyle=n,a.fillRect(0,0,64,64)}),s=Array.from({length:18},()=>{let a=new fa({map:T,color:16771010,depthWrite:!1,transparent:!0,opacity:0});return k(new ua(a),0,0,0,j)});return function(n){s.forEach((d,l)=>{let i=(n*.31+l/18)%1;d.position.set(-.018+.016*Math.sin(6*i+n*1.35)*i+.009*i,.056+i*.167,.148+.011*i*Math.cos(8*i+n)),d.scale.set(.021+.068*i,.036+.071*i,1),d.material.opacity=.026*Math.sin(i*C)})}}function Ha(e,o){let{rand:h,rod:f,thread:p,mat:y,mesh:x,ball:c,combine:t}=e,u=Math.PI,{cos:k,sin:A}=Math,C=y(5650209),j=y(6509352);for(let O of[-.64,-1.28])f([-.92,2.38,O],[3.6,2.38,O],.024,C,o);for(let O=-.82;O<3.6;O+=.6)f([O,2.36,.1],[O,2.36,-1.38],.021,C,o);let ee=[],H=[],J=[],Z=[],q=[],ye=y(3943513,{roughness:.43});for(let O of[.139,2.26]){p(Array.from({length:42},(de,P)=>[O+.114*A(P*.36),P*.057,.058+.094*k(P*.36)]),.024,C,o);for(let de of[-1,1])for(let P=0;P<3;P++){let Q=O,F=-P*.73-.17,w=[];for(let R=0;R<20;R++){let I=R/20,X=O+de*1.52*I,T=2.321+.048*A(R*.73)-.12*A(u*I),s=F-.33*I+.088*A(R*1.7),a=Math.max(0,1-Math.abs(X-.39*(4.1-s))/.91);if(T+=.265*a,w.push([X,T,s]),!(a>.56)){if(R%3===0&&h()<.187)for(let n=0;n<26;n++){let d=.043*(1-n/32);c(X+k(n*2.4)*d,T-.056-n*.006,s+A(n*2.4)*d,.018,.021,.018,ye,o)}for(let n of[-1,1]){let d=.052+.065*h(),l=h()*6.28,i=.34+h()*1.23,v=new Me(X,T,s),z=new Me(X+k(l)*d,T-d*(.36+h()),s+A(l)*d),m=H.length/3,U=new kt([6979892,3500850,6590264,8231232,4356405][Math.floor(h()*5)]);ee.push(.5,.5),H.push(...z.toArray()),Z.push(...U.clone().multiplyScalar(1.31).toArray());let V=new go(i,l,h()*1.62);for(let M=0;M<25;M++){let _=M/24*2*u,he=d*(.87+.134*k(_*5)+.061*k(_*11)-.35*Math.pow(Math.max(0,-k(_)),12)),fe=new Me(he*A(_),-.138*he-.011*k(_*3),he*k(_)).applyEuler(V).add(z);ee.push(.5+.39*A(_)*he/d,.5+.39*k(_)*he/d),H.push(...fe.toArray()),Z.push(...U.clone().multiplyScalar(.83+.14*k(_*5)).toArray()),M&&q.push(m,m+M,m+M+1)}}}}p(w,.007,j,o)}}let pe=new Fe;pe.setIndex(q),pe.setAttribute("position",new Be(H,3)),pe.setAttribute("color",new Be(Z,3)),pe.setAttribute("uv",new Be(ee,2)),pe.computeVertexNormals();let Y=e.paint(256,256,(O,de,P)=>{let Q=O.createImageData(de,P);for(let F=0;F<P;F++)for(let w=0;w<de;w++){let R=w-128,I=F-128,X=Math.hypot(R,I),T=Math.atan2(R,I),s=A(T*2.5)*X,a=Math.exp(-.32*s*s)+.48*Math.pow(.5+.5*k(X*.48-.19*Math.abs(s)),9),n=4*(w+F*de);Q.data[n]=Math.min(246,95+68*a+8*A(w*.32+F*.48)),Q.data[n+1]=Math.min(242,136+28*X/110+55*a+13*k(4*T+X*.16)),Q.data[n+2]=0,Q.data[n+3]=255}O.putImageData(Q,0,0)});Y.colorSpace=ho;let E={value:0},le=new Kt({vertexColors:!0,side:Ye,roughness:.97,roughnessMap:Y,bumpMap:Y,bumpScale:.0018});return le.onBeforeCompile=O=>{O.uniforms.vineTime=E,O.fragmentShader=O.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 vineL=mat3(viewMatrix)*normalize(vec3(.338,.144,-.93));
 float transmit=max(0.,-dot(normal,vineL));
 outgoingLight+=diffuseColor.rgb*vec3(.035,.117,.086)*transmit*(1.12-.46*roughnessFactor);
 outgoingLight*=mix(vec3(1.),vec3(.86,.76,.9),smoothstep(.075,.29,outgoingLight.g));
 #include <opaque_fragment>`),O.vertexShader=`uniform float vineTime;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=sin(vineTime*.83+position.x*2.+position.z);transformed.x+=.014*wave;transformed.y+=.008*sin(vineTime*1.3+position.x*2.7+position.z);`)},x(pe,le,0,0,0,o),O=>E.value=O}async function Qa(e,o,h,f){let p=await La(e,o,h,f),{maps:y,rand:x,paint:c,mat:t,add:u,box:k,mesh:A,cyl:C,ring:j,ball:ee,rod:H,thread:J,turned:Z,smudge:q,combine:ye,ivory:pe,brass:Y,black:E,porcelain:le}=p,{PI:O,sin:de,cos:P}=Math,Q=new Map;function F(r,b,D,K,ce=o){let te=u(new ft,r,b,D,ce);return K&&Q.set(te,K),te}let w=Oa(p),R=await Xa(p),I=(r,b,D=.48,K=1.01)=>t(r,xt(y,b,D,K)),X=I(11436127,"kuri"),T=I(8805187,"sugi"),s=I(14988161,"straight"),a=I(16773080,"tsuchi",.38,1.05),n=I(16774120,"plafond",.23,.99),d=I(13151888,"tsuchi",.42,1.1),l=I(4489659,"straight",.35,.76),i=I(4546672,"sugi"),v=(r,b,D,K,ce,te,be,ke,Ge=.004)=>Eo(k(b,D,K,ce,te,be,ke,Ge,r),ce,te,be,1.62,.49,te>Math.max(ce,be),x(),x()),z=(r,b,D,K,ce,te,be,ke=n,Ge=.019)=>Eo(k(b,D,K,ce,te,be,ke,Ge,r),ce,te,be,1.26,1.26,!1,x(),x()),m=F(0,0,0),U=[13544079,14926248,14726549,13477263,13873308,13281419].map(r=>I(r,"enamel",.2,.68));k(0,-.091,2.4,8,.13,4.86,a,0,m);for(let r=-9;r<9;r++)for(let b=0;b<11;b++){let D=k((r+.5)*.436,-.025+x()*.0015,(b+.5)*.436,.433,.049,.433,U[Math.floor(x()*6)],.004,m);D.rotation.y=Math.floor(x()*4)*O/2}for(let r=-9;r<9;r++)v(m,(r+.5)*.436,-.082,-.036,.434,.132,.066,X);let V=F(.158,0,.2);V.rotation.y=-.408,z(V,-1.82,1.23,1.96,.21,2.62,4.39,n,.024),z(V,-.85,.313,-.06,1.78,.76,.17,n,.045),z(V,-.006,.316,-.035,.13,.71,.177,n,.034),v(V,-.85,.166,1.69,1.7,.247,3.38,X,.008);for(let r=0;r<3;r++){v(V,.003,.164,.575+r*1.1,.035,.16,1.028,T);for(let b of[.088,.242])v(V,.024,b,.575+r*1.1,.025,.014,1.031,X);for(let b of[-.47,.47])ee(.025,.16,.575+r*1.1+b,.005,.009,.009,Y,V)}for(let r of[.056,.273,.295])v(V,.01,r,1.694,.063,.029,3.395,r===.273?s:T);let M=t(8732718,{roughness:.97}),_=t(12288849);function he(r,b,D,K,ce,te,be,ke,Ge,Oe=.055){let Je=k(b,D,K,ce,te,be,ke,Math.min(.075,Math.min(ce,te,be)*.38),r),We=Je.geometry,vt=We.attributes.position,Qe=We.attributes,He=new Pt(ce,te,be,26,te<.15?6:20,be>.4?22:8),Zt=He.attributes.position,uo=new Me(ce/2,te/2,be/2),Jt=Math.min(.058,ce*.18,te*.35,be*.35);for(let qt=0;qt<Zt.count;qt++){let _t=new Me().fromBufferAttribute(Zt,qt),gt=_t.clone().clamp(uo.clone().multiplyScalar(-1).addScalar(Jt),uo.clone().addScalar(-Jt)),jo=_t.clone().sub(gt).normalize(),Et=_t.x*2/ce,po=_t.y*2/te,Io=_t.z*2/be,bn=.0034*de(27*Et+3*po)*Math.pow(Math.abs(Et),3)+.0027*de(15*po+6*Io),yn=Oe*(Math.abs(jo.z)*(1-Et*Et)*(1-po*po)+Math.abs(jo.y)*(1-Et*Et)*(1-Io*Io));gt.addScaledVector(jo,Jt+yn+bn),Zt.setXYZ(qt,gt.x,gt.y,gt.z)}return He.computeVertexNormals(),Je.geometry.dispose(),Je.geometry=He,Je.rotation.set(...Ge),Je}let re=he(V,-.85,.342,1.68,1.67,.089,3.31,w.rug,[0,0,0],.006).geometry.attributes.uv;for(let r=0;r<re.count;r++)re.setXY(r,re.getY(r),1-re.getX(r));for(let r of[.63,1.85,2.85])q(V,-.83,.394,r,2.4,.74,.15);function ie(r,b,D,K,ce,te,be,ke){let Ge=F(r,b,D,null,V);Ge.rotation.y=ke;let Oe=he(Ge,0,0,0,K,ce,te,be,[-.21,0,.035],.059),Je=[];for(let We=0;We<72;We++){let vt=We*O/36,Qe=He=>Math.sign(He)*Math.pow(Math.abs(He),.28);Je.push([K*.504*Qe(P(vt)),ce*.504*Qe(de(vt)),0])}J(Je,.004,_,Oe,!0),q(V,r,.396,D,K*1.58,te*2.7,.84)}ie(-1.39,.589,.77,.57,.415,.19,w.suzani,1.18),ie(-1.2,.56,.196,.5,.36,.175,w.ikat,.18),ie(-.43,.454,.43,.59,.133,.45,w.suzani,-.24);let ge=he(V,-.77,.462,1.29,.57,.132,.49,w.ikat,[.018,-.22,.025],.025);q(V,-.76,.398,1.29,1.06,1.01,.85);let me=C(-1.47,.548,1.702,.157,.157,.96,w.bolster,V);me.rotation.x=O/2;for(let r of[1.223,2.181])ee(-1.47,.55,r,.15,.15,.03,M,V),j(-1.47,.55,r,.154,.006,_,V).rotation.x=0;let xe=A(new ot(1.05,1.246,58,50),w.wall,-1.674,1.26,1.13,V);xe.rotation.y=O/2;let Te=xe.geometry.attributes.position;for(let r=0;r<Te.count;r++){let b=Te.getX(r),D=Te.getY(r);Te.setZ(r,.014*de(22*b+D)+.008*de(41*b-2*D)+.027*D*D),Te.setY(r,D+.067*b*b)}xe.geometry.computeVertexNormals();for(let r=0;r<68;r++){let b=r/67-.5;H([-1.65,.646+b*b*.067,1.13+b],[-1.645,.59+x()*.019+b*b*.067,1.13+b],.0035,_,V)}v(V,-1.66,1.92,1.13,.027,.037,1.19,T);let Se=F(-.47,.404,1.87,"tea",V),ze=Ya(p,Se);q(V,-.47,.399,1.87,.96,.93,.92),q(V,.024,.004,1.55,.64,4,.93);for(let r=-2;r<22;r++)v(m,0,2.563,r*.24,7,.068,.24,X);for(let r=-4;r<=4;r++)v(m,r*.802,2.474,2.22,.115,.149,5.3,T);for(let r of[.02,2.64,4.56])v(m,0,2.414,r,7,.192,.168,X);for(let r of[.139,2.26,-1.46]){v(m,r,1.169,.063,.135,2.38,.142,T,.009);for(let b of[.15,.21,2.08,2.16,2.226])v(m,r,b,.063,.171,.035,.178,X);z(m,r,.084,.063,.201,.18,.194,a),q(m,r,.004,.099,.65,.6)}z(m,2.79,.28,.08,1.25,.65,.25),z(m,3.35,1.28,4.1,.2,2.68,1.53),z(m,-.2,1.28,4.91,7.36,2.64,.18);for(let r of[-2.42,-.75,.92,2.59]){v(m,r,1.04,4.787,1.49,2.08,.08,l);for(let b of[-.685,0,.685])v(m,r+b,1.06,4.73,.085,2.1,.05,T);for(let b of[.12,.76,1.92])v(m,r,b,4.73,1.46,.079,.049,X)}let we=new pt({color:new kt(.55,1.35,2.1)}),Ae=[];for(let r of[-1,1]){let b=4.8+1.01*r,D=F(b,0,-8.445,"tv");Ae.push(D);for(let K=0;K<9;K++)v(D,-r*(.139+.101*K),1,-.002,.099,1.92,.066,l);for(let K of[.16,1,1.876])v(D,-r*.54,K,.05,.916,.073,.052,i);for(let K of[.128,.952])v(D,-r*K,1,.05,.066,1.94,.054,i);v(D,-r*1.004,.62,.006,.012,1.16,.038,we),j(-r*.813,.976,.097,.052,.009,Y,D).rotation.x=0,ye(D)}v(m,4.8,2.041,-8.45,2.145,.128,.3,i),z(m,4.2,.56,-13.1,18,1.31,.45,d),k(4.5,-.145,-11.45,16,.14,6.12,a,0,m),Pa(p,m),Va(p);for(let r of[.36,1.07])for(let b of[2.41,3.13])v(m,b,.257,r,.067,.52,.067,X);for(let r=0;r<5;r++)v(m,2.827,.513,.389+.158*r,.994,.052,.154,X);for(let r of[.345,1.065])v(m,2.812,.446,r,.92,.119,.039,T);let Pe=I(3767682,"celadon",.09,.34);Z([[0,0],[.09,0],[.116,.02],[.162,.134],[.159,.205],[.137,.275],[.067,.328],[.057,.423],[.084,.443],[.085,.459],[.072,.455],[.054,.375]],Pe,2.663,.542,.544,m),J([[2.71,.935,.544],[2.823,.959,.544],[2.878,.85,.544],[2.798,.757,.544]],.018,Pe,m),j(2.663,.981,.544,.078,.007,Y,m),q(m,2.663,.542,.544,.55,.44,.7);let Ve=t(14381861,{roughness:.72});Z([[0,0],[.094,.008],[.16,.061],[.165,.079],[.151,.079],[.086,.026],[0,.016]],le,2.59,.541,.95,m);for(let r=0;r<8;r++){let b=2.59+P(r*2.39)*.087,D=.95+.078*de(r*2.39);ee(b,.602+(r>5?.067:0),D,.041,.039,.037,Ve,m)}for(let r of[3.95]){v(m,3.2,1.456,r,.095,1.37,.96,X);for(let b of[-.213,.213])v(m,3.142,1.456,r+b,.045,1.193,.385,l);for(let b of[1.1,1.48,1.88])v(m,3.09,b,r,.04,.034,.84,i)}let Le=Ha(p,m);Da(p,m,V,n,d,U,X,Y,l),ye(V),ye(m);let _e=F(-.743,1.765,1.262,"lamp"),De=t(16768928,{...xt(y,"washi",.32,1),side:Ye,emissive:16760684,emissiveMap:y.washi}),Ie=t(11496240,{emissive:11489824});J([[0,.77,0],[0,.487,0],[0,.168,0]],.004,E,_e),C(0,.15,0,.041,.046,.054,Y,_e);let Ce=[[.052,.137],[.081,.119],[.118,.077],[.149,.019],[.167,-.047],[.174,-.103]];Z(Ce,De,0,0,0,_e);for(let r=0;r<14;r++){let b=r*O/7;J(Ce.map(([D,K])=>[(D+.002)*P(b),K,(D+.002)*de(b)]),.0025,Ie,_e)}for(let[r,b]of[Ce[0],Ce.at(-1)])j(0,b,0,r,.005,Y,_e);let Xe=t(16764531,{emissive:16763766});ee(0,-.046,0,.048,.057,.048,Xe,_e),_e.traverse(r=>r.castShadow=!1),ye(_e);let Ne=await qa(y,p.illumination);Ne.group.position.set(.69,.007,.714),Ne.group.scale.setScalar(1.43),o.add(Ne.group),q(o,.81,.007,.772,1.17,.54,.91),q(o,.676,.009,.802,.58,.4,.7),u(new Ft(7707391,7.6,6.8),4.47,2.56,-6.27),u(new Ft(11982591,1.31,3.4),.6,.96,1.81),u(new Ft(16761484,.12,3.8),2.46,1.52,1.36);let je=u(new Aa(8895231,1.6),2.8,4.8,-7.2);je.shadow.radius=3.1,je.castShadow=!0,Object.assign(je.shadow.camera,{left:-7,right:7,bottom:-4.6,top:5.7,near:.1,far:23}),je.shadow.camera.updateProjectionMatrix(),je.shadow.mapSize.set(2048,2048),je.shadow.normalBias=.006,je.shadow.bias=-2e-4;let ct=u(new Ft(16763786,1,2.4),-.69,1.02,.54),Ke=u(new Ta(16764559,3.4,4,1.11,.82,2),-.743,1.67,1.262);Ke.target=u(new ia,-.81,.42,1.11),Ke.castShadow=!0,Ke.shadow.mapSize.set(1024,1024),Ke.shadow.bias=-28e-5,Ke.shadow.normalBias=.005;let It=u(new Ft(16755297,1.1,3.9),-.75,1.53,1.26);u(new wa(7506670,5522282,.48),0,1,0),u(new Ft(10672127,3.15,4.05),1.24,1.52,-.65);let qe=new Float32Array(2800*3);for(let r=0;r<qe.length;r+=6)qe[r]=x()*10-3,qe[r+1]=x()*5,qe[r+2]=-x()*7;let Nt=new Fe,g=new ut(qe,3);Nt.setAttribute("position",g);let S=new da(Nt,new ma({transparent:!0,opacity:.08,color:10406388,depthWrite:!1}));o.add(S);let B=c(2,2,r=>{r.fillStyle="#808080",r.fillRect(0,0,2,2)}),L=Wa(e,o,h,x,B,null,B),W=new za,oe=[];for(let r of[m,V,_e,...Ae])r.traverse(b=>{b.isMesh&&!b.material.transparent&&oe.push(b)});e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let se=new Ee(1,1);zn(o,y,se,new Me(-.74,1.79,1.26),new Me(1,1.46,-.65));let ae=0,ne=0,$=1,G=0,N=0;return{pick(r,b,D){W.setFromCamera(new Ee(r*2-1,1-b*2),h);let K=W.intersectObjects(oe,!1)[0],ce=2*Math.tan(h.fov*O/360)/Math.max(1,e.domElement.clientHeight);if(Ne.touch(W.ray,ce*(D?1:.35),K?.distance??1/0))return{key:"cat"};for(let te=K?.object;te;te=te.parent)if(Q.has(te))return{key:Q.get(te)}},pet(){ne=1},draw(r,b){b.still||(ae+=r),$+=(+b.lamp-$)*(1-Math.exp(-r*3.4)),se.set($,1-.44*G),G+=(b.rain/3-G)*(1-Math.exp(-r*1.67)),we.color.setRGB(.55,1.35,2.1).multiplyScalar(Math.exp(-N*32)*(1-.68*G));let D=N;if(N+=(+b.tv-N)*(1-Math.exp(-r*1.8)),Ae[0].rotation.y=-N*1.23,Ae[1].rotation.y=N*1.23,Math.abs(D-N)>.001&&(e.shadowMap.needsUpdate=!0),je.intensity=1.6-.81*G,ct.intensity=$*.82,Ke.intensity=$*4.12,It.intensity=$*.39,De.emissiveIntensity=$*1.27,Xe.emissiveIntensity=$*2.85,Ie.emissiveIntensity=$*.98,p.illumination.set($,1-G*.51),ze?.(ae),Le(ae,G),R.update(ae,r,G,b.still,$),S.visible=G>.018,S.visible){S.material.opacity=G*.14;for(let K=0;K<qe.length;K+=6){let ce=(qe[K+1]-r*(b.still?0:4.7)+5)%5;qe[K+1]=ce,qe[K+3]=qe[K]+.012,qe[K+4]=ce+.125,qe[K+5]=qe[K+2]}g.needsUpdate=!0}Ne.update(ae,r,ne,b.sleep,b.still,$),ne=Math.max(0,ne-r*.25),L(ae,$,G,ne,b.fx,!1,N)}}}function zn(e,o,h,f,p){let y={brass:[.39,.94,.62],enamel:[.27,.91,0],celadon:[.34,.97,0],bakelite:[.24,.99,0],washi:[.39,1,0]},x=new Set;e.traverse(c=>{if(!(!c.isMesh||!c.geometry.attributes.uv))for(let t of Array.isArray(c.material)?c.material:[c.material]){if(!t?.isMeshStandardMaterial||x.has(t)||t.transparent)continue;let u=t.map?.name;if(t.normalMap?.name&&t.normalMap.name!==u+"_n"||!Object.hasOwn(y,u)||o[u]!==t.map)continue;x.add(t);let[k,A,C]=y[u];t.normalMap=o[u+"_n"],t.normalScale.set(k,k),t.roughnessMap=o[u+"_r"],t.roughness=A,t.aoMap=t.roughnessMap,t.aoMapIntensity=.56,t.metalness=C,t.bumpMap=null;let j=t.onBeforeCompile,ee=t.customProgramCacheKey();t.customProgramCacheKey=()=>ee+"-local-reflection-"+u,t.onBeforeCompile=function(H,J){j.call(this,H,J),H.uniforms.nightLevel={value:h},H.uniforms.roomBulb={value:f},H.uniforms.skyPanel={value:p};let Z=H.fragmentShader;t.normalMap.wrapS===Bt&&(Z=Z.replace("#include <normal_fragment_maps>",wo.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale*(1.-2.*mod(floor(vNormalMapUv),2.));"))),H.fragmentShader=`uniform vec2 nightLevel;uniform vec3 roomBulb,skyPanel;
`+Z.replace("#include <opaque_fragment>",`
    {
     float pore=texelRoughness.b-.5;
     outgoingLight*=1.+pore*.115;
     ${u==="washi"?`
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
    #include <opaque_fragment>`)}}})}function $a(e,o,h){let f,p,y,x,c,t=0,u=0,k,A=!1,C,j=new Map,ee=new Map,H=new Map;function J(P,Q=0){let F=f.createGain();return F.gain.value=Q,F.connect(P),F}function Z(P,Q,F=.14){let w=f.currentTime,R=P.gain;if(R.cancelAndHoldAtTime)R.cancelAndHoldAtTime(w);else{let I=R.value;R.cancelScheduledValues(w),R.setValueAtTime(I,w)}R.linearRampToValueAtTime(Q,w+F)}function q(P,Q){if(t=P,u=Q,!p)return;let F=p.gain,w=f.currentTime,R=(P-Date.now())/1e3;if(F.cancelAndHoldAtTime)F.cancelAndHoldAtTime(w);else{let T=F.value;F.cancelScheduledValues(w),F.setValueAtTime(T,w)}if(!P){F.linearRampToValueAtTime(1,w+1.6);return}if(R<=0){F.setValueAtTime(0,w);return}let I=Math.min(1.25,R*.05),X=Math.max(0,R-Q/1e3);F.linearRampToValueAtTime(Math.min(1,(R-I)*1e3/Q),w+I),X>I&&F.setValueAtTime(1,w+X),F.linearRampToValueAtTime(0,w+R)}function ye(){if(!f){f=new AudioContext({latencyHint:"playback",sampleRate:32e3});let P=f.createDynamicsCompressor();P.threshold.value=-12,P.knee.value=6,P.ratio.value=5,P.attack.value=.012,P.release.value=.64,P.connect(f.destination),p=J(P,1),y=J(p),x=J(p);let Q=f.createBiquadFilter();Q.type="lowpass",Q.frequency.value=2650,Q.Q.value=-.1,Q.connect(y),c=J(Q);let F=f.createBuffer(1,f.sampleRate*3,f.sampleRate),w=F.getChannelData(0);for(let I=0;I<w.length;I++)w[I]=Math.random()-.5;let R=f.createBufferSource();R.buffer=F,R.loop=!0,R.connect(c),R.start(),q(t,u)}f.state!=="running"&&f.resume().catch(()=>h("device"))}async function pe(P,Q,F){let w=P==="purr"?.65:1.75,R=j.get(P);if(R&&Q){R.level=Q,R.gain&&Z(R.gain,Q,.75);return}if(!Q){if(!R)return;if(j.delete(P),R.node){let X=f.currentTime;H.set(P,(X-R.began)%R.node.buffer.duration),Z(R.gain,0,w),R.node.stop(X+w+.01),R.node.onended=()=>{R.node.disconnect(),R.gain.disconnect()}}return}let I={level:Q};j.set(P,I);try{if(!ee.has(P)){let a=fetch(e("room/"+P+".mp3")).then(n=>n.arrayBuffer()).then(n=>f.decodeAudioData(n));ee.set(P,a)}let X=await ee.get(P);if(P!=="music"&&!X.faded){let a=Math.floor(X.sampleRate*.012);for(let n=0;n<X.numberOfChannels;n++){let d=X.getChannelData(n);for(let l=0;l<a;l++){let i=.5-.5*Math.cos(Math.PI*l/a);d[l]*=i,d[d.length-l-1]*=i}}X.faded=!0}if(j.get(P)!==I)return;let T=f.createBufferSource();T.buffer=X,T.loop=!0,I.gain=J(F),T.connect(I.gain),I.node=T;let s=H.get(P)||0;I.began=f.currentTime-s,T.start(0,s),Z(I.gain,I.level,w)}catch{ee.delete(P),j.get(P)===I&&(j.delete(P),h(P))}}function Y(){f&&(Z(y,o.sound?o.ambience*.007:0,.32),Z(x,o.music?o.volume*.0075:0,.55))}function E(){if(f){Y(),clearTimeout(C),!o.sound&&!o.music&&(C=setTimeout(()=>{!o.sound&&!o.music&&f.state==="running"&&f.suspend().catch(()=>{})},2150)),pe("music",o.music?1:0,x),pe("night1",o.sound?o.rain?.13:.32:0,y),pe("purr",o.sound&&A?.96:0,y);for(let P=1;P<=3;P++)pe("rain"+P,o.sound&&P===o.rain?[0,.86,1.51,1.22][P]:0,y);pe("frogs",o.sound?o.tv?.063:.21:0,y)}}function le(P,Q,F,w){if(!f||!o.sound)return;let R=J(y),I=f.createOscillator(),X=f.currentTime;I.frequency.setValueAtTime(P,X),I.frequency.exponentialRampToValueAtTime(Q,X+F),R.gain.setValueAtTime(1e-5,X),R.gain.linearRampToValueAtTime(w,X+.011),R.gain.exponentialRampToValueAtTime(1e-5,X+F),I.connect(R),I.start(),I.stop(X+F+.01),I.onended=()=>{R.disconnect(),I.disconnect()}}let O=-10;async function de(){if(!(!o.sound||f.currentTime-O<.83)){O=f.currentTime;try{ee.has("chime")||ee.set("chime",fetch(e("room/chime.mp3")).then(w=>w.arrayBuffer()).then(w=>f.decodeAudioData(w)));let P=await ee.get("chime");if(!o.sound)return;let Q=f.createBufferSource(),F=J(y,.24);Q.buffer=P,Q.connect(F),Q.onended=()=>{Q.disconnect(),F.disconnect()},Q.start()}catch{ee.delete("chime"),le(1216,1215,.76,.024)}}}return{init:ye,sync:E,levels:Y,schedule:q,chime:de,pet(){o.sound&&(A||(A=!0,E()),clearTimeout(k),k=setTimeout(()=>{A=!1,E()},4300))},plop(){le(309,805,.28,.046),le(215,370,.25,.034)},click(){le(845,477,.038,.019),le(285,115,.084,.043)},finish(){clearTimeout(k),A=!1,t=0,u=0,f&&(p.gain.cancelScheduledValues(f.currentTime),p.gain.setValueAtTime(0,f.currentTime),E(),H.clear())},wake(){q(t,u)}}}var ue=e=>document.querySelector(e),it=e=>Array.from(document.querySelectorAll(e)),Vo=window.localAsset||(e=>e),st=ue("#world"),Do=Ue.clamp,wt=parent!==window&&new URLSearchParams(location.search).get("preview")==="1",Ot=0,Wo=0,an=wt?0:performance.now()+6200,Uo=!1;function nn(){an=performance.now()+6200}if(wt)addEventListener("message",e=>{e.origin!==location.origin||e.source!==parent||(e.data==="tn:pause"&&(Uo=!0,Ro()),e.data==="tn:resume"&&(Uo=!1,et()))});else for(let e of["pointermove","pointerdown","wheel","keydown"])addEventListener(e,nn,{passive:!0,capture:!0});var ao=matchMedia("(pointer:coarse)"),Qt=matchMedia("(prefers-reduced-motion: reduce)"),Yt={};try{Yt=JSON.parse(localStorage.getItem("supa01"))||{}}catch{}var ve={brightness:92,ambience:39,volume:44,still:Qt.matches,savePower:!1,keepPanel:!1,fx:1},rn=Object.keys(ve);for(let e of rn)typeof Yt[e]==typeof ve[e]&&(e==="fx"&&![0,.57,1].includes(Yt[e])||(ve[e]=typeof Yt[e]=="number"?Do(Yt[e],e==="brightness"?10:0,100):Yt[e]));Object.assign(ve,{rain:0,music:!1,sound:!1,lamp:!0,sleep:0,blind:!1,tv:!1});function Yo(){try{localStorage.setItem("supa01",JSON.stringify(Object.fromEntries(rn.map(e=>[e,ve[e]]))))}catch{}}function no(e,o){e.querySelector("svg")||e.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),e.querySelector("use").setAttribute("href","#i-"+o)}it("[data-i]").forEach(e=>no(e,e.dataset.i));var St=document.body,lo=document.createElement("div");lo.id="dimmer";St.appendChild(lo);ao.matches&&(ue("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0430\u0431\u0430\u0436\u0443\u0440\u0430, \u043A\u043E\u0442\u0430, \u043F\u043E\u0434\u043D\u043E\u0441\u0430 \u0438\u043B\u0438 \u0432\u043E\u0440\u043E\u0442.");var Za,$e=!1,zo=!1,Ja,Go=!1,Ho=!1,Ze=null,At=new Set,Ao=-50,dt=()=>ue("dialog[open]");function Ct(e,o=2500){clearTimeout(Ja);let h=ue("#notice");h.textContent=e,h.style.opacity=1,Ja=setTimeout(()=>{h.style.opacity=0},o)}function zt(e=6800){clearTimeout(Za),St.classList.remove("idle"),!ve.keepPanel&&(Za=setTimeout(()=>{!dt()&&!Ze&&!ue("button:focus-visible")&&!$e&&(St.classList.add("idle"),ue("#tip").hidden=!0)},e))}function Co(e){if(e==="gallery")for(let o of document.querySelectorAll(".views img[data-src]"))o.src=o.dataset.src,delete o.dataset.src;$e||dt()||(Ze=null,At.clear(),ue("#tip").hidden=!0,ue("#"+e).showModal(),zt())}it("dialog").forEach(e=>{e.addEventListener("click",o=>{(o.target===e||o.target.closest("[data-close]"))&&e.close()}),e.addEventListener("close",()=>{zt(),e.id==="air"&&clearInterval(fn)})});ue("#adjust").onclick=()=>Co("mix");ue("#views").onclick=()=>Co("gallery");ue("#full").hidden=!document.fullscreenEnabled;ue("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ct("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let e=!!document.fullscreenElement;no(ue("#full"),e?"small":"full"),ue("#full").ariaLabel=e?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});ve.flowers=!0;var lt=$a(Vo,ve,e=>{(e==="music"||e==="device")&&(ve.music=!1),e!=="music"&&(ve.sound=!1),_o(),lt.sync(),Ct("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),sn=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function _o(){for(let e of["lamp","tv","rain","sound","music"])ue("#"+e).setAttribute("aria-pressed",!!ve[e]);ue("#rain").dataset.level=ve.rain,ue("#rain").ariaLabel=sn[ve.rain],no(ue("#sound"),ve.sound?"audio":"quiet");for(let e of it("[data-bus]")){let o=e.dataset.bus;no(e,o==="music"?ve.music?"stop":"play":ve.sound?"audio":"quiet"),e.setAttribute("aria-pressed",ve[o])}ue("#sound").ariaLabel=ve.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",ue("#record").textContent=ve.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",no(ue(".disc"),ve.music?"stop":"play"),ue("#music").ariaLabel="\u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u043A\u0430\u0442\u0430 \xB7 "+(ve.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function Qo(e){if(!$e){if(e==="rain"?(ve.rain=(ve.rain+1)%4,Ct(sn[ve.rain])):ve[e]=!ve[e],e==="music"||e==="sound"){if(ve[e])try{lt.init()}catch{ve[e]=!1,Ct("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}e==="sound"&&Ct(ve.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(e==="lamp"||e==="tv")&&lt.click(),_o(),lt.sync(),et()}}for(let e of["lamp","tv","sound","rain","music"])ue("#"+e).onclick=()=>Qo(e);it("[data-bus]").forEach(e=>e.onclick=()=>Qo(e.dataset.bus));_o();function fo(){ue("#shade").style.opacity=1-ve.brightness/100,St.style.setProperty("--ui-bright",Math.min(1,.54+ve.brightness/174)),St.classList.toggle("still",ve.still),ue("#keepPanel").checked=ve.keepPanel,ue("#still").checked=ve.still,ue("#savePower").checked=ve.savePower;for(let e of it("[data-fx]"))e.setAttribute("aria-pressed",Number(e.dataset.fx)===ve.fx)}for(let e of it(".levels input")){e.value=ve[e.id];let o=e.nextElementSibling;o.value=e.value+"%",e.oninput=()=>{ve[e.id]=+e.value,o.value=e.value+"%",fo(),lt.levels(),Yo()}}for(let e of it("[data-fx]"))e.onclick=()=>{ve.fx=Number(e.dataset.fx),fo(),Yo(),et()};for(let e of["still","savePower","keepPanel"])ue("#"+e).onchange=o=>{ve[e]=o.target.checked,fo(),Yo(),zt(),e==="savePower"&&Zo(),et()};Qt.addEventListener("change",()=>{ve.still=Qt.matches,fo(),et()});fo();var Tt=0,io=0,cn=0,ln=0,fn=0;function un(){dt()?.close(),$e=!0,At.clear(),Ze=null,ue("#tip").hidden=!0,ue("#wake").hidden=!1,ue("#wake").focus({preventScroll:!0}),ue("#stage").inert=!0,it(".chrome").forEach(e=>e.inert=!0),Ro()}function pn(){$e&&($e=!1,ue("#wake").hidden=!0,ue("#stage").inert=!1,it(".chrome").forEach(e=>e.inert=!1),zo&&(zo=!1,lt.wake(),ve.sleep=0,lo.style.opacity=0),zt(),et())}ue("#dark").onclick=un;ue("#wake").onclick=pn;function $t(){let e=Tt-Date.now(),o=Tt>0;if(o&&e<=0){mn();return}let h=Math.max(0,Math.ceil(e/1e3)),f=Math.floor(h/60)+":"+String(h%60).padStart(2,"0");ue("#timer span").textContent=o?f:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ue("#timer").ariaLabel=o?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+f:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ue("#timer").classList.toggle("selected",o),ue("#timeinfo").textContent=o?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+f+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",ue("#cancel").hidden=!o,ue("#choose button").textContent=o?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",ve.sleep=o?Do(1-e/io,0,1):0,zo||(lo.style.opacity=ve.sleep),dt()&&(dt().style.opacity=1-ve.sleep*.78)}function $o(){clearTimeout(cn),clearInterval(ln),Tt=io=0;for(let e of it("dialog"))e.style.opacity=""}function mn(){Tt&&($o(),zo=!0,ve.music=ve.sound=!1,lt.finish(),_o(),lo.style.opacity=1,un(),$t())}function dn(e){$o();let o=Math.round(e*6e4);Tt=Date.now()+o,io=Math.min(6e4,o*.65),lt.schedule(Tt,io),cn=setTimeout(mn,o),ln=setInterval($t,500),$t(),ue("#timing").close(),Ct("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+e+" \u043C\u0438\u043D")}ue("#timer").onclick=()=>{$t(),Co("timing")};for(let e of it("#minutes button"))e.ariaLabel=e.textContent+" \u043C\u0438\u043D\u0443\u0442",e.onclick=()=>{ue("#amount").value=e.textContent,dn(+e.textContent)};ue("#choose").onsubmit=e=>{e.preventDefault(),dn(+ue("#amount").value)};ue("#cancel").onclick=()=>{$o(),$t(),lt.schedule(0,0),ue("#timing").close(),Ct("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};ue("#breath").onclick=()=>{Co("air");let e=performance.now(),o="",h=()=>{let f=(performance.now()-e)/1e3%10,p=f<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";p!==o&&(o=p,ue("#phase").textContent=p);let y=f<4?f/4:(10-f)/6;ue("#halo").style.transform="scale("+(ve.still?.82:.61+.37*(.5-.5*Math.cos(y*Math.PI)))+")"};h(),fn=setInterval(h,50)};var ro,ht,en,rt,bt=0,Ht=0,hn=0,Dt=0,Mt=0,Bo=0,Ko=44,tn,co=1;function kn(e){let[o,h,f,p,y,x,c]=Rt[e];return co<1&&([h,f,p,y,x,c]=qo[e]),[h,f,p,y,x,c]}var Lo=!0;function Pn(){let e=document.getElementById("tilt3"),o=document.getElementById("still"),h={apply(){},reset(){},active:!1};if(wt||!navigator.maxTouchPoints||!window.isSecureContext)return h;let f=window.DeviceMotionEvent||window.DeviceOrientationEvent;if(!f)return h;let p=e.parentElement,y=document.getElementById("tiltHint");p.parentElement.hidden=!1;let x={ru:["\u041D\u0430\u043A\u043B\u043E\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u0414\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u043F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],uk:["\u041D\u0430\u0445\u0438\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","\u041F\u043B\u0430\u0432\u043D\u043E \u043D\u0430\u0445\u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043A\u0430\u043C\u0435\u0440\u0443.","\u0414\u0430\u0442\u0447\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],en:["Phone tilt","Tilt your phone gently to look around.","Sensor unavailable. Swipe to look around."],es:["Inclinaci\xF3n del m\xF3vil","Inclina el m\xF3vil para mirar alrededor.","Sensor no disponible. Desliza el dedo."],pt:["Inclina\xE7\xE3o do celular","Incline o celular para olhar ao redor.","Sensor indispon\xEDvel. Deslize o dedo."],de:["Handy neigen","Neige das Handy, um dich umzusehen.","Sensor nicht verf\xFCgbar. Wische stattdessen."],fr:["Inclinaison du t\xE9l\xE9phone","Incline le t\xE9l\xE9phone pour regarder autour de toi.","Capteur indisponible. Glisse le doigt."],ja:["\u7AEF\u672B\u306E\u50BE\u304D","\u30B9\u30DE\u30DB\u3092\u3086\u3063\u304F\u308A\u50BE\u3051\u3066\u898B\u56DE\u305B\u307E\u3059\u3002","\u30BB\u30F3\u30B5\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],ko:["\uD734\uB300\uD3F0 \uAE30\uC6B8\uC774\uAE30","\uD734\uB300\uD3F0\uC744 \uCC9C\uCC9C\uD788 \uAE30\uC6B8\uC5EC \uB458\uB7EC\uBCF4\uC138\uC694.","\uC13C\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uC4F8\uC5B4\uBCF4\uC138\uC694."],zh:["\u503E\u659C\u624B\u673A","\u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5373\u53EF\u73AF\u987E\u56DB\u5468\u3002","\u4F20\u611F\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6ED1\u52A8\u5C4F\u5E55\u3002"]},c=new URLSearchParams(location.search).get("lang")||document.documentElement.lang,t=x[c]||x.en;p.querySelector("label").textContent=t[0],y.textContent=t[1];let u=null,k=0,A=0,C=0,j=0,ee,H=0,J=0,Z,q=!1,ye=Math.PI/180;function pe(){u=null,k=A=0}function Y(O=!1){J++,q=e.checked=!1,clearTimeout(Z),pe(),removeEventListener("devicemotion",E),removeEventListener("deviceorientation",E),y.textContent=t[O?2:1],C=j=0}function E(O){if(!q||document.hidden||$e||ve.still||ve.sleep)return;let de,P,Q;if(O.type==="devicemotion"){let s=O.accelerationIncludingGravity;if(!s||![s.x,s.y,s.z].every(Number.isFinite))return;let a=/Android/i.test(navigator.userAgent)?-1:1;de=s.x*a,P=s.y*a,Q=s.z*a}else{if(!Number.isFinite(O.beta)||!Number.isFinite(O.gamma))return;let s=O.beta*ye,a=O.gamma*ye;de=Math.sin(a)*Math.cos(s),P=-Math.sin(s),Q=-Math.cos(a)*Math.cos(s)}let F=Math.hypot(de,P,Q);if(F<.7||F>13)return;clearTimeout(Z);let w=(screen.orientation?.angle??window.orientation??0)*ye,R=(de*Math.cos(w)-P*Math.sin(w))/F,I=(de*Math.sin(w)+P*Math.cos(w))/F,X=performance.now();(!u||ee!==w||X-H>1250)&&(u=[R,I,Q/F],ee=w),H=X;let T=s=>Math.sign(s)*Math.max(0,Math.abs(s)-.019);k=-.25*Math.tanh(2.3*T(R-u[0])),A=.16*Math.tanh(2.5*T((I-u[1])*u[2]-(Q/F-u[2])*u[1]))}e.onchange=async()=>{if(!e.checked)return Y();let O=++J;try{if(typeof f.requestPermission=="function"&&await f.requestPermission()!=="granted"){O===J&&Y(!0);return}if(O!==J||ve.still)return;q=!0,pe(),y.textContent=t[1],addEventListener(window.DeviceMotionEvent?"devicemotion":"deviceorientation",E,{passive:!0}),Z=setTimeout(()=>{!document.hidden&&!u&&Y(!0)},5e3)}catch{O===J&&Y(!0)}};function le(){e.disabled=ve.still,ve.still&&Y(),p.style.opacity=ve.still?".55":"1"}return le(),o.addEventListener("change",()=>queueMicrotask(le)),Qt.addEventListener("change",()=>queueMicrotask(le)),addEventListener("pagehide",()=>Y()),document.addEventListener("visibilitychange",pe),{reset:pe,get active(){return q},apply(O,de){if(!q)return;if(ve.still||ve.sleep){Y();return}if(Ze||dt())return;let P=1-Math.exp(-de*5.2);C+=(k-C)*P,j+=(A-j)*P,O.rotation.y+=C,O.rotation.x+=j}}}var Xo=Pn();function ko(e){Xo.reset(),Ot=0,wt||nn(),bt=e,Lo=!0,[Ht,hn,Dt,Mt,Bo,Ko]=kn(e);for(let[o,h]of it(".views button").entries())h.setAttribute("aria-current",+h.dataset.view===e);rt&&(rt.fov=vn(),rt.updateProjectionMatrix()),et()}function vn(){if(co<1)return Ko;let e=Math.max(1,Math.min(1.33,1.67/co));return Ue.radToDeg(2*Math.atan(Math.tan(Ue.degToRad(Ko/2))*e))}function jt(e){if(!(!ht||!Rt[e])){if(At.clear(),Ze=null,ue("#tip").hidden=!0,dt()?.close(),clearTimeout(tn),ve.still){ko(e),ue("#curtain").style.opacity=0;return}ue("#curtain").style.opacity=1,tn=setTimeout(()=>{ko(e),requestAnimationFrame(()=>requestAnimationFrame(()=>ue("#curtain").style.opacity=0))},395)}}for(let[e,[o]]of Rt.entries()){let h=document.createElement("button"),f=new Image;f.alt="",f.decoding="async",f.dataset.src=Vo("room/v"+e+".jpg"),h.append(f,o),h.title=e>18?o:o+" \xB7 "+(e<10?(e+1)%10:["P","I","U","Y","K","H","J","N","L"][e-10]),h.dataset.view=e,h.onclick=()=>jt(e),ue(".views").append(h)}function Zo(){if(co=innerWidth/innerHeight,!ro||!rt)return;Lo&&ko(bt),rt.aspect=co,rt.fov=vn(),rt.updateProjectionMatrix();let e=wt?96e4:ve.savePower?89e4:ao.matches?13e5:31e5,o=Math.min(ve.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(e/(innerWidth*innerHeight)));ro.setPixelRatio(o),ro.setSize(innerWidth,innerHeight,!1),et()}addEventListener("resize",Zo);function gn(e,o){Lo=!1;let h=Ht-Math.sin(Mt)*e+Math.cos(Mt)*o,f=Dt-Math.cos(Mt)*e-Math.sin(Mt)*o;if(bt===16||bt===18||bt>=19){Math.hypot(h-Rt[bt][1],f-Rt[bt][3])<.43&&(Ht=h,Dt=f);return}let p=(y,x)=>y>-1.8&&y<3.1&&x<4.55&&x>-2.6&&(x<0||y>.23-x*.42)&&!(y>2.12&&x<.35&&x>0);p(h,Dt)&&(Ht=h),(p(Ht,f)||Dt<=-.88&&f>Dt)&&(Dt=f)}function Po(e){return ht?.pick(e.clientX/innerWidth,e.clientY/innerHeight,e.pointerType==="touch"||e.pointerType==="pen")}var Vn={cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",lamp:"\u0410\u0431\u0430\u0436\u0443\u0440",tea:"\u041A \u0447\u0430\u044E",tv:"\u0412\u043E\u0440\u043E\u0442\u0430",flowers:"\u0413\u0435\u0440\u0430\u043D\u044C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",book:"\u041A \u043A\u043D\u0438\u0433\u0435",gardenLamp:"\u0422\u0435\u043F\u043B\u0438\u0446\u0430"};function Fo(e){if(!e)return;let o=e.key;if(o==="cat"){ht.pet(),lt.pet(),et();return}if(o==="clock"){ue("#timer").click();return}let h={tea:1,flowers:6,gardenLamp:3,scroll:4,book:9}[o];if(h!=null){jt(bt===h?0:h);return}["lamp","tv","music","blind"].includes(o)&&Qo(o)}st.onpointerdown=e=>{if(Ze||!ht||e.button!==0||$e||e.defaultPrevented)return;ue("#tip").hidden=!0,st.setPointerCapture(e.pointerId);let o=Po(e);Ze={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:Mt,pitch:Bo,hit:o,moved:!1},o?.key==="cat"&&Fo(o)};st.onpointermove=e=>{let o=Ze;if(!o){if(e.pointerType!=="mouse"||e.timeStamp-Ao<64)return;Ao=e.timeStamp;let p=Po(e)?.key;st.style.cursor=p?"pointer":"grab";let y=ue("#tip");if(y.hidden=!p,!p)return;y.textContent=Vn[p],y.style.left=Math.min(e.clientX+16,innerWidth-y.offsetWidth-12)+"px",y.style.top=Math.max(9,e.clientY-47)+"px";return}if(e.pointerId!==o.id)return;let h=e.clientX-o.x,f=e.clientY-o.y;if(Math.hypot(h,f)>6&&(o.moved=!0),o.hit?.key==="cat"){e.timeStamp-Ao>80&&Po(e)?.key==="cat"&&(Ao=e.timeStamp,Fo(o.hit));return}o.moved&&(Lo=!1,Mt=o.yaw+h*Math.min(.005,2.8/innerHeight),Bo=Do(o.pitch+f*Math.min(.004,2/innerHeight),-1.27,1.22),et())};st.onpointerleave=()=>{ue("#tip").hidden=!0};st.onpointercancel=st.onlostpointercapture=e=>{Ze?.id===e.pointerId&&(Ze=null)};st.onpointerup=e=>{let o=Ze;e.pointerId===o?.id&&(Ze=null,!o.moved&&o.hit&&o.hit.key!=="cat"&&Math.hypot(e.clientX-o.x,e.clientY-o.y)<9&&Po(e)?.key===o.hit.key&&Fo(o.hit))};st.onwheel=e=>{ht&&!e.ctrlKey&&(gn(Do(-e.deltaY*.0012,-.18,.18),0),et())};for(let e of["pointermove","pointerdown","wheel","focusin"])addEventListener(e,o=>{$e||(e==="pointerdown"&&St.classList.contains("idle")&&o.preventDefault(),zt())},{passive:e!=="pointerdown",capture:!0});addEventListener("keydown",e=>{if($e){e.preventDefault(),e.repeat||pn();return}if(zt(),e.metaKey||e.altKey||e.ctrlKey||dt()||e.repeat)return;if(e.code==="Escape"){ue("#tip").hidden=!0,St.classList.add("idle");return}if(e.code==="Space"&&e.target.closest("button"))return;let o={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[e.code];if(o){e.preventDefault();let h=ue("#"+o);h.hidden||h.click();return}if(/^Digit[0-9]$/.test(e.code)){jt((+e.code.slice(-1)+9)%10);return}if(["KeyJ","KeyN","KeyL"].includes(e.code)){jt(16+["KeyJ","KeyN","KeyL"].indexOf(e.code));return}if(e.code==="KeyK"||e.code==="KeyH"){jt(e.code==="KeyK"?14:15);return}if(e.code==="KeyU"||e.code==="KeyY"){jt(e.code==="KeyU"?12:13);return}if(e.code==="KeyP"||e.code==="KeyI"){jt(e.code==="KeyP"?10:11);return}if(e.code==="KeyC"&&ht){Fo({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&(At.add(e.code),e.preventDefault(),et())});addEventListener("keyup",e=>At.delete(e.code));addEventListener("blur",()=>{At.clear(),Ze=null});var Xt=(...e)=>Number(e.some(o=>At.has(o))),yt=0,oo=0,Oo=0,Jo=0;function et(){Oo=performance.now()+5300,ht&&!$e&&!document.hidden&&!yt&&!Ho&&(clearTimeout(Jo),yt=requestAnimationFrame(so))}function Ro(){cancelAnimationFrame(yt),yt=0,oo=0,clearTimeout(Jo)}function so(e){if(yt=0,Uo||$e||!ht||document.hidden||Ho)return;let o=oo?(e-oo)*.001:.05,h=St.classList.contains("idle")||!!dt();if(oo&&o<.96/(wt?20:ve.savePower?h?12:18:h?24:ao.matches?30:48)){yt=requestAnimationFrame(so);return}oo=e;let f=Xt("KeyW","ArrowUp")-Xt("KeyS","ArrowDown"),p=Xt("KeyD")-Xt("KeyA"),y=Xt("ArrowLeft")-Xt("ArrowRight"),x=Math.min(.09,o);(f||p||y)&&(Mt+=y*x*1.14,gn(f*x*1.03,p*x*1.03),Oo=e+1500),rt.position.set(Ht,hn,Dt);let c=!Xo.active&&!ve.still&&!Qt.matches&&!ve.sleep&&(wt||!ao.matches&&!Ze&&!dt()&&!At.size&&e>an);Ot+=(Number(c)-Ot)*(1-Math.exp(-x*(c?.54:1.55))),(ve.still||Qt.matches)&&(Ot=0),Wo+=x*(wt?.214:.163)*Ot;let t=Ot*(wt?1.38:1)*(bt===0?1:.48);if(rt.rotation.set(Bo+t*.009*Math.sin(.71*Wo+.35),Mt+t*.022*Math.sin(Wo),0,"YXZ"),Xo.apply(rt,x),ht.draw(Math.min(o,.13),ve),Go||(xn(),requestAnimationFrame(()=>requestAnimationFrame(()=>zt(ao.matches?11800:8400)))),ve.still&&e>Oo&&Go){Jo=setTimeout(()=>{!$e&&!document.hidden&&!yt&&(yt=requestAnimationFrame(so))},Math.min(6e4,60030-Date.now()%6e4));return}yt=requestAnimationFrame(so)}document.addEventListener("visibilitychange",()=>{if(document.hidden){Ro(),At.clear();return}Tt&&($t(),Tt&&lt.schedule(Tt,io)),$e||(zt(),et())});function xn(){Go=!0,St.classList.add("ready"),setTimeout(()=>ue("#load").hidden=!0,875)}function on(){Ho=!0,Ro(),st.hidden=!0,ue("#stage").style.backgroundImage='url("'+Vo("room/poster.jpg")+'")';for(let e of["views","lamp","tv","rain","looks","still","savePower"]){let o=ue("#"+e);o.matches("input")?o.parentNode.hidden=!0:o.hidden=!0}ue(".caption").hidden=!0,xn(),zt(),Ct("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function Dn(){window.roomProgress(15);try{rt=new Ma(44,1,.025,80),en=new xo,ro=new ka({canvas:st,antialias:!0,powerPreference:"default"}),st.addEventListener("webglcontextlost",e=>{e.preventDefault(),on()}),Zo(),window.roomProgress(19),ht=await Qa(ro,en,rt,Vo),window.roomProgress(89),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),ko(0),so(performance.now())}catch(e){console.error(e),on()}}Dn();
