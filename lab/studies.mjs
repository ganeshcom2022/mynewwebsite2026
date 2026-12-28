import {content} from '../content.mjs'
export const experiments=[]
const register=room=>(id,title,task,why,html,run)=>experiments.push({room,id,title,task,why,html,run})
const security=register('security'),ai=register('ai'),network=register('network'),art=register('art'),play=register('play')
const buttons=(...names)=>names.map(x=>'<button>'+x+'</button>').join('')
const range=(label,value=50)=>'<label>'+label+' <input type="range" value="'+value+'"></label>'
const input=(label,val='')=>'<input aria-label="'+label+'" placeholder="'+label+'" value="'+val+'">'
const canvas='<canvas width="860" height="430"></canvas>'
const all=(el,cb)=>el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>cb(i,b))
function choice(add,id,title,task,why,problem,options,correct){
 add(id,title,task,why,'<pre>'+problem+'</pre>'+buttons(...options),(el,out)=>all(el,i=>out(i===correct?'Correct. '+why:'Try again. Look closely at the evidence.')))
}
function animate(el,signal,still,paint){
 const c=el.querySelector('canvas'),g=c.getContext('2d')
 let frame
 function draw(ms=0){
  g.clearRect(0,0,860,430);g.save();paint(g,ms/1000);g.restore()
 }
 function loop(ms){draw(ms);frame=requestAnimationFrame(loop)}
 if(!still)loop(0);else draw(0)
 signal.addEventListener('abort',()=>cancelAnimationFrame(frame))
 return draw
}
function dot(g,x,y,r,color){
 g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
}
function line(g,x,y,X,Y,color='#5072a2'){
 g.strokeStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
}
function label(g,name,x,y){
 g.font='22px system-ui';g.textAlign='center';g.fillStyle='#ddfaff';g.fillText(name,x,y)
}
security('soc','SOC monitor','Advance the event stream. Review each alert and decide whether to escalate it.','The chart plots illustrative activity. Each decision compares your choice with the context recorded in a synthetic ticket.',canvas+'<pre></pre>'+buttons('Next event','Escalate','Close as routine'),(el,out,signal,still)=>{
 const feed=[['08:02 · Backup host · Approved scheduled task',false],['08:05 · Finance workstation · Unapproved admin role change',true],['08:11 · VPN · Multiple denied logins followed by an unfamiliar session',true],['08:16 · Help desk · Approved account recovery',false]]
 let index=0
 const draw=animate(el,signal,still,(g,t)=>{
  const scores=[24,87,95,32]
  for(let j=0;j<40;j++){
   const h=50+35*Math.sin(j*2+t)+scores[index]*(j%3+1)*.9
   g.fillStyle=j%6===0&&feed[index][1]?'#ff729b':'#4fddc9';g.fillRect(20+j*21,390-h,14,h)
  }
  label(g,'SIMULATED ACTIVITY   /   EVENT '+(index+1),430,44)
 })
 function next(){el.querySelector('pre').textContent=feed[index][0];draw();out('')}
 all(el,i=>{if(!i){index=(index+1)%feed.length;next()}else out((i===1)===feed[index][1]?'Decision matches the ticket.':'Check approval and session context before deciding.')});next()
})
security('firewall','Firewall policy','Toggle permitted services, then test the sample requests.','A local allow list compares each fictional service name against the checked rules. Unlisted services are denied.',['Web','Mail','Admin'].map((x,i)=>'<label><input type="checkbox" '+(!i?'checked':'')+'>'+x+'</label>').join('')+buttons('Test requests'),(el,out)=>all(el,()=>out([...el.querySelectorAll('label')].map(l=>l.textContent+' → '+(l.firstChild.checked?'Allowed':'Denied')).join('\n'))))
choice(security,'mail','Inbox inspection','Identify the strongest warning sign.','The displayed sender and the destination belong to unrelated domains. Confirm the request through a known contact channel.','From: payroll@staff.example\nSubject: Review your pay slip\nDestination: unrelated.example','Friendly wording|Different destination domain|Short subject'.split('|'),1)
security('strength','Passphrase visualizer','Change the length and variety of a fictional sample. Never enter a password.','This teaching score uses only length and selected character groups. It cannot measure actual password safety.',range('Length',20)+range('Variety',70)+'<meter min="0" max="100"></meter>',(el,out)=>{
 el.oninput=()=>{const [a,b]=el.querySelectorAll('input'),n=4+Math.round(a.value*.36),k=1+Math.round(b.value*.03);el.querySelector('meter').value=Math.min(100,n*2+k*5);out(n+' characters · '+k+' groups · illustrative score '+el.querySelector('meter').value+'/100')};el.oninput()
})
choice(security,'logs','Log investigation','Which event deserves an immediate review?','An unexpected privilege change on a standard account requires verification.','09:11   Scheduled sync completed\n09:13   Standard account granted administrator rights without a ticket\n09:15   Approved printer check',['09:11','09:13','09:15'],1)
security('shell','Linux practice','Try pwd, ls, whoami, cd notes and cat readme.','A dictionary maps a few commands to an in-memory filesystem. Nothing runs on your computer.','<form>'+input('Command')+'<button>Run</button></form><pre></pre>',(el,out)=>{
 let path='/home/student'
 el.querySelector('form').onsubmit=e=>{
  e.preventDefault();const field=el.querySelector('input'),cmd=field.value.trim()
  if(cmd==='cd notes')path='/home/student/notes'
  if(cmd==='cd ..'||cmd==='cd')path='/home/student'
  const messages=new Map([['pwd',path],['ls',path.endsWith('notes')?'readme':'notes'],['whoami','student'],['cat readme',path.endsWith('notes')?'Practice environment. Session data stays in this tab.':'Enter notes first.'],['cd notes',path],['cd ..',path],['cd',path]])
  el.querySelector('pre').textContent+= '$ '+cmd+'\n'+(messages.get(cmd)||'Try ls or pwd.')+'\n';field.value=''
 }
})
choice(security,'incident','Incident response','Choose the next action for the simulated help desk.','The exercise runbook calls for preserving the event record and notifying the response lead before changing affected systems.','A staff member reports unexpected file changes.\nRunbook: record → escalate → approved containment',['Erase the device','Record and escalate','Ignore the report'],1)
choice(security,'quiz','Security quiz','Which permission fits this request?','A read-only role matches the stated task without granting extra capabilities.','An intern needs to read monthly summaries.',['Owner','Editor','Viewer'],2)
ai('neuron','Neural signal','Adjust the two inputs and watch the output change.','The two hidden units apply a sigmoid to different weighted combinations. A final weighted sum produces the displayed output.',canvas+range('Input A',65)+range('Input B',28),(el,out,signal,still)=>{
 let values=[]
 const sigmoid=x=>1/(1+Math.exp(-x))
 const update=()=>{
  const [a,b]=[...el.querySelectorAll('input')].map(i=>i.value/100),u=sigmoid(5*a-3*b-1),v=sigmoid(4*b-a-1),p=sigmoid(4*u+2*v-3)
  values=[[a,b],[u,v],[p]];out('Output '+p.toFixed(3))
 }
 update()
 const draw=animate(el,signal,still,(g,t)=>{
  values.forEach((layer,i)=>layer.forEach((v,j)=>{
   const x=125+i*300,y=i===2?215:115+j*200
   if(i)values[i-1].forEach((a,k)=>{
    const Y=115+k*200;line(g,x-300,Y,x,y)
    dot(g,x-300+300*(t%1),Y+(y-Y)*(t%1),4+a*7,'#94e7fa')
   })
   dot(g,x,y,32+20*v,'#164255');label(g,v.toFixed(2),x,y+7)
  }))
 })
 el.oninput=()=>{update();draw()}
})
ai('classifier','Nearest neighbours','Click the chart to classify a point or change the neighbour count.','The model finds the nearest labelled points by Euclidean distance and assigns their majority class. Lines show the votes.',canvas+buttons('1 neighbour','3 neighbours','7 neighbours'),(el,out,signal)=>{
 const points=Array.from({length:34},(_,i)=>[100+i%2*275+(i*101)%380,55+(i*47)%320,i%2])
 let x=430,y=200,k=3
 const draw=animate(el,signal,true,g=>{
  const nearest=points.slice().sort((a,b)=>Math.hypot(x-a[0],y-a[1])-Math.hypot(x-b[0],y-b[1])).slice(0,k)
  nearest.forEach(p=>line(g,x,y,p[0],p[1],'#fff'))
  points.forEach(([a,b,i])=>dot(g,a,b,9,i?'#c396ff':'#57fbd0'));dot(g,x,y,11,'white')
  out('Class '+(nearest.reduce((sum,p)=>sum+p[2],0)>k/2?'B · purple':'A · green')+' from '+k+' votes')
 })
 el.querySelector('canvas').onpointerdown=e=>{x=e.offsetX*860/e.target.clientWidth;y=e.offsetY*430/e.target.clientHeight;draw()}
 all(el,i=>{k=[1,3,7][i];draw()})
})
ai('assistant','Portfolio assistant','Ask about projects, education, skills or certifications.','This local assistant ranks portfolio facts by matching words. It uses a small retrieval model without a remote language service.','<form>'+input('Ask about Ganesh')+'<button>Ask</button></form>'+buttons('Projects','Education','Certifications'),(el,out)=>{
 const {items,profile,certs}=content
 const facts=[['name identity background',profile.name+' · '+profile.jobTitle+' · '+profile.address.addressLocality],['education study degree college graduate','Bachelor of Information Technology (Cybersecurity), '+profile.alumniOf.name+', October 2025.'],['certifications certificates credentials certified',certs.join(' · ')],['projects work portfolio',items.map(x=>x.name+' — '+x.status).join('\n')],['skills technologies tools',items.map(x=>x.tags.join(', ')).join('\n')],['contact email',profile.email],...items.map(x=>[x.name+' '+x.tags.join(' '),x.status+' · '+x.about])]
 function ask(q){
  const words=q.toLowerCase().split(/\W+/).filter(w=>w.length>2&&!['who','what','are','does','how','his','the','and','for','can','about','you','your','have','which','ganesh'].includes(w))
  const best=facts.map(([k,v])=>[words.filter(w=>k.toLowerCase().includes(w)).length,v]).sort((a,b)=>b[0]-a[0])[0]
  out(best[0]?best[1]:'I only have portfolio facts. Try “projects” or “education”.')
 }
 el.querySelector('form').onsubmit=e=>{e.preventDefault();ask(el.querySelector('input').value)}
 el.querySelectorAll(':scope > button').forEach(b=>b.onclick=()=>ask(b.textContent))
})
ai('review','Automation & fairness','Set a threshold for automatic ticket routing. Compare errors across two synthetic groups.','The same rule can miss different shares of important tickets across groups. Inspect the errors before automating decisions.',range('Threshold',60)+'<pre></pre>',(el,out)=>{
 el.oninput=()=>{
  const k=Number(el.querySelector('input').value)
  el.querySelector('pre').textContent=[[90,80,65,52],[94,61,48,44]].map((scores,i)=>'Group '+(i?'B':'A')+' · urgent tickets\n'+scores.map(n=>n+' → '+(n>=k?'routed':'missed')).join('\n')+'\nMissed '+scores.filter(x=>x<k).length+'/4').join('\n\n')
  out('Automatic routing threshold '+k+' · review missed cases manually')
 };el.oninput()
})
function diagram(id,title,task,why,names){
 network(id,title,task,why,canvas+buttons('Previous hop','Next hop','Play route'),(el,out,signal,still)=>{
  let step=0,drag=-1,timer
  const nodes=names.map((name,i)=>({name,x:85+690*i/(names.length-1),y:165+90*(i%2)}))
  const draw=animate(el,signal,still,(g,t)=>{
   nodes.slice(1).forEach((p,i)=>{
    const a=nodes[i];line(g,a.x,a.y,p.x,p.y,i<step?'#4cf4be':'#425476')
    if(i===step){const k=still?.5:t%1;dot(g,a.x+k*(p.x-a.x),a.y+k*(p.y-a.y),8,'#fff')}
   })
   nodes.forEach(({x,y,name},i)=>{dot(g,x,y,26,i===step?'#52f8d0':'#4770ad');label(g,name,x,y+62)})
  })
  function update(){draw();out('Hop '+(step+1)+' / '+names.length+' · '+names[step])}
  update()
  all(el,i=>{
   clearInterval(timer)
   if(i<2)step=(step+i*2-1+names.length)%names.length
   else{step=0;timer=setInterval(()=>{step++;update();if(step===names.length-1)clearInterval(timer)},950)}
   update()
  })
  signal.addEventListener('abort',()=>clearInterval(timer))
  const c=el.querySelector('canvas')
  function xy(e){return [e.offsetX*860/c.clientWidth,e.offsetY*430/c.clientHeight]}
  c.onpointerdown=e=>{const [x,y]=xy(e);drag=nodes.findIndex(n=>Math.hypot(n.x-x,n.y-y)<55);c.setPointerCapture(e.pointerId)}
  c.onlostpointercapture=()=>drag=-1
  c.onpointermove=e=>{if(drag<0)return;const [x,y]=xy(e);nodes[drag].x=Math.max(80,Math.min(780,x));nodes[drag].y=Math.max(40,Math.min(350,y));draw()}
 })
}
diagram('topology','Packet route','Drag the devices and step through a packet journey.','The path stays connected as you move the devices. The glowing point interpolates between the active pair.',['Laptop','Switch','Router','Server'])
diagram('dns','DNS lookup','Follow a simplified uncached lookup for lab.example.','The resolver asks the root, top-level domain and authoritative servers for the next referral or address. The final answer returns to the client.',['Client','Resolver','Root','TLD','Authority','Answer'])
diagram('cloud','Cloud request','Trace a request through a small cloud application.','An edge service receives traffic, a load balancer selects an application instance and the application reads stored data.',['Browser','Edge','Balancer','App','Database'])
network('osi','OSI layers','Select a layer to see its role.','The OSI reference model groups communications responsibilities into seven layers.',buttons('7 Application','6 Presentation','5 Session','4 Transport','3 Network','2 Data link','1 Physical'),(el,out)=>all(el,i=>out(['Application services such as web requests','Data representation and encoding','Coordinating sessions','End-to-end transport and ports','Routing across networks','Frames on a local link','Signals on a physical medium'][i])))
network('subnet','IPv4 subnet calculator','Enter an IPv4 address and prefix length.','The network keeps the prefix bits. The last address sets the remaining bits to one. The count includes every address in the block.','<form>'+input('IPv4 / prefix','192.0.2.37/27')+'<button>Calculate</button></form>',(el,out)=>{
 const fmt=n=>[24,16,8,0].map(b=>(n>>>b)&255).join('.')
 function calc(){
  const s=el.querySelector('input').value.trim()
  if(!/^\d{1,3}(\.\d{1,3}){3}\/\d{1,2}$/.test(s))return out('Use an address such as 192.0.2.37/27.')
  const [ip,k]=s.split('/'),a=ip.split('.').map(Number)
  if(k>32||a.some(n=>n>255))return out('Use octets from 0 to 255 and a prefix from 0 to 32.')
  const size=2**(32-k),base=Math.floor(a.reduce((n,b)=>n*256+b,0)/size)*size
  out('Network '+fmt(base)+'\nLast address '+fmt(base+size-1)+'\nMask '+fmt(2**32-size)+'\nAddresses '+size)
 }
 el.querySelector('form').onsubmit=e=>{e.preventDefault();calc()};calc()
})
art('paint','Orbit painter','Drag across the field to attract a swarm. Adjust its spring strength.','Each point has a velocity. A restoring force, damping and a rotating target produce a moving spiral.',canvas+range('Spring strength',48),(el,out,signal,still)=>{
 const particles=Array.from({length:500},(_,i)=>[430+Math.cos(i)*i*.4,215+Math.sin(i)*i*.4,0,0])
 let x=430,y=215
 const draw=animate(el,signal,still,(g,t)=>{
  const f=.001+el.querySelector('input').value*.0004
  particles.forEach((p,i)=>{
   const a=i*.33+t,r=i*.38
   p[2]=.94*p[2]+(x+Math.cos(a)*r-p[0])*f;p[3]=.94*p[3]+(y+Math.sin(a)*r-p[1])*f
   p[0]+=p[2];p[1]+=p[3];dot(g,p[0],p[1],2.4,'hsl('+(160+i/4)+' 95% 70%)')
  })
 })
 el.querySelector('canvas').onpointermove=e=>{x=e.offsetX*860/e.target.clientWidth;y=e.offsetY*430/e.target.clientHeight;if(still)draw()}
 el.oninput=()=>{if(still)draw()}
})
play('memory','Signal pairs','Reveal two tiles at a time and match all eight pairs.','A shuffled set contains two copies of each symbol. A match leaves both tiles exposed.','<div class="tiles">'+buttons(...Array(16).fill('?'))+'</div>',(el,out)=>{
 const deck=[...'ABCDEFGHABCDEFGH']
 for(let i=15;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 let open=[],pairs=0,turns=0
 all(el,(i,b)=>{
  if(open.length===2){open.forEach(x=>x.textContent='?');open=[]}
  if(open.includes(b))return
  b.textContent=deck[i];open.push(b)
  if(open.length===2){
   turns++
   if(open[0].textContent===open[1].textContent){pairs++;open.forEach(x=>x.disabled=true);open=[]}
   out((pairs===8?'Complete! ':'')+pairs+' pairs · '+turns+' turns')
  }
 })
})
play('logic','Switch puzzle','Light all five switches. Each move toggles the selected switch and its immediate neighbours.','Each switch flips between two states. Pressing the same switch twice undoes that move.',buttons('1','2','3','4','5'),(el,out)=>{
 const bits=[0,0,0,0,0]
 all(el,i=>{
  el.querySelectorAll('button').forEach((b,j)=>{if(Math.abs(i-j)<=1)bits[j]^=1;b.setAttribute('aria-pressed',!!bits[j])})
  out(bits.every(Boolean)?'Circuit complete!':bits.join(' · '))
 })
})
play('typing','Typing sprint','Copy the sentence exactly. Timing starts on your first character.','The score uses five characters per word and elapsed time. Paste is disabled for this challenge.','<p>Networks connect people across the world.</p>'+input('Type here'),(el,out)=>{
 const field=el.querySelector('input'),phrase=el.querySelector('p').textContent
 let start
 field.onpaste=e=>e.preventDefault()
 field.oninput=()=>{
  start??=performance.now()
  if(field.value===phrase){field.disabled=true;out(Math.round(phrase.length*12000/Math.max(1,performance.now()-start))+' words per minute')}
  else out(phrase.startsWith(field.value)?field.value.length+' / '+phrase.length:'Check the last characters.')
 }
})
choice(play,'quiz','Technology quiz','Choose the service that maps a name to an IP address.','DNS stores records for names. An A record supplies an IPv4 address.','Which service resolves a host name?',['HTTP','DNS','SMTP'],1)
play('stars','Hidden constellation','Catch the moving star five times.','The star follows two sine waves. Press Shift and ? elsewhere in the Lab to discover this game again.',canvas+buttons('Catch at centre'),(el,out,signal,still)=>{
 let x,y,count=0
 const draw=animate(el,signal,still,(g,t)=>{
  x=430+300*Math.sin(t*1.8);y=215+125*Math.sin(t*3.6);dot(g,430,215,90,'#1b4058');dot(g,x,y,28,'#89ffe7')
 })
 function hit(ok){if(count>=5)return;if(ok)count++;out(count===5?'All five caught!':(ok?'Caught! ':'Miss. ')+count+' / 5')}
 el.querySelector('canvas').onpointerdown=e=>hit(Math.hypot(x-e.offsetX*860/e.target.clientWidth,y-e.offsetY*430/e.target.clientHeight)<60)
 all(el,()=>hit(Math.hypot(x-430,y-215)<90))
})
ai('rules','Route a request','Describe a support request, then inspect the suggested queue.','A keyword model counts matching terms. Ties and requests without a match go to manual review. No ticket is sent.','<form>'+input('Example: WiFi connection')+'<button>Classify</button></form><pre></pre>',(el,out)=>{
 el.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const words=new Set(el.querySelector('input').value.toLowerCase().split(/\W+/))
  const queues={Network:['wifi','router','network','internet','connection'],Access:['account','login','access','password'],Hardware:['laptop','screen','printer','keyboard']}
  const scores=Object.entries(queues).map(([k,v])=>[k,v.filter(w=>words.has(w)).length]).sort((a,b)=>b[1]-a[1])
  el.querySelector('pre').textContent=scores.map(([k,v])=>k+' · '+v+' matches').join('\n')
  out('Suggested queue · '+(scores[0][1]===scores[1][1]?'Manual review':scores[0][0]))
 }
})
