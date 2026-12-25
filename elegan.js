document.querySelectorAll('.rb,.rt').forEach(el=>el.addEventListener('click',()=>{const i=el.dataset.i;
  document.querySelectorAll('.rt').forEach(r=>r.classList.toggle('on',r.dataset.i===i));
  document.querySelectorAll('.rb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i===i))}));
document.querySelector('.gf').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('#gallery figure').forEach(f=>f.hidden=!!b.dataset.f&&f.dataset.c!==b.dataset.f);
  window.ScrollTrigger?.refresh()};
