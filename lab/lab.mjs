import {experiments} from './studies.mjs'
const $=s=>document.querySelector(s)
const rooms={security:'Cybersecurity',ai:'Artificial intelligence',network:'Networking',art:'Creative coding',play:'Playground'}
const notes={security:'Synthetic events only. All exercises run locally in the browser.',ai:'Small models and transparent decisions using illustrative data.',network:'Animated models only. No packets or DNS queries leave this room.',art:'Draw with code or visit the gallery of four interactive experiences.',play:'Quick challenges for memory, logic and speed.'}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const boot=$('#boot')
if(!still&&!location.hash)boot.querySelector('pre').textContent='GBK / SYSTEM INIT'
function skip(){boot.hidden=true}
boot.querySelector('button').onclick=skip
if(still||location.hash)skip()
else{
 const lines=['Mapping rooms','Activating controls','Ready']
 lines.forEach((line,i)=>setTimeout(()=>boot.querySelector('pre').textContent+='\n> '+line,330*(i+1)))
 setTimeout(skip,1500)
}
const canvas=$('#sky canvas'),g=canvas.getContext('2d')
let raf,clean,mouse=0
$('#sky').onpointermove=e=>mouse=e.clientX/innerWidth
function hero(ms){
 const w=canvas.width=canvas.clientWidth*1.4,h=canvas.height=canvas.clientHeight*1.4
 const t=ms*.0004+mouse
 g.translate(w*.76,h*.5);g.globalCompositeOperation='lighter'
 for(let j=0;j<82;j++){
  const u=j*.077+t
  g.strokeStyle=j%2?'#2ceacc68':'#a875ff84'
  g.beginPath()
  for(let i=0;i<=94;i++){
   const v=i*Math.PI/47,d=h*(.32+.126*Math.cos(3*v+t+u))
   const x=d*Math.cos(v),z=.16*h*Math.sin(u+v*3+t)
   g.lineTo(x*Math.cos(u)+z*Math.sin(u),d*Math.sin(v)+x*.2)
  }
  g.stroke()
 }
 if(!still)raf=requestAnimationFrame(hero)
}
const bench=$('#bench')
let mount=$('#mount')
function render(){
 if(document.fullscreenElement&&location.hash.indexOf('/')<0)document.exitFullscreen()
 clean?.();cancelAnimationFrame(raf)
 const [key,id]=location.hash.slice(1).split('/'),room=Object.hasOwn(rooms,key)?key:'security'
 const items=experiments.filter(x=>x.room===room),item=items.find(x=>x.id===id)
 document.title=(item?.title||rooms[room])+' · Creative Lab'
 $('#hall').hidden=!!item;bench.hidden=!item
 $('#rooms').innerHTML=Object.entries(rooms).map(([k,v])=>`<a href="#${k}" ${k===room?'aria-current="page"':''}>${v}</a>`).join('')
 $('#notice').textContent=notes[room]
 if(!item){
  bench.classList.remove('wide');$('#expand').textContent='Fullscreen'
  $('#catalog').innerHTML=items.map((x,i)=>`<a href="#${room}/${x.id}"><small>0${i+1} / ${rooms[room]}</small><h3>${x.title}</h3><p>${x.task}</p><strong>Launch ↗</strong></a>`).join('')+(room==='art'?'<a href="/creative-lab/"><small>Gallery</small><h3>Motion studies</h3><p>Explore butterflies, planets, code rain and particle sculptures.</p><strong>Launch gallery ↗</strong></a>':'')
  hero(0);return
 }
 const abort=new AbortController()
 $('#exit').href='#'+room
 $('#type').textContent=rooms[room]+' / '+(room==='security'?'Synthetic simulation':'Interactive study')
 $('#bench h2').textContent=item.title
 $('#instructions').textContent=item.task
 $('#why').textContent=item.why
 $('#tools').textContent='JavaScript · '+(item.html.includes('canvas')?'Canvas 2D':'HTML controls')+' · local browser'
 mount.innerHTML=item.html
 const output=value=>$('#answer').textContent=value
 output('')
 const stop=item.run(mount,output,abort.signal,still)
 clean=()=>{abort.abort();if(typeof stop==='function')stop();const fresh=mount.cloneNode(false);mount.replaceWith(fresh);mount=fresh}
 scrollTo(0,0)
}
$('#reset').onclick=render
$('#expand').onclick=async()=>{
 if(document.fullscreenElement)return document.exitFullscreen()
 if(bench.classList.contains('wide')){bench.classList.remove('wide');$('#expand').textContent='Fullscreen';return}
 try{await bench.requestFullscreen()}catch{bench.classList.add('wide');$('#expand').textContent='Exit fullscreen'}
}
document.onfullscreenchange=()=>$('#expand').textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen'
addEventListener('hashchange',render)
addEventListener('keydown',e=>{
 if(e.key==='Escape'){skip();bench.classList.remove('wide');$('#expand').textContent='Fullscreen'}
 if(e.shiftKey&&e.key==='?'&&e.target.tagName!=='INPUT')location.hash='play/stars'
})
addEventListener('resize',()=>{if(still&&!$('#hall').hidden)hero(0)})
render()
