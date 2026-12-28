import {content} from './content.mjs'
const $=q=>document.querySelector(q)
const saved=JSON.parse($('#brief').textContent)
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const clock=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',hour:'2-digit',minute:'2-digit',hour12:true})
function time(){$('#sydney').textContent=clock.format(new Date())+' · Sydney local time'}
time();setInterval(time,15000)

function display(rows,status){
 $('#feedState').textContent=status
 $('#alerts').replaceChildren()
 for(const {cve,vendor,product} of rows){
  if(!/^CVE-\d{4}-\d{4,}$/.test(cve))continue
  const a=document.createElement('a'),code=document.createElement('code'),name=document.createElement('span')
  code.textContent=cve
  name.textContent=product.toLowerCase().startsWith(vendor.toLowerCase())?product:vendor+' '+product
  a.href='https://nvd.nist.gov/vuln/detail/'+cve
  a.append(code,name);$('#alerts').append(a)
 }
}
async function news(){
 try{
  const url='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://feeds.feedburner.com/TheHackersNews')
  const response=await fetch(url,{signal:AbortSignal.timeout(6500)})
  if(!response.ok)return
  const item=(await response.json()).items[0],target=new URL(item.link)
  if(target.protocol!=='https:'||!['thehackernews.com','www.thehackernews.com'].includes(target.hostname))return
  const headline=$('#headline')
  headline.textContent='The Hacker News · '+item.pubDate.slice(0,10)+' · '+item.title
  headline.href=target.href
 }catch{/* The full news page remains available. */}
}
async function refresh(){
 news()
 try{
  const result=await fetch('https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json',{signal:AbortSignal.timeout(7000)})
  if(!result.ok)throw Error()
  const data=await result.json()
  const rows=data.vulnerabilities.sort((a,b)=>b.dateAdded.localeCompare(a.dateAdded)).slice(0,3).map(v=>({cve:v.cveID,vendor:v.vendorProject,product:v.product}))
  if(rows.length!==3)throw Error()
  display(rows,'CISA KEV · Fetched now · '+data.dateReleased.slice(0,10))
 }catch{
  display(saved.alerts,'Offline · Saved CISA catalogue · '+saved.date.slice(0,10))
 }
}
display(saved.alerts,'Saved CISA catalogue · '+saved.date.slice(0,10))
const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){observer.disconnect();refresh()}},{rootMargin:'300px'})
observer.observe($('#signals'))

const {items,profile,certs}=content
const guide=$('#guide'),field=$('#guide input')
$('#ask').onclick=()=>{guide.showModal();field.focus()}
$('#dismiss').onclick=()=>guide.close()
function answer(query){
 const q=query.trim().toLowerCase()
 const item=items.find(x=>q.includes(x.name.toLowerCase()))
 const facts=[
  [/cert|qualif|educat|degree|college|studied|graduate/,'Bachelor of Information Technology (Cybersecurity), Gateway Business College, October 2025.\n\n'+certs.join('\n'),'/certifications/','See credentials'],
  [/available|availability|employ|hiring|opportunit|job|career|hire/,'Ganesh is seeking entry-level roles in cybersecurity, SOC operations and IT support in Australia.','/contact/','Get in touch'],
  [/contact|email|linkedin|reach/,profile.email+'\n'+profile.sameAs[0],'/contact/','Contact Ganesh'],
  [/skills|tools|technolog/,'Ganesh studies security operations, networking, Python, cloud, operating systems and digital forensics.','/skills/','Explore skills'],
  [/project|work|built|github|portfolio/,items.map(x=>x.name+' · '+x.status).join('\n'),'/work/','View work'],
  [/who|name|based|sydney|location|about/,profile.name+' · '+profile.jobTitle+' in '+profile.address.addressLocality+'.','/about/','About Ganesh']
 ]
 const [,text,url,label]=item?[null,item.status+' · '+item.about,'/work/#'+item.id,'Open case']:facts.find(([pattern])=>pattern.test(q))||[null,'I can answer questions about Ganesh’s qualifications, skills, projects, availability and contact details.']
 const box=$('#reply');box.textContent=text
 if(url){const link=document.createElement('a');link.href=url;link.textContent=label+' ↗';box.append(link)}
}
$('#guide form').onsubmit=e=>{e.preventDefault();answer(field.value);field.value=''}
$('#suggest').onclick=e=>{if(e.target.matches('button'))answer(e.target.textContent)}
for(const [i,btn] of document.querySelectorAll('#orbitWrap .planet').entries()){
 const link=document.createElement('a')
 link.href='/work/#case-'+[1,4,3,6,1,6][i]
 link.textContent='Related project ↗'
 btn.addEventListener('click',()=>$('#skillDetail').append(link))
 if(!i)$('#skillDetail').append(link)
}
const film=$('#film')
for(const [direction,caption] of [[-1,'Previous project'],[1,'Next project']]){
 const button=document.createElement('button')
 button.className='filmStep';button.textContent=direction<0?'←':'→';button.setAttribute('aria-label',caption)
 film.parentElement.append(button)
 button.onclick=()=>{
  const max=film.scrollWidth-film.clientWidth
  const end=direction>0?film.scrollLeft>=max-3:film.scrollLeft<3
  film.scrollTo({left:end?(direction>0?0:max):film.scrollLeft+direction*(film.firstChild.offsetWidth+18),behavior:reduced?'instant':'smooth'})
 }
}
if(!reduced){
 for(const card of document.querySelectorAll('#film a')){
  card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*10+'deg)'}
  card.onpointerleave=()=>card.style.transform=''
 }
 const title=$('.hero h1')
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.className='name-dust';c.setAttribute('aria-hidden','true')
 title.append(c)
 const w=c.width=title.offsetWidth,h=c.height=title.offsetHeight
 g.fillStyle='white';g.font='600 '+getComputedStyle(title).fontSize+' Arial'
 const dots=[]
 title.querySelectorAll('.line').forEach((row,i)=>g.fillText(row.textContent,0,(i+.8)*h/2,w))
 const pixels=g.getImageData(0,0,w,h).data
 for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4)if(pixels[(y*w+x)*4+3])dots.push([x,y,Math.random()*180-90,Math.random()*130-65])
 g.clearRect(0,0,w,h)
 const start=performance.now()
 function enter(t){
  const k=Math.min(1,Math.max(0,(t-start-730)/1080))
  g.clearRect(0,0,w,h);g.globalAlpha=Math.sin(k*Math.PI);g.fillStyle='#8ecaff'
  for(const [x,y,dx,dy] of dots)g.fillRect(x+dx*(1-k)**2,y+dy*(1-k)**2,1.7,1.7)
  if(k<1)requestAnimationFrame(enter);else c.remove()
 }
 requestAnimationFrame(enter)
}
if(!reduced){
 $('.gate a').addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return
  event.preventDefault()
  document.body.classList.add('departing')
  setTimeout(()=>location.assign('/lab/'),320)
 })
 addEventListener('pageshow',()=>document.body.classList.remove('departing'))
}
