import {settings,projects} from '../projects.mjs'
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches
const slug=location.pathname.split('/').filter(Boolean)[1]
const small=innerWidth<680||navigator.hardwareConcurrency<=4
window.paused=still
async function mount(canvas,p,preview){
 const cfg={...settings,...p,preview,still}
 const scene=(await import('./'+p.slug+'/scene.mjs')).default
 const c=canvas.getContext('2d')
 let scale=preview?1:Math.min(devicePixelRatio,small?1.25:2),active=false,last=0,t=preview||still?3:0,raf,slow=0
 const state={c,...cfg,x:0,y:0,t,hit:-20,density:cfg.density*(preview?.28:small?.65:1)}
 const draw=scene(state)
 function resize(){
  state.w=canvas.clientWidth;state.h=canvas.clientHeight
  canvas.width=state.w*scale;canvas.height=state.h*scale
  state.size=Math.min(state.w,state.h*(preview?1:.83))
  if(preview&&!active)frame(0)
  refresh()
 }
 function refresh(){cancelAnimationFrame(raf);last=0;if(active)raf=requestAnimationFrame(frame)}
 function frame(now){
  const dt=last?now-last:0
  if(preview&&dt&&dt<46){raf=requestAnimationFrame(frame);return}
  last=now
  if(!preview&&scale>.85&&(slow=dt>32?slow+1:0)>24){scale*=.8;slow=0;resize();return}
  t+=Math.min(dt,100)*cfg.speed/1000;state.t=t
  c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height*(preview?.5:.46))
  c.save();c.fillStyle='#010106';c.fillRect(-state.w,-state.h,state.w*2,state.h*2)
  c.scale(state.size,state.size)
  draw();c.restore()
  if(active&&!window.paused)raf=requestAnimationFrame(frame)
 }
 new ResizeObserver(resize).observe(canvas)
 new IntersectionObserver(([e])=>{active=e.isIntersecting;refresh()}).observe(canvas)
 document.addEventListener('visibilitychange',()=>{last=0})
 if(preview)return
 function move(e){
  state.x=(e.clientX-state.w/2)/state.size;state.y=(e.clientY-state.h*.46)/state.size
  if(window.paused)refresh()
 }
 function hit(){state.hit=t;state.action?.();refresh()}
 canvas.onpointermove=move;canvas.onpointerdown=e=>{move(e);hit()}
 canvas.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')hit()}
 $('#replay').onclick=()=>{t=0;state.hit=-20;state.reset?.();pause(false);refresh()}
 window.refresh=refresh
}
if(!slug){
 for(const [i,p] of projects.entries()){
  if(p.visible===false)continue
  const el=document.createElement('article')
  el.style.setProperty('--color',p.color)
  el.innerHTML='<canvas aria-hidden="true"></canvas><div><small></small><h2></h2><p></p><a>Launch Experience ↗</a></div>'
  el.querySelector('small').textContent=String(i+1).padStart(2,'0')+(p.featured?'   /   FEATURED':'')
  el.querySelector('h2').textContent=p.title;el.querySelector('p').textContent=p.description
  el.querySelector('a').href='/creative-lab/'+p.slug+'/'
  $('section').append(el)
  mount(el.firstChild,p,true)
 }
}else{
 const p=projects.find(x=>x.slug===slug)
 $('#pause').onclick=()=>pause(!window.paused)
 pause(still)
 $('#share').onclick=async e=>{
  try{await navigator.clipboard.writeText(location.href);$('#share').textContent='Copied';setTimeout(()=>$('#share').textContent='Share',1600)}
  catch{prompt('Copy link',location.href)}
 }
 function quiet(on){document.body.classList.toggle('quiet',on);$('#full').textContent=on?'Exit':'Full screen'}
 document.onfullscreenchange=()=>quiet(!!document.fullscreenElement)
 $('#full').onclick=async()=>{
  if(document.fullscreenElement)return document.exitFullscreen()
  if(document.body.classList.contains('quiet'))return quiet(false)
  quiet(true);try{await document.documentElement.requestFullscreen()}catch{}
 }
 let audio
 $('#sound').onclick=async()=>{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)()
   for(const f of [146.83,220,293.66,369.99,440.6]){
    const o=audio.createOscillator(),g=audio.createGain()
    o.frequency.value=f;g.gain.value=.018;o.connect(g).connect(audio.destination);o.start()
   }
   await audio.resume()
  }else if(audio.state==='running')await audio.suspend();else await audio.resume()
  $('#sound').textContent=audio.state==='running'?'Sound on':'Sound off'
 }
 addEventListener('pagehide',()=>audio?.suspend())
 if(slug==='eternal-bouquet'){
  window.bouquetConfig={...settings,...p,still}
  await import('./eternal-bouquet/three.min.js')
  await import('./eternal-bouquet/script.js')
  if(window.fallbackBloom)await mount(window.fallbackBloom,p,false)
  $('footer button').addEventListener('click',()=>pause(false))
 }else await mount($('canvas'),p,false)
}
function pause(on){
 window.paused=on;$('#pause').textContent=on?'Play':'Pause'
 window.refresh?.();window.drawBloom?.()
}
if(slug){
 const methods={
  'eternal-bouquet':'Three.js and WebGL place instanced text along curved petal surfaces. Pinch or scroll to zoom. A Canvas version runs when WebGL is unavailable.',
  'galaxy-of-love':'Canvas interpolates between spiral star positions and samples from a text mask.',
  'infinite-heart':'Canvas projects points from a rotating heart surface. Each point draws a phrase.',
  'digital-butterfly-garden':'Canvas Bézier curves draw wings. Each butterfly follows a damped target.',
  'cosmic-universe':'Canvas projects circular paths onto a tilted plane and sorts the planets by depth.',
  'eternal-fireworks':'Canvas samples letters and parametric curves to assign each spark a target.',
  'matrix-identity':'Canvas moves columns of glyphs at different speeds and progressively reveals the name.',
  'ai-particle-sculpture':'Canvas blends between six calculated point clouds using smooth interpolation.'
 }
 const p=projects.find(x=>x.slug===slug)
 const button=document.createElement('button'),dialog=document.createElement('dialog')
 button.id='method';button.textContent='How it works'
 dialog.id='notes';dialog.innerHTML='<h2></h2><p></p><p></p><button>Close</button>'
 dialog.firstChild.textContent=p.title
 dialog.children[1].textContent=p.description
 dialog.children[2].textContent=p.method||methods[slug]||'JavaScript and Canvas 2D'
 button.onclick=()=>dialog.showModal();dialog.lastChild.onclick=()=>dialog.close()
 document.body.append(button,dialog)
}
