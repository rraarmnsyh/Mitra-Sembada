(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,all=s=>document.querySelectorAll(s);
const tabs=[...all('.ab-tabs button')],panes=all('.ab-pane');
tabs.forEach((t,i)=>t.onclick=()=>tabs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);panes[k].hidden=k!==i}));
if(calm||!window.IntersectionObserver)return;
document.documentElement.classList.add('js');
const count=el=>{const n=+el.dataset.n;let t0;const f=t=>{t0??=t;const k=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('on');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target)}),{threshold:.2});
all('.rv').forEach(el=>io.observe(el));
const art=document.querySelector('.ab-art');
art.onmousemove=e=>{const r=art.getBoundingClientRect();art.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*14+'px');art.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*14+'px')};
art.onmouseleave=()=>{art.style.setProperty('--x','0px');art.style.setProperty('--y','0px')};
all('.ab-stat').forEach(c=>c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
})();
