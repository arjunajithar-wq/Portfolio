document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.nav-toggle');
  const nav=document.querySelector('.site-nav');
  toggle.addEventListener('click',()=>nav.classList.toggle('open'));

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth'});
        nav.classList.remove('open');
      }
    })
  });

  // Highlight active nav link on scroll
  const sections=document.querySelectorAll('main section[id]');
  const links=document.querySelectorAll('.site-nav a');
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        links.forEach(l=>l.classList.toggle('active', l.getAttribute('href')===('#'+entry.target.id)));
      }
    })
  },{threshold:0.5});
  sections.forEach(s=>obs.observe(s));
});
