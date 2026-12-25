(()=>{
const all=s=>document.querySelectorAll(s);
const header=$('header'),up=$('#up'),bar=$('#bar'),box=$('#box');
const onScroll=()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${max?y/max:0})`;header.classList.toggle('small',y>60);up.classList.toggle('off',y<600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
up.onclick=()=>lenis?lenis.scrollTo(0):scrollTo(0,0);

document.addEventListener('click',e=>{
  const b=e.target.closest('.btn,.btn-line,.pill,.unit');
  if(b&&b.isConnected&&!calm){const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';
    s.style.left=e.clientX-r.left-10+'px';s.style.top=e.clientY-r.top-10+'px';b.append(s);setTimeout(()=>s.remove(),600)}
  const t=e.target.closest('.toggle');
  if(t){const o=t.closest('.svc').classList.toggle('open');t.textContent=o?'Tutup':'Selengkapnya';t.setAttribute('aria-expanded',o);setTimeout(()=>window.ScrollTrigger?.refresh(),550)}
});
all('#gallery figure').forEach(f=>{f.tabIndex=0;
  const open=()=>{const i=f.querySelector('img');box.querySelector('img').src=i.src;box.querySelector('img').alt=i.alt;box.querySelector('p').textContent=i.alt;box.showModal();lenis?.stop()};
  f.onclick=open;f.onkeydown=e=>{if(e.key==='Enter')open()}});
box.onclick=e=>{if(e.target===box)box.close()};box.onclose=()=>lenis?.start();
const swap=()=>{const d=$('#detail');d.classList.remove('swap');void d.offsetWidth;d.classList.add('swap')};
$('#fleet').addEventListener('click',swap);$('#filters').addEventListener('click',swap);

const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)all('#menu a:not(.btn)').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
all('main section[id]').forEach(s=>spy.observe(s));

if(calm)return;
if(matchMedia('(pointer:fine)').matches)all('.tilt').forEach(c=>{
  c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`};
  c.onmouseleave=()=>c.style.transform=''});
if(!window.gsap)return;
gsap.to('.hero-truck',{xPercent:-6,scale:1.04,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
gsap.from('.drive',{xPercent:-40,opacity:0,ease:'none',scrollTrigger:{trigger:'.drive',start:'top bottom',end:'center 60%',scrub:1}});
gsap.fromTo('#progress-truck',{left:'0%'},{left:'96%',ease:'none',scrollTrigger:{trigger:'.band',start:'top 70%',end:'bottom 80%',scrub:1}});
gsap.to('path[stroke-dasharray]',{strokeDashoffset:-150,ease:'none',scrollTrigger:{trigger:'#cakupan',scrub:1}});
})();
