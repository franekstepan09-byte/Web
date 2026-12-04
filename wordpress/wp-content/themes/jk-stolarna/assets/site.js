const menu=document.querySelector('.menu');
const nav=document.getElementById('hlavni-menu');
if(menu&&nav){
  function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Zavřít nabídku':'Otevřít nabídku';}
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')==='false'));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
}
const gallery=document.querySelector('.gallery');
if(gallery){
  const filters=[...gallery.querySelectorAll('[data-filter]')];
  const projects=gallery.querySelectorAll('[data-category]');
  filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(filter=>filter.setAttribute('aria-pressed',String(filter===button)));projects.forEach(project=>{project.hidden=button.dataset.filter!=='all'&&project.dataset.category!==button.dataset.filter;});}));
  const dialog=gallery.querySelector('dialog');
  if(dialog){const modalImage=dialog.querySelector('img');const caption=dialog.querySelector('figcaption');const counter=dialog.querySelector('[aria-live]');const previous=dialog.querySelector('[data-prev]');const next=dialog.querySelector('[data-next]');let activeImages=[];let activeIndex=0;let trigger=null;function show(index){activeIndex=(index+activeImages.length)%activeImages.length;const source=activeImages[activeIndex];modalImage.src=source.currentSrc||source.src;modalImage.alt=source.alt;caption.textContent=source.alt;counter.textContent=(activeIndex+1)+' z '+activeImages.length;previous.hidden=activeImages.length<2;next.hidden=activeImages.length<2;}gallery.querySelectorAll('.project-photos img').forEach(source=>{source.tabIndex=0;source.setAttribute('role','button');source.setAttribute('aria-label','Zvětšit: '+(source.alt||'fotografie realizace'));source.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const project=source.closest('.project');activeImages=[...project.querySelectorAll('.project-photos img')];activeIndex=activeImages.indexOf(source);trigger=source;show(activeIndex);dialog.showModal();});source.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();source.click();}});});dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());previous.addEventListener('click',()=>show(activeIndex-1));next.addEventListener('click',()=>show(activeIndex+1));dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();show(activeIndex-1);}if(event.key==='ArrowRight'){event.preventDefault();show(activeIndex+1);}});}
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
if(!reducedMotion.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);entry.target.classList.add('rise-in');}}),{threshold:.14});document.querySelectorAll('.section>h2,.cards article,.steps li,.project-copy,.faq>div').forEach(element=>{if(element.getBoundingClientRect().top>innerHeight+20)observer.observe(element);});}
