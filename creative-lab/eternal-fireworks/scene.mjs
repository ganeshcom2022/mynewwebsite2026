import {stars,glow,letters,heart,list,r,sin,cos,tau,exp} from '../math.mjs'
export default s=>{
 const sky=stars(s),input=s.preview?null:document.querySelector('input')
 if(input)input.value=s.name
 let bursts=[],next=0,count=0
 function launch(x,y,time,text){
  const points=text?letters(text):null
  const color=[s.color,'#ffe895','#ff4486','#82ccff'][count++%4]
  const sparks=list((text?2600:460)*s.density,i=>{
   const a=r()*tau,d=.26*Math.sqrt(r())
   const [u,v]=points?points[r()*points.length|0]:count%3? [d*cos(a),d*sin(a)]:heart(a,0)
   return [u,v,r()]
  })
  bursts.push({x,y,time,sparks,color});bursts=bursts.slice(-10)
 }
 s.action=()=>launch(0,Math.max(-.3,Math.min(.3,s.y)),s.t,input.value.trim()||s.name)
 if(input)input.onkeydown=e=>{if(e.key==='Enter')s.action()}
 s.reset=()=>{bursts=[];count=next=0}
 return ()=>{
  const {c,t}=s;sky();c.globalCompositeOperation='lighter'
  if(t>=next){
   const msg=count%4===0
   launch(msg?0:r()-.5,msg?0:r()*.5-.28,t-(next===0&&t>1?.95:0),msg?(input?.value||s.name):null)
   next=t+.84
  }
  bursts=bursts.filter(b=>t-b.time<3.3)
  for(const {x,y,time,sparks,color} of bursts){
   const a=t-time-.6
   if(a<0){
    const h=y+2.4*a*a;glow(c,x,h,.036,color)
    c.fillStyle=color;for(let j=0;j<40;j++)c.fillRect(x+r()*.006,h+r()*.14,.002,.003)
    continue
   }
   glow(c,x,y,.38*exp(-4*a)+.01,color)
   c.strokeStyle=color;c.lineWidth=.0016+ .45/s.size
   const k=1-exp(-5*a)
   for(const [u,v,q] of sparks){
    c.globalAlpha=Math.max(0,1-a/(1.5+q))*(.73+.26*sin(q*900+t*16))
    const X=x+u*k,Y=y+v*k+.039*a*a
    c.beginPath();c.moveTo(X,Y);c.lineTo(X-u*.27*(1-k)+.001,Y-v*.27*(1-k)-.003*a);c.stroke()
   }
   c.globalAlpha=1
  }
 }
}
