document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const href=a.getAttribute('href');if(!href||href==="#")return;const t=document.querySelector(href);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}}));

const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

const form=document.getElementById('instantForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('formName').value.trim();const phone=document.getElementById('formPhone').value.trim();const service=document.getElementById('formService').value;const message=document.getElementById('formMessage').value.trim();const text=`Hello Farzana, I found your portfolio website.%0A%0AName: ${encodeURIComponent(name)}%0APhone/WhatsApp: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0AMessage: ${encodeURIComponent(message)}`;window.open(`https://wa.me/8801863995380?text=${text}`,'_blank');});}

const lightbox=document.getElementById('lightbox');
if(lightbox){const img=lightbox.querySelector('img');document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>{img.src=card.dataset.image;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));const close=()=>{lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');img.src='';document.body.style.overflow=''};lightbox.querySelector('.lightbox-close').addEventListener('click',close);lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}


// Keep the active navbar item visible while scrolling the one-page sections.
const sectionLinks=[...document.querySelectorAll('.links a[data-section]')];
if(sectionLinks.length){
  const sections=sectionLinks.map(link=>document.getElementById(link.dataset.section)).filter(Boolean);
  const setActive=id=>{
    sectionLinks.forEach(link=>link.classList.toggle('active',link.dataset.section===id));
  };
  const updateActive=()=>{
    const marker=window.scrollY+150;
    let current='';
    sections.forEach(section=>{if(marker>=section.offsetTop)current=section.id;});
    if(current)setActive(current);
    else sectionLinks.forEach(link=>link.classList.remove('active'));
  };
  window.addEventListener('scroll',updateActive,{passive:true});
  window.addEventListener('load',updateActive);
  sectionLinks.forEach(link=>link.addEventListener('click',()=>setActive(link.dataset.section)));
}
