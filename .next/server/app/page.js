(()=>{var e={};e.id=931,e.ids=[931],e.modules={5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},5528:e=>{"use strict";e.exports=require("next/dist\\client\\components\\action-async-storage.external.js")},1877:e=>{"use strict";e.exports=require("next/dist\\client\\components\\request-async-storage.external.js")},5319:e=>{"use strict";e.exports=require("next/dist\\client\\components\\static-generation-async-storage.external.js")},7310:e=>{"use strict";e.exports=require("url")},34:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>s.a,__next_app__:()=>f,originalPathname:()=>m,pages:()=>u,routeModule:()=>d,tree:()=>c});var a=r(7096),n=r(6132),i=r(7284),s=r.n(i),l=r(2564),o={};for(let e in l)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(o[e]=()=>l[e]);r.d(t,o);let c=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,5448)),"C:\\Users\\ARYAN\\Desktop\\new-portfolio\\app\\page.tsx"]}]},{layout:[()=>Promise.resolve().then(r.bind(r,5345)),"C:\\Users\\ARYAN\\Desktop\\new-portfolio\\app\\layout.tsx"],loading:[()=>Promise.resolve().then(r.bind(r,8734)),"C:\\Users\\ARYAN\\Desktop\\new-portfolio\\app\\loading.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,9291,23)),"next/dist/client/components/not-found-error"]}],u=["C:\\Users\\ARYAN\\Desktop\\new-portfolio\\app\\page.tsx"],m="/page",f={require:r,loadChunk:()=>Promise.resolve()},d=new a.AppPageRouteModule({definition:{kind:n.x.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},815:(e,t,r)=>{Promise.resolve().then(r.bind(r,8863)),Promise.resolve().then(r.bind(r,307)),Promise.resolve().then(r.bind(r,3935))},307:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>components_Hero});var a=r(784),n=r(3055),i=r(1619),s=r(238),l=r(9490),o=r(1440),c=r.n(o),u=r(9885),m=r.n(u),f=r(1438),d=r(5144),p=r(3816),x=r(9512),h=r(3334);let v=`#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`,g=`#version 300 es
precision highp float;
precision highp int;

out vec4 fragColor;

uniform vec2  uResolution;
uniform float uTime;
uniform float uIntensity;
uniform float uSpeed;
uniform int   uAnimType;
uniform vec2  uMouse;
uniform int   uColorCount;
uniform float uDistort;
uniform vec2  uOffset;
uniform sampler2D uGradient;
uniform float uNoiseAmount;
uniform int   uRayCount;

float hash21(vec2 p){
  p = floor(p);
  float f = 52.9829189 * fract(dot(p, vec2(0.065, 0.005)));
  return fract(f);
}

mat2 rot30(){ 
  return mat2(0.8, -0.5, 0.5, 0.8); 
}

float layeredNoise(vec2 fragPx){
  vec2 p = mod(fragPx + vec2(uTime * 30.0, -uTime * 21.0), 1024.0);
  vec2 q = rot30() * p;
  
  float n = 0.0;
  n += 0.40 * hash21(q);
  n += 0.25 * hash21(q * 2.0 + 17.0);
  n += 0.20 * hash21(q * 4.0 + 47.0);
  n += 0.10 * hash21(q * 8.0 + 113.0);
  n += 0.05 * hash21(q * 16.0 + 191.0);
  
  return n;
}

vec3 rayDir(vec2 frag, vec2 res, vec2 offset, float dist){
  float focal = res.y * max(dist, 1e-3);
  return normalize(vec3(2.0 * (frag - offset) - res, focal));
}

float edgeFade(vec2 frag, vec2 res, vec2 offset){
  vec2 toC = frag - 0.5 * res - offset;
  float r = length(toC) / (0.5 * min(res.x, res.y));
  float x = clamp(r, 0.0, 1.0);
  float q = x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
  float s = q * 0.5;
  s = pow(s, 1.5);
  float tail = 1.0 - pow(1.0 - s, 2.0);
  s = mix(s, tail, 0.2);
  float dn = (layeredNoise(frag * 0.15) - 0.5) * 0.0015 * s;
  return clamp(s + dn, 0.0, 1.0);
}

mat3 rotX(float a){ 
  float c = cos(a), s = sin(a); 
  return mat3(1.0,0.0,0.0, 0.0,c,-s, 0.0,s,c); 
}

mat3 rotY(float a){ 
  float c = cos(a), s = sin(a); 
  return mat3(c,0.0,s, 0.0,1.0,0.0, -s,0.0,c); 
}

mat3 rotZ(float a){ 
  float c = cos(a), s = sin(a); 
  return mat3(c,-s,0.0, s,c,0.0, 0.0,0.0,1.0); 
}

vec3 sampleGradient(float t){
  t = clamp(t, 0.0, 1.0);
  return texture(uGradient, vec2(t, 0.5)).rgb;
}

vec2 rot2(vec2 v, float a){
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c) * v;
}

float bendAngle(vec3 q, float t){
  float a = 0.8 * sin(q.x * 0.55 + t * 0.6)
          + 0.7 * sin(q.y * 0.50 - t * 0.5)
          + 0.6 * sin(q.z * 0.60 + t * 0.7);
  return a;
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  float t = uTime * uSpeed;
  float jitterAmp = 0.1 * clamp(uNoiseAmount, 0.0, 1.0);
  
  vec3 dir = rayDir(frag, uResolution, uOffset, 1.0);
  float marchT = 0.0;
  vec3 col = vec3(0.0);
  float n = layeredNoise(frag);
  
  vec4 c = cos(t * 0.2 + vec4(0.0, 33.0, 11.0, 0.0));
  mat2 M2 = mat2(c.x, c.y, c.z, c.w);
  float amp = clamp(uDistort, 0.0, 50.0) * 0.15;
  
  mat3 rot3dMat = mat3(1.0);
  if(uAnimType == 1){
    vec3 ang = vec3(t * 0.31, t * 0.21, t * 0.17);
    rot3dMat = rotZ(ang.z) * rotY(ang.y) * rotX(ang.x);
  }
  
  mat3 hoverMat = mat3(1.0);
  if(uAnimType == 2){
    vec2 m = uMouse * 2.0 - 1.0;
    vec3 ang = vec3(m.y * 0.6, m.x * 0.6, 0.0);
    hoverMat = rotY(ang.y) * rotX(ang.x);
  }
  
  for (int i = 0; i < 44; ++i) {
    vec3 P = marchT * dir;
    P.z -= 2.0;
    float rad = length(P);
    vec3 Pl = P * (10.0 / max(rad, 1e-6));
    
    if(uAnimType == 0){
      Pl.xz *= M2;
    } else if(uAnimType == 1){
      Pl = rot3dMat * Pl;
    } else {
      Pl = hoverMat * Pl;
    }
    
    float stepLen = min(rad - 0.3, n * jitterAmp) + 0.1;
    float grow = smoothstep(0.35, 3.0, marchT);
    
    float a1 = amp * grow * bendAngle(Pl * 0.6, t);
    float a2 = 0.5 * amp * grow * bendAngle(Pl.zyx * 0.5 + 3.1, t * 0.9);
    
    vec3 Pb = Pl;
    Pb.xz = rot2(Pb.xz, a1);
    Pb.xy = rot2(Pb.xy, a2);
    
    float rayPattern = smoothstep(0.5, 0.7,
      sin(Pb.x + cos(Pb.y) * cos(Pb.z)) *
      sin(Pb.z + sin(Pb.y) * cos(Pb.x + t)));
    
    if (uRayCount > 0) {
      float ang = atan(Pb.y, Pb.x);
      float comb = 0.5 + 0.5 * cos(float(uRayCount) * ang);
      comb = pow(comb, 3.0);
      rayPattern *= smoothstep(0.15, 0.95, comb);
    }
    
    vec3 spectralDefault = 1.0 + vec3(
      cos(marchT * 3.0 + 0.0),
      cos(marchT * 3.0 + 1.0),
      cos(marchT * 3.0 + 2.0)
    );
    
    float saw = fract(marchT * 0.25);
    float tRay = saw * saw * (3.0 - 2.0 * saw);
    vec3 userGradient = 2.0 * sampleGradient(tRay);
    vec3 spectral = (uColorCount > 0) ? userGradient : spectralDefault;
    
    vec3 base = (0.05 / (0.4 + stepLen))
              * smoothstep(5.0, 0.0, rad)
              * spectral;
    
    col += base * rayPattern;
    marchT += stepLen;
  }
  
  col *= edgeFade(frag, uResolution, uOffset);
  col *= uIntensity;
  
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,hexToRgb01=e=>{let t=e.trim();if(t.startsWith("#")&&(t=t.slice(1)),3===t.length){let e=t[0],r=t[1],a=t[2];t=e+e+r+r+a+a}let r=parseInt(t,16);return isNaN(r)||6!==t.length&&8!==t.length?[1,1,1]:[(r>>16&255)/255,(r>>8&255)/255,(255&r)/255]},toPx=e=>{if(null==e)return 0;if("number"==typeof e)return e;let t=String(e).trim(),r=parseFloat(t.replace("px",""));return isNaN(r)?0:r},components_PrismaticBurst=({intensity:e=2,speed:t=.5,animationType:r="rotate3d",colors:n,distort:i=0,paused:s=!1,offset:l={x:0,y:0},hoverDampness:o=0,rayCount:c,mixBlendMode:m="lighten"})=>{let y=(0,u.useRef)(null),b=(0,u.useRef)(null),w=(0,u.useRef)(null),P=(0,u.useRef)([.5,.5]),j=(0,u.useRef)([.5,.5]),T=(0,u.useRef)(s),A=(0,u.useRef)(null),M=(0,u.useRef)(o),N=(0,u.useRef)(!0),_=(0,u.useRef)(null),R=(0,u.useRef)(null);return(0,u.useEffect)(()=>{T.current=s},[s]),(0,u.useEffect)(()=>{M.current=o},[o]),(0,u.useEffect)(()=>{let e=y.current;if(!e)return;let t=Math.min(window.devicePixelRatio||1,2),r=new f.T({dpr:t,alpha:!1,antialias:!1});w.current=r;let a=r.gl;a.canvas.style.position="absolute",a.canvas.style.inset="0",a.canvas.style.width="100%",a.canvas.style.height="100%",a.canvas.style.mixBlendMode=m&&"none"!==m?m:"",e.appendChild(a.canvas);let n=new Uint8Array([255,255,255,255]),i=new d.x(a,{image:n,width:1,height:1,generateMipmaps:!1,flipY:!1});i.minFilter=a.LINEAR,i.magFilter=a.LINEAR,i.wrapS=a.CLAMP_TO_EDGE,i.wrapT=a.CLAMP_TO_EDGE,A.current=i;let s=new p.$(a,{vertex:v,fragment:g,uniforms:{uResolution:{value:[1,1]},uTime:{value:0},uIntensity:{value:1},uSpeed:{value:1},uAnimType:{value:0},uMouse:{value:[.5,.5]},uColorCount:{value:0},uDistort:{value:0},uOffset:{value:[0,0]},uGradient:{value:i},uNoiseAmount:{value:.8},uRayCount:{value:0}}});b.current=s;let l=new x.C(a),o=new h.K(a,{geometry:l,program:s});R.current=l,_.current=o;let resize=()=>{let t=e.clientWidth||1,n=e.clientHeight||1;r.setSize(t,n),s.uniforms.uResolution.value=[a.drawingBufferWidth,a.drawingBufferHeight]},c=null;"ResizeObserver"in window?(c=new ResizeObserver(resize)).observe(e):window.addEventListener("resize",resize),resize();let onPointer=t=>{let r=e.getBoundingClientRect(),a=(t.clientX-r.left)/Math.max(r.width,1),n=(t.clientY-r.top)/Math.max(r.height,1);P.current=[Math.min(Math.max(a,0),1),Math.min(Math.max(n,0),1)]};e.addEventListener("pointermove",onPointer,{passive:!0});let u=null;"IntersectionObserver"in window&&(u=new IntersectionObserver(e=>{e[0]&&(N.current=e[0].isIntersecting)},{root:null,threshold:.01})).observe(e);let onVis=()=>{};document.addEventListener("visibilitychange",onVis);let E=0,C=performance.now(),k=0,update=e=>{let t=.001*Math.max(0,e-C);C=e;let a=N.current&&!document.hidden;if(T.current||(k+=t),!a){E=requestAnimationFrame(update);return}let n=.02+.5*Math.max(0,Math.min(1,M.current)),i=1-Math.exp(-t/n),l=P.current,o=j.current;o[0]+=(l[0]-o[0])*i,o[1]+=(l[1]-o[1])*i,s.uniforms.uMouse.value=o,s.uniforms.uTime.value=k,r.render({scene:_.current}),E=requestAnimationFrame(update)};return E=requestAnimationFrame(update),()=>{cancelAnimationFrame(E),e.removeEventListener("pointermove",onPointer),c?.disconnect(),c||window.removeEventListener("resize",resize),u?.disconnect(),document.removeEventListener("visibilitychange",onVis);try{e.removeChild(a.canvas)}catch(e){}_.current=null,R.current=null,b.current=null;try{let e=w.current?.gl;e&&A.current?.texture&&e.deleteTexture(A.current.texture)}catch(e){}w.current=null,A.current=null}},[]),(0,u.useEffect)(()=>{let e=w.current?.gl?.canvas;e&&(e.style.mixBlendMode=m&&"none"!==m?m:"")},[m]),(0,u.useEffect)(()=>{let a=b.current,s=w.current,o=A.current;if(!a||!s||!o)return;a.uniforms.uIntensity.value=e??1,a.uniforms.uSpeed.value=t??1,a.uniforms.uAnimType.value=({rotate:0,rotate3d:1,hover:2})[r??"rotate"],a.uniforms.uDistort.value="number"==typeof i?i:0;let u=toPx(l?.x),m=toPx(l?.y);a.uniforms.uOffset.value=[u,m],a.uniforms.uRayCount.value=Math.max(0,Math.floor(c??0));let f=0;if(Array.isArray(n)&&n.length>0){let e=s.gl,t=n.slice(0,64);f=t.length;let r=new Uint8Array(4*f);for(let e=0;e<f;e++){let[a,n,i]=hexToRgb01(t[e]);r[4*e+0]=Math.round(255*a),r[4*e+1]=Math.round(255*n),r[4*e+2]=Math.round(255*i),r[4*e+3]=255}o.image=r,o.width=f,o.height=1,o.minFilter=e.LINEAR,o.magFilter=e.LINEAR,o.wrapS=e.CLAMP_TO_EDGE,o.wrapT=e.CLAMP_TO_EDGE,o.flipY=!1,o.generateMipmaps=!1,o.format=e.RGBA,o.type=e.UNSIGNED_BYTE,o.needsUpdate=!0}else f=0;a.uniforms.uColorCount.value=f},[e,t,r,n,i,l,c]),a.jsx("div",{className:"w-full h-full relative overflow-hidden",ref:y})};var y=r(566),b=r(8126),w=r(4378);function cn(...e){return(0,b.m6)((0,y.W)(e))}function TypingAnimation({children:e,className:t,duration:r=100,delay:i=0,as:s="div",startOnView:l=!1,...o}){let c=(0,n.E)(s),[m,f]=(0,u.useState)(""),[d,p]=(0,u.useState)(!1),x=(0,u.useRef)(null),h=(0,w.Y)(x,{amount:.3,once:!0});return(0,u.useEffect)(()=>{if(!l){let e=setTimeout(()=>{p(!0)},i);return()=>clearTimeout(e)}if(!h)return;let e=setTimeout(()=>{p(!0)},i);return()=>clearTimeout(e)},[i,l,h]),(0,u.useEffect)(()=>{if(!d)return;let t=Array.from(e),a=0,n=setInterval(()=>{a<t.length?(f(t.slice(0,a+1).join("")),a++):clearInterval(n)},r);return()=>{clearInterval(n)}},[e,r,d]),a.jsx(c,{ref:x,className:cn("text-4xl font-bold leading-[5rem] tracking-[-0.02em]",t),...o,children:m})}function morphing_text_cn(...e){return(0,b.m6)((0,y.W)(e))}let useMorphingText=e=>{let t=(0,u.useRef)(0),r=(0,u.useRef)(0),a=(0,u.useRef)(0),n=(0,u.useRef)(new Date),i=(0,u.useRef)(null),s=(0,u.useRef)(null),l=(0,u.useCallback)(r=>{let[a,n]=[i.current,s.current];if(!a||!n)return;n.style.filter=`blur(${Math.min(8/r-8,100)}px)`,n.style.opacity=`${100*Math.pow(r,.4)}%`;let l=1-r;a.style.filter=`blur(${Math.min(8/l-8,100)}px)`,a.style.opacity=`${100*Math.pow(l,.4)}%`,a.textContent=e[t.current%e.length],n.textContent=e[(t.current+1)%e.length]},[e]),o=(0,u.useCallback)(()=>{r.current-=a.current,a.current=0;let e=r.current/1.5;e>1&&(a.current=.5,e=1),l(e),1===e&&t.current++},[l]),c=(0,u.useCallback)(()=>{r.current=0;let[e,t]=[i.current,s.current];e&&t&&(t.style.filter="none",t.style.opacity="100%",e.style.filter="none",e.style.opacity="0%")},[]);return(0,u.useEffect)(()=>{let e;let animate=()=>{e=requestAnimationFrame(animate);let t=new Date,r=(t.getTime()-n.current.getTime())/1e3;n.current=t,a.current-=r,a.current<=0?o():c()};return animate(),()=>{cancelAnimationFrame(e)}},[o,c]),{text1Ref:i,text2Ref:s}},Texts=({texts:e})=>{let{text1Ref:t,text2Ref:r}=useMorphingText(e);return(0,a.jsxs)(a.Fragment,{children:[a.jsx("span",{className:"absolute inset-x-0 top-0 m-auto inline-block w-full",ref:t}),a.jsx("span",{className:"absolute inset-x-0 top-0 m-auto inline-block w-full",ref:r})]})},SvgFilters=()=>a.jsx("svg",{id:"filters",className:"fixed h-0 w-0",preserveAspectRatio:"xMidYMid slice",children:a.jsx("defs",{children:a.jsx("filter",{id:"threshold",children:a.jsx("feColorMatrix",{in:"SourceGraphic",type:"matrix",values:"1 0 0 0 0   0 1 0 0 0   0 0 1 0 0   0 0 0 255 -140"})})})}),MorphingText=({texts:e,className:t})=>(0,a.jsxs)("div",{className:morphing_text_cn("relative mx-auto h-16 w-full max-w-screen-md text-center font-sans text-[40pt] font-bold leading-none [filter:url(#threshold)_blur(0.6px)] md:h-24 lg:text-[6rem]",t),children:[a.jsx(Texts,{texts:e}),a.jsx(SvgFilters,{})]});var P=r(7631);function interactive_hover_button_cn(...e){return(0,b.m6)((0,y.W)(e))}let j=m().forwardRef(({children:e,className:t,...r},n)=>(0,a.jsxs)("button",{ref:n,className:interactive_hover_button_cn("group relative w-auto cursor-pointer overflow-hidden rounded-full border bg-background p-2 px-6 text-center font-semibold",t),...r,children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[a.jsx("div",{className:"h-2 w-2 rounded-full bg-primary transition-all duration-300 group-hover:scale-[100.8]"}),a.jsx("span",{className:"inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0",children:e})]}),(0,a.jsxs)("div",{className:"absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-primary-foreground opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100",children:[a.jsx("span",{children:e}),a.jsx(P.Z,{})]})]}));j.displayName="InteractiveHoverButton";let components_Hero=()=>(0,a.jsxs)("section",{id:"home",className:"relative min-h-screen flex items-center justify-center overflow-hidden",children:[a.jsx("div",{className:"absolute inset-0 z-0 dark:block hidden",children:a.jsx(components_PrismaticBurst,{animationType:"rotate3d",intensity:1.5,speed:.3,distort:2,paused:!1,offset:{x:0,y:0},hoverDampness:.25,rayCount:32,mixBlendMode:"lighten",colors:["#10b981","#34d399","#6ee7b7","#ffffff"]})}),a.jsx("div",{className:"relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto",children:(0,a.jsxs)(n.E.div,{initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{duration:.8},className:"space-y-6",children:[(0,a.jsxs)(n.E.h1,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.8,delay:.2},className:"text-5xl sm:text-6xl lg:text-7xl font-bold whitespace-nowrap",children:[a.jsx("span",{className:"text-white dark:text-white text-gray-900",children:"Hi, I'm "}),a.jsx(TypingAnimation,{className:"text-gradient inline text-6xl sm:text-7xl lg:text-8xl font-metal-mania",duration:120,delay:1e3,startOnView:!0,as:"span",children:"Aryan Kaushik"})]}),(0,a.jsxs)(n.E.div,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.8,delay:.4},className:"text-xl sm:text-2xl text-gray-300 dark:text-gray-300 text-gray-600 max-w-2xl mx-auto leading-relaxed",children:[a.jsx(MorphingText,{texts:["Developer","Designer","Freelancer"],className:"h-8 sm:h-10 text-xl sm:text-2xl font-normal text-gray-300 dark:text-gray-300 text-gray-600"}),a.jsx("span",{className:"block mt-2",children:"crafting innovative digital experiences"})]}),a.jsx(n.E.p,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.8,delay:.6},className:"text-lg text-gray-400 max-w-xl mx-auto",children:"B.Tech IT Student at MAIT with a strong foundation in web development and programming languages"}),(0,a.jsxs)(n.E.div,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.8,delay:.8},className:"flex flex-col sm:flex-row gap-6 justify-center items-center mt-8",children:[a.jsx(c(),{href:"/projects",children:a.jsx(n.E.div,{whileHover:{scale:1.02},whileTap:{scale:.98},children:a.jsx(j,{className:"premium-button-primary text-silver font-bold px-8 py-3 text-lg shadow-2xl",children:"View My Work"})})}),a.jsx(c(),{href:"/contact",children:a.jsx(n.E.div,{whileHover:{scale:1.02},whileTap:{scale:.98},children:a.jsx(j,{className:"premium-button-secondary text-silver font-bold px-8 py-3 text-lg shadow-2xl",children:"Get In Touch"})})})]}),a.jsx(n.E.div,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.8,delay:1},className:"flex justify-center space-x-6 mt-8",children:[{icon:i.Z,href:"#",label:"GitHub"},{icon:s.Z,href:"#",label:"LinkedIn"},{icon:l.Z,href:"/contact",label:"Email"}].map(({icon:e,href:t,label:r})=>t.startsWith("/")?a.jsx(c(),{href:t,children:a.jsx(n.E.div,{whileHover:{scale:1.2,y:-5},whileTap:{scale:.9},className:"p-3 glass-effect rounded-full text-gray-400 hover:text-emerald-400 transition-all duration-300 hover-lift cursor-pointer","aria-label":r,children:a.jsx(e,{size:24})})},r):a.jsx(n.E.a,{href:t,whileHover:{scale:1.2,y:-5},whileTap:{scale:.9},className:"p-3 glass-effect rounded-full text-gray-400 hover:text-emerald-400 transition-all duration-300 hover-lift","aria-label":r,target:"_blank",rel:"noopener noreferrer",children:a.jsx(e,{size:24})},r))})]})})]})},5448:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>Home});var a=r(4656),n=r(5357),i=r(5153);let s=(0,i.createProxy)(String.raw`C:\Users\ARYAN\Desktop\new-portfolio\components\Hero.tsx`),{__esModule:l,$$typeof:o}=s,c=s.default;var u=r(8720);function Home(){return(0,a.jsxs)("main",{className:"min-h-screen bg-black text-white overflow-x-hidden relative",children:[a.jsx("div",{className:"absolute top-0 left-0 right-0 z-50",children:a.jsx(n.ZP,{})}),a.jsx(c,{}),a.jsx(u.ZP,{})]})}}};var t=require("../webpack-runtime.js");t.C(e);var __webpack_exec__=e=>t(t.s=e),r=t.X(0,[967,482,274,358,290,115,284],()=>__webpack_exec__(34));module.exports=r})();