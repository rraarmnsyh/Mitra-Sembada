(()=>{
const slides=[
['Penyedia Layanan <em>Angkutan Logistik</em> yang Fleksibel','Kami menyediakan penyewaan truk dan pengiriman yang disesuaikan dengan kebutuhan bisnis Anda, efisien dan dapat diandalkan.'],
['<em>Pengiriman Barang</em> Dalam Kota hingga Antar Pulau','Barang Anda kami jaga hingga tujuan, sesuai jadwal yang disepakati.'],
['<em>Dedicated Trucking</em> untuk Muatan Rutin Anda','Armada khusus untuk volume besar, tanpa dicampur muatan lain.']];
const hx=document.querySelector('.hx'),title=document.getElementById('hx-title'),text=document.getElementById('hx-text'),dots=[...hx.querySelectorAll('.hx-dots button')],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let n=0,timer;
const play=()=>{clearTimeout(timer);if(!calm)timer=setTimeout(()=>show(n+1),5000)};
function show(i){n=i%3;title.innerHTML=slides[n][0];text.textContent=slides[n][1];
  for(const el of [title,text]){el.classList.remove('tx');void el.offsetWidth;el.classList.add('tx')}
  dots.forEach((d,k)=>{d.removeAttribute('aria-current');void d.offsetWidth;if(k===n)d.setAttribute('aria-current','true')});play()}
dots.forEach((d,k)=>d.onclick=()=>show(k));
hx.onmousemove=e=>{if(calm)return;hx.style.setProperty('--mx',(e.clientX/innerWidth-.5)*14+'px');hx.style.setProperty('--my',(e.clientY/innerHeight-.5)*6+'px')};
play();
})();
(()=>{const f=()=>document.querySelector('.wa')?.classList.toggle('off',innerWidth<1024&&scrollY<300);
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);addEventListener('load',f)})();
