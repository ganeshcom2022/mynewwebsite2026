import {glow,sin,smooth,r,list} from '../math.mjs'
export default s=>{
 const glyphs='0123456789ABCDEFガネシュ',rand=()=>glyphs[r()*glyphs.length|0]
 const strip=document.createElement('canvas');strip.width=24;strip.height=680
 const g=strip.getContext('2d');g.font='16px monospace'
 for(let j=0;j<34;j++){
  g.fillStyle=j?s.color:'#fff';g.globalAlpha=(1-j/34)**2*.8
  g.fillText(rand(),4,672-j*20)
 }
 return ()=>{
  const {c,t,w,size}=s,a=Math.min(t,t-s.hit)
  c.scale(.001,.001);c.font='16px monospace';c.textAlign='center'
  const cols=Math.min(95,Math.ceil(w/Math.max(1,size)*25))
  for(let i=-cols;i<cols;i++){
   const h=((t*(128+64*sin(i))+i*723+1e6)%1800)-850
   c.drawImage(strip,i*21-12,h-680)
  }
  c.globalAlpha=1;c.fillStyle='#00110bcc';c.fillRect(-472,-119,944,238)
  c.strokeStyle=s.color;c.lineWidth=2
  for(const k of [-1,1])for(const l of [-1,1]){
   c.beginPath();c.moveTo(k*476,l*63);c.lineTo(k*476,l*125);c.lineTo(k*401,l*125);c.stroke()
  }
  c.fillStyle=s.color;c.font='22px monospace';c.fillText('IDENTITY   /   '+(a<2?'DECODING':'ONLINE'),0,-63)
  c.shadowBlur=4;c.shadowColor=s.color;c.fillStyle='#d6ffeb';c.font='bold 77px monospace'
  c.fillText([...s.author.toUpperCase()].map((x,i)=>i<a*12?x:rand()).join(''),0,36,875)
  c.fillStyle=s.color;c.fillRect(-423,80,846*smooth(a/2),3)
 }
}
