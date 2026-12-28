import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const base=new URL('./',import.meta.url)
const source=readFileSync(new URL('portfolio.template',base),'utf8')
const part=(a,b)=>{
 const i=source.indexOf(a),j=source.indexOf(b,i+1)
 if(i<0||j<0)throw Error('Missing section '+a+' / '+b)
 return source.slice(i,j)
}
const pages=[
 ['','Portfolio','HERO'],['about','About','IDENTITY'],['command','Command Centre','COMMAND CENTRE'],
 ['intelligence','Cyber Intelligence','GLOBAL CYBER INTELLIGENCE — LIVE'],
 ['projects','Project architecture','PROJECTS'],['skills','Skills','SKILLS'],
 ['certifications','Certifications','CERTIFICATIONS'],['contact','Contact','CONTACT']
]
const header=source.slice(0,source.indexOf('  <!-- HERO -->'))
const footer=part('</div><!-- /immersive -->','<!-- FULL-SCREEN SOC COMMAND CENTRE -->')
const scripts=source.slice(source.indexOf('<div id="toast"'))
const sections=pages.map(([, ,key],i)=>part('  <!-- '+key+' -->',pages[i+1]?'  <!-- '+pages[i+1][2]+' -->':'</div><!-- /immersive -->'))
const scriptsByPage=[
 ['/* journey tabs */','/* visibility helper:', 'about'],
 ['/* globe */','/* skills universe */','command'],
 ['/* skills universe */','/* certifications:', 'skills'],
 ['/* certifications:', '/* languages (11)', 'certifications'],
 ['/* ===== GLOBAL CYBER INTELLIGENCE','/* cross-device performance:', 'intelligence']
]
for(const [i,[slug,title]] of pages.entries()){
 const home=!slug
 let body=sections[i],js=scripts
 for(const [from,to,name] of scriptsByPage)if(slug!==name&&!(home&&name==='skills'))js=js.slice(0,js.indexOf(from))+js.slice(js.indexOf(to,js.indexOf(from)))
 if(slug==='intelligence')body=body.split('  <section id="selection"')[0]
 if(slug==='projects')body=part('  <section id="selection"','  <!-- PROJECTS -->')+body
 if(slug==='certifications')body=body.replace('<div class="cert-hero',part('    <section id="providers"','    </section>\n  </div>')+'    </section>\n      <div class="cert-hero')
 if(home)body=body.split('    <section id="providers"')[0]+'  </div>\n'
 if(slug==='certifications'){
  let id=0
  body=body.replace(/<article class="cert-row/g,()=>'<article id="credential-'+id+++'" class="cert-row')
 }
 if(slug==='about')body=body.replace(part('        <div class="portrait reveal"','        <div class="identity-copy">'),'<div class="map-panel">'+part('<canvas id="earth"','    <div class="orbit-tools"')+part('      <button id="spin"','      <span>Theme</span>')+'</div>\n')
 if(home){
  const providers=part('    <section id="providers"','    </section>\n  </div>')+'    </section>'
  const credentials=[...source.matchAll(/data-status="(Certified|Planned)">\s*<div class="medal".*?\n\s*<div><h4>(.*?)<\/h4>/g)].map(m=>[m[1],m[2]])
  const saved=JSON.parse(source.match(/var SNAPSHOT=(.*);/)[1]).kev
  const context={credentials,date:saved.dateReleased,alerts:saved.recent.slice(0,3).map(({cve,vendor,product})=>({cve,vendor,product}))}
  body=body.replace(part('    <div class="orbit-tools"','<canvas id="particles"'),'<button id="spin" aria-label="Pause globe">Ⅱ</button>')
    .replace('<div class="hero-actions">','<time id="sydney"></time><div class="hero-actions">')

  body+=providers.replace('<div class="provider-tabs">','<div class="rail-heading"><h2>Certifications</h2><a href="/certifications/">View roadmap ↗</a></div><div class="provider-tabs">').replace('</div>\n        <div id="logos"','<button id="roll" aria-label="Pause logo scrolling">Ⅱ</button></div>\n        <div id="logos"')
  body+='<script id="brief" type="application/json">'+JSON.stringify(context).replaceAll('<','\\u003c')+'</script>'
  body+=readFileSync(new URL('landing.template',base),'utf8')
  body+=sections[5].replace('05 · ','').replace('data-i18n-html="skillsTitle"','').replace('Skills<br><span class="grad">Universe</span>','Skills universe')
  body+=part('  <section id="selection"','  <!-- PROJECTS -->').replace('From the lab','Featured projects').replace('Selected work','In development')
  body+=part('  <section class="gate">','  <!-- CONTACT -->')
 }
 let html=header+body+footer+(slug==='intelligence'?part('<!-- FULL-SCREEN SOC COMMAND CENTRE -->','<div id="toast"'):'')+js
 html=html.replace('<body>',`<body data-page="${slug||'home'}">`)
 if(!home)html=html.replace(/<title>.*?<\/title>/,'<title>'+title+' · Ganesh Bahadur Khatri</title>')
 if(!home&&slug!=='about')html=html.replace('<script defer src="/earth.js"></script>','')
 if(!home&&slug!=='certifications')html=html.replace('<script defer src="/providers.js"></script>','')
 if(!['about','projects',''].includes(slug))html=html.replace('<script type="module" src="/identity.mjs"></script>','')
 if(!home)html=html.replace('<div id="intro"','<div hidden id="intro"')
 if(home)html=html.replace('</head>','<link rel="stylesheet" href="/landing.css"><script type="module" src="/landing.mjs"></script></head>').replace(part('<footer>','<!-- FULL-SCREEN SOC COMMAND CENTRE -->'),readFileSync(new URL('home-footer.template',base),'utf8')).replace('$("year").textContent','if($("year"))$("year").textContent')
 const dir=new URL(slug?slug+'/':'./',base)
 mkdirSync(dir,{recursive:true})
 writeFileSync(new URL('index.html',dir),html)
}
