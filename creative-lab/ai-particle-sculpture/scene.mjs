import {heart,glow,rotate,mix,smooth,stars,list,cos,sin,r,tau,sqrt} from '../math.mjs'
function body(a,u,v){
 if(u<.17)return [.063*cos(a)*sqrt(1-v*v),-.316+.083*v,.071*sin(a)*sqrt(1-v*v)]
 const side=sin(a)>0?1:-1
 if(u<.4)return [side*(.122+.074*(v+1)/2)+.026*cos(6*a),-.052+.17*v,.032*sin(6*a)]
 if(u<.7)return [side*(.056+.019*v)+(.037-.014*v)*cos(a*6),.226+.19*v,.043*sin(a*6)]
 return [(.087+.039*Math.exp(-8*(v+.64)**2))*cos(a),-.084+.164*v,.063*sin(a)]
}
export default s=>{
 const sky=stars(s),cloud=list(7400*s.density,i=>{
  const a=r()*tau,u=r(),v=2*r()-1,k=.347*sqrt(1-v*v),d=.348*u*(.82+.18*cos(6*a+u*10))
  const b=.122*(Math.exp(cos(a))-2*cos(4*a)+sin(a/12)**5)*(.55+.45*u)
  return [body(a,u,v),[k*cos(a),.347*v,k*sin(a)],heart(a,Math.asin(v)),[d*cos(a),d*sin(a),.15*cos(6*a+u*10)*u],[b*sin(a),-b*cos(a),.045*v],[.128*(sin(a)+2*sin(2*a))+.03*v,.128*(cos(a)-2*cos(2*a)),.148*sin(3*a)+.04*u]]
 })
 let index=0,start=0
 s.action=()=>{index=(index+1)%6;start=s.t}
 s.reset=()=>{index=start=0}
 return ()=>{
  const {c,t}=s;sky();if(t-start>=4)s.action()
  const m=smooth((t-start-2.4)/1.6)
  glow(c,0,0,.53,'#052744');c.globalCompositeOperation='lighter'
  const angle=.53*sin(t*.8)+s.x
  for(const point of cloud){
   const p=point[index],q=point[(index+1)%6]
   const [x,y,z]=rotate([mix(p[0],q[0],m),mix(p[1],q[1],m),mix(p[2],q[2],m)],angle)
   c.fillStyle=z>0?s.color:'#627dff';c.globalAlpha=.5+z
   const d=.0024+.85/s.size+z*.003
   c.fillRect(x,y,d,d)
  }
 }
}
