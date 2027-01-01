const opening = document.getElementById('opening');
function enterSite(){opening.classList.add('done');try{sessionStorage.setItem('kaveIntroSeen','1')}catch(error){}}
try{if(sessionStorage.getItem('kaveIntroSeen')==='1')opening.classList.add('done')}catch(error){}
document.getElementById('enter').addEventListener('click',enterSite);
document.getElementById('skip').addEventListener('click',enterSite);
document.getElementById('year').textContent = new Date().getFullYear();
const menuButton=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuButton.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));}else{document.querySelectorAll('.reveal').forEach(element=>element.classList.add('visible'));}
