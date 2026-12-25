const t=document.getElementById('menuToggle'),n=document.getElementById('mainNav');
t.onclick=()=>t.setAttribute('aria-expanded',String(n.classList.toggle('open')));
n.querySelectorAll('a').forEach(a=>a.onclick=()=>{n.classList.remove('open');t.setAttribute('aria-expanded','false')});
document.getElementById('year').textContent=new Date().getFullYear();