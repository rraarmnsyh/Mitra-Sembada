const $=s=>document.querySelector(s);
// nama, kategori, tonase, dimensi bak, foto
const fleet=[
['Truk Engkel','Ringan','2–2,5 ton','3,1 × 1,7 × 1,7 m','engkel'],
['Truk CDD (Colt Diesel Double)','Ringan','4–5 ton','4,3 × 2,0 × 1,7 m','cdd'],
['Truk Box','Ringan','2–4 ton','4,3 × 2,0 × 2,0 m','box'],
['Truk Wingbox','Menengah & besar','12–15 ton','9,4 × 2,4 × 2,4 m','wingbox'],
['Truk Fuso (DSS / Hino)','Menengah & besar','8–15 ton','7,2 × 2,4 × 2,2 m','fuso'],
['Truk Tronton','Menengah & besar','15–20 ton','9,5 × 2,4 × 2,4 m','tronton']];
let cat='Semua',sel=0;
function render(){
  $('#filters').innerHTML=['Semua','Ringan','Menengah & besar'].map(c=>`<button class="pill" data-c="${c}" aria-pressed="${c===cat}">${c}</button>`).join('');
  $('#fleet').innerHTML=fleet.map((f,i)=>cat==='Semua'||f[1]===cat?`<button class="unit" data-i="${i}" aria-pressed="${i===sel}"><img src="assets/${f[4]}.webp" alt="" class="h-28 w-full object-contain"><b>${f[0]}</b><span>${f[2]}</span></button>`:'').join('');
  const f=fleet[sel];
  $('#detail').innerHTML=`<h3 class="text-2xl font-bold">${f[0]}</h3><img src="assets/${f[4]}.webp" alt="${f[0]}" class="my-4 h-48 w-full object-contain">
  <dl class="spec"><dt>Kapasitas</dt><dd>${f[2]}</dd><dt>Dimensi (P × L × T)</dt><dd>${f[3]}</dd><dt>Opsi sewa</dt><dd>Harian, bulanan, tahunan, jangka tertentu</dd></dl>
  <a href="#rfq" class="btn mt-5 w-full text-center" id="pick">Minta penawaran unit ini</a>`;
}
$('#truck').innerHTML=fleet.map(f=>`<option>${f[0]}</option>`).join('')+'<option>Belum tahu</option>';
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;if(cat!=='Semua'&&fleet[sel][1]!==cat)sel=fleet.findIndex(f=>f[1]===cat);render();window.ScrollTrigger?.refresh()};
$('#fleet').onclick=e=>{const b=e.target.closest('button');if(b){sel=+b.dataset.i;render();if(innerWidth<1024)$('#detail').scrollIntoView({behavior:'smooth',block:'start'})}};
$('#detail').onclick=e=>{if(e.target.id==='pick')$('#truck').value=fleet[sel][0]};
render();
$('#form').onsubmit=e=>{e.preventDefault();
  const text='Halo PT Mitra Sembada Express, saya ingin minta penawaran.\n'+[...new FormData(e.target)].map(([k,v])=>`${k}: ${v||'-'}`).join('\n');
  window.open('https://wa.me/6281382649955?text='+encodeURIComponent(text),'_blank','noopener')};
const menu=$('#menu'),burger=$('#burger');
const toggle=o=>{menu.classList.toggle('hidden',!o);menu.classList.toggle('flex',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(menu.classList.contains('hidden'));
menu.onclick=e=>{if(e.target.closest('a'))toggle(false)};

const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis;
if(!calm&&window.Lenis&&window.gsap){
  lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{if(lenis){e.preventDefault();lenis.scrollTo(a.getAttribute('href'),{offset:-80})}}));
if(!calm&&window.gsap){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero-copy>*',{y:30,opacity:0,stagger:.12,duration:.8});
  gsap.from('.hero-truck',{x:120,opacity:0,duration:1.1});
  gsap.to('.parallax',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.parallax',start:'top top',end:'bottom top',scrub:true}});
  gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 85%'}}));
  gsap.utils.toArray('.cards').forEach(el=>gsap.from(el.children,{y:40,opacity:0,stagger:.12,scrollTrigger:{trigger:el,start:'top 85%'}}));
}

$('input[type=date]').min=new Date().toLocaleDateString('en-CA');
addEventListener('load',()=>window.ScrollTrigger?.refresh());
