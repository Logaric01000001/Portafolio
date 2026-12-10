/* Núcleo: nivel, progreso del escenario, puntero, índice de nav y un único rAF. */
import {init as scenes} from './scenes.js';
const d=document.documentElement,fx=d.dataset.fx||'off',pin=fx!=='off';
const $=(s)=>document.querySelector(s);
export const S={fx,p:0,px:innerWidth/2,py:innerHeight/2,pt:0,touch:false,vis:false,live:false};
const subs=new Set();
export const sub=f=>subs.add(f),unsub=f=>subs.delete(f);
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=x=>x*x*(3-2*x);
const init=$('#init'),links=[...document.querySelectorAll('.ix a')],cur=n=>{
  links.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
let top=0,range=1,raf=0,last=0,o=-1,c=-1,ixn=-1,mvq=0;
const measure=()=>{top=init.getBoundingClientRect().top+scrollY;range=Math.max(1,init.offsetHeight-innerHeight)};
const setIx=n=>{if(n!==ixn){ixn=n;cur(n)}};
function loop(now){
  raf=0;const dt=Math.min(100,now-last||16);last=now;
  if(pin){
    const t=clamp((scrollY-top)/range);
    if(Math.abs(t-S.p)>.35)S.p=t;else{S.p+=(t-S.p)*(1-Math.exp(-dt/90));if(Math.abs(t-S.p)<5e-4)S.p=t}
    const no=Math.round(sm(clamp((S.p-.12)/.43))*1e3)/1e3,nc=Math.round(clamp((S.p-.55)/.3)*1e3)/1e3;
    if(no!==o){o=no;init.style.setProperty('--o',o)}
    if(nc!==c){c=nc;init.style.setProperty('--c',c)}
    if(scrollY<=top+range+innerHeight*.45)setIx(S.p>.55?1:0);
    subs.forEach(f=>f(now,dt));
    if((S.vis&&S.live)||Math.abs(clamp((scrollY-top)/range)-S.p)>5e-4)req();
  }
}
const req=()=>{if(!raf)raf=requestAnimationFrame(loop)};
export function wake(){req()}
function mv(){if(mvq)return;mvq=requestAnimationFrame(()=>{mvq=0;d.style.setProperty('--mx',S.px+'px');d.style.setProperty('--my',S.py+'px')})}
const fine=fx==='full';
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;S.px=e.clientX;S.py=e.clientY;S.pt=performance.now();S.touch=false;if(fine)mv()},{passive:true});
const tch=e=>{const t=e.touches[0];if(t){S.px=t.clientX;S.py=t.clientY;S.pt=performance.now();S.touch=true}};
addEventListener('touchstart',tch,{passive:true});addEventListener('touchmove',tch,{passive:true});
if(fx!=='off')d.classList.add('rv');
if(pin){
  measure();addEventListener('scroll',req,{passive:true});
  let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w||fx==='full'){w=innerWidth;measure();req()}});
  new ResizeObserver(()=>{measure();req()}).observe(init);
  document.fonts&&document.fonts.ready.then(()=>{measure();req()});
  new IntersectionObserver(e=>{S.vis=e[0].isIntersecting;req()},{rootMargin:'100px'}).observe(init);
  init.addEventListener('focusin',e=>{
    const inP=e.target.closest('.placa');
    if(inP&&S.p<.6)scrollTo({top:top+range*.9,behavior:'instant'});
    else if(!inP&&S.p>.3)scrollTo({top:top,behavior:'instant'});
  });
  req();
}
/* índice vivo por IO (en off también marca la placa) */
const IDS=['antena','consola','escritorio','flujo','rayo','nota','contacto'],map={init:0,placa:1};IDS.forEach((k,i)=>map[k]=i+2);
if(!pin)new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)setIx(0)}),{rootMargin:'-45% 0px -50% 0px'}).observe(document.querySelector('.copy'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)setIx(map[x.target.id])}),{rootMargin:'-45% 0px -50% 0px'});
IDS.forEach(i=>io.observe(document.getElementById(i)));
if(!pin){const pl=$('.placa');new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)setIx(1)}),{rootMargin:'-45% 0px -50% 0px'}).observe(pl)}
scenes(S,fx);
/* WebGL: tras load + idle, solo full/lite */
if(pin){const run=()=>import('./lid.js').then(m=>m.start()).catch(()=>d.classList.add('lid-poster'));
  const go=()=>'requestIdleCallback'in window?requestIdleCallback(run,{timeout:1500}):setTimeout(run,1500);
  document.readyState==='complete'?go():addEventListener('load',go)}
