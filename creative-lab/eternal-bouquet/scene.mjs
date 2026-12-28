import {stars,glow,sin,cos} from '../math.mjs'
export default s=>{
 const sky=stars(s)
 return ()=>{
  const {c,t}=s;sky();c.rotate(.05*sin(t))
  glow(c,0,0,.56,'#440b29')
  for(let j=0;j<7;j++){
   const x=j?.274*cos(j*1.047):0,y=(j?.22*sin(j*1.047):0)-.115
   c.strokeStyle='#64de9c';c.lineWidth=.006;c.beginPath();c.moveTo(-x*.3,.46);c.lineTo(x,y);c.stroke()
  }
  for(let j=6;j>=0;j--){
   c.save();c.translate(j?.274*cos(j*1.047):0,(j?.22*sin(j*1.047):0)-.115)
   for(let i=24;i>=1;i--){
    c.rotate(2.4);const d=.006*i*(.91+.09*sin(t+j))
    const g=c.createLinearGradient(0,0,0,d);g.addColorStop(0,'#4d0019');g.addColorStop(1,s.colors[j%4])
    c.fillStyle=g;c.beginPath();c.ellipse(0,d*.58,d*.77,d*.47,0,0,7);c.fill()
    c.strokeStyle='#ffa5c6';c.lineWidth=.002;c.stroke()
   }
   c.restore()
  }
  for(const k of [-1,1]){c.beginPath();c.ellipse(.069*k,.32,.076,.035,-k*.42,0,7);c.strokeStyle='#fff';c.lineWidth=.011;c.stroke()}
 }
}
