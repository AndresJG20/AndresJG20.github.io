const root=document.documentElement,theme=document.getElementById('theme'),menu=document.getElementById('menu'),nav=document.getElementById('nav');
function applyTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',value==='dark'?'Activar tema claro':'Activar tema oscuro');}
try{applyTheme(localStorage.getItem('aj-theme')==='light'?'light':'dark');}catch{applyTheme('dark');}
theme.addEventListener('click',()=>{const value=root.dataset.theme==='dark'?'light':'dark';applyTheme(value);try{localStorage.setItem('aj-theme',value);}catch{}});
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}},{rootMargin:'-20% 0px -55% 0px'});links.forEach(a=>{const section=document.querySelector(a.hash);if(section)observer.observe(section);});}

const evidenceDialog=document.getElementById('evidence-dialog'),evidenceImage=document.getElementById('evidence-image');
document.querySelectorAll('.evidence-open').forEach(button=>button.addEventListener('click',()=>{evidenceImage.src=button.dataset.image;evidenceImage.alt=button.dataset.title;document.getElementById('evidence-title').textContent=button.dataset.title;evidenceDialog.showModal();}));
document.getElementById('close-evidence').addEventListener('click',()=>evidenceDialog.close());
