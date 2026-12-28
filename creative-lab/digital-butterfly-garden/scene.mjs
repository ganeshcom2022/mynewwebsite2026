import {stars,glow,r,list,sin,cos,tau} from '../math.mjs'
export default s=>{
 const sky=stars(s),flock=list(48*s.density,i=>({a:i*2.4,d:.12+r()*.7,k:.02+r()*.046,x:0,y:0}))
 return ()=>{
  const {c,t}=s;sky()
  glow(c,-.32,.27,.7,'#063934');glow(c,.35,-.15,.6,'#211243')
  for(let i=0;i<220;i++){
   const x=sin(i*17)*1.5,y=.45+.22*cos(i*311),end=x+.043*sin(t+i)
   c.strokeStyle='#36c2a152';c.lineWidth=.002;c.beginPath();c.moveTo(x,1);c.quadraticCurveTo(x-.06,.41,end,y);c.stroke()
   if(i%3===0)glow(c,end,y,.012,s.color)
  }
  c.globalCompositeOperation='lighter'
  for(const [i,b] of flock.entries()){
   let a=b.a+t*(.23+b.k*3),d=b.d+.11*sin(i+t)+.4*Math.exp(-3*(t-s.hit))
   b.x+=(s.x-b.x)*.045;b.y+=(s.y-b.y)*.045
   c.save();c.translate(b.x*.8+d*cos(a),b.y*.8+d*.56*sin(a*1.4)+.03*sin(4*t+i))
   c.rotate(.48*sin(a*3));c.scale(b.k,b.k)
   const hue=[s.color,'#9685ff','#ff84d2','#48beff'][i%4]
   glow(c,0,0,1.7,hue+'') 
   for(const sign of [-1,1]){
    c.save();c.scale(sign*(.6+.37*sin(12*t+i)),1)
    c.fillStyle=hue+'88';c.strokeStyle=hue;c.lineWidth=.035
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.5,-1,1.7,-1.1,.68,0);c.bezierCurveTo(1,.66,.24,1,0,0);c.fill();c.stroke()
    for(let n=1;n<6;n++){c.beginPath();c.moveTo(0,0);c.lineTo(.48+.1*n,-n*.13);c.stroke()}
    c.restore()
   }
   c.restore()
  }
 }
}
