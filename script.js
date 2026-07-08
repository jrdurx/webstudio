// Añade reveal individual a tarjetas, textos y elementos clave para que aparezcan con blur al hacer scroll.
document.querySelectorAll(".glass-card, .section-heading, .split-title, .split-text, .cta, .hero-copy, .success-carousel").forEach((el) => {
  if (!el.classList.contains("reveal")) el.classList.add("reveal");
});



const whatsappUrl="https://wa.me/34681935200";
document.querySelectorAll(".js-whatsapp").forEach(link=>{link.href=whatsappUrl;link.target="_blank";link.rel="noopener";});
const header=document.querySelector("[data-header]");
const updateHeader=()=>{if(header)header.classList.toggle("scrolled",window.scrollY>24);};
updateHeader();window.addEventListener("scroll",updateHeader,{passive:true});
const menuToggle=document.querySelector(".menu-toggle");
menuToggle?.addEventListener("click",()=>{const open=document.body.classList.toggle("menu-open");menuToggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".nav a").forEach(link=>{link.addEventListener("click",()=>{document.body.classList.remove("menu-open");menuToggle?.setAttribute("aria-expanded","false");});});
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}});},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
document.querySelectorAll("[data-carousel]").forEach(carousel=>{const slides=[...carousel.querySelectorAll(".success-slide")];const dots=[...carousel.querySelectorAll(".success-dots button")];const prev=carousel.querySelector(".success-prev");const next=carousel.querySelector(".success-next");let index=0;let timer;const render=i=>{index=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle("is-active",n===index));dots.forEach((d,n)=>d.classList.toggle("is-active",n===index));};const play=()=>{clearInterval(timer);timer=setInterval(()=>render(index+1),6500);};prev?.addEventListener("click",()=>{render(index-1);play();});next?.addEventListener("click",()=>{render(index+1);play();});dots.forEach((dot,i)=>dot.addEventListener("click",()=>{render(i);play();}));carousel.addEventListener("mouseenter",()=>clearInterval(timer));carousel.addEventListener("mouseleave",play);render(0);play();});
