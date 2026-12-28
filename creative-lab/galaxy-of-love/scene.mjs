import {stars,glow,letters,list,r,tau,cos,sin,mix,smooth,sqrt} from '../math.mjs'
export default s=>{
 const sky=stars(s),words=[letters(s.phrase),letters(s.name)]
 const dust=list(9500*s.density,i=>{
  const d=r()**1.4*.78,a=i%4*tau/4+d*7+r()*.7
  const [x,y]=words[i%2][r()*words[i%2].length|0]
  return [d,a,r()-.5,x,y+(i%2?.09:-.09)]
 })
 return ()=>{
  const {c,t,color}=s;sky()
  const m=smooth(1.7-1.7*cos((t-s.hit<4?t-s.hit+1:Math.max(0,t-2))*.72))
  c.globalCompositeOperation='lighter'
  glow(c,0,0,.6,'#211249');glow(c,0,0,.2-m*.15,'#a55568')
  for(let i=0;i<dust.length;i++){
   const [d,a,z,X,Y]=dust[i],b=a+t*.13/(d+.32)+s.x
   const x=d*cos(b),y=d*sin(b)*(.38+s.y*.2)+z*.07
   c.fillStyle=i%3?color:i%2?'#81baff':'#ffe1cc'
   c.globalAlpha=.56+z*.82
   const w=(.7+z+(.6+m)*.9)/s.size+.00065
   c.fillRect(mix(x,X,m),mix(y-x*.3,Y,m),w,w)
  }
 }
}
