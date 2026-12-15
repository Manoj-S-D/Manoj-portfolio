const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".nav");
if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    menuButton.querySelector("span").textContent=open?"×":"↘";
  });
  navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label","Open navigation");
    menuButton.querySelector("span").textContent="↘";
  }));
}
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems=document.querySelectorAll(".section-kicker,.work-heading,.project,.manifesto-copy,.service-row,.deliverable-band,.confidence-content,.contact h2,.contact-bottom");
if("IntersectionObserver"in window&&!reduceMotion){
  revealItems.forEach(item=>item.classList.add("reveal"));
  const observer=new IntersectionObserver((entries,watcher)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");watcher.unobserve(entry.target)}
    });
  },{threshold:.12,rootMargin:"0px 0px -30px 0px"});
  revealItems.forEach((item,index)=>{
    if(item.matches(".project,.service-row"))item.style.transitionDelay=`${(index%3)*80}ms`;
    observer.observe(item);
  });
}else revealItems.forEach(item=>item.classList.add("is-visible"));