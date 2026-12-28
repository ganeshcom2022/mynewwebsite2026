import {stars,heart,rotate,glow,list,r,tau,cos,sin,exp} from '../math.mjs'
export default s=>{
 const sky=stars(s),cloud=list(2200*s.density,i=>[heart(i*2.4,Math.asin(2*r()-1)),r()*tau,r()])
 return ()=>{
  const {c,t,hit,color}=s;sky()
  const age=t-hit,k=age*exp(-age*2)*5,pulse=1+.07*Math.max(0,sin(t*5))**8
  glow(c,0,0,.54,'#480620');c.globalCompositeOperation='lighter'
  c.scale(pulse,pulse);c.textAlign='center'
  for(const [p,a,v] of cloud){
   const [x,y,z]=rotate(p,.46*sin(t*.8)+s.x)
   c.font=(.009+z*.018+(s.preview?.009:0))+'px Georgia'
   c.fillStyle=v>.89?'#ffc2d9':color;c.globalAlpha=.52+z*1.9
   c.fillText(s.phrase,x+k*v*cos(a),y+k*v*sin(a))
  }
 }
}
