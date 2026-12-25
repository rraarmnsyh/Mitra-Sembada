(()=>{
const all=s=>document.querySelectorAll(s);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('go')),{threshold:.6});
all('.h2').forEach(h=>io.observe(h));
document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.svc,.unit,.perk,.faq,.step,#form');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--px',e.clientX-r.left+'px');c.style.setProperty('--py',e.clientY-r.top+'px')},{passive:true});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
// kilatan lampu jalan di hero
const hx=document.querySelector('.hx'),cv=document.createElement('canvas'),g=cv.getContext('2d');
cv.className='fx-lights';cv.setAttribute('aria-hidden','true');hx.querySelector('.hx-road').after(cv);
let w,h,on=true,raf;
const size=()=>{w=cv.width=hx.clientWidth;h=cv.height=hx.clientHeight};
new ResizeObserver(size).observe(hx);size();
const L=Array.from({length:34},(_,i)=>({x:Math.random(),y:.42+Math.random()*.56,l:40+Math.random()*180,v:.0012+Math.random()*.004,c:i%3?'255,150,60':'170,205,255'}));
const draw=()=>{g.clearRect(0,0,w,h);for(const s of L){s.x-=s.v;if(s.x*w+s.l<0)s.x=1.1;const x=s.x*w,y=s.y*h,gr=g.createLinearGradient(x,0,x+s.l,0);gr.addColorStop(0,`rgba(${s.c},.85)`);gr.addColorStop(1,`rgba(${s.c},0)`);g.fillStyle=gr;g.fillRect(x,y,s.l,1.6)}if(on)raf=requestAnimationFrame(draw)};
new IntersectionObserver(([e])=>{on=e.isIntersecting;cancelAnimationFrame(raf);if(on)draw()}).observe(hx);
})();
