(()=>{
const PHONE=""; // e.g. "0400 000 000". Leave empty until supplied; call buttons stay hidden.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;

if(PHONE){
 $$('[data-call]').forEach(a=>{a.href='tel:'+PHONE.replace(/\s/g,'');a.hidden=false;if(a.hasAttribute('data-num'))a.textContent=PHONE});
 $$('[data-phone-note]').forEach(e=>e.hidden=true);
}

const btn=$('.menu'),set=o=>{btn.setAttribute('aria-expanded',o);document.body.classList.toggle('open',o)};
btn.addEventListener('click',()=>set(btn.getAttribute('aria-expanded')!=='true'));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>set(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
matchMedia('(min-width:880px)').addEventListener('change',()=>set(false));

const day=new Intl.DateTimeFormat('en-AU',{weekday:'long',timeZone:'Australia/Hobart'}).format(new Date());
const row=$(`[data-day="${day}"]`);
if(row){row.classList.add('today');const t=$('[data-today]');if(t)t.textContent='Today: '+$('td',row).textContent+'.'}
$('#yr').textContent=new Date().getFullYear();

$$('[data-stagger]').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--d',Math.min(i,6)*80+'ms')}));
$$('.g').forEach((g,i)=>g.style.setProperty('--d',(i%3)*100+'ms'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.rv,.rvi').forEach(el=>io.observe(el));

if(!rm){
 const ps=$$('[data-par]');let q=false;
 const f=()=>{q=false;ps.forEach(p=>{const r=p.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  p.style.transform=`translate3d(0,${((r.top+r.height/2-innerHeight/2)*-.05).toFixed(1)}px,0) scale(1.1)`})};
 addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(f)}},{passive:true});f();
}
})();
