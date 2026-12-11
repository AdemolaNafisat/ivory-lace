const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  }));
}

document.querySelectorAll('#year,.year').forEach(el=>el.textContent=new Date().getFullYear());

// Made for Queens: one portrait at a time, with gentle cross-fades.
document.querySelectorAll('[data-carousel]').forEach(carousel=>{
  const slides=[...carousel.querySelectorAll('.queens-slide')];
  const previous=carousel.querySelector('.carousel-prev');
  const next=carousel.querySelector('.carousel-next');
  if(!slides.length)return;
  let current=Math.max(0,slides.findIndex(slide=>slide.classList.contains('is-active')));
  let timer;
  const show=index=>{
    slides[current].classList.remove('is-active');
    current=(index+slides.length)%slides.length;
    slides[current].classList.add('is-active');
  };
  const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(current+1),5200)};
  previous?.addEventListener('click',()=>{show(current-1);restart()});
  next?.addEventListener('click',()=>{show(current+1);restart()});
  carousel.addEventListener('mouseenter',()=>clearInterval(timer));
  carousel.addEventListener('mouseleave',restart);
  restart();
});

// Reveal collection photographs as they enter the viewport.
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
  }),{threshold:.12});
  revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add('is-visible'));

const form=document.getElementById('contactForm');
if(form){form.addEventListener('submit',e=>{
  e.preventDefault();
  const status=form.querySelector('.form-status');
  status.textContent='Thank you. Your enquiry has been prepared in this preview. Email delivery still needs to be connected before launch.';
  status.classList.add('success');
  form.reset();
});}


// Mobile collection page: show one bridal photograph at a time with a soft fade.
document.querySelectorAll('[data-gallery-carousel]').forEach(carousel=>{
  const slides=[...carousel.querySelectorAll('.gallery-grid figure')];
  const previous=carousel.querySelector('.carousel-prev');
  const next=carousel.querySelector('.carousel-next');
  if(!slides.length)return;
  let current=Math.max(0,slides.findIndex(slide=>slide.classList.contains('is-active')));
  let timer;
  const mobile=window.matchMedia('(max-width: 700px)');
  const show=index=>{
    slides[current].classList.remove('is-active');
    current=(index+slides.length)%slides.length;
    slides[current].classList.add('is-active');
  };
  const stop=()=>clearInterval(timer);
  const start=()=>{
    stop();
    if(mobile.matches)timer=setInterval(()=>show(current+1),5200);
  };
  previous?.addEventListener('click',()=>{show(current-1);start()});
  next?.addEventListener('click',()=>{show(current+1);start()});
  carousel.addEventListener('mouseenter',stop);
  carousel.addEventListener('mouseleave',start);
  mobile.addEventListener?.('change',start);
  start();
});


// Page entrance motion: reveal the content sections gently as they enter view.
const motionSections=[...document.querySelectorAll('main > section:not(.hero-original)')];
motionSections.forEach(section=>section.classList.add('motion-reveal'));
if('IntersectionObserver' in window){
  const motionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');motionObserver.unobserve(entry.target)}
  }),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
  motionSections.forEach(section=>motionObserver.observe(section));
}else motionSections.forEach(section=>section.classList.add('is-visible'));
