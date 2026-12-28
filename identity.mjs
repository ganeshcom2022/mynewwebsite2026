import {content} from './content.mjs'
const $=q=>document.querySelector(q)
if($('#film'))$('#film').innerHTML=content.items.filter(x=>x.status==='In Development').map(x=>`<a href="/work/#${x.id}"><img loading="lazy" src="${x.image}" alt="${x.alt}"><small>${x.status}</small>${x.name} ↗</a>`).join('')
const viewer=document.createElement('dialog')
viewer.id='viewer'
viewer.innerHTML='<img alt=""><p></p><div><button class="btn">Previous</button><button class="btn">Close</button><button class="btn">Next</button></div>'
document.body.append(viewer)
const photos=[...document.querySelectorAll('.photo-row img')]
let n=0,x
function show(i){
 n=(i+photos.length)%photos.length
 $('#viewer img').src=photos[n].src;$('#viewer img').alt=$('#viewer p').textContent=photos[n].alt
 if(!viewer.open)viewer.showModal()
}
photos.forEach((img,i)=>img.parentElement.onclick=()=>show(i))
viewer.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>i===1?viewer.close():show(n+i-1))
viewer.ontouchstart=e=>x=e.touches[0].clientX
viewer.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>40)show(n+Math.sign(dx))}
if($('.snow')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const img=$('.snow img'),hero=$('.hero h1')
 addEventListener('scroll',()=>{
  const y=Math.min(scrollY,700)
  img.style.translate='0 '+y*.036+'px';hero.style.translate='0 '+y*.055+'px'
 },{passive:true})
}
