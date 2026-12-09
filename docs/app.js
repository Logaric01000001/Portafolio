try{var d=document.documentElement,n=navigator,c=n.connection;
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&window.IntersectionObserver){
d.dataset.fx=innerWidth>=1024&&!(c&&c.saveData)&&(n.hardwareConcurrency||8)>4?"full":"lite";
var w=function(s,o,f){var i=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)f(x.target,i)})},o);document.querySelectorAll(s).forEach(function(t){i.observe(t)})},
op=function(t,i){t.classList.add("is-open");i.unobserve(t)};
w(".name",{threshold:.6},op);
w("[data-draw]",{rootMargin:"0px 0px -30% 0px"},op);
var l=document.querySelectorAll(".log a");
w("[data-s]",{rootMargin:"-45% 0px -50% 0px"},function(t){l.forEach(function(a){a.removeAttribute("aria-current");if(a.hash==="#"+t.id)a.setAttribute("aria-current","true")})})}}catch(e){document.documentElement.removeAttribute("data-fx")}
