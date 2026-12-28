(()=>{
var LAND=[
[[-168,66],[-140,70],[-125,72],[-110,68],[-95,69],[-85,66],[-80,62],[-78,58],[-65,50],[-55,47],[-65,44],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],[-89,30],[-94,29],[-97,26],[-97,22],[-94,18],[-90,21],[-87,21],[-83,9],[-79,9],[-83,15],[-87,13],[-92,15],[-97,16],[-102,18],[-105,20],[-110,24],[-114,29],[-117,33],[-122,37],[-124,42],[-124,47],[-130,54],[-140,60],[-155,60],[-165,60]],
[[-79,9],[-72,12],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-26],[-52,-33],[-58,-39],[-65,-41],[-65,-45],[-68,-50],[-69,-54],[-71,-54],[-74,-50],[-73,-44],[-73,-37],[-71,-30],[-70,-20],[-70,-15],[-75,-15],[-79,-8],[-81,-4],[-80,1],[-77,4]],
[[-6,35],[10,37],[20,32],[30,31],[35,28],[38,22],[40,15],[43,12],[48,11],[51,12],[48,5],[42,-2],[40,-10],[38,-20],[35,-26],[31,-29],[26,-34],[20,-35],[17,-32],[15,-27],[13,-18],[12,-10],[9,-2],[9,4],[4,6],[-3,5],[-8,5],[-13,8],[-17,15],[-16,21],[-15,27],[-10,31]],
[[-9,37],[-9,43],[-1,44],[-4,48],[1,51],[6,53],[8,57],[13,55],[19,55],[24,58],[28,62],[32,66],[40,67],[55,68],[70,72],[85,73],[100,77],[115,73],[130,72],[145,72],[160,70],[175,65],[178,64],[170,60],[162,58],[156,51],[145,50],[140,45],[132,43],[128,38],[122,37],[120,32],[121,27],[114,22],[108,16],[106,9],[103,7],[100,8],[97,14],[93,18],[89,22],[86,20],[81,14],[78,9],[75,13],[72,20],[67,24],[61,25],[57,26],[51,28],[48,30],[44,38],[36,36],[30,36],[27,37],[23,36],[19,40],[15,38],[16,40],[12,44],[8,44],[3,43],[0,39],[-2,37]],
[[42,15],[43,12],[48,14],[55,17],[59,22],[56,26],[51,28],[48,30],[44,29],[40,22],[38,20]],
[[-5,50],[-3,53],[-5,56],[-3,58],[0,54],[1,51]],
[[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,42],[139,38],[136,35],[132,33]],
[[95,5],[100,0],[104,-3],[106,-6],[102,-4],[97,2]],
[[109,1],[113,4],[117,6],[119,1],[116,-3],[111,-3]],
[[131,-1],[138,-2],[145,-5],[150,-9],[146,-8],[139,-7],[133,-4]],
[[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[129,-32],[132,-32],[135,-35],[138,-35],[140,-38],[145,-38],[147,-38],[150,-37],[153,-32],[153,-27],[151,-24],[149,-20],[146,-19],[143,-15],[142,-11],[141,-13],[141,-17],[139,-18],[136,-15],[135,-12],[132,-11],[130,-12],[126,-14],[122,-17],[118,-20],[114,-22]],
[[167,-46],[170,-44],[173,-42],[174,-41],[176,-38],[178,-37],[175,-37],[173,-39],[169,-43],[167,-45]],
[[-45,60],[-40,63],[-32,68],[-22,70],[-20,76],[-30,82],[-45,80],[-55,76],[-53,70],[-52,64]]
];
function inPoly(lon,lat,poly){var inside=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){
  var xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
  if(((yi>lat)!==(yj>lat))&&(lon<(xj-xi)*(lat-yi)/(yj-yi)+xi))inside=!inside;}return inside;}
const el=document.querySelector('#earth'),g=el?.getContext('2d'),{sin,cos,PI}=Math,rad=PI/180
const points=[],still=matchMedia('(prefers-reduced-motion: reduce)').matches
for(let y=-58;y<83;y+=1.15)for(let x=-180;x<180;x+=1.15/cos(y*rad)){
 if(LAND.some(l=>inPoly(x,y,l)))points.push([x*rad,sin(y*rad),cos(y*rad)])
}
// Project geographic positions and raised great-circle paths onto the globe.
const palettes={
 aurora:['#6ee7ff','#9973ff','#3679ff'],
 lagoon:['#68ffd7','#46c3ff','#079d98'],
 sunset:['#ffc27d','#ff749f','#df5167']
}
const root=document.documentElement, spin=document.querySelector('#spin')
let primary,secondary,deep,W,H,R,turn=1.91,pitch=.22,time=0,last=0,paused=still,drag,visible=true,raf
const cities=[[151,-34],[103,1],[139,36],[77,29],[116,40],[55,25],[85,28],[127,37],[174,-37],[115,-32],[37,55],[2,49],[-74,41],[-122,38],[-46,-23],[18,-34],[-99,19],[-.1,51],[31,30],[121,14]]
function sphere([lon,lat]){
 const r=cos(lat*rad)
 return [r*sin(lon*rad),-sin(lat*rad),r*cos(lon*rad)]
}
const nodes=cities.map(sphere)
const links=[[0,1],[0,2],[0,8],[0,9],[1,3],[1,19],[2,7],[2,4],[3,5],[3,6],[6,4],[5,10],[5,18],[10,11],[11,17],[17,12],[12,13],[12,14],[14,15],[13,16],[15,18],[9,1],[19,2],[4,10],[13,2]].map(([a,b])=>
 Array.from({length:51},(_,i)=>{
  const t=i/50,v=nodes[a].map((x,k)=>x*(1-t)+nodes[b][k]*t)
  const h=(1+.18*sin(PI*t))/Math.hypot(...v)
  return v.map(x=>x*h)
 }))
function redraw(){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
primary='#79daff';secondary='#247dff';deep='#135af8'
if(el){
function resize(){
 const ratio=Math.min(devicePixelRatio,1.75)
 W=el.width=el.clientWidth*ratio;H=el.height=el.clientHeight*ratio
 R=Math.min(W,H)*.373;redraw()
}
new ResizeObserver(resize).observe(el)
if(!document.querySelector('#waves'))new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;redraw()}).observe(el)
function playback(){
 spin.textContent=paused?'▶':'Ⅱ'
 spin.title=paused?'Play globe':'Pause globe';spin.setAttribute('aria-label',spin.title)
 last=0;redraw()
}
spin.onclick=()=>{paused=!paused;playback()};playback()
el.onpointerdown=e=>{drag=e;el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{
 if(!drag)return
 turn-=(e.clientX-drag.clientX)*3.6/el.clientWidth
 pitch=Math.max(-1,Math.min(1,pitch+(e.clientY-drag.clientY)*3/el.clientHeight))
 drag=e;redraw()
}
el.onlostpointercapture=()=>{drag=null;redraw()}
el.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 turn+=e.key==='ArrowLeft'?.17:e.key==='ArrowRight'?-.17:0
 pitch=Math.max(-1,Math.min(1,pitch+(e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0)));redraw()
}
}
if(el&&document.querySelector('#waves')&&!still){
 const hero=document.querySelector('#hero')
 hero.addEventListener('pointermove',e=>{
  if(drag||paused||e.pointerType!=='mouse')return
  el.style.translate=((e.clientX/innerWidth-.5)*20)+'px '+((e.clientY/innerHeight-.5)*16)+'px'
 })
}
if(!still){
 addEventListener('pointermove',e=>document.querySelector('#halo').style.transform='translate('+e.clientX+'px,'+e.clientY+'px)')
 document.querySelectorAll('.project').forEach(p=>{
  p.onpointermove=e=>p.style.rotate='y '+(e.clientX/innerWidth-.5)*7+'deg'
  p.onpointerleave=()=>p.style.rotate=''
 })
}
// Perspective projection of a travelling grid. Swipe changes its phase.
const sea=document.querySelector('#waves'),ctx=sea?.getContext('2d')
if(sea){
new ResizeObserver(()=>{
 sea.width=sea.clientWidth;sea.height=sea.clientHeight;redraw()
}).observe(sea)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;redraw()}).observe(sea)
}
function waves(){
 const w=sea.width,h=sea.height
 ctx.clearRect(0,0,w,h)
 const gradient=ctx.createLinearGradient(0,0,w,0)
 gradient.addColorStop(0,secondary);gradient.addColorStop(.55,primary);gradient.addColorStop(1,deep)
 ctx.strokeStyle=ctx.fillStyle=gradient
 for(let j=0;j<32;j++){
  const depth=1/(1+j*.055),phase=time*.62+turn*1.6+j*.115
  ctx.globalAlpha=.32*depth;ctx.beginPath()
  for(let i=-72;i<=72;i++){
   const x=i/52,px=w*(.5+x*depth)
   const y=h-20-h*.19+depth*(h*.18+sin(x*4+phase)*55+cos(x*2-phase)*26)
   ctx.lineTo(px,y)
   if(i%2===0)ctx.fillRect(px,y,2*depth,2*depth)
  }
  ctx.lineWidth=.75*depth;ctx.stroke()
 }
}
function frame(ms){
 if(!visible||(!R&&!sea))return
 const dt=last?Math.min(.05,(ms-last)/1000):0;last=ms
 if(!paused){time+=dt;if(!drag)turn+=dt*.082;raf=requestAnimationFrame(frame)}
 if(sea)waves();if(!el||!R)return
 const A=cos(turn),B=sin(turn),C=cos(pitch),D=sin(pitch)
 function project([x,y,z]){
  const front=z*A+x*B
  return [(x*A-z*B)*R,(y*C+front*D)*R,front*C-y*D]
 }
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.translate(W/2,H/2);g.rotate(-.19)
 const light=g.createLinearGradient(-R,-R,R,R)
 light.addColorStop(0,primary);light.addColorStop(.48,'#ecfaff');light.addColorStop(1,secondary)
 function circle(x,y,r){g.beginPath();g.arc(x,y,r,0,2*PI)}
 function haze(x,y,r,col){
  const grad=g.createRadialGradient(x,y,0,x,y,r)
  grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00')
  g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
 }
 haze(0,0,R*1.34,deep+'aa')
 circle(0,0,R);g.fillStyle='#020718';g.fill()
 g.save();g.clip()
 haze(-R*.7,-R*.6,R*1.3,primary+'70');haze(R*.84,R*.64,R*1.25,secondary+'95')
 const rim=g.createRadialGradient(0,0,R*.8,0,0,R)
 rim.addColorStop(0,deep+'00');rim.addColorStop(.92,deep+'55');rim.addColorStop(1,primary+'cc')
 g.fillStyle=rim;g.fillRect(-R,-R,2*R,2*R)
 g.strokeStyle=primary+'28';g.lineWidth=1
 for(let i=-5;i<=5;i++){
  const y=sin(i*PI/12),r=cos(i*PI/12)
  g.beginPath();g.ellipse(0,y*C*R,r*R,Math.abs(D*r*R),0,0,2*PI);g.stroke()
  g.beginPath();g.ellipse(0,0,Math.abs(sin(i*PI/12+turn))*R,R,0,0,2*PI);g.stroke()
 }
 g.fillStyle=light
 for(let i=0;i<points.length;i++){
  const [x,y,r]=points[i],f=cos(x-turn)*r,z=f*C+y*D
  if(z<0)continue
  const d=R*(.0036+.0046*z)
  g.globalAlpha=.68+.28*cos(i+time*2)
  g.fillRect(R*sin(x-turn)*r,R*(f*D-y*C),d,d)
 }
 g.restore();circle(0,0,R);g.strokeStyle=light;g.lineWidth=R*.004;g.stroke()
 for(let j=0;j<links.length;j++){
  const route=links[j],color=j%3?primary:secondary
  g.beginPath();let pen=false
  for(const v of route){
   const [x,y,z]=project(v)
   if(z<0&&x*x+y*y<R*R){pen=false;continue}
   if(pen)g.lineTo(x,y);else g.moveTo(x,y)
   pen=true
  }
  g.strokeStyle=color+'bf';g.lineWidth=R*.0035;g.stroke()
  const [x,y,z]=project(route[Math.floor((time*.42+j*.618)%1*50)])
  if(z>0||x*x+y*y>R*R){haze(x,y,R*.044,color);circle(x,y,R*.008);g.fillStyle='white';g.fill()}
 }
 nodes.forEach((v,i)=>{
  const [x,y,z]=project(v);if(z<0)return
  haze(x,y,R*.062,primary);circle(x,y,R*.011);g.fillStyle='white';g.fill()
  circle(x,y,R*(.028+.01*sin(time*3+i)));g.strokeStyle=primary;g.stroke()
 })
 for(let i=0;i<2;i++){
  g.save();g.rotate(i?-.38:.54);g.strokeStyle=(i?primary:secondary)+'80'
  const end=Math.acos(Math.sqrt((1-.42**2)/(1.27**2-.42**2)))
  g.beginPath();g.ellipse(0,0,R*1.27,R*.42,0,-end,PI+end);g.stroke()
  const u=(time*.4+i*2)%(PI*2)
  if(u>PI+end&&u<2*PI-end){g.restore();continue}
  haze(R*1.27*cos(u),R*.42*sin(u),R*.05,i?primary:secondary);g.restore()
 }
}
const map=document.querySelector('.signal-map canvas')
if(map){
 const base=document.createElement('canvas')
 base.width=640;base.height=345
 const ink=base.getContext('2d'),paint=map.getContext('2d')
 ink.fillStyle='#4c85bd'
 for(const [lon,lat] of points){
  ink.fillRect(320+lon*98,172-Math.asin(lat)*105,1.35,1.35)
 }
 let handle
 function routes(ms){
  paint.clearRect(0,0,640,345);paint.drawImage(base,0,0)
  for(let i=0;i<12;i++){
   const pos=j=>[320+cities[j][0]*rad*98,172-cities[j][1]*rad*105]
   const [x,y]=pos(i),[X,Y]=pos((i*7+12)%cities.length)
   const height=Math.min(105,Math.abs(X-x)*.29)
   const k=(ms*.00023+i*.32)%1
   paint.beginPath();paint.moveTo(x,y);paint.quadraticCurveTo((x+X)/2,(y+Y)/2-height,X,Y)
   paint.strokeStyle=i%3?'#78dbff91':'#a27affb0';paint.stroke()
   paint.fillStyle='#c6fcff';paint.beginPath();paint.arc(x+(X-x)*k,y+(Y-y)*k-2*k*(1-k)*height,2.5,0,7);paint.fill()
  }
  if(!still)handle=requestAnimationFrame(routes)
 }
 new IntersectionObserver(([e])=>{cancelAnimationFrame(handle);if(e.isIntersecting)routes(0)}).observe(map)
}
})()
