/* Escenas 02–07: pins por scroll (un solo rAF), terminales, costura chip→marco, tira Niri, flujo EM y LEDs. */
import {term} from './term.js';
const A=s=>[...document.querySelectorAll(s)],$=s=>document.querySelector(s),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export function init(S,fx){
  A('.pill').forEach(p=>p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();p.style.setProperty('--px',e.clientX-r.left+'px');p.style.setProperty('--py',e.clientY-r.top+'px')}));
  if(fx==='off')return;
  const full=fx==='full',io=(els,f,o)=>{const i=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){f(x.target);i.unobserve(x.target)}}),o);els.forEach(e=>i.observe(e))};
  A('.scan').forEach(t=>io([t.closest('.scene')],()=>t.classList.add('in'),{rootMargin:'0px 0px -18% 0px'}));
  io(A('.leds'),u=>[...u.children].forEach((li,i)=>setTimeout(()=>li.classList.add('on'),i*90)),{threshold:.6});
  io(A('.say'),e=>e.classList.add('in'),{threshold:.4});
  /* terminal: solo avanza (lo leído no se des-escribe) */
  const mk=T=>{const L=[...T.querySelectorAll('.l')],P=T.querySelector('pre');let n=0;return{len:L.length,show(k){while(n<k&&n<L.length)L[n++].classList.add('on');P.scrollTop=1e5}}};
  const rep=(T,ms)=>{const r=mk(T);io([T],()=>{let i=0;const t=setInterval(()=>{r.show(++i);if(i>=r.len)clearInterval(t)},ms)},{threshold:.35})};
  /* registro de pins: p suavizado (τ=90 ms), saltos sin lerp */
  const pins=[];let raf=0,last=0;
  const reg=(el,f,m,k)=>{const o={el,f,m,k,p:-1,top:0,r:1};pins.push(o);return o};
  const meas=()=>pins.forEach(o=>{o.top=o.el.getBoundingClientRect().top+scrollY;o.r=Math.max(1,o.el.offsetHeight-innerHeight);o.m&&o.m()});
  const tick=now=>{raf=0;const dt=Math.min(100,now-last||16);last=now;let more=0;
    pins.forEach(o=>{if(!o.f||scrollY+innerHeight<o.top-50||scrollY>o.top+o.el.offsetHeight+50)return;
      const t=o.k?o.k(o):cl((scrollY-o.top)/o.r);let p=o.p<0||Math.abs(t-o.p)>.35?t:o.p+(t-o.p)*(1-Math.exp(-dt/90));
      if(Math.abs(t-p)<5e-4)p=t;else more=1;if(p!==o.p){o.p=p;o.f(p)}});
    if(full)seam();if(more)req()};
  const req=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',()=>{meas();req()});
  new ResizeObserver(()=>{meas();req()}).observe(document.body);
  document.fonts&&document.fonts.ready.then(()=>{meas();req()});
  /* 02 Antena: diagnóstico atado al scroll (full) o replay por IO */
  const AT=$('[data-term]'),fr=$('#antena .frame');
  if(full){const r=mk(AT);reg($('#antena'),p=>r.show(Math.ceil(cl(p/.85)*r.len)))}else{rep(AT,110);io([fr],e=>e.classList.add('hit'),{threshold:.4})}
  /* costura 01→02: chip → marco (rect fijo 1px ámbar; atributos SVG) */
  const ini={top:0,r:1,el:$('#init')},ns='http://www.w3.org/2000/svg',chip=$('.c-antena .chip');let R;
  if(full){pins.push(ini);const v=document.createElementNS(ns,'svg');v.setAttribute('class','seam');v.setAttribute('aria-hidden','true');R=document.createElementNS(ns,'rect');v.appendChild(R);document.body.appendChild(v)}
  function seam(){const u=cl((scrollY-ini.top-ini.r*.85)/(ini.r*.15+innerHeight*.6));
    fr.classList.toggle('hit',u>=1);
    if(u<=0||u>=1){R.style.opacity=0;return}
    const a=chip.getBoundingClientRect(),b=fr.getBoundingClientRect(),e=u*u*(3-2*u),m=(x,y)=>x+(y-x)*e;
    R.setAttribute('x',m(a.left,b.left));R.setAttribute('y',m(a.top,b.top));R.setAttribute('width',m(a.width,b.width));R.setAttribute('height',m(a.height,b.height));R.style.opacity=1}
  /* 03 consola */
  term(fx,reg,mk,rep);
  /* 04 escritorio: scroll vertical → translateX de la tira */
  const D=$('#escritorio'),N=$('.niri'),SP=$('.strip'),cols=A('.col'),dots=A('.ws i'),dot=k=>dots.forEach((d,i)=>d.classList.toggle('on',i===k));
  if(full){N.removeAttribute('tabindex');let cur=-1;
    const o=reg(D,p=>{const x=Math.max(0,SP.scrollWidth-N.clientWidth),k=Math.round(p*(cols.length-1));
      SP.style.transform='translate3d('+(-p*x).toFixed(1)+'px,0,0)';
      if(k!==cur){cur=k;cols.forEach((c,i)=>c.classList.toggle('foc',i===k));dot(k)}});
    D.addEventListener('focusin',e=>{const i=cols.indexOf(e.target.closest('.col'));if(i>=0)scrollTo({top:o.top+o.r*i/(cols.length-1),behavior:'instant'})})}
  else N.addEventListener('scroll',()=>dot(Math.round(N.scrollLeft/Math.max(1,N.scrollWidth-N.clientWidth)*(cols.length-1))),{passive:true});
  /* 05 flujo: el paquete recorre el SVG (visibilidad; lite: una vez por IO) */
  const ep=$('#ep'),pk=$('.pk'),nd=A('.nd');
  if(ep){const L=ep.getTotalLength();ep.style.strokeDasharray=L;
    const f=p=>{ep.style.strokeDashoffset=L*(1-p);const q=ep.getPointAtLength(L*p);pk.setAttribute('transform','translate('+q.x+' '+q.y+')');nd.forEach((n,i)=>n.classList.toggle('on',p>=i/2-1e-3));pk.style.opacity=p>0?1:0};
    f(0);
    if(full)reg($('#flujo'),f,null,o=>cl((scrollY+innerHeight*.75-o.top)/(innerHeight*.9)));
    else io([ep],()=>{const t0=performance.now(),s=n=>{const p=cl((n-t0)/1600);f(p*p*(3-2*p));if(p<1)requestAnimationFrame(s)};requestAnimationFrame(s)},{threshold:.5})}
  meas();req();
}
