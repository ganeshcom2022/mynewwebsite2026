export const {sin,cos,sqrt,random:r,PI,exp,abs}=Math, tau=PI*2
export const list=(n,f)=>Array.from({length:Math.ceil(n)},(_,i)=>f(i))
export const mix=(a,b,t)=>a+(b-a)*t
export function smooth(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export function glow(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(.28,color+'55');g.addColorStop(1,color+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
export function stars(s){
 const dots=list(s.stars?1200*s.density:0,()=>[r()*4-2,r()*2.6-1.3,r()])
 return ()=>{
  const {c,t}=s;c.fillStyle='#defaff'
  for(const [x,y,z] of dots){
   c.globalAlpha=.5+.47*sin(z*60+t*2)
   const d=(.55+z*1.6)/s.size
   c.fillRect(x+.013*cos(t+z*4),y,d,d)
  }
  c.globalAlpha=1
 }
}
export function letters(text,width=.82){
 const el=document.createElement('canvas');el.width=700;el.height=160
 const g=el.getContext('2d');g.font='700 116px Arial';g.textAlign='center';g.fillText(text,350,120,690)
 const data=g.getImageData(0,0,700,160).data,points=[]
 for(let i=3;i<data.length;i+=4)if(data[i]>90)points.push([((i>>2)%700-350)*width/700,((i/2800|0)-80)*width/700])
 return points.length?points:[[0,0]]
}
export function heart(a,b){
 const k=cos(b)
 return [.022*16*sin(a)**3*k,-.022*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*k,.18*sin(b)*(1-.28*cos(a))]
}
export function rotate([x,y,z],a){return [x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a)]}
