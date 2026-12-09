try{var d=document.documentElement,n=navigator,c=n.connection,Q=function(s){return document.querySelectorAll(s)},
R=matchMedia("(prefers-reduced-motion:reduce)").matches,
F=!R&&innerWidth>=1024&&!(c&&c.saveData)&&(n.hardwareConcurrency||8)>4;
addEventListener("pagereveal",function(e){e.viewTransition&&d.classList.add("vt")});
if(window.IntersectionObserver){
if(!R)d.dataset.fx=F?"full":"lite";
var w=function(s,o,f){var i=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)f(x.target,i)})},o);Q(s).forEach(function(t){i.observe(t)})},
op=function(t,i){t.classList.add("is-open");i.unobserve(t)},
l=Q(".log a"),g=Q(".log")[0];
if(!R){w(".name",{threshold:.6},op);w("[data-draw]",{rootMargin:"0px 0px -30% 0px"},op)}
w("[data-s]",{rootMargin:"-45% 0px -50% 0px"},function(t){l.forEach(function(a,i){if(a.hash==="#"+t.id){a.setAttribute("aria-current","true");g.style.setProperty("--i",i)}else a.removeAttribute("aria-current")})});
}}catch(e){document.documentElement.removeAttribute("data-fx")}
