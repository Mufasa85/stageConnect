
/* ==== LOADER ==== */
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('gone'), 2000));

/* ==== CURSOR ==== */
const cur = document.getElementById('cur'), ring = document.getElementById('cur-ring');
let mx=-100,my=-100,rx=-100,ry=-100;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function loop(){
  cur.style.left=mx+'px'; cur.style.top=my+'px';
  rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a,button,.prob-card,.who-card,.biz-card,.faq-q,.soc-btn').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('ch'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('ch'));
});

/* ==== SCROLL PROGRESS ==== */
const prog = document.getElementById('prog');
window.addEventListener('scroll',()=>{
  prog.style.width=(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)*100)+'%';
});

/* ==== NAV SCROLL ==== */
window.addEventListener('scroll',()=>document.getElementById('navbar').classList.toggle('sc',window.scrollY>60));

/* ==== MOBILE NAV ==== */
function toggleMobile(){
  const m=document.getElementById('mobileNav'),h=document.getElementById('hamburger');
  m.classList.toggle('open'); h.classList.toggle('open');
}
function closeMobile(){
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ==== SCROLL REVEAL ==== */
const ro=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ro.unobserve(e.target);}}),{threshold:.13});
document.querySelectorAll('[data-r]').forEach(el=>ro.observe(el));

/* ==== COUNTER ==== */
function animCount(el){
  const t=+el.dataset.t, d=1800, s=performance.now();
  (function step(n){
    const p=Math.min((n-s)/d,1), e=1-Math.pow(1-p,3);
    el.textContent=Math.floor(e*t);
    if(p<1)requestAnimationFrame(step); else el.textContent=t;
  })(s);
}
const co=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.querySelectorAll('.count').forEach(animCount);co.unobserve(e.target);}
}),{threshold:.5});
const st=document.getElementById('stats'); if(st)co.observe(st);

/* ==== TIMELINE FILL ==== */
const tlf=document.getElementById('tl-fill');
const tls=document.getElementById('solution');
const tlItems=document.querySelectorAll('.tl-item');
const tlObs=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    setTimeout(()=>{if(tlf)tlf.style.height='100%';},200);
    tlItems.forEach((it,i)=>setTimeout(()=>{it.style.opacity='1';it.style.transform='none';it.classList.add('vis');},i*220));
    tlObs.unobserve(e.target);
  }
}),{threshold:.2});
if(tls)tlObs.observe(tls);
// init tl items
tlItems.forEach(it=>{it.style.opacity='0';it.style.transform='translateX(-20px)';it.style.transition='opacity .6s ease,transform .6s ease';});

/* ==== COMPARISON ROWS STAGGER ==== */
const rows=document.querySelectorAll('.cmp-row');
const cmpObs=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    rows.forEach((r,i)=>setTimeout(()=>r.classList.add('vis'),i*80));
    cmpObs.unobserve(e.target);
  }
}),{threshold:.15});
const cmpTable=document.querySelector('.cmp-table');
if(cmpTable)cmpObs.observe(cmpTable);

/* ==== FAQ ==== */
function toggleFaq(el){
  const item=el.parentElement, body=item.querySelector('.faq-body'), open=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('open');i.querySelector('.faq-body').style.maxHeight='0';});
  if(!open){item.classList.add('open');body.style.maxHeight=body.scrollHeight+'px';}
}

/* ==== RIPPLE ==== */
document.querySelectorAll('.ripple-btn').forEach(btn=>{
  btn.addEventListener('click',e=>{
    const r=btn.getBoundingClientRect(), s=Math.max(r.width,r.height);
    const rEl=document.createElement('span');
    rEl.classList.add('ripple');
    rEl.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
    btn.appendChild(rEl); setTimeout(()=>rEl.remove(),700);
  });
});

/* ==== MAGNETIC ==== */
document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const dx=(e.clientX-r.left-r.width/2)*.28;
    const dy=(e.clientY-r.top-r.height/2)*.28;
    btn.style.transform=`translate(${dx}px,${dy}px)`;
  });
  btn.addEventListener('mouseleave',()=>btn.style.transform='');
});

/* ==== 3D TILT on prob cards ==== */
document.querySelectorAll('.prob-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`translateY(-8px) perspective(600px) rotateX(${-y*12}deg) rotateY(${x*12}deg)`;
  });
  card.addEventListener('mouseleave',()=>card.style.transform='');
});

/* ==== PARTICLES ==== */
(function(){
  const canvas=document.getElementById('particles-hero');
  const ctx=canvas.getContext('2d');
  let W,H,pts=[];
  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  resize(); window.addEventListener('resize',resize);
  const cols=['rgba(0,210,255,','rgba(58,123,213,','rgba(0,153,204,'];
  for(let i=0;i<60;i++) pts.push({x:Math.random()*1920,y:Math.random()*1080,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.6+.4,c:cols[Math.floor(Math.random()*cols.length)],a:Math.random()*.5+.1});
  function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=p.c+p.a+')'; ctx.fill();
    });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(0,210,255,${(1-d/120)*.07})`;ctx.lineWidth=.8;ctx.stroke();}
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ==== AUTH MODAL ==== */
function openModal(type){
  const modal=document.getElementById('authModal');
  modal.classList.add('active');
  document.body.style.overflow='hidden';
  switchModal(type);
}
function closeModal(){
  const modal=document.getElementById('authModal');
  modal.classList.remove('active');
  document.body.style.overflow='';
}
function switchModal(type){
  document.getElementById('loginForm').style.display = type==='login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = type==='register' ? 'block' : 'none';
}
// Close on overlay click
document.getElementById('authModal').addEventListener('click',function(e){
  if(e.target===this) closeModal();
});
// Close on Escape key
document.addEventListener('keydown',function(e){
  if(e.key==='Escape') closeModal();
});

/* ==== GOOGLE SIGN-IN ==== */
function signInWithGoogle(){
  // TODO: Replace with your Firebase/Google OAuth implementation
  // Example with Firebase:
  // const provider = new firebase.auth.GoogleAuthProvider();
  // firebase.auth().signInWithPopup(provider).then(result => { ... });
  alert('Connexion Google — Intégrez votre Client ID Google OAuth pour activer cette fonctionnalité.');
}
