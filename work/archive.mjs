import {content} from '../content.mjs'
const {items,certs,profile}=content
const $=s=>document.querySelector(s),grid=$('#grid'),page=$('#case')
const [category,tech]=document.querySelectorAll('.filter select'),search=$('.filter input')
const accents=['#f4c481','#83dbff','#a2efae','#bd9cff','#ff978b','#72f5dd']
function options(el,title,values){
 el.add(new Option(title,''))
 for(const value of new Set(values))el.add(new Option(value,value))
}
options(category,'All categories',items.map(x=>x.category))
options(tech,'All tools',items.flatMap(x=>x.tags).sort())
$('#achievement ul').innerHTML=certs.map(x=>'<li>'+x+'</li>').join('')
function render(){
 const list=items.filter(x=>(!category.value||category.value===x.category)&&(!tech.value||x.tags.includes(tech.value))&&JSON.stringify(x).toLowerCase().includes(search.value.toLowerCase().trim()))
 grid.innerHTML=list.map(x=>{
 const i=items.indexOf(x)
 return `<article style="--accent:${accents[i%6]};animation-delay:${list.indexOf(x)*55}ms"><a href="#${x.id}"><div class="cover"><img src="${x.image}" alt="${x.alt}" loading="lazy"><b>${i===0?'Featured · ':''}${x.status}</b></div><div><small>0${i+1} / ${x.category} · ${x.status}</small><h3>${x.name} ↗</h3><p>${x.tags.join(' · ')}</p></div></a></article>`
 }).join('')||'<p role="status">No matches. Try another tool or category.</p><button>Clear filters</button>'
 if(!list.length)grid.querySelector('button').onclick=()=>{search.value=category.value=tech.value='';render()}
}
for(const el of [search,category,tech])el.oninput=render
const views=document.querySelectorAll('.filter button')
views.forEach((b,i)=>b.onclick=()=>{grid.classList.toggle('list',i===1);grid.classList.toggle('strip',i===2);views.forEach(x=>x.setAttribute('aria-pressed',x===b))})
const viewer=$('#viewer')
let slide=0
function show(n){
 slide=(n+items.length)%items.length
 const x=items[slide],img=viewer.querySelector('img');img.src=x.image;img.alt=x.alt
 if(!viewer.open)viewer.showModal()
}
viewer.querySelectorAll('button').forEach((b,i)=>b.onclick=async()=>{
 if(i===1){if(document.fullscreenElement)await document.exitFullscreen();viewer.close()}
 else if(i===3){
  if(document.fullscreenElement)return document.exitFullscreen()
  if(viewer.classList.contains('expanded')){viewer.classList.remove('expanded');b.textContent='Fullscreen';return}
  try{await document.documentElement.requestFullscreen()}catch{viewer.classList.add('expanded');b.textContent='Exit fullscreen'}
 }else show(slide+i-1)
})
document.onfullscreenchange=()=>viewer.querySelector('button:last-child').textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen'
viewer.onclose=()=>{
 if(document.fullscreenElement)document.exitFullscreen()
 viewer.classList.remove('expanded');viewer.querySelector('button:last-child').textContent='Fullscreen'
}
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')show(slide-1);if(e.key==='ArrowRight')show(slide+1)}
let down
viewer.ontouchstart=e=>down=e.touches[0].clientX
viewer.ontouchend=e=>{const dx=down-e.changedTouches[0].clientX;if(Math.abs(dx)>45)show(slide+Math.sign(dx))}
function route(){
 const i=items.findIndex(x=>x.id===location.hash.slice(1)),x=items[i]
 page.dataset.id=x?.id||'';page.hidden=!x;$('#browse').hidden=!!x
 document.title=(x?.name||'Work')+' · '+profile.name
 if(!x){if(location.hash==='#achievement')$('#achievement').scrollIntoView();return}
 page.style.setProperty('--accent',accents[i%6])
 page.innerHTML=`<div class="flex"><a href="#browse">← All work</a><small>${x.category} / ${x.status}</small></div><h1>${x.name}</h1><p>${x.about}</p><button class="cover" aria-label="Open fullscreen image"><img src="${x.image}" alt="${x.alt}"><b>Expand ↗</b></button><p>Illustrative artwork · ${x.alt}</p><section><div><h3>Objective</h3><p>${x.goal||x.about}</p><br><h3>Tools & methods</h3><p>${x.tags.join(' · ')}</p></div><div><h3>Proposed architecture</h3><ol>${x.steps.map(s=>'<li>'+s+'</li>').join('')}</ol><a href="${profile.sameAs[1]}">GitHub profile ↗</a></div></section><div class="flex"><a href="#${items[(i+items.length-1)%items.length].id}">← Previous case</a><a href="#${items[(i+1)%items.length].id}">Next case →</a></div>`
 page.querySelector('button').onclick=()=>show(i)
 scrollTo(0,0)
}
render();route();addEventListener('hashchange',route)
$('#repos button').onclick=async e=>{
 const b=e.currentTarget,ul=$('#repos ul'),user=profile.sameAs[1].split('/').pop()
 b.disabled=true;ul.textContent='Loading…'
 try{
  const response=await fetch('https://api.github.com/users/'+encodeURIComponent(user)+'/repos?sort=updated&per_page=30',{signal:AbortSignal.timeout(8000)})
  if(!response.ok)throw Error()
  const data=await response.json()
  ul.replaceChildren()
  for(const repo of data){
   if(repo.owner.login.toLowerCase()!==user.toLowerCase()||repo.private)continue
   const li=document.createElement('li'),a=document.createElement('a')
   a.href=profile.sameAs[1]+'/'+encodeURIComponent(repo.name)
   a.textContent=repo.name+(repo.language?' · '+repo.language:'')
   li.append(a);ul.append(li)
  }
  if(!ul.childElementCount)ul.textContent='No public repositories returned.'
 }catch{ul.textContent='GitHub is unavailable. Use the profile link or try again.'}
 finally{b.disabled=false}
}
