import{A as Q,D as V,G as j,J as N,L as b,V as _,d as P,fa as F,g as G,oa as I,s as q,t as x,u as c,x as T,z as C}from"./shared-3WP5X7KP.js";var L=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(e){this.m_w=123456789+e&this.mask,this.m_z=987654321-e&this.mask}random(e=1,t=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let s=(this.m_z<<16)+(this.m_w&65535)>>>0;return s/=4294967296,(e-t)*s+t}};var H=class{constructor(e=new c,t=new T,s=0,o=0,n=0,i=0,l=0){this.origin=e.clone(),this.orientation=t.clone(),this.length=s,this.radius=o,this.level=n,this.sectionCount=i,this.segmentCount=l}};var O={Single:"single",Double:"double"},S={Deciduous:"deciduous",Evergreen:"evergreen"};var k=class{constructor(){this.seed=0,this.type=S.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:O.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(e,t=this){for(let s in e)if(e.hasOwnProperty(s)&&t.hasOwnProperty(s)){let o=e[s];o!==null&&typeof o=="object"&&o.constructor===Object?this.copy(o,t[s]):t[s]=o}}};var D=class extends C{constructor(e){super(),this.name="Trellis",this.options=e,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let e=this.options;this.dispose(),this.material=new F({color:e.color,roughness:.8}),this.hCylinderGeo=new _(e.cylinderRadius,e.cylinderRadius,e.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new _(e.cylinderRadius,e.cylinderRadius,e.height,8);let t=Math.floor(e.height/e.spacing)+1;for(let o=0;o<t;o++){let n=o*e.spacing,i=new b(this.hCylinderGeo,this.material);i.position.set(e.position.x,e.position.y+n,e.position.z),this.add(i)}let s=Math.floor(e.width/e.spacing)+1;for(let o=0;o<s;o++){let n=-e.width/2+o*e.spacing,i=new b(this.vCylinderGeo,this.material);i.position.set(e.position.x+n,e.position.y+e.height/2,e.position.z),this.add(i)}}getNearestPoint(e){let t=this.options,s=t.position.x,o=t.position.y,n=t.position.z,i=s-t.width/2,l=s+t.width/2,r=o,a=o+t.height,u=Math.max(i,Math.min(l,e.x)),m=Math.max(r,Math.min(a,e.y)),f=Math.round((m-r)/t.spacing)*t.spacing+r,h=Math.max(r,Math.min(a,f)),p=Math.round((u-i)/t.spacing)*t.spacing+i,g=Math.max(i,Math.min(l,p)),v=new c(u,h,n),d=new c(g,m,n),E=e.distanceTo(v),y=e.distanceTo(d);return E<y?v:d}dispose(){this.children.forEach(e=>{e.geometry&&(e.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};function J(){throw new Error("No bundled presets")}var X=class z extends C{rng;options;branchQueue=[];constructor(e=new k){super(),this.name="Tree",this.branchesMesh=new b,this.leavesMesh=new b,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=e}update(e){let t=this.leavesMesh.material.userData.shader;t&&(t.uniforms.uTime.value=e)}loadPreset(e){let t=J(e);this.loadFromJson(t)}loadFromJson(e){this.options.copy(e),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:O.Single}}];generate(){this.#n(),this.#t();let e=this.#s();this.branches=e.branches,this.leaves=e.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(e=z.defaultLODLevels){this.#n(),this.#t();let t=this.#o(),s=this.#r();this.lod=new N,this.lod.name="TreeLOD",[...e].sort((n,i)=>(n.distance??0)-(i.distance??0)).forEach((n,i)=>{let l=this.#s(n.detail??{}),r,a;i===0?(this.branches=l.branches,this.leaves=l.leaves,r=this.branchesMesh,a=this.leavesMesh,r.geometry.dispose(),r.material.dispose(),a.geometry.dispose(),a.material.dispose()):(r=new b,a=new b),r.geometry=this.#e(l.branches),r.material=t,a.geometry=this.#e(l.leaves),a.material=s;for(let m of[r,a])m.castShadow=!0,m.receiveShadow=!0;let u=new C;u.add(r,a),this.lod.addLevel(u,n.distance??0,n.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(e={}){this.skeleton||this.#t();let t=this.#s(e);return{branches:this.#e(t.branches),leaves:this.#e(t.leaves)}}#n(){this.lod&&(this.lod.levels.forEach(e=>{for(let t of e.object.children)t===this.branchesMesh||t===this.leavesMesh||t.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}grow(){return this.#t(),this.skeleton.branches}#t(){for(this.skeleton={branches:[],leaves:[]},this.rng=new L(this.options.seed),this.branchQueue.push(new H(new c,new T,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let e=this.branchQueue.shift();this.#a(e)}}#s(e={}){let t=Math.max(1,Math.floor(e.sectionStride??1)),s=e.segmentFactor??1,o=Math.max(1,Math.floor(e.leafStride??1)),n=e.leafScale??1,i=e.billboard??this.options.leaves.billboard,l={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},r={verts:[],normals:[],indices:[],uvs:[]};for(let a of this.skeleton.branches)this.#h(l,a,t,s);for(let a=0;a<this.skeleton.leaves.length;a+=o)this.#l(r,this.skeleton.leaves[a],n,i);return{branches:l,leaves:r}}#a(e){let t=e.orientation.clone(),s=e.origin.clone(),o=e.length/e.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),n=[];for(let i=0;i<=e.sectionCount;i++){let l=e.radius;i===e.sectionCount&&e.level===this.options.branch.levels?l=.001:this.options.type===S.Deciduous?l*=1-this.options.branch.taper[e.level]*(i/e.sectionCount):this.options.type===S.Evergreen&&(l*=1-i/e.sectionCount),n.push({origin:s.clone(),orientation:t.clone(),radius:l}),s.add(new c(0,o,0).applyEuler(t));let r=Math.max(1,1/Math.sqrt(l))*this.options.branch.gnarliness[e.level];t.x+=this.rng.random(r,-r),t.z+=this.rng.random(r,-r);let a=new x().setFromEuler(t),u=new x().setFromAxisAngle(new c(0,1,0),this.options.branch.twist[e.level]);a.multiply(u);let m=new c(0,1,0).applyQuaternion(a),f=new c().copy(this.options.branch.force.direction).normalize(),h=new c().crossVectors(m,f),p=h.length();if(p>1e-6){h.divideScalar(p);let g=Math.atan2(p,m.dot(f)),v=this.options.branch.force.strength/l,d=Math.max(-g,Math.min(g,v));a.premultiply(new x().setFromAxisAngle(h,d))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(s,l);if(g){let v=new x().setFromUnitVectors(new c(0,1,0),g.direction);a.rotateTowards(v,g.strength)}}t.setFromQuaternion(a)}if(this.skeleton.branches.push({sections:n,segmentCount:e.segmentCount,baseRadius:e.radius}),this.options.type==="deciduous"){let i=n[n.length-1];e.level<this.options.branch.levels?this.branchQueue.push(new H(i.origin,i.orientation,this.options.branch.length[e.level+1],i.radius,e.level+1,e.sectionCount,e.segmentCount)):this.#i(i.origin,i.orientation)}e.level===this.options.branch.levels?this.generateLeaves(n):e.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[e.level],e.level+1,n)}generateChildBranches(e,t,s){let o=this.rng.random(),n=this.options.branch.start[t],i=(1-n)/e,l=this.shuffledIndices(e);for(let r=0;r<e;r++){let a=n+(r+this.rng.random())*i,u=Math.floor(a*(s.length-1)),m,f;m=s[u],u===s.length-1?f=m:f=s[u+1];let h=(a-u/(s.length-1))/(1/(s.length-1)),p=new c().lerpVectors(m.origin,f.origin,h),g=this.options.branch.radius[t]*((1-h)*m.radius+h*f.radius),v=new x().setFromEuler(m.orientation),d=new x().setFromEuler(f.orientation),E=new T().setFromQuaternion(d.slerp(v,h)),y=this.rng.random(.5,-.5),w=2*Math.PI*(o+(l[r]+y)/e),M=new x().setFromAxisAngle(new c(1,0,0),this.options.branch.angle[t]/(180/Math.PI)),R=new x().setFromAxisAngle(new c(0,1,0),w),A=new x().setFromEuler(E),B=new T().setFromQuaternion(A.multiply(R.multiply(M))),Y=this.options.branch.length[t]*(this.options.type===S.Evergreen?1-a:1);this.branchQueue.push(new H(p,B,Y,g,t,this.options.branch.sections[t],this.options.branch.segments[t]))}}generateLeaves(e){let t=this.rng.random(),s=this.options.leaves.count,o=this.options.leaves.start,n=(1-o)/s,i=this.shuffledIndices(s);for(let l=0;l<s;l++){let r=o+(l+this.rng.random())*n,a=Math.floor(r*(e.length-1)),u,m;u=e[a],a===e.length-1?m=u:m=e[a+1];let f=(r-a/(e.length-1))/(1/(e.length-1)),h=new c().lerpVectors(u.origin,m.origin,f),p=new x().setFromEuler(u.orientation),g=new x().setFromEuler(m.orientation),v=new T().setFromQuaternion(g.slerp(p,f)),d=this.rng.random(.5,-.5),E=2*Math.PI*(t+(i[l]+d)/s),y=new x().setFromAxisAngle(new c(1,0,0),this.options.leaves.angle/(180/Math.PI)),w=new x().setFromAxisAngle(new c(0,1,0),E),M=new x().setFromEuler(v),R=new T().setFromQuaternion(M.multiply(w.multiply(y)));this.#i(h,R)}}#i(e,t){let s=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:e.clone(),orientation:t.clone(),size:s})}#l(e,t,s,o){let n=e.verts.length/3,{origin:i,orientation:l}=t,r=t.size*s,a=r,u=r,m=f=>{let h=[new c(-a/2,u,0),new c(-a/2,0,0),new c(a/2,0,0),new c(a/2,u,0)].map(w=>w.applyEuler(new T(0,f,0)).applyEuler(l).add(i));e.verts.push(h[0].x,h[0].y,h[0].z,h[1].x,h[1].y,h[1].z,h[2].x,h[2].y,h[2].z,h[3].x,h[3].y,h[3].z);let p=new c(0,0,1).applyEuler(l),g=this.options.leaves.roundedNormals,v=g?new c().copy(p).add(h[0]).sub(i).normalize():p,d=g?new c().copy(p).add(h[1]).sub(i).normalize():p,E=g?new c().copy(p).add(h[2]).sub(i).normalize():p,y=g?new c().copy(p).add(h[3]).sub(i).normalize():p;e.normals.push(v.x,v.y,v.z,d.x,d.y,d.z,E.x,E.y,E.z,y.x,y.y,y.z),e.uvs.push(0,1,0,0,1,0,1,1),e.indices.push(n,n+1,n+2,n,n+2,n+3),n+=4};m(0),o===O.Double&&m(Math.PI/2)}shuffledIndices(e){let t=Array.from({length:e},(s,o)=>o);for(let s=e-1;s>0;s--){let o=Math.floor(this.rng.random()*(s+1));[t[s],t[o]]=[t[o],t[s]]}return t}#h(e,t,s,o){let{sections:n,segmentCount:i,baseRadius:l}=t,r=Math.max(3,Math.round(i*o)),a=Math.max(1,Math.round(l*this.options.bark.textureScale.x)),u=[];for(let d=0;d<n.length;d+=s)u.push(n[d]);(n.length-1)%s!==0&&u.push(n[n.length-1]);let m=e.verts.length/3;for(let d=0;d<u.length;d++){let E=u[d],y;for(let w=0;w<r;w++){let M=2*Math.PI*w/r,R=new c(Math.cos(M),0,Math.sin(M)).multiplyScalar(E.radius).applyEuler(E.orientation).add(E.origin),A=new c(Math.cos(M),0,Math.sin(M)).applyEuler(E.orientation).normalize(),B=new q(w/r*a,d%2===0?0:1);e.verts.push(...Object.values(R)),e.normals.push(...Object.values(A)),e.uvs.push(...Object.values(B)),w===0&&(y={vertex:R,normal:A,uv:B})}e.verts.push(...Object.values(y.vertex)),e.normals.push(...Object.values(y.normal)),e.uvs.push(a,y.uv.y)}let f,h,p,g,v=r+1;for(let d=0;d<u.length-1;d++)for(let E=0;E<r;E++)f=m+d*v+E,h=m+d*v+(E+1),p=f+v,g=h+v,e.indices.push(f,p,h,h,p,g)}#e(e){let t=new j;return t.setAttribute("position",new V(new Float32Array(e.verts),3)),t.setAttribute("normal",new V(new Float32Array(e.normals),3)),t.setAttribute("uv",new V(new Float32Array(e.uvs),2)),t.setIndex(new V(new Uint16Array(e.indices),1)),t.computeBoundingSphere(),t}#o(){let e=new F({name:"branches",flatShading:this.options.bark.flatShading,color:new Q(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let t=this.options.bark.textureScale,s=this.options.bark.maps,o=n=>n?(n.wrapS=G,n.wrapT=G,n.repeat.x=1,n.repeat.y=1/t.y,n):null;s.color&&(e.map=o(s.color)),s.ao&&(e.aoMap=o(s.ao)),s.normal&&(e.normalMap=o(s.normal)),s.roughness&&(e.roughnessMap=o(s.roughness),e.metalnessMap=e.roughnessMap)}return e}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#e(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#o(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#r(){let e=new F({name:"leaves",map:this.options.leaves.map??null,color:new Q(this.options.leaves.tint),side:P,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return e.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.uniforms.uWindStrength={value:new c(.5,0,.5)},t.uniforms.uWindFrequency={value:.5},t.uniforms.uWindScale={value:70},t.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},t.vertexShader=`
        uniform float uTime;
        uniform vec3 uWindStrength;
        uniform float uWindFrequency;
        uniform float uWindScale;
        `+t.vertexShader,t.vertexShader=t.vertexShader.replace("void main() {",`
        // GLSL Simplex Noise 3D
        // Source: https://github.com/ashima/webgl-noise

        vec3 mod289(vec3 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 mod289(vec4 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 permute(vec4 x) {
            return mod289(((x*34.0)+1.0)*x);
        }

        vec4 taylorInvSqrt(vec4 r) {
            return 1.79284291400159 - 0.85373472095314 * r;
        }

        vec3 fade(vec3 t) {
            return t*t*t*(t*(t*6.0-15.0)+10.0);
        }

        // Classic Simplex Noise 3D
        float simplex3(vec3 v) {
            const vec2  C = vec2(1.0/6.0, 1.0/3.0);
            const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

            // First corner
            vec3 i  = floor(v + dot(v, C.yyy) );
            vec3 x0 = v - i + dot(i, C.xxx);

            // Other corners
            vec3 g = step(x0.yzx, x0.xyz);
            vec3 l = 1.0 - g;
            vec3 i1 = min( g.xyz, l.zxy );
            vec3 i2 = max( g.xyz, l.zxy );

            //  x0 = x0 - 0. + 0.0 * C 
            vec3 x1 = x0 - i1 + C.xxx;
            vec3 x2 = x0 - i2 + C.yyy; // 2.0 * C.x = 1/3 = C.y
            vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0 * C.x = -0.5

            // Permutations
            i = mod289(i);
            vec4 p = permute( permute( permute( 
                        i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                      + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
                      + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

            // Gradients: 7x7 points over a square, mapped onto an octahedron.
            // The ring size 17*17 = 289 is close to the mapping's singularity.
            float n_ = 0.142857142857; // 1.0/7.0
            vec3  ns = n_ * D.wyz - D.xzx;

            vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

            vec4 x_ = floor(j * ns.z);
            vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

            vec4 x = x_ *ns.x + ns.yyyy;
            vec4 y = y_ *ns.x + ns.yyyy;
            vec4 h = 1.0 - abs(x) - abs(y);

            vec4 b0 = vec4( x.xy, y.xy );
            vec4 b1 = vec4( x.zw, y.zw );

            vec4 s0 = floor(b0)*2.0 + 1.0;
            vec4 s1 = floor(b1)*2.0 + 1.0;
            vec4 sh = -step(h, vec4(0.0));

            vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
            vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

            vec3 g0 = vec3(a0.xy,h.x);
            vec3 g1 = vec3(a0.zw,h.y);
            vec3 g2 = vec3(a1.xy,h.z);
            vec3 g3 = vec3(a1.zw,h.w);

            // Normalise gradients
            vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));
            g0 *= norm.x;
            g1 *= norm.y;
            g2 *= norm.z;
            g3 *= norm.w;

            // Mix contributions from the four corners
            vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
            m = m * m;
            return 42.0 * dot( m*m, vec4( dot(g0,x0), dot(g1,x1), 
                                          dot(g2,x2), dot(g3,x3) ) );
        }
          
        void main() {`),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`
        vec4 mvPosition = vec4(transformed, 1.0);

        float windOffset = 2.0 * 3.14 * simplex3(mvPosition.xyz / uWindScale);
        vec3 windSway = uv.y * uWindStrength * (
          0.5 * sin(uTime * uWindFrequency + windOffset) +
          0.3 * sin(2.0 * uTime * uWindFrequency + 1.3 * windOffset) +
          0.2 * sin(5.0 * uTime * uWindFrequency + 1.5 * windOffset)
        );
        mvPosition.xyz += windSway;

        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        `),t.fragmentShader=`uniform bool uCustomNormals;
`+t.fragmentShader.replace("#include <normal_fragment_begin>",I.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(e.userData,"shader",{value:t,configurable:!0,enumerable:!1})},e}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#e(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#r(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new D(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(e){let t=this.options.trellis,s=t.position.x,o=t.position.y,n=t.position.z,i=s-t.width/2,l=s+t.width/2,r=o,a=o+t.height,u=Math.max(i,Math.min(l,e.x)),m=Math.max(r,Math.min(a,e.y)),f=Math.round((m-r)/t.spacing)*t.spacing+r,h=Math.max(r,Math.min(a,f)),p=Math.round((u-i)/t.spacing)*t.spacing+i,g=Math.max(i,Math.min(l,p)),v=new c(u,h,n),d=new c(g,m,n),E=e.distanceTo(v),y=e.distanceTo(d);return E<y?v:d}calculateTrellisForce(e,t){let s=this.options.trellis,o=this.getNearestTrellisPoint(e),n=e.distanceTo(o);if(n>s.force.maxDistance||n<.001)return null;let i=new c().subVectors(o,e).normalize(),l=1-Math.pow(n/s.force.maxDistance,s.force.falloff),r=s.force.strength*l/t;return{direction:i,strength:r}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};export{X as a};
