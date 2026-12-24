const $=i=>document.getElementById(i),v=$('bg'),b=$('pp'),still=matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData,tall=matchMedia('(max-width:820px),(max-aspect-ratio:1/1)')
let off=still
const src=()=>{const f=tall.matches?v.dataset.tall:v.dataset.wide;v.poster=f+'.jpg';if(!still||v.src)v.src=f+'.mp4';if(!off)v.play().catch(()=>ui(off=true))}
const ui=o=>{b.classList.toggle('off',o);b.setAttribute('aria-label',o?b.dataset.b:b.dataset.a)}
b.hidden=false;ui(off);src();tall.addEventListener('change',src)
b.onclick=()=>{off=!off;ui(off);if(off)v.pause();else{if(!v.src)v.src=(tall.matches?v.dataset.tall:v.dataset.wide)+'.mp4';v.play()}document.querySelectorAll('.loop').forEach(x=>off?x.pause():x.dataset.on&&x.play().catch(()=>{}))}
const io=new IntersectionObserver(es=>es.forEach(({target:x,isIntersecting:y})=>{x.dataset.on=y?1:'';y&&!off?x.play().catch(()=>{}):x.pause()}),{threshold:.15})
io.observe(v);document.querySelectorAll('.loop').forEach(x=>{x.preload=still?'none':'metadata';io.observe(x)})
const pay=document.querySelector('.pay'),n=[...pay.querySelectorAll('.bar b')]
pay.addEventListener('change',e=>{const p=+e.target.value;[0,p*.4,p*.6].forEach((x,i)=>n[i].textContent=pay.dataset.f.replace('{}',x))})
const c=$('now'),tick=()=>{c.textContent=c.dataset.t.replace('{}',new Date().toLocaleTimeString(document.documentElement.lang=='fr'?'fr-FR':'en-US',{timeZone:'Africa/Tunis',hour:document.documentElement.lang=='fr'?'2-digit':'numeric',minute:'2-digit'}));c.hidden=false};tick();setInterval(tick,2e4)
$('cp').onclick=async e=>{const t=e.target,o=t.textContent;try{await navigator.clipboard.writeText(t.dataset.m);t.textContent=t.dataset.d;setTimeout(()=>t.textContent=o,2200)}catch{getSelection().selectAllChildren(document.querySelector('.mail'))}}
