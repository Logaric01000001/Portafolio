/* Escena 03: pestañas tty1/tty2 atadas al scroll y costura terminal → columna de la escena 04. */
const A=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export function term(fx,reg,mk,rep){
  const W=A('#consola .term');
  if(fx!=='full'){W.forEach(T=>rep(T,220));return}
  const D=document.getElementById('escritorio'),C=document.getElementById('consola'),cs=C.querySelector('.cs'),ses=A('#consola .ses'),tabs=A('#consola [role=tab]'),sh=W.map(mk);
  let cur=-1,tg={dx:0,dy:0,s:1};
  ses.forEach((s,i)=>{s.setAttribute('role','tabpanel');s.setAttribute('aria-labelledby','tab'+(i+1))});
  const meas=()=>{
    const c=document.querySelector('#escritorio .col'),n=document.querySelector('#escritorio .niri'),d=document.querySelector('#escritorio .ds'),w=W[1];
    if(!c||!w.offsetWidth)return;
    const r=c.getBoundingClientRect(),dr=d.getBoundingClientRect(),nr=n.getBoundingClientRect(),pl=parseFloat(getComputedStyle(n.lastElementChild).paddingLeft)||0;
    tg={dx:nr.left+pl-w.offsetLeft,dy:r.top-dr.top-w.offsetTop,s:Math.max(.3,Math.min(1,c.offsetWidth/w.offsetWidth))};
    cs.style.setProperty('--dx',tg.dx+'px');cs.style.setProperty('--dy',tg.dy+'px');cs.style.setProperty('--ss',tg.s);
  };
  const o=reg(C,p=>{
    const a=p<.5?0:1;
    if(a!==cur){cur=a;ses.forEach((s,i)=>s.classList.toggle('act',i===a));tabs.forEach((b,i)=>{b.setAttribute('aria-selected',i===a);b.tabIndex=i===a?0:-1})}
    sh[0].show(Math.ceil(cl(p/.4)*sh[0].len));
    if(p>=.5)sh[1].show(Math.ceil(cl((p-.5)/.32)*sh[1].len));
    const q=Math.round(cl((p-.88)/.12)*1e3)/1e3;cs.style.setProperty('--q',q);D.style.setProperty('--q',q);
  },meas);
  /* teclado y clic: la pestaña mueve el scroll (nunca estado oculto) */
  const go=i=>scrollTo({top:o.top+o.r*(i?.84:.4),behavior:'instant'});
  tabs.forEach((b,i)=>{b.onclick=()=>go(i);b.onkeydown=e=>{const j=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(j){const k=(i+j+2)%2;tabs[k].focus();go(k);e.preventDefault()}}});
}
