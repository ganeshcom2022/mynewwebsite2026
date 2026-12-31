const $=q=>document.querySelector(q)
const routes=[['Portfolio','/'],['Work','/work/'],['Creative Lab','/lab/'],['Wonderland','/wonderland/']]
const current=location.pathname.startsWith('/wonderland')?3:location.pathname.startsWith('/work')?1:/^\/(creative-lab|lab)/.test(location.pathname)?2:0
const holder=$('#siteNav .nav-inner')||$('.modebar')
const nav=document.createElement('nav')
nav.id='switcher';nav.setAttribute('aria-label','Website modes')
nav.innerHTML=routes.map(([name,url],i)=>`<a href="${url}" ${i===current?'aria-current="page"':''}>${name}</a>`).join('')
const controls=document.createElement('div')
controls.className='mode-tools'
controls.innerHTML='<button aria-label="Command menu" title="Commands (⌘ K)" id="commands">⌘ K</button><button id="light" title="Change theme" aria-label="Toggle light theme">☼</button>'
holder.firstElementChild.after(nav,controls)
const dialog=document.createElement('dialog')
dialog.id='palette';dialog.setAttribute('aria-label','Commands')
const links=[...routes,['About','/about/'],['Terminal','/command/#termInput'],['Skills','/skills/'],['Certifications','/certifications/'],['Contact','/contact/'],['Cyber intelligence','/intelligence/'],['Creative coding','/creative-lab/'],['Résumé','/?resume=1'],['Network room','/lab/#network']]
dialog.innerHTML='<input aria-label="Find a section" placeholder="Jump to a page or section…">'+links.map(([name,url])=>`<a href="${url}">${name}</a>`).join('')+'<button>Close</button>'
document.body.append(dialog)
const query=dialog.querySelector('input')
query.oninput=()=>dialog.querySelectorAll('a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(query.value.toLowerCase()))
query.onkeydown=e=>{if(e.key==='Enter')dialog.querySelector('a:not([hidden])')?.click()}
dialog.onclick=e=>{if(e.target!==query)dialog.close()}
$('#commands').onclick=()=>{query.value='';query.oninput();dialog.showModal();query.focus()}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#commands').click()}
 if(e.altKey&&['1','2','3','4'].includes(e.key))location.assign(routes[+e.key-1][1])
})
function light(on){
 document.documentElement.classList.toggle('day',on)
 $('#light').textContent=on?'☾':'☼';$('#light').setAttribute('aria-pressed',on)
 try{localStorage.setItem('gbk-day',on?'1':'0')}catch{}
}
if(!$('#siteNav'))try{light(localStorage.getItem('gbk-day')==='1')}catch{}
$('#light').onclick=()=>light(!document.documentElement.classList.contains('day'))
if(location.search==='?resume=1'&&$('#recruiterBtn')){
 if(!document.body.classList.contains('recruiter-on'))$('#recruiterBtn').click()
}

if($('#siteNav')){
 $('#light').remove()
 const old={identity:'about/',termInput:'command/#termInput',command:'command/',skills:'skills/',projects:'projects/',contact:'contact/',certifications:'certifications/',intelligence:'intelligence/'}
 const key=location.hash.slice(1)
 if(location.pathname==='/'&&Object.hasOwn(old,key))location.replace('/'+old[key])
}
