
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer=window.matchMedia("(hover: hover) and (pointer: fine)").matches;
function $(id){return document.getElementById(id);}
$("year").textContent=new Date().getFullYear();

/* toast */
var toast=$("toast"),toastTimer=null;
function showToast(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.classList.remove("show");},3400);}

/* sound (muted by default) */
var soundOn=false,audioCtx=null;
function blip(freq){if(!soundOn)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")audioCtx.resume();var o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type="sine";o.frequency.value=freq||880;g.gain.setValueAtTime(.055,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.22);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.24);}catch(e){}}
var soundBtn=$("soundBtn");
soundBtn.addEventListener("click",function(){soundOn=!soundOn;soundBtn.setAttribute("aria-pressed",String(soundOn));$("soundLabel").textContent=soundOn?"Sound on":"Sound off";$("soundWaves").setAttribute("d",soundOn?"M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13":"m22 9-6 6M16 9l6 6");if(soundOn)blip(990);showToast(soundOn?"Sound effects on":"Sound effects off");});

$("intro").addEventListener("animationend",function(e){if(e.animationName==="exit")this.hidden=true;});



/* nav state + progress + parallax (rAF-throttled) */
var bar=$("progress"),nav=$("siteNav"),heroImg=$("heroImg"),ticking=false;
var parallaxImgs=Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
function onScrollFrame(){
  ticking=false;
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight,y=h.scrollTop;
  bar.style.width=(max>0?(y/max)*100:0)+"%";
  nav.classList.toggle("scrolled",y>24);
  if(reduced)return;
  if(heroImg&&y<window.innerHeight*1.25){heroImg.style.transform="translateY("+(y*.16)+"px) scale(1.03)";}
  parallaxImgs.forEach(function(img){
    var r=img.parentElement.getBoundingClientRect();
    if(r.bottom<0||r.top>window.innerHeight)return;
    var p=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
    img.style.transform="translateY("+(p*-26)+"px)";
  });
}
window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScrollFrame);}},{passive:true});
window.addEventListener("resize",function(){if(!ticking){ticking=true;requestAnimationFrame(onScrollFrame);}},{passive:true});
onScrollFrame();

/* active nav link */
var navLinks={};
document.querySelectorAll("[data-nav]").forEach(function(a){navLinks[a.getAttribute("data-nav")]=a;});
if("IntersectionObserver" in window){
  var navIO=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        Object.keys(navLinks).forEach(function(k){navLinks[k].classList.toggle("active",k===e.target.id);});
      }
    });
  },{rootMargin:"-38% 0px -55% 0px"});
  ["identity","command","intelligence","projects","skills","certifications"].forEach(function(id){var el=$(id);if(el)navIO.observe(el);});
}

/* mobile menu */
var menuBtn=$("menuBtn"),mobileMenu=$("mobileMenu"),menuClose=$("menuClose");
function setMenu(open){
  mobileMenu.hidden=!open;
  requestAnimationFrame(function(){mobileMenu.classList.toggle("open",open);});
  menuBtn.setAttribute("aria-expanded",String(open));
  document.body.style.overflow=open?"hidden":"";
  if(open)menuClose.focus();else menuBtn.focus();
}
menuBtn.addEventListener("click",function(){setMenu(true);blip(760);});
menuClose.addEventListener("click",function(){setMenu(false);});
mobileMenu.querySelectorAll("a.mm-link").forEach(function(a){a.addEventListener("click",function(){mobileMenu.classList.remove("open");mobileMenu.hidden=true;menuBtn.setAttribute("aria-expanded","false");document.body.style.overflow="";});});

/* reveal + counters */
var revealEls=document.querySelectorAll(".reveal");
function animateCount(el){
  var target=Number(el.getAttribute("data-count"));if(!target||reduced)return;
  var start=null;
  function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1100,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}
  el.textContent="0";requestAnimationFrame(step);
}
if(reduced||!("IntersectionObserver" in window)){
  revealEls.forEach(function(el){el.classList.add("in");});
}else{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.08,rootMargin:"0px 0px 120px 0px"});
  revealEls.forEach(function(el){io.observe(el);});
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){animateCount(e.target);cio.unobserve(e.target);}});},{threshold:.6});
  document.querySelectorAll("[data-count]").forEach(function(el){cio.observe(el);});
}

/* cursor glow + magnetic + portrait tilt */
var glow=$("cursorGlow");
if(finePointer&&!reduced){
  window.addEventListener("pointermove",function(ev){glow.style.left=ev.clientX+"px";glow.style.top=ev.clientY+"px";},{passive:true});
  document.querySelectorAll(".magnetic").forEach(function(el){
    el.addEventListener("pointermove",function(ev){var r=el.getBoundingClientRect();var x=ev.clientX-r.left-r.width/2,y=ev.clientY-r.top-r.height/2;el.style.transform="translate("+(x*.14)+"px,"+(y*.2)+"px)";});
    el.addEventListener("pointerleave",function(){el.style.transform="";});
    el.addEventListener("click",function(){blip(760);});
  });
  var portrait=$("portrait");
  if(portrait){
    portrait.addEventListener("pointermove",function(ev){var r=portrait.getBoundingClientRect();var rx=((ev.clientY-r.top)/r.height-.5)*-6,ry=((ev.clientX-r.left)/r.width-.5)*6;portrait.style.transform="perspective(1100px) rotateX("+rx+"deg) rotateY("+ry+"deg)";});
    portrait.addEventListener("pointerleave",function(){portrait.style.transform="";});
  }
  var hero=$("hero");
  if(hero)hero.addEventListener("pointermove",function(ev){
    var x=(ev.clientX/window.innerWidth-.5),y=(ev.clientY/window.innerHeight-.5);
    if(heroImg)heroImg.style.translate=(x*-14)+"px "+(y*-9)+"px";
  },{passive:true});
}

/* recruiter mode */
var recruiterBtn=$("recruiterBtn");
function setRecruiter(on){
  document.body.classList.toggle("recruiter-on",on);
  recruiterBtn.setAttribute("aria-pressed",String(on));
  recruiterBtn.textContent=on?"Immersive Mode":(window.__recruiterLabel||"Recruiter Mode");
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
  blip(on?880:660);
  showToast(on?"Recruiter Mode — clean professional summary":"Immersive experience restored");
}
recruiterBtn.addEventListener("click",function(){setRecruiter(!document.body.classList.contains("recruiter-on"));});
$("exitRecruiter").addEventListener("click",function(){setRecruiter(false);recruiterBtn.focus();});

/* resume download (generated from verified facts) */
function downloadResume(){
  var lines=[
  "GANESH BAHADUR KHATRI",
  "Cybersecurity Graduate | Emerging Security Professional",
  "Auburn, Sydney NSW, Australia",
  "Email: ganeshkhattri111111@gmail.com",
  "LinkedIn: https://www.linkedin.com/in/ganesh0007",
  "GitHub: https://github.com/ganeshcom2022",
  "",
  "PROFILE",
  "Cybersecurity graduate seeking entry-level opportunities in cybersecurity,",
  "security operations (SOC) and IT support. Practical, disciplined and",
  "committed to continuous learning through labs and certifications.",
  "",
  "EDUCATION",
  "Bachelor of Information Technology (Cybersecurity)",
  "Gateway Business College — Completed October 2025",
  "",
  "TECHNICAL CAPABILITIES",
  "- Security operations & SIEM concepts, alert triage, MITRE ATT&CK",
  "- Networking fundamentals, firewalls, IDS, Wireshark",
  "- Python scripting and security automation",
  "- Linux & Windows administration fundamentals",
  "- Vulnerability assessment (Nmap, OpenVAS/Nessus concepts, CVSS)",
  "- Digital forensics & cloud security fundamentals",
  "",
  "PROJECTS (lab portfolio)",
  "- Home SOC & SIEM Lab — in development",
  "- Vulnerability Scanner & Reporting — in development",
  "- Python Security Toolkit — in development",
  "- Network Defence Lab — planned",
  "- Phishing Detection & Awareness — planned",
  "- Digital Forensics & Cloud Lab — planned",
  "",
  "CERTIFICATIONS (Certified)",
  "CompTIA Security+, CompTIA Network+, ISC2 CC, Microsoft SC-900,",
  "AWS Certified Cloud Practitioner, Google Cybersecurity Professional Certificate",
  "",
  "CERTIFICATION ROADMAP (Planned targets)",
  "Cisco CCNA, CEH, Microsoft SC-200, eJPT",
  "",
  "TRANSFERABLE LEADERSHIP SKILLS",
  "Team coordination and training, client communication, documentation and",
  "compliance discipline, calm problem-solving, reliability and organisation.",
  "",
  "References available upon request."
  ].join("\n");
  var blob=new Blob([lines],{type:"text/plain;charset=utf-8"});
  var url=URL.createObjectURL(blob);var a=document.createElement("a");
  a.href=url;a.download="Ganesh_Bahadur_Khatri_Resume.txt";document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(url);},2000);
  blip(990);showToast("Resume downloaded — Ganesh_Bahadur_Khatri_Resume.txt");
}

document.querySelectorAll("[data-resume]").forEach(function(b){b.addEventListener("click",downloadResume);});

/* copy email */
var copyBtn=$("copyEmail");
if(copyBtn){copyBtn.addEventListener("click",function(){
  var email="ganeshkhattri111111@gmail.com",msg=$("copiedMsg");
  function done(){msg.textContent="Email copied — talk soon, Ganesh.";showToast("Email address copied");blip(990);}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(email).then(done).catch(function(){msg.textContent=email;});}
  else{var ta=document.createElement("textarea");ta.value=email;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done();}catch(e){msg.textContent=email;}ta.remove();}
});}

/* architecture toggles */
document.querySelectorAll("[data-arch]").forEach(function(btn){
  btn.addEventListener("click",function(){
    var panel=$(btn.getAttribute("data-arch"));
    var open=panel.classList.toggle("open");
    btn.setAttribute("aria-expanded",String(open));
    btn.textContent=open?"Hide Architecture":"View Architecture";blip(open?880:640);
  });
});

/* visibility helper: run loops only when on screen */
function watchVisible(el,cb){
  if(!("IntersectionObserver" in window)){cb(true);return;}
  new IntersectionObserver(function(es){es.forEach(function(e){cb(e.isIntersecting);});},{threshold:.04}).observe(el);
}

/* hero particles */
(function(){
  var cv=$("particles");if(!cv||reduced)return;
  var ctx=cv.getContext("2d"),W=0,H=0,pts=[],running=false,raf=null;
  function resize(){
    var dpr=Math.min(window.devicePixelRatio||1,1.6);
    W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.min(72,Math.floor(W*H/24000));
    pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.32,vy:(Math.random()-.5)*.32,r:Math.random()*1.6+.6});
  }
  function frame(){
    if(!running)return;
    ctx.clearRect(0,0,W,H);
    var i,j,p,q,dx,dy,d;
    for(i=0;i<pts.length;i++){p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle="rgba(150,195,255,.75)";ctx.fill();}
    ctx.lineWidth=1;
    for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++){p=pts[i];q=pts[j];dx=p.x-q.x;dy=p.y-q.y;d=dx*dx+dy*dy;
      if(d<15000){ctx.strokeStyle="rgba(110,165,255,"+(0.16*(1-d/15000))+")";ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
    raf=requestAnimationFrame(frame);
  }
  resize();window.addEventListener("resize",resize,{passive:true});
  watchVisible(cv,function(v){running=v&&!document.hidden;if(running){cancelAnimationFrame(raf);frame();}});
  document.addEventListener("visibilitychange",function(){running=!document.hidden&&cv.getBoundingClientRect().bottom>0;if(running){cancelAnimationFrame(raf);frame();}});
})();

/* globe */
(function(){
  var cv=$("globe");if(!cv)return;
  var ctx=cv.getContext("2d"),W=0,H=0,rot=.6,tilt=.42,vel=reduced?0:.0035,dragging=false,lastX=0,lastY=0,running=false,raf=null;
  var pts=[];
  for(var i=0;i<520;i++){var y=1-(i/519)*2,r=Math.sqrt(Math.max(0,1-y*y)),th=i*2.39996;pts.push([Math.cos(th)*r,y,Math.sin(th)*r]);}
  var arcs=[[0.2,0.5,1.4,-0.2],[-0.8,0.3,0.9,0.6],[1.9,-0.4,-1.2,0.15],[-2.2,-0.25,0.4,0.75]];
  function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
  function proj(p){
    var x=p[0],y=p[1],z=p[2];
    var cx=Math.cos(rot),sx=Math.sin(rot),x1=x*cx-z*sx,z1=x*sx+z*cx;
    var cy=Math.cos(tilt),sy=Math.sin(tilt),y1=y*cy-z1*sy,z2=y*sy+z1*cy;
    var R=Math.min(W,H)*.42;
    return [W/2+x1*R,H/2+y1*R,z2];
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    var R=Math.min(W,H)*.42,cx0=W/2,cy0=H/2;
    var g=ctx.createRadialGradient(cx0-R*.4,cy0-R*.4,R*.1,cx0,cy0,R*1.15);
    g.addColorStop(0,"rgba(59,130,246,.20)");g.addColorStop(.7,"rgba(20,34,58,.35)");g.addColorStop(1,"rgba(8,12,20,0)");
    ctx.beginPath();ctx.arc(cx0,cy0,R,0,6.283);ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle="rgba(140,180,245,.4)";ctx.lineWidth=1;ctx.stroke();
    pts.forEach(function(p){var s=proj(p);if(s[2]>-0.12){ctx.beginPath();ctx.arc(s[0],s[1],s[2]>0.55?1.7:1.15,0,6.283);ctx.fillStyle=s[2]>0?"rgba(170,212,255,.95)":"rgba(110,160,230,.4)";ctx.fill();}});
    arcs.forEach(function(a,ai){
      var p1=[Math.cos(a[0])*Math.cos(a[1]),Math.sin(a[1]),Math.sin(a[0])*Math.cos(a[1])];
      var p2=[Math.cos(a[2])*Math.cos(a[3]),Math.sin(a[3]),Math.sin(a[2])*Math.cos(a[3])];
      ctx.beginPath();
      for(var t=0;t<=1.001;t+=.05){
        var lift=1+Math.sin(t*Math.PI)*.34;
        var m=[(p1[0]+(p2[0]-p1[0])*t)*lift,(p1[1]+(p2[1]-p1[1])*t)*lift,(p1[2]+(p2[2]-p1[2])*t)*lift];
        var s=proj(m);if(t===0)ctx.moveTo(s[0],s[1]);else ctx.lineTo(s[0],s[1]);
      }
      ctx.strokeStyle=ai%2?"rgba(139,108,255,.75)":"rgba(111,211,242,.8)";ctx.lineWidth=1.4;ctx.stroke();
      [p1,p2].forEach(function(p){var s=proj(p);ctx.beginPath();ctx.arc(s[0],s[1],3,0,6.283);ctx.fillStyle="#fff";ctx.fill();});
    });
  }
  function frame(){if(!running)return;if(!dragging){rot+=vel;vel+=(.0035-vel)*.012;}draw();raf=requestAnimationFrame(frame);}
  cv.addEventListener("pointerdown",function(e){dragging=true;lastX=e.clientX;lastY=e.clientY;cv.setPointerCapture(e.pointerId);});
  cv.addEventListener("pointermove",function(e){if(!dragging)return;var dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;rot+=dx*.008;vel=dx*.0009;tilt=Math.max(-.9,Math.min(1.1,tilt+dy*.005));if(reduced)draw();});
  ["pointerup","pointercancel"].forEach(function(ev){cv.addEventListener(ev,function(){dragging=false;});});
  resize();window.addEventListener("resize",resize,{passive:true});
  if(!reduced){watchVisible(cv,function(v){running=v&&!document.hidden;if(running){cancelAnimationFrame(raf);frame();}});
    document.addEventListener("visibilitychange",function(){if(document.hidden)running=false;});}
})();

/* simulated feed + stats */
(function(){
  var EVENTS=[
 ["high","Intrusion attempt blocked — port scan signature (SIM)"],
 ["med","Anomalous login velocity flagged for review (SIM)"],
 ["low","New asset discovered on lab VLAN (SIM)"],
 ["ok","Firewall rule set verified — no drift (SIM)"],
 ["med","Phishing URL pattern matched in mail gateway (SIM)"],
 ["high","Malware hash quarantined by EDR policy (SIM)"],
 ["low","TLS certificate expiring in 21 days (SIM)"],
 ["ok","SIEM ingestion healthy — 0 dropped events (SIM)"],
 ["med","Privilege escalation attempt denied (SIM)"],
 ["low","Unusual outbound DNS volume observed (SIM)"],
 ["ok","Backup integrity check passed (SIM)"],
 ["high","Brute-force pattern throttled at edge (SIM)"]
];
  var feed=$("feed"),idx=0,events=1240,blocked=1187,paused=false,visible=false,timer=null;
  function stamp(){var d=new Date();return d.toTimeString().slice(0,8);}
  function push(){
    var e=EVENTS[idx%EVENTS.length];idx++;
    var li=document.createElement("li");
    var sev=document.createElement("span");sev.className="sev "+e[0];sev.textContent=e[0].toUpperCase();
    var ft=document.createElement("span");ft.className="ft";ft.textContent=stamp();
    var fm=document.createElement("span");fm.className="fm";fm.textContent=e[1];
    li.appendChild(sev);li.appendChild(ft);li.appendChild(fm);
    feed.insertBefore(li,feed.firstChild);
    while(feed.children.length>5)feed.removeChild(feed.lastChild);
    events+=Math.floor(Math.random()*7)+2;blocked+=Math.floor(Math.random()*6)+2;
    $("statEvents").textContent=events.toLocaleString("en-AU");
    $("statBlocked").textContent=blocked.toLocaleString("en-AU");
    $("statMttd").textContent=(3.8+Math.random()*1.4).toFixed(1)+"m";
  }
  for(var i=0;i<5;i++)push();
  function schedule(){clearInterval(timer);if(!paused&&visible&&!reduced)timer=setInterval(push,2600);}
  watchVisible(feed,function(v){visible=v;schedule();});
  var pauseBtn=$("feedPause");
  pauseBtn.addEventListener("click",function(){
    paused=!paused;pauseBtn.setAttribute("aria-pressed",String(paused));
    pauseBtn.textContent=paused?"Resume feed":"Pause feed";schedule();blip(paused?640:880);
  });
})();

/* chart */
(function(){
  var cv=$("chart");if(!cv)return;
  var ctx=cv.getContext("2d");
  var data=[22,30,26,38,34,47,42,58,50,64,55,72,63,80,70,88,76,94,84,90,78,86,74,82];
  function draw(progress){
    var dpr=Math.min(window.devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle="rgba(170,195,235,.12)";ctx.lineWidth=1;
    for(var g=1;g<4;g++){ctx.beginPath();ctx.moveTo(0,H*g/4);ctx.lineTo(W,H*g/4);ctx.stroke();}
    var max=100,pts=data.map(function(v,i){return [i/(data.length-1)*W,H-(v/max)*(H-16)-6];});
    var upto=Math.max(2,Math.floor(pts.length*progress));
    var grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,"rgba(59,130,246,.45)");grad.addColorStop(1,"rgba(139,108,255,.02)");
    ctx.beginPath();ctx.moveTo(pts[0][0],H);
    for(var i=0;i<upto;i++)ctx.lineTo(pts[i][0],pts[i][1]);
    ctx.lineTo(pts[upto-1][0],H);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
    ctx.beginPath();
    for(var j=0;j<upto;j++){if(j===0)ctx.moveTo(pts[j][0],pts[j][1]);else ctx.lineTo(pts[j][0],pts[j][1]);}
    ctx.strokeStyle="#7db1ff";ctx.lineWidth=2.2;ctx.lineJoin="round";ctx.stroke();
    var last=pts[upto-1];ctx.beginPath();ctx.arc(last[0],last[1],4,0,6.283);ctx.fillStyle="#fff";ctx.fill();
  }
  var played=false;
  watchVisible(cv,function(v){
    if(!v||played)return;played=true;
    if(reduced){draw(1);return;}
    var start=null;
    function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1400,1);draw(1-Math.pow(1-p,3));if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  });
  window.addEventListener("resize",function(){if(played)draw(1);},{passive:true});
})();

/* vulnerability */
(function(){
  var VULNS=[
 ["Unpatched Systems",72,"Patch management cadence is the highest-leverage control: inventory, prioritise by CVSS + exposure, verify with re-scans. (Simulated posture)"],
 ["Weak Authentication",58,"MFA everywhere, strong password policy, and lockout/throttling at the edge to defeat credential attacks. (Simulated posture)"],
 ["Network Exposure",44,"Segmentation, least-privilege firewall rules and closing unused ports shrink the attack surface. (Simulated posture)"],
 ["Phishing Susceptibility",66,"Mail authentication (SPF/DKIM/DMARC), URL filtering and user awareness training reduce successful phish. (Simulated posture)"]
];
  var wrap=$("vuln");
  VULNS.forEach(function(v){
    var row=document.createElement("div");row.className="vuln-row";
    var btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-expanded","false");
    btn.innerHTML='<span class="vuln-top"><span></span><span class="mono"></span></span><span class="vuln-bar" style="display:block"><span class="vuln-fill" style="display:block"></span></span>';
    btn.querySelector(".vuln-top span").textContent=v[0];
    btn.querySelector(".mono").textContent=v[1]+"%";
    var detail=document.createElement("div");detail.className="vuln-detail";detail.textContent=v[2];
    btn.addEventListener("click",function(){var open=row.classList.toggle("open");btn.setAttribute("aria-expanded",String(open));blip(open?860:640);});
    row.appendChild(btn);row.appendChild(detail);wrap.appendChild(row);
    row._fill=btn.querySelector(".vuln-fill");row._val=v[1];
  });
  watchVisible(wrap,function(v){
    if(!v)return;
    Array.prototype.forEach.call(wrap.children,function(row,i){
      setTimeout(function(){row._fill.style.width=row._val+"%";},reduced?0:i*160);
    });
  });
})();

/* terminal */
(function(){
  var out=$("termOut"),form=$("termForm"),input=$("termInput"),history=[],hIdx=-1;
  function print(html){var d=document.createElement("div");d.innerHTML=html;out.appendChild(d);out.scrollTop=out.scrollHeight;}
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  var CMDS={
    orbit:function(){print('Hidden route unlocked. <a href="/lab/#play/stars">Catch the constellation ↗</a>');},
    lab:function(){print('<a href="/lab/">Enter Creative Lab ↗</a>');},
    help:function(){print('<span class="c">Available commands:</span> help · whoami · projects · skills · certs · scan · contact · github · linkedin · clear');},
    whoami:function(){print('<span class="w">Ganesh Bahadur Khatri</span> — Cybersecurity Graduate, Sydney, Australia.\nBachelor of IT (Cybersecurity), Gateway Business College, Oct 2025.');},
    projects:function(){print('1. Home SOC &amp; SIEM Lab <span class="d">[in development]</span>\n2. Vulnerability Scanner &amp; Reporting <span class="d">[in development]</span>\n3. Python Security Toolkit <span class="d">[in development]</span>\n4. Network Defence Lab <span class="d">[planned]</span>\n5. Phishing Detection &amp; Awareness <span class="d">[planned]</span>\n6. Digital Forensics &amp; Cloud Lab <span class="d">[planned]</span>');},
    skills:function(){print('Security · Networking · Programming · Cloud · Operating Systems · Digital Forensics\n<span class="d">Open Skills from the menu to explore further.</span>');},
    certs:function(){print('<span class="w">Verified:</span> Bachelor of IT (Cybersecurity) — Oct 2025\n<span class="d">Certified:</span> Security+ · Network+ · ISC2 CC · SC-900 · AWS Cloud Practitioner · Google Cybersecurity\n<span class="d">Planned:</span> CCNA · CEH · SC-200 · eJPT');},
    scan:function(){print('<span class="c">Running simulated scan…</span>');var steps=["[SIM] Enumerating lab assets… 12 hosts found","[SIM] Checking patch posture… 3 updates pending","[SIM] Verifying MFA coverage… enforced","[SIM] Scan complete — posture: improving. No real systems were scanned."];steps.forEach(function(s,i){setTimeout(function(){print(esc(s));},reduced?0:450*(i+1));});},
    contact:function(){print('Email: <span class="w">ganeshkhattri111111@gmail.com</span>\nLinkedIn: linkedin.com/in/ganesh0007\nGitHub: github.com/ganeshcom2022');},
    github:function(){print('Opening GitHub profile…');window.open("https://github.com/ganeshcom2022","_blank","noopener");},
    linkedin:function(){print('Opening LinkedIn profile…');window.open("https://www.linkedin.com/in/ganesh0007","_blank","noopener");},
    clear:function(){out.innerHTML="";}
  };
  function runCmd(raw){var cmd=(raw||"").trim().toLowerCase();print('<span class="p">gbk@soc:~$</span> '+esc(raw));if(!cmd)return;if(Object.hasOwn(CMDS,cmd))CMDS[cmd]();else print('<span class="d">Command not found:</span> '+esc(cmd)+' — type <span class="c">help</span>');}
  print('<span class="c">GBK Portfolio Terminal</span> <span class="d">— simulated environment</span>');
  print('Type <span class="c">help</span> to explore, or tap a command below.');
  form.addEventListener("submit",function(ev){ev.preventDefault();if(input.value.trim()){history.unshift(input.value);hIdx=-1;}runCmd(input.value);input.value="";blip(720);});
  input.addEventListener("keydown",function(ev){
    if(ev.key==="ArrowUp"){ev.preventDefault();if(hIdx<history.length-1){hIdx++;input.value=history[hIdx];}}
    if(ev.key==="ArrowDown"){ev.preventDefault();if(hIdx>0){hIdx--;input.value=history[hIdx];}else{hIdx=-1;input.value="";}}
  });
  document.querySelectorAll(".term-chip").forEach(function(ch){ch.addEventListener("click",function(){runCmd(ch.getAttribute("data-cmd"));blip(800);});});
})();

/* languages (11) */
(function(){
  var LANGS=[
   {code:"en",native:"English",label:"English (AU)",short:"EN"},
   {code:"ne",native:"नेपाली",label:"Nepali",short:"ने"},
   {code:"hi",native:"हिन्दी",label:"Hindi",short:"हि"},
   {code:"es",native:"Español",label:"Spanish",short:"ES"},
   {code:"fr",native:"Français",label:"French",short:"FR"},
   {code:"de",native:"Deutsch",label:"German",short:"DE"},
   {code:"pt",native:"Português",label:"Portuguese",short:"PT"},
   {code:"ar",native:"العربية",label:"Arabic",short:"ع"},
   {code:"zh",native:"简体中文",label:"Simplified Chinese",short:"中文"},
   {code:"ja",native:"日本語",label:"Japanese",short:"日本語"},
   {code:"ko",native:"한국어",label:"Korean",short:"한국어"}
  ];
  var T={
en:{navIdentity:"Identity",navCommand:"Command Centre",navIntel:"Live Intelligence",navProjects:"Projects",navSkills:"Skills",recruiter:"Recruiter Mode",heroKicker:"Open to opportunities",heroTitle1:"ENGINEERING TRUST.",heroTitle2:"DEFENDING THE DIGITAL FUTURE.",heroRole1:"Cybersecurity Graduate",heroRole2:"Emerging Security Professional",explore:"About Me",viewProjects:"View My Projects",downloadResume:"Download Resume",scroll:"Scroll to explore",identityTitle:'A defender<br><span class="grad">in the making.</span>',commandTitle:'Cybersecurity<br><span class="grad">Command Centre</span>',projectsTitle:'Immersive<br><span class="grad">Project Gallery</span>',skillsTitle:'Skills<br><span class="grad">Universe</span>',contactTitle:'Let\'s defend<br><span class="grad">the future together.</span>'},
ne:{navIdentity:"पहिचान",navCommand:"कमाण्ड सेन्टर",navIntel:"लाइभ इन्टेलिजेन्स",navProjects:"परियोजनाहरू",navSkills:"सीपहरू",recruiter:"भर्ती मोड",heroKicker:"प्रणाली अनलाइन · अवसरका लागि खुला",heroTitle1:"विश्वास निर्माण गर्दै।",heroTitle2:"डिजिटल भविष्यको रक्षा गर्दै।",heroRole1:"साइबर सुरक्षा स्नातक",heroRole2:"उदीयमान सुरक्षा पेशेवर",explore:"मेरो ब्रह्माण्ड अन्वेषण गर्नुहोस्",viewProjects:"मेरा परियोजनाहरू हेर्नुहोस्",downloadResume:"रिजुमे डाउनलोड गर्नुहोस्",scroll:"अन्वेषण गर्न स्क्रोल गर्नुहोस्",identityTitle:'एक रक्षक<br><span class="grad">बन्ने क्रममा।</span>',commandTitle:'साइबर सुरक्षा<br><span class="grad">कमाण्ड सेन्टर</span>',projectsTitle:'आकर्षक<br><span class="grad">परियोजना ग्यालरी</span>',skillsTitle:'सीप<br><span class="grad">ब्रह्माण्ड</span>',contactTitle:'सँगै भविष्यको<br><span class="grad">रक्षा गरौं।</span>'},
hi:{navIdentity:"पहचान",navCommand:"कमांड सेंटर",navIntel:"लाइव इंटेलिजेंस",navProjects:"प्रोजेक्ट्स",navSkills:"कौशल",recruiter:"भर्ती मोड",heroKicker:"सिस्टम ऑनलाइन · अवसरों के लिए खुला",heroTitle1:"विश्वास का निर्माण।",heroTitle2:"डिजिटल भविष्य की रक्षा।",heroRole1:"साइबर सुरक्षा स्नातक",heroRole2:"उभरते सुरक्षा पेशेवर",explore:"मेरा ब्रह्मांड देखें",viewProjects:"मेरे प्रोजेक्ट्स देखें",downloadResume:"रिज़्यूमे डाउनलोड करें",scroll:"देखने के लिए स्क्रॉल करें",identityTitle:'एक रक्षक<br><span class="grad">बनने की राह पर।</span>',commandTitle:'साइबर सुरक्षा<br><span class="grad">कमांड सेंटर</span>',projectsTitle:'इमर्सिव<br><span class="grad">प्रोजेक्ट गैलरी</span>',skillsTitle:'कौशल<br><span class="grad">ब्रह्मांड</span>',contactTitle:'आइए मिलकर<br><span class="grad">भविष्य की रक्षा करें।</span>'},
es:{navIdentity:"Identidad",navCommand:"Centro de Mando",navIntel:"Inteligencia en Vivo",navProjects:"Proyectos",navSkills:"Habilidades",recruiter:"Modo Reclutador",heroKicker:"Sistema en línea · Abierto a oportunidades",heroTitle1:"CONSTRUYENDO CONFIANZA.",heroTitle2:"DEFENDIENDO EL FUTURO DIGITAL.",heroRole1:"Graduado en Ciberseguridad",heroRole2:"Profesional de Seguridad Emergente",explore:"Explora Mi Universo",viewProjects:"Ver Mis Proyectos",downloadResume:"Descargar CV",scroll:"Desliza para explorar",identityTitle:'Un defensor<br><span class="grad">en formación.</span>',commandTitle:'Centro de Mando de<br><span class="grad">Ciberseguridad</span>',projectsTitle:'Galería Inmersiva<br><span class="grad">de Proyectos</span>',skillsTitle:'Universo de<br><span class="grad">Habilidades</span>',contactTitle:'Defendamos<br><span class="grad">el futuro juntos.</span>'},
fr:{navIdentity:"Identité",navCommand:"Centre de Commande",navIntel:"Renseignement en Direct",navProjects:"Projets",navSkills:"Compétences",recruiter:"Mode Recruteur",heroKicker:"Système en ligne · Ouvert aux opportunités",heroTitle1:"BÂTIR LA CONFIANCE.",heroTitle2:"DÉFENDRE L'AVENIR NUMÉRIQUE.",heroRole1:"Diplômé en Cybersécurité",heroRole2:"Professionnel de la Sécurité Émergent",explore:"Explorer Mon Univers",viewProjects:"Voir Mes Projets",downloadResume:"Télécharger le CV",scroll:"Faites défiler pour explorer",identityTitle:'Un défenseur<br><span class="grad">en devenir.</span>',commandTitle:'Centre de Commande<br><span class="grad">Cybersécurité</span>',projectsTitle:'Galerie Immersive<br><span class="grad">de Projets</span>',skillsTitle:'Univers des<br><span class="grad">Compétences</span>',contactTitle:'Défendons<br><span class="grad">l\'avenir ensemble.</span>'},
de:{navIdentity:"Identität",navCommand:"Kommandozentrale",navIntel:"Live-Intelligenz",navProjects:"Projekte",navSkills:"Fähigkeiten",recruiter:"Recruiter-Modus",heroKicker:"System online · Offen für Chancen",heroTitle1:"VERTRAUEN SCHAFFEN.",heroTitle2:"DIE DIGITALE ZUKUNFT VERTEIDIGEN.",heroRole1:"Cybersecurity-Absolvent",heroRole2:"Aufstrebender Sicherheitsexperte",explore:"Mein Universum Entdecken",viewProjects:"Meine Projekte Ansehen",downloadResume:"Lebenslauf Herunterladen",scroll:"Scrollen zum Entdecken",identityTitle:'Ein Verteidiger<br><span class="grad">im Werden.</span>',commandTitle:'Cybersecurity<br><span class="grad">Kommandozentrale</span>',projectsTitle:'Immersive<br><span class="grad">Projektgalerie</span>',skillsTitle:'Fähigkeiten<br><span class="grad">Universum</span>',contactTitle:'Verteidigen wir<br><span class="grad">die Zukunft gemeinsam.</span>'},
pt:{navIdentity:"Identidade",navCommand:"Centro de Comando",navIntel:"Inteligência ao Vivo",navProjects:"Projetos",navSkills:"Habilidades",recruiter:"Modo Recrutador",heroKicker:"Sistema online · Aberto a oportunidades",heroTitle1:"CONSTRUINDO CONFIANÇA.",heroTitle2:"DEFENDENDO O FUTURO DIGITAL.",heroRole1:"Graduado em Cibersegurança",heroRole2:"Profissional de Segurança Emergente",explore:"Explore Meu Universo",viewProjects:"Ver Meus Projetos",downloadResume:"Baixar Currículo",scroll:"Role para explorar",identityTitle:'Um defensor<br><span class="grad">em formação.</span>',commandTitle:'Centro de Comando de<br><span class="grad">Cibersegurança</span>',projectsTitle:'Galeria Imersiva<br><span class="grad">de Projetos</span>',skillsTitle:'Universo de<br><span class="grad">Habilidades</span>',contactTitle:'Vamos defender<br><span class="grad">o futuro juntos.</span>'},
ar:{navIdentity:"الهوية",navCommand:"مركز القيادة",navIntel:"الاستخبارات المباشرة",navProjects:"المشاريع",navSkills:"المهارات",recruiter:"وضع التوظيف",heroKicker:"النظام متصل · متاح للفرص",heroTitle1:"بناء الثقة.",heroTitle2:"الدفاع عن المستقبل الرقمي.",heroRole1:"خريج الأمن السيبراني",heroRole2:"محترف أمن صاعد",explore:"استكشف عالمي",viewProjects:"عرض مشاريعي",downloadResume:"تحميل السيرة الذاتية",scroll:"مرر للاستكشاف",identityTitle:'مدافع<br><span class="grad">قيد التكوين.</span>',commandTitle:'مركز قيادة<br><span class="grad">الأمن السيبراني</span>',projectsTitle:'معرض المشاريع<br><span class="grad">الغامر</span>',skillsTitle:'كون<br><span class="grad">المهارات</span>',contactTitle:'لندافع عن<br><span class="grad">المستقبل معاً.</span>'},
zh:{navIdentity:"身份",navCommand:"指挥中心",navIntel:"实时情报",navProjects:"项目",navSkills:"技能",recruiter:"招聘模式",heroKicker:"系统在线 · 开放机会",heroTitle1:"构建信任。",heroTitle2:"守护数字未来。",heroRole1:"网络安全毕业生",heroRole2:"新兴安全专业人士",explore:"探索我的世界",viewProjects:"查看我的项目",downloadResume:"下载简历",scroll:"滚动探索",identityTitle:'一位正在成长的<br><span class="grad">守护者。</span>',commandTitle:'网络安全<br><span class="grad">指挥中心</span>',projectsTitle:'沉浸式<br><span class="grad">项目画廊</span>',skillsTitle:'技能<br><span class="grad">宇宙</span>',contactTitle:'让我们共同<br><span class="grad">守护未来。</span>'},
ja:{navIdentity:"アイデンティティ",navCommand:"コマンドセンター",navIntel:"ライブインテリジェンス",navProjects:"プロジェクト",navSkills:"スキル",recruiter:"採用モード",heroKicker:"システムオンライン · 機会にオープン",heroTitle1:"信頼を築く。",heroTitle2:"デジタル未来を守る。",heroRole1:"サイバーセキュリティ卒業生",heroRole2:"新進セキュリティ専門家",explore:"私の世界を探索",viewProjects:"プロジェクトを見る",downloadResume:"履歴書をダウンロード",scroll:"スクロールして探索",identityTitle:'成長途中の<br><span class="grad">守護者。</span>',commandTitle:'サイバーセキュリティ<br><span class="grad">コマンドセンター</span>',projectsTitle:'没入型<br><span class="grad">プロジェクトギャラリー</span>',skillsTitle:'スキル<br><span class="grad">ユニバース</span>',contactTitle:'共に未来を<br><span class="grad">守りましょう。</span>'},
ko:{navIdentity:"정체성",navCommand:"커맨드 센터",navIntel:"실시간 인텔리전스",navProjects:"프로젝트",navSkills:"기술",recruiter:"채용 모드",heroKicker:"시스템 온라인 · 기회에 열려 있음",heroTitle1:"신뢰를 구축합니다.",heroTitle2:"디지털 미래를 지킵니다.",heroRole1:"사이버보안 졸업생",heroRole2:"신진 보안 전문가",explore:"내 세계 탐색하기",viewProjects:"프로젝트 보기",downloadResume:"이력서 다운로드",scroll:"스크롤하여 탐색",identityTitle:'성장 중인<br><span class="grad">수호자.</span>',commandTitle:'사이버보안<br><span class="grad">커맨드 센터</span>',projectsTitle:'몰입형<br><span class="grad">프로젝트 갤러리</span>',skillsTitle:'기술<br><span class="grad">유니버스</span>',contactTitle:'함께 미래를<br><span class="grad">지켜요.</span>'}
};
  var btn=$("langBtn"),panel=$("langPanel"),current=$("langCurrent");
  LANGS.forEach(function(L){
    var opt=document.createElement("button");
    opt.type="button";opt.className="lang-opt"+(L.code==="en"?" active":"");opt.dataset.code=L.code;
    opt.setAttribute("role","menuitemradio");opt.setAttribute("aria-checked",String(L.code==="en"));
    opt.innerHTML='<span><span class="lang-native"></span><span class="lang-label"></span></span><span class="lang-check" aria-hidden="true">✓</span>';
    opt.querySelector(".lang-native").textContent=L.native;
    opt.querySelector(".lang-label").textContent=L.label;
    opt.addEventListener("click",function(){setLang(L.code);togglePanel(false);});
    panel.appendChild(opt);
  });
  function togglePanel(open){
    if(open){panel.hidden=false;requestAnimationFrame(function(){panel.classList.add("open");});}
    else{panel.classList.remove("open");setTimeout(function(){panel.hidden=true;},230);}
    btn.setAttribute("aria-expanded",String(open));
  }
  btn.addEventListener("click",function(e){e.stopPropagation();togglePanel(panel.hidden);blip(760);});
  document.addEventListener("click",function(e){if(!panel.hidden&&!panel.contains(e.target))togglePanel(false);});
  function setLang(code){
    var dict=T[code]||T.en;
    document.body.classList.add("lang-switching");
    setTimeout(function(){
      document.querySelectorAll("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n");if(dict[k])el.textContent=dict[k];});
      document.querySelectorAll("[data-i18n-html]").forEach(function(el){var k=el.getAttribute("data-i18n-html");if(dict[k])el.innerHTML=dict[k];});
      window.__recruiterLabel=dict.recruiter;
      if(!document.body.classList.contains("recruiter-on"))$("recruiterBtn").textContent=dict.recruiter;
      var L=LANGS.filter(function(x){return x.code===code;})[0];
      current.textContent=L?L.short:"EN";
      document.documentElement.lang=code==="en"?"en-AU":code;
      document.documentElement.dir=code==="ar"?"rtl":"ltr";
      panel.querySelectorAll(".lang-opt").forEach(function(o){var on=o.dataset.code===code;o.classList.toggle("active",on);o.setAttribute("aria-checked",String(on));});
      document.body.classList.remove("lang-switching");
      blip(940);
    },reduced?0:260);
  }
  window.__toggleLangPanel=togglePanel;
})();

/* Escape closes overlays */
document.addEventListener("keydown",function(e){
  if(e.key!=="Escape")return;
  $("intro").hidden=true;
  if(!mobileMenu.hidden)setMenu(false);
  var panel=$("langPanel");
  if(panel&&!panel.hidden&&window.__toggleLangPanel)window.__toggleLangPanel(false);
});
})();
