import {stars,glow,list,cos,sin,tau,r} from '../math.mjs'
export default s=>{
 const sky=stars(s)
 const worlds=['#aa9990','#e9b974','#479aff','#da6f43','#eca986','#efd2a0','#8aecf4','#4563ef'].map((color,i)=>{
  const texture=document.createElement('canvas');texture.width=texture.height=180
  const g=texture.getContext('2d');g.fillStyle=color;g.fillRect(0,0,180,180)
  for(let j=0;j<350;j++){
   const y=r()*180
   g.fillStyle=i===2?(j%4?'#428568':'#ffffff68'):j%2?'#fff2':'#38171318'
   if(i===4||i===5)g.fillRect(0,y,180,r()*4)
   else{g.beginPath();g.ellipse(r()*180,y,r()*10,r()*5,0,0,tau);g.fill()}
  }
  return {texture,d:.126+i*.066,radius:[.011,.018,.021,.015,.049,.042,.028,.026][i],i}
 })
 let close=false,zoom=1
 s.action=()=>close=!close;s.reset=()=>{close=false;zoom=1}
 return ()=>{
  const {c,t}=s;sky()
  c.globalCompositeOperation='lighter'
  for(let i=0;i<60;i++)glow(c,sin(i*32),.4*sin(i*32)+.14*cos(i),.22+.1*cos(i*5),i%2?'#060312':'#020710')
  const v=t%5-1;c.strokeStyle='#b1e7ff';c.lineWidth=.001;c.beginPath();c.moveTo(v,v*.35-.3);c.lineTo(v-.08,v*.35-.328);c.stroke()
  c.globalCompositeOperation='source-over'
  zoom+=((close?1.6:1)-zoom)*.05
  c.scale(zoom,zoom);c.rotate(-.2+s.x*.33+.08*sin(t*.22))
  const tilt=.46+.13*cos(t*.28)+Math.min(.25,Math.max(-.25,s.y*.6))
  c.strokeStyle='#ceeaff45'
  for(const p of worlds){
   c.beginPath();c.ellipse(0,0,p.d,p.d*tilt,0,0,tau);c.stroke()
   const a=p.i*2.36+t*.036/p.d**1.3
   p.x=p.d*cos(a);p.z=p.d*sin(a)
  }
  for(const p of [...worlds,{z:0}].sort((a,b)=>a.z-b.z)){
   if(!p.texture){glow(c,0,0,.25,'#ff6620');glow(c,0,0,.13,s.color);c.fillStyle='#fff6bb';c.beginPath();c.arc(0,0,.064,0,tau);c.fill();continue}
   c.save();c.translate(p.x,p.z*tilt);const R=p.radius*(1+.38*p.z)
   c.scale(R,R)
   if(p.i===5){c.strokeStyle='#efdaae';c.lineWidth=.18;c.beginPath();c.ellipse(0,0,1.82,.5,-.28,0,tau);c.stroke()}
   c.beginPath();c.arc(0,0,1,0,tau);c.clip();c.drawImage(p.texture,-1,-1,2,2)
   const g=c.createRadialGradient(-p.x*1.25,-p.z*.85,0,0,0,1)
   g.addColorStop(0,'#fff6');g.addColorStop(.42,'#0000');g.addColorStop(1,'#020311ed');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
 }
}
