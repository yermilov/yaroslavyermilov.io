import * as THREE from 'three';
import { G, fsMat, pass } from './common.js';
import { ShaderChunk } from 'three';

const UN = 'vec3 un(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),.004); }\n';
const agx = ShaderChunk.tonemapping_pars_fragment.slice(ShaderChunk.tonemapping_pars_fragment.indexOf('const mat3 LINEAR_REC2020'), ShaderChunk.tonemapping_pars_fragment.indexOf('vec3 NeutralToneMapping'));

export class Post {
  constructor(renderer, W, H, S, samples = 4) {
    this.r = renderer; const sw = Math.round(W * S), sh = Math.round(H * S), o = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(sw, sh, { ...o, depthBuffer: true, samples }); this.main.depthTexture = new THREE.DepthTexture(sw, sh, THREE.UnsignedInt248Type); this.main.depthTexture.format = THREE.DepthStencilFormat; this.main.stencilBuffer = true;
    const aw = W >> 1, ah = H >> 1; this.ao = new THREE.WebGLRenderTarget(aw, ah, { ...o }); this.ao2 = new THREE.WebGLRenderTarget(aw, ah, { ...o });
    this.mips = []; for (let i = 0, w = W >> 1, h = H >> 1; i < 7; i++, w = Math.max(w >> 1, 2), h = Math.max(h >> 1, 2)) this.mips.push([new THREE.WebGLRenderTarget(w, h, o), new THREE.WebGLRenderTarget(w, h, o)]);
    const v = (x) => ({ value: x });
    this.mAO = fsMat(/* glsl */`uniform sampler2D tD; uniform mat4 iP; uniform mat4 mP; uniform vec2 px;
      float dz(vec2 u){ return texture(tD,u).r; }
      vec3 vp(vec2 u){ float d=dz(u); vec4 q=iP*vec4(vec3(u,d)*2.-1.,1.); return q.xyz/q.w; }
      void main(){ vec3 P=vp(vUv); if(-P.z>70.){ gl_FragColor=vec4(1.,-P.z,0.,1.); return; }
        vec3 a=vp(vUv+vec2(px.x,0.))-P,b=P-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-P,d=P-vp(vUv-vec2(0.,px.y)); vec3 dx=abs(a.z)<abs(b.z)?a:b, dy=abs(c.z)<abs(d.z)?c:d; vec3 N=normalize(cross(dx,dy));
        float R=.42,s=0.,ph=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283; float rp=min(R*mP[1][1]/-P.z*.5,.22);
        for(int i=0;i<12;i++){ float t=(float(i)+.5)/12.; float an=ph+float(i)*2.4; vec2 o=vec2(cos(an),sin(an))*rp*t*t*vec2(mP[0][0]/mP[1][1],1.); o+=sign(o)*px*.7; vec3 v=vp(vUv+o)-P; float l=length(v); float k=max(dot(v,N)/max(l,1e-4)-.09-.004*-P.z/max(l,.02)*.1,0.); s+=k*smoothstep(R*1.6,R*.2,l); }
        gl_FragColor=vec4(clamp(1.-s/12.*2.3,0.,1.),-P.z,0.,1.); }`, { tD: v(this.main.depthTexture), iP: v(new THREE.Matrix4()), mP: v(new THREE.Matrix4()), px: v(new THREE.Vector2(1 / aw, 1 / ah)) });
    this.mBl = fsMat(/* glsl */`uniform sampler2D t; uniform vec2 d; void main(){ vec2 c=texture(t,vUv).rg; float s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 q=texture(t,vUv+d*float(i)).rg; float k=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)/(c.g*.03+.02)); s+=q.r*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),c.g,0.,1.); }`, { t: v(null), d: v(new THREE.Vector2()) });
    this.mD0 = fsMat(`uniform sampler2D t; uniform vec2 px; ${UN} void main(){ vec3 s=vec3(0.); for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2) s+=texture(t,vUv+vec2(i,j)*px).rgb; gl_FragColor=vec4(min(un(s*.25),vec3(40.)),1.); }`, { t: v(this.main.texture), px: v(new THREE.Vector2(.6 / W, .6 / H)) });
    this.mDn = fsMat(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 s=texture(t,vUv).rgb*4.; for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2) s+=texture(t,vUv+vec2(i,j)*px).rgb; gl_FragColor=vec4(s/8.,1.); }`, { t: v(null), px: v(new THREE.Vector2()) });
    this.mUp = fsMat(`uniform sampler2D t,b; uniform vec2 px; uniform float k; void main(){ vec3 s=vec3(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++) s+=texture(t,vUv+vec2(i,j)*px).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(texture(b,vUv).rgb+s/16.*k,1.); }`, { t: v(null), b: v(null), px: v(new THREE.Vector2()), k: v(1.0) });
    this.mOut = fsMat(/* glsl */`uniform sampler2D t,tB,tA; uniform vec2 px,opx; uniform float toneMappingExposure,uRaw,uDusk,uBlur; uniform sampler2D tD; uniform mat4 mBack; ${UN}
      uniform float uNear; vec4 tap(vec2 u){ return texture(t,u); }
      vec3 scene(vec2 u){ vec4 c=(tap(u+px*vec2(.25,.12))+tap(u+px*vec2(-.12,.25))+tap(u+px*vec2(-.25,-.12))+tap(u+px*vec2(.12,-.25)))*.25; vec3 h=un(c.rgb); float ao=texture(tA,u).r; return h*(1.-clamp(c.a,0.,1.)*(1.-ao)*.9); }
      vec3 gt(vec3 x){ const float m=.22,l=.40,cc=1.30,P=1.; float l0=((P-m)*l)/1.; float S0=m+l0,S1=m+l0,C2=P/(P-S1),CP=-C2/P; vec3 w0=1.-smoothstep(vec3(0.),vec3(m),x),w2=step(vec3(m+l0),x),w1=1.-w0-w2; vec3 T=m*pow(x/m,vec3(cc)),S=P-(P-S1)*exp(CP*(x-S0)),L=m+(x-m); return T*w0+L*w1+S*w2; }
      vec3 grade(vec3 c){ float l=dot(c,vec3(.2126,.7152,.0722)); float d=smoothstep(.75,6.,l); c=mix(c,vec3(l)*vec3(1.05,1.,.90),d*.62); c=gt(max(c,vec3(0.))); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); float q=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(q),c,1.06); return clamp(c,0.,1.); }
      float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec2 r=vUv-.5; vec3 h=scene(vUv); float z0=texture(tD,vUv).r; vec4 q=mBack*vec4(vec3(vUv,z0)*2.-1.,1.); vec2 mv=(q.xy/q.w*.5+.5-vUv)*uBlur*step(uNear,z0); float ml=length(mv);
        if(ml>.0012){ mv*=min(1.,.045/ml); float j=hs(gl_FragCoord.xy)-.5,w=1.; for(int i=1;i<=6;i++){ vec2 u=vUv+mv*(float(i)+j)/6.; float z=texture(tD,u).r; float k=step(uNear,z); h+=un(tap(u).rgb)*k; w+=k; } h/=w; }
        vec3 b=texture(tB,vUv).rgb; h=mix(h,b/5.4,.048); h=max(h-.0065,vec3(0.)); float vg=1.-dot(r,r)*.42; h*=vg*toneMappingExposure;
        vec3 c=grade(h);
        if(ml<=.0012){ vec3 e=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?float(i*2-1):0.,i<2?0.:float(i*2-5))*opx; vec3 q=scene(vUv+o)*vg*toneMappingExposure; e+=q; } e=grade(e*.25); c+=(c-e)*.28; }
        c=mix(c,c*vec3(.80,.80,1.)+vec3(.006,.006,.022)*(1.-c),uDusk);
        float g=hs(gl_FragCoord.xy)+hs(gl_FragCoord.xy+71.3)-1.; g=mix(g,hs(floor(gl_FragCoord.xy*.5))+hs(floor(gl_FragCoord.xy*.5)+9.1)-1.,.35); float l=dot(c,vec3(.33)); c+=g*.020*(1.-l*.6);
        gl_FragColor=vec4(uRaw>.5?texture(t,vUv).rgb:c,1.); }`, { t: v(this.main.texture), tB: v(this.mips[0][1].texture), tA: v(this.ao.texture), px: v(new THREE.Vector2(1 / sw, 1 / sh)), opx: v(new THREE.Vector2(1 / W, 1 / H)), toneMappingExposure: v(1.12), uRaw: v(0), uDusk: G.uDusk, uBlur: v(0), uNear: v(0), tD: v(this.main.depthTexture), mBack: v(new THREE.Matrix4()) });
  }
  /** back: where the last camera saw things (its projection times its view), or null; near: what is closer than this many metres stays sharp */
  run(cam, back, blur = 0, near = 0) { const r = this.r, o = this.mOut.uniforms; o.uBlur.value = back ? blur : 0; if (back) { o.mBack.value.copy(back).multiply(cam.matrixWorld).multiply(cam.projectionMatrixInverse); const p = cam.projectionMatrix.elements; o.uNear.value = near ? (-p[10] * near + p[14]) / near * .5 + .5 : 0; }
    this.mAO.uniforms.iP.value.copy(cam.projectionMatrixInverse); this.mAO.uniforms.mP.value.copy(cam.projectionMatrix); pass(r, this.mAO, this.ao);
    const a = this.ao, b = this.ao2; for (const [s, d, x, y] of [[a, b, 1.3 / a.width, 0], [b, a, 0, 1.3 / a.height]]) { this.mBl.uniforms.t.value = s.texture; this.mBl.uniforms.d.value.set(x, y); pass(r, this.mBl, d); }
    pass(r, this.mD0, this.mips[0][0]);
    for (let i = 1; i < 7; i++) { const s = this.mips[i - 1][0]; this.mDn.uniforms.t.value = s.texture; this.mDn.uniforms.px.value.set(1 / s.width, 1 / s.height); pass(r, this.mDn, this.mips[i][0]); }
    for (let i = 5; i >= 0; i--) { const s = i === 5 ? this.mips[6][0] : this.mips[i + 1][1]; this.mUp.uniforms.t.value = s.texture; this.mUp.uniforms.b.value = this.mips[i][0].texture; this.mUp.uniforms.px.value.set(1 / s.width, 1 / s.height); this.mUp.uniforms.k.value = .9; pass(r, this.mUp, this.mips[i][1]); }
    pass(r, this.mOut, null);
  }
  dispose() { this.main.depthTexture.dispose(); for (const t of [this.main, this.ao, this.ao2, ...this.mips.flat()]) t.dispose(); for (const m of [this.mAO, this.mBl, this.mD0, this.mDn, this.mUp, this.mOut]) m.dispose(); }
}
