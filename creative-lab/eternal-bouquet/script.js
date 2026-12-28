(()=>{
'use strict';
const config=window.bouquetConfig;
const T=THREE, V=(...a)=>new T.Vector3(...a),{sin,cos,PI,pow}=Math,
 $=s=>document.querySelector(s),canvas=$('canvas'),tag=$('a'),msg=$('footer div');
tag.href=config.link; $('span').textContent=config.tag+' '+config.name+' ❤️'; msg.textContent=config.message;
let renderer;
try{renderer=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance'})}
catch(e){
 const replacement=document.createElement('canvas')
 replacement.setAttribute('aria-label','Animated rose bouquet in low graphics mode')
 canvas.replaceWith(replacement)
 tag.style.cssText='visibility:visible;width:min(30vw,160px);left:56%;top:68%;transform:rotate(12deg)'
 msg.style.opacity=1
 $('footer button').id='replay'
 window.fallbackBloom=replacement
 return
}
const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,6,-6,.1,80),group=new T.Group();
camera.position.z=25;scene.add(group);
const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<650;
let seed=1225;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const rgb=h=>new T.Color(h).convertLinearToSRGB().toArray();
const pink=rgb('#ff6b9d'), silver=rgb('#dbebff'), green=rgb('#43e691');
function stamp(str,font){
 const c=document.createElement('canvas');c.width=512;c.height=128;
 const g=c.getContext('2d');g.font=font;g.fillStyle='white';g.textAlign='center';g.textBaseline='middle';g.fillText(str,256,67,490);
 return new T.CanvasTexture(c)
}
const uniforms={word:{value:stamp(config.phrase,'bold 98px Georgia')},heart:{value:stamp('♥','122px serif')},time:{value:0},phase:{value:0},px:{value:1},life:{value:1}};
const meshData=[],dust=[],indices=[];
function dot(p,q,c,start,type,size,bright=1){
 dust.push(...p,...q,...c.map(x=>x*bright),start,type,size,rand())
}
// Sample the same parametric patch for its shadow surface and luminous instances.
function patch(fn,c,delay,kind,n,cols=20,rows=14){
 const base=meshData.length/13;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=i/cols,v=j/rows,[p,q]=fn(u,v);
  meshData.push(...p,...q,...c,delay,kind,u,v);
  const a=base+j*(cols+1)+i,b=a-cols-1;
  if(i*j)indices.push(a-1,a,b-1,b-1,a,b)
 }
 const total=n*config.density*(mobile?.29:1);
 for(let k=0;k<total;k++){
  const u=rand(),v=k%6?rand():1-rand()*.012,[p,q]=fn(u,v);
  dot(p,q,c,delay+(kind===3?.85*v:0),kind,kind===0?.044+rand()*.048:.012+rand()*.018,(.35+rand()*.85)*(.35+.65*v))
 }
}
const flowers=[
 [-1.18,3.36,-.6,1.2,-.39,-.38],[1.13,3.22,-.52,1.33,-.41,.36],
 [-2.37,1.68,-.22,1.22,-.13,-.74],[2.34,1.53,-.27,1.26,-.15,.76],
 [-1.24,.29,.42,1.23,.28,-.39],[1.18,.19,.38,1.19,.29,.43],
 [-.06,1.89,1.12,1.42,-.1,.09]];
const knot=V(0,-2.56,.65);
function strand(points,c,delay,width,count,kind=2){
 const path=new T.CatmullRomCurve3(points);
 patch((u,v)=>{
  const p=path.getPoint(v),d=path.getTangent(v),w=(2*u-1)*width;
  p.addScaledVector(V(-d.y,d.x,.55*sin(v*9)).normalize(),w);
  p.z+=width*.38*sin(PI*u);
  return [p,p]
 },c,delay,kind,count,6,64)
}
flowers.forEach(([x,y,z,r,rx,ry],id)=>{
 const origin=V(x,y,z),rot=new T.Euler(rx,ry,rand()*6),color=rgb(config.colors[id%config.colors.length]);
 const local=(a,b,h)=>V(a,b,h).multiplyScalar(r).applyEuler(rot).add(origin);
 const stem=V(x*.088,-2.56,z*.18);
 strand([V(-x*.28+rand()*.26,-4.62+rand()*.42,z*.34),stem,V(x*.56,-1.06,z*.52),local(0,0,-.64),origin],green,.1+id*.08,.04,1200);
 // Overlapping whorls. The edge folds outward and the two sides wrap at different heights.
 let angle=rand()*6;
 [3,4,5,6,7].forEach((number,layer)=>{
  const f=layer/4;
  for(let i=0;i<number;i++){
   const A=angle+i*2*PI/number,scale=.94+.12*rand(),tilt=rand()*.13;
   patch((u,v)=>{
    const s=2*u-1,t=v*(1-.24*pow(s,4)),a=A+s*(3.68/number+.16)*(.66+.34*sin(t*2.1))+.43*t;
    const lip=pow(t,5),wave=.066*sin(5*s+A)+.017*cos(11*s+A);
    const radius=(.024+.1*f+(.09+.46*f)*sin(t*1.68)*(1.-.17*s*s)+(.028+.34*f)*lip*(1.+wave)+.097*s*t)*scale;
    const h=-.67+(1.21-.18*f)*t+.29*sin(t*PI)-(.045+.34*f*f)*lip+(wave+tilt+.08*s)*t;
    const point=(d,b)=>local(d*cos(a),d*sin(a),b);
    return [point(radius,h),point(radius*(1-.69*f*t),h+.62*f*lip)]
   },color,1.55+id*.22+f*.56,0,2048)
  }
  angle+=2.4
 })
});
// Serrated leaves with a raised midrib and folded blades
for(let i=0;i<22;i++){
 const sign=i%2?1:-1,j=i>>1,a=-.32+j*.224+rand()*.12;
 const end=V(sign*(.55+3.52*cos(a)),.45+3.74*sin(a),-1.35+rand());
 const start=V(end.x*.46,end.y*.48-.92,-1.32);
 if(j<3){end.set(sign*(2.25+j*.58),-2.18+j*.54,.16);start.set(sign*.24,-2.41+j*.24,-.22)}
 const d=end.clone().sub(start),side=V(-d.y,d.x,0).normalize(),w=.29+rand()*.23;
 patch((u,v)=>{
  const s=u*2-1,p=start.clone().addScaledVector(d,v).addScaledVector(side,w*s*pow(sin(PI*v),.78)*(1+.045*sin(v*94)));
  p.z+=sin(v*PI)*(.47-.25*Math.abs(s)+s*.19);
  return [p,p]
 },rgb(i%3?'#37d582':'#99e866'),.6+j*.09,1,950,10,48)
}
for(const s of [-1,1]){
 const bow=arr=>arr.map(([x,y,z])=>knot.clone().add(V(s*x,y+(s<0?.09*x:0),z)));
 strand(bow([[0,0,0],[.78,.39,.21],[1.53,.43,.04],[1.61,.04,-.16],[1.22,-.19,-.21],[.56,-.09,-.1],[0,0,0]]),silver,4.55,.145,3200,3);
 strand(bow([[0,0,0],[.52,-.43,.1],[.68,-1.01,.26],[1.19,-1.54,-.08],[1.48,-1.77+s*.19,.12]]),silver,4.95,.134,2100,3)
}
strand([V(-.31,-2.38,.39),V(0,-2.53,.96),V(.31,-2.7,.39)],silver,4.33,.19,1150,3);
for(let i=0;i<(config.stars?1350:0);i++){
 const p=V((rand()-.5)*11,(rand()-.5)*11,rand()*7-4);
 dot(p,p,pink,0,i%43?4:5,i%43?.01+rand()*.032:.13+rand()*.23)
}
const common=`
attribute vec3 bud,tint;
attribute vec4 info;
uniform float time,phase,px,life;
varying vec3 col;
varying vec2 st;
varying float mode,fade;
vec3 bloom(vec3 p){
 float f=smoothstep(info.x+.45,info.x+3.25,phase);
 return mix(bud,p,f);
}`;
function geometry(inst,data){
 const g=inst?new T.InstancedBufferGeometry():new T.BufferGeometry();
 const B=inst?T.InstancedInterleavedBuffer:T.InterleavedBuffer;
 const buf=new B(new Float32Array(data),13);
 [inst?'center':'position','bud','tint','info'].forEach((name,i)=>g.setAttribute(name,new T.InterleavedBufferAttribute(buf,i===3?4:3,i*3)));
 if(inst){
  const quad=new T.PlaneGeometry(1,1);
  g.setAttribute('position',quad.attributes.position);g.setIndex(quad.index);g.instanceCount=data.length/13
 }else g.setIndex(indices);
 return g
}
function draw(g,vs,fs,add){
 const obj=new T.Mesh(g,new T.ShaderMaterial({uniforms,vertexShader:common+vs,
 fragmentShader:`uniform sampler2D word,heart;uniform float time,life;
 varying vec3 col;varying vec2 st;varying float mode,fade;`+fs,
 side:T.DoubleSide,transparent:true,depthWrite:!add,blending:add?T.AdditiveBlending:T.NormalBlending}));
 obj.frustumCulled=false;obj.renderOrder=add?2:1;group.add(obj);return obj
}
draw(geometry(false,meshData),`
varying vec3 eye;
void main(){
 mode=info.y;st=info.zw;col=tint;
 float start=info.x+(mode>2.5?.85*st.y:0.);
 fade=smoothstep(start+.85,start+1.6,phase)*life;
 eye=(modelViewMatrix*vec4(bloom(position),1.)).xyz;
 gl_Position=projectionMatrix*vec4(eye,1.);
}`,`
varying vec3 eye;
void main(){
 if(fade<.002)discard;
 vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
 float light=abs(dot(n,normalize(vec3(-.4,.7,.55))));
 float edge=1.-smoothstep(.975,1.,st.y);
 float u=abs(st.x*2.-1.);
 float b=.04+.31*light*light+.32*pow(1.-abs(n.z),3.);
 vec3 c;
 if(mode<.5){
  vec2 grid=vec2(st.x*4.,st.y*15.);
  grid.x+=floor(grid.y)*.48;
  // Orient each line along the projected tangent with upright glyphs.
  vec2 dx=dFdx(st),dy=dFdy(st);
  float orientation=dx.x*dy.y-dx.y*dy.x;
  if(dy.y*orientation<0.)grid.x=-grid.x;
  if(dy.y<0.)grid.y=-grid.y;
  float letters=texture2D(word,fract(grid),-1.).a;
  c=col*(b*.73+letters*.88)*(.38+st.y*.76)+vec3(1.,.48,.64)*(1.-edge)*.86;
 }else if(mode<1.5){
  float vein=pow(max(0.,cos(57.*st.y-5.*u)),18.);
  c=col*(b*.62+.46*exp(-u*58.)+.17*vein+.53*pow(u,19.));
 }else{
  c=col*(.22+b+.21*cos(4.*u)+.51*pow(u,10.)+.15*sin(st.y*26.));
 }
 gl_FragColor=vec4(c,fade);
}`,false);
// Shuffle whole records so adaptive thinning preserves every flower and ribbon.
for(let i=dust.length/13-1;i>0;i--){
 const j=Math.floor(rand()*(i+1));
 for(let k=0;k<13;k++){
  const a=i*13+k,b=j*13+k,tmp=dust[a];dust[a]=dust[b];dust[b]=tmp
 }
}
const particles=draw(geometry(true,dust),`
attribute vec3 center;
void main(){
 float k=info.w;
 mode=info.y;st=position.xy+.5;col=tint;
 float f=smoothstep(info.x+.63*k,info.x+1.47+.51*k,phase);
 vec3 p=bloom(center);
 float t=6.2831853*time;
 float sz=info.z;
 fade=.54+.42*sin(k*347.+t*19.);
 if(mode<3.5){
  vec3 scatter=vec3(sin(523.*k+t),cos(1271.*k+t),sin(k*912.))*vec3(6.,6.,4.);
  p=mix(scatter,p,f);
  fade=(.12+.88*f)*(.45+.68*fade);
  if(mode<.5)fade*=.36;
 }else{
  p.y+=sin(t+78.*k)*.85;p.x+=.37*cos(2.*t+k*97.);
  if(mode>4.5)fade*=.6;
 }
 vec4 v=modelViewMatrix*vec4(p,1.);
 v.z+=.017;
 vec2 wh=vec2(max(sz,1.65/px));
 if(mode<.5)wh=vec2(max(sz,2./px),max(sz*.25,1.25/px));
 v.xy+=position.xy*wh;
 gl_Position=projectionMatrix*v;
}`,`
void main(){
 float d=length(st-.5)*2.;
 float a=exp(-5.*d*d);
 if(mode<.5)a=texture2D(word,st,-.8).a+.19*a;
 if(mode>4.5)a=texture2D(heart,vec2(.5+(st.x-.5)*.27,st.y)).a;
 gl_FragColor=vec4(col,fade*a);
}`,true);
meshData.length=dust.length=indices.length=0;
// A low-resolution separable glow pass preserves the sharp lettering.
const target=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:true});
const base=target(),small=target(),blur=target(),screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2);
const post=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},original:{value:base.texture},stepUV:{value:new T.Vector2()},combine:{value:false}},
 vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 p;uniform sampler2D src,original;uniform vec2 stepUV;uniform bool combine;
 void main(){
 vec3 c=texture2D(src,p).rgb*.227;
 for(int i=1;i<=4;i++){
 float x=float(i);float w=.227*exp(-.15*x*x);
 c+=w*(texture2D(src,p+x*stepUV).rgb+texture2D(src,p-x*stepUV).rgb);}
 if(combine)c=c*.82+texture2D(original,p).rgb;
 gl_FragColor=vec4(c,1.);
 }`});
screen.add(new T.Mesh(new T.PlaneGeometry(2,2),post));
function render(){
 renderer.setRenderTarget(base);renderer.render(scene,camera);
 const u=post.uniforms;
 function pass(src,out,x,y){
  u.src.value=src.texture;u.stepUV.value.set(x,y);u.combine.value=!out;
  renderer.setRenderTarget(out);renderer.render(screen,ortho)
 }
 pass(base,small,1/base.width,0);pass(small,blur,1.3/small.width,0);pass(blur,null,0,1.3/small.height)
}
let zoom=1,yaw=0,pitch=0,ratio=Math.min(devicePixelRatio,mobile?1.65:2),unit;
function resize(){
 const w=innerWidth,h=innerHeight;
 unit=Math.min(w/8.85,h/12.7);
 $('footer').style.bottom=Math.max(h*.03,h*.5-unit*7.65)+'px';
 Object.assign(camera,{left:-w/2/unit,right:w/2/unit,top:h/2/unit,bottom:-h/2/unit});
 renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
 base.setSize(canvas.width,canvas.height);
 for(const rt of [small,blur])rt.setSize(Math.ceil(canvas.width/4),Math.ceil(canvas.height/4))
}
addEventListener('resize',resize);resize();
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v));
let active=new Map(),distance=0,moved=false,down;
const gap=()=>{const [a,b]=active.values();return Math.hypot(a.x-b.x,a.y-b.y)};
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);active.set(e.pointerId,e);
 if(active.size===1){down=e;moved=false}else{distance=gap();moved=true}
};
canvas.onpointermove=e=>{
 const old=active.get(e.pointerId);if(!old)return;
 active.set(e.pointerId,e);
 if(active.size===2){zoom=clamp(zoom*gap()/Math.max(distance,1),1,4);distance=gap();return}
 moved ||= Math.hypot(e.x-down.x,e.y-down.y)>4;
 yaw+=(e.x-old.x)*.009;pitch=clamp(pitch+(e.y-old.y)*.007,-.85,.85)
};
canvas.onpointercancel=e=>active.delete(e.pointerId);
canvas.onpointerup=e=>{active.delete(e.pointerId);if(!moved)burst(e.x,e.y)};
canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.002),1,4)};
function burst(x,y){
 for(let i=0;i<30;i++){
  const el=document.createElement('b'),a=rand()*6.283,d=60+rand()*140;
  el.textContent=i%3?'♥':config.phrase;
  el.style.cssText='position:absolute;pointer-events:none;white-space:nowrap;text-shadow:0 0 9px #ff2778;color:#ff91b9;font:italic '+(13+rand()*10)+'px Georgia;left:'+x+'px;top:'+y+'px';
  $('main').append(el);
  el.animate([{opacity:0},{opacity:1,offset:.18},{opacity:0,transform:'translate('+cos(a)*d+'px,'+(sin(a)*d-96)+'px) rotate('+cos(a)*24+'deg)'}],1200+rand()*1100).onfinish=()=>el.remove()
 }
}
// Small detached petals with a cupped center
const petal=new T.PlaneGeometry(1,1,10,10),pos=petal.attributes.position;
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),y=pos.getY(i);
 pos.setXYZ(i,x*Math.sqrt(1-3.92*y*y)*(.85+y*.4),y,.83*x*x+.42*y*y)
}
petal.computeVertexNormals();
scene.add(new T.AmbientLight(0xffc0e0,1.3));
const key=new T.DirectionalLight(0xffeeee,2);key.position.set(-2,4,4);scene.add(key);
const falling=Array.from({length:15},()=>{
 const m=new T.Mesh(petal,new T.MeshPhongMaterial({color:0xff3479,side:T.DoubleSide,transparent:true}));
 m.scale.setScalar(.12+rand()*.24);scene.add(m);return m
});
const thread=document.createElement('div');
thread.style.cssText='position:absolute;pointer-events:none;height:1px;background:#ffe0de;transform-origin:left;box-shadow:0 0 5px pink';
$('main').insertBefore(thread,tag);
let elapsed=config.still?9:0,last=0,slow=0;
$('button').onclick=()=>{elapsed=yaw=pitch=0;zoom=1};
document.addEventListener('visibilitychange',()=>last=0);
function frame(now){
 const dt=last?(now-last)/1000:0;last=now;
 if(!window.paused) elapsed+=Math.min(dt,.1)*config.speed;
 const t=(elapsed%24)/24,a=t*PI*2,phase=Math.min(elapsed,12);
 uniforms.phase.value=phase;uniforms.time.value=t;uniforms.life.value=clamp(phase);
 camera.zoom+=(zoom-camera.zoom)*.14;camera.updateProjectionMatrix();
 const scale=unit*camera.zoom;
 uniforms.px.value=scale*ratio;
 group.position.y=2.65/camera.zoom-1.89+.075*sin(a*2);
 group.rotation.set(pitch+.035*sin(a*2),yaw+.24*sin(a),.025*sin(a*2));
 group.scale.setScalar(1+.012*sin(a*4));
 group.updateMatrixWorld();camera.updateMatrixWorld();
 const p=knot.clone().applyMatrix4(group.matrixWorld).project(camera);
 const x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2,turn=.65+.12*sin(4*a);
 const opacity=clamp((phase-5.85)*1.5)*clamp((cos(group.rotation.y)+.1)*4);
 const length=scale*.96,w=scale*2.14;
 thread.style.left=x+'px';thread.style.top=y+'px';thread.style.width=length+'px';
 thread.style.transform='rotate('+turn+'rad)';
 thread.style.opacity=tag.style.opacity=opacity;
 tag.style.visibility=opacity>.02?'visible':'hidden';
 tag.style.left=x+length*cos(turn)+'px';tag.style.top=y+length*sin(turn)+'px';
 tag.style.width=w+'px';tag.style.fontSize=w*.118+'px';
 tag.style.transform='translateY(-50%) rotate('+(turn-.4)+'rad) translateX(-11.5%)';
 msg.style.opacity=clamp((phase-6.1)/1.7);
 falling.forEach((m,i)=>{
  const v=(t+i*.618)%1;
  m.position.set((i%2?1:-1)*(3.6+.82*cos(i*8+a*2)),6-v*12,2.6*sin(i+a));
  m.rotation.set(a*3+i,a*4-i,i+a*2);m.material.opacity=.85*sin(v*PI)
 });
 render();
 slow=dt>.026?slow+1:Math.max(0,slow-1);
 if(slow>45&&ratio>.85){ratio*=.82;particles.geometry.instanceCount=Math.ceil(particles.geometry.instanceCount*.85);resize();slow=0}
 if(!window.paused)requestAnimationFrame(frame);else window.resumeBloom=()=>{last=0;requestAnimationFrame(frame)}
}
window.drawBloom=()=>{if(window.resumeBloom){window.resumeBloom();window.resumeBloom=null}};
for(const event of ['pointermove','wheel','resize'])window.addEventListener(event,window.drawBloom)
addEventListener('pagehide',e=>{if(!e.persisted){
 scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 for(const rt of [base,small,blur])rt.dispose()
 uniforms.word.value.dispose();uniforms.heart.value.dispose()
 renderer.dispose();renderer.forceContextLoss()
}})
requestAnimationFrame(frame)
})();