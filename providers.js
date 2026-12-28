(()=>{
 const marks={
  google:'Google',comptia:'CompTIA',isc2:'ISC2',microsoft:'Microsoft',aws:'Amazon Web Services',
  cisco:'Cisco',ec:'EC-Council',ine:'INE Security',crowdstrike:'CrowdStrike',palo:'Palo Alto Networks',
  fortinet:'Fortinet',cloudflare:'Cloudflare',sentinelone:'SentinelOne',zscaler:'Zscaler',okta:'Okta',splunk:'Splunk',mandiant:'Mandiant'
 }
 const rows=[...document.querySelectorAll('.cert-row')]
 const ids=['comptia','comptia','isc2','microsoft','aws','google','cisco','ec','microsoft','ine']
 const industry=['crowdstrike','palo','microsoft','google','cisco','fortinet','cloudflare','sentinelone','zscaler','okta','splunk','mandiant']
 const rail=document.querySelector('#logos'),info=document.querySelector('#logoInfo')
 const buttons=[...document.querySelectorAll('.provider-tabs button')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const home=!!document.querySelector('#brief')
 const records=home?JSON.parse(document.querySelector('#brief').textContent).credentials:[]
 const roll=document.querySelector('#roll')
 let group=0,start=null,paused=reduced,cycle=0,position=0,until=0,onscreen=false
 function image(id){
  const img=new Image()
  const ext=id==='comptia'?'webp':['ec','crowdstrike','palo','fortinet','sentinelone','zscaler','mandiant'].includes(id)?'png':'svg'
  img.alt=marks[id];img.src='/marks/'+id+'.'+ext
  img.onerror=()=>img.replaceWith(document.createTextNode(marks[id]))
  return img
 }
 rows.forEach((row,i)=>{
  const id=ids[i],medal=row.querySelector('.medal')
  medal.dataset.company=id;medal.replaceChildren(image(id))
  row.id='credential-'+i
  row.querySelector('select').addEventListener('change',()=>show(group))
 })
 function show(index){
  group=index
  buttons.slice(0,3).forEach((b,i)=>b.setAttribute('aria-pressed',i===group))
  const data=home?records:rows.map(row=>[row.dataset.status,row.querySelector('h4').textContent])
  const filtered=data.map(([status,title],i)=>({status,title,id:ids[i],target:'credential-'+i})).filter(x=>(x.status==='Certified')===(index===0))
  const list=index===2?industry:[...new Set(filtered.map(x=>x.id))].sort((a,b)=>Number(b==='google')-Number(a==='google'))
  rail.replaceChildren()
  for(const id of list){
   const item=document.createElement(index===2?'div':'a')
   const captions=filtered.filter(x=>x.id===id).map(x=>x.title)
   item.dataset.company=id
   item.append(image(id))
   if(index===2){
    const label=document.createElement('small')
    label.textContent=marks[id];item.append(label)
   }else{
    item.href=(home?'/certifications/':'')+'#'+filtered.find(x=>x.id===id).target
    item.title=captions.join(' · ')
    if(home){const caption=document.createElement('small');caption.textContent=captions.map(x=>x.replace(/^CompTIA |^Microsoft |^Google |^ISC2 |^AWS Certified /,'')).join(' · ');item.append(caption)}
    else item.onclick=()=>document.querySelector('.cert-filter[data-filter="All"]').click()
   }
   rail.append(item)
  }
  if(home&&!reduced){
   const originals=[...rail.children]
   for(let i=0;i<2;i++)for(const card of originals){
    const copy=card.cloneNode(true);copy.tabIndex=-1;copy.setAttribute('aria-hidden','true');rail.append(copy)
   }
   rail.dataset.count=list.length
  }
  cycle=0;position=0;rail.scrollLeft=0
  info.textContent=index===2?'Companies I follow':filtered.length+(index?' certification targets':' certifications')+' · '+list.length+' providers'
  rail.setAttribute('aria-label',info.textContent)
  update()
 }
 function update(){
  const max=rail.scrollWidth-rail.clientWidth
  buttons[3].disabled=false;buttons[4].disabled=false
  for(const el of rail.children){
   const offset=(el.offsetLeft-rail.scrollLeft+el.offsetWidth/2)/rail.clientWidth-.5
   el.style.setProperty('--tilt',Math.max(-16,Math.min(16,-offset*24))+'deg')
  }
 }
 function step(dir){
  if(home&&cycle){
   until=performance.now()+3200
   position=(rail.scrollLeft+cycle+dir*(rail.firstChild.offsetWidth+14))%cycle
   rail.scrollLeft=position;return
  }
  const max=rail.scrollWidth-rail.clientWidth
  if(max<=6||(dir<0?rail.scrollLeft<=3:rail.scrollLeft>=max-4))return show((group+dir+3)%3)
  rail.scrollBy({left:dir*((rail.firstChild?.offsetWidth||160)+14),behavior:reduced?'instant':'smooth'})}
 buttons.slice(0,5).forEach((b,i)=>b.onclick=()=>i<3?show(i):step(i===3?-1:1))
 rail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}
 rail.onscroll=update
 let moved=false
 rail.onpointerdown=e=>{
  until=performance.now()+4100
  moved=false
  if(e.pointerType==='mouse'||rail.scrollWidth-rail.clientWidth<=6){start=[e.clientX,rail.scrollLeft];rail.classList.add('dragging')}
 }
 rail.ondragstart=e=>e.preventDefault()
 rail.onpointermove=e=>{
  if(!start)return
  const delta=start[0]-e.clientX
  if(Math.abs(delta)>4){moved=true;rail.setPointerCapture(e.pointerId)}
  if(moved)rail.scrollLeft=start[1]+delta
 }
 rail.onpointerup=rail.onpointercancel=e=>{
  if(start&&e.type==='pointerup'&&rail.scrollWidth-rail.clientWidth<=6&&Math.abs(start[0]-e.clientX)>45)step(Math.sign(start[0]-e.clientX))
  start=null;rail.classList.remove('dragging')
 }
 addEventListener('pointerup',()=>{start=null;rail.classList.remove('dragging')})
 rail.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}},true)
 function measure(){
  const next=rail.children[Number(rail.dataset.count)]
  if(next)cycle=next.offsetLeft-rail.firstChild.offsetLeft
  update()
 }
 new ResizeObserver(measure).observe(rail)
 show(0)
 if(home){
  let last=0,raf
  function tick(t){
   if(!onscreen||paused)return
   const dt=Math.min(t-last,60);last=t
   if(!cycle)measure()
   if(start||t<until||rail.matches(':focus-within')||rail.matches(':hover')&&matchMedia('(hover:hover)').matches)position=rail.scrollLeft
   else if(cycle){
    if(Math.abs(rail.scrollLeft-position)>2)position=rail.scrollLeft
    position=(position+dt*.035)%cycle
    rail.scrollLeft=position
   }
   raf=requestAnimationFrame(tick)
  }
  function sync(){
   cancelAnimationFrame(raf)
   roll.textContent=paused?'▶':'Ⅱ'
   roll.setAttribute('aria-label',paused?'Play logo scrolling':'Pause logo scrolling')
   if(onscreen&&!paused)raf=requestAnimationFrame(tick)
  }
  roll.onclick=()=>{paused=!paused;sync()}
  if(reduced)roll.hidden=true
  new IntersectionObserver(([e])=>{onscreen=e.isIntersecting;sync()}).observe(rail)
 }
})()
