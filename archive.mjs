import {readFileSync,writeFileSync} from 'node:fs'
const source=readFileSync(new URL('portfolio.template',import.meta.url),'utf8')
const groups=['Security operations','Assessment','Automation','Networking','Email security','Cloud & forensics']
const goals=['Bring scattered event records into one investigation workflow.','Turn technical findings into a prioritised remediation report.','Reduce repetitive log handling and integrity checks.','Keep devices in separate trust zones while preserving visibility.','Explain suspicious message signals to everyday users.','Build a reliable sequence of events from disk, memory and cloud records.']
const items=[...source.matchAll(/<article class="project [^"]*">([\s\S]*?)<\/article>/g)].map(([,html],i)=>{
 const get=re=>html.match(re)[1].replaceAll('&amp;','&')
 return {id:'case-'+(i+1),name:get(/<h3>(.*?)<\/h3>/),image:get(/src="([^"]+)/),alt:get(/alt="([^"]+)/),category:groups[i]||get(/<dd>(.*?)<\/dd>/),goal:goals[i],status:get(/status-tag[^>]*>([^<]+)/),about:get(/class="desc">([^<]+)/),tags:[...html.matchAll(/<span>([^<]+)<\/span>/g)].map(m=>m[1]),steps:[...html.matchAll(/<li>([^<]+)<\/li>/g)].map(m=>m[1])}
})
if(!items.length)throw Error('No work found')
const profile=JSON.parse(source.match(/<script type="application\/ld\+json">\s*(.*?)\s*<\/script>/s)[1])
const certs=[...source.matchAll(/data-status="Certified">\s*<div class="medal".*?\n\s*<div><h4>(.*?)<\/h4>/g)].map(m=>m[1])
writeFileSync(new URL('content.mjs',import.meta.url),'export const content='+JSON.stringify({items,profile,certs},null,2))
const titles=[...source.matchAll(/<p class="idx">[^\n]*\n\s*<h3>(.*?)<\/h3>/g)]
if(items.length!==titles.length||items.length<6||items.some((x,i)=>!x.tags.length||!x.steps.length||x.name!==titles[i][1].replaceAll('&amp;','&')))throw Error('Work import incomplete')
