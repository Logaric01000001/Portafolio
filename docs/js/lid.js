/* La tapa y la lámpara (hilo principal): estado, lámpara, medidas y gobernador. El dibujo vive en lid-worker.js. */
import {S,sub,unsub,wake} from './core.js';
const hex=v=>{v=getComputedStyle(document.querySelector('.stage')).getPropertyValue(v).trim();return [1,3,5].map(i=>parseInt(v.substr(i,2),16)/255)};
export function start(){
  const d=document.documentElement,cv=document.getElementById('lid'),st=cv.parentNode,sp=document.querySelector('.sp'),
  chips=[...document.querySelectorAll('.placa li')],lite=S.fx==='lite';
  let w=null,fr=null,ready=0,busy=0,k=1,W=1,H=1,scale=lite?.5:1,fresh=true,lx=0,ly=0,lr=0,n=0,cost=0;const buf=[],cs=[];
  const bail=()=>{fr&&unsub(fr);S.live=false;w&&w.terminate();w=null;d.classList.remove('lid-on');d.classList.add('lid-poster')};
  if(!cv.transferControlToOffscreen||!window.Worker)return bail();
  try{w=new Worker(new URL('./lid-worker.js',import.meta.url))}catch(e){return bail()}
  const off=cv.transferControlToOffscreen();
  w.postMessage({t:'init',cv:off,kc:hex('--case'),kb:hex('--board'),kt:hex('--trace'),kl:hex('--lamp')},[off]);
  w.onerror=bail;
  w.onmessage=e=>{const m=e.data;
    if(m.t==='fail')return bail();
    busy=0;if(!ready){ready=1;d.classList.add('lid-on')}
    cs.push(m.ms);if(cs.length>=60){cs.sort((a,b)=>a-b);cost=cs[30];cs.length=0}};
  const meas=()=>{
    if(!w)return;const sr=st.getBoundingClientRect(),cb=new Float32Array(24);W=st.clientWidth;H=st.clientHeight;
    k=(lite?1:Math.min(devicePixelRatio||1,1.5))*scale;
    const b=sp.getBoundingClientRect();
    chips.forEach((li,i)=>{const r=li.getBoundingClientRect();cb.set([r.left-sr.left,r.top-sr.top,r.width,r.height],i*4)});
    w.postMessage({t:'size',w:Math.max(1,Math.round(W*k)),h:Math.max(1,Math.round(H*k)),k,seam:b.top-sr.top+b.height*.58,chips:cb});fresh=true;wake()};
  const gov=dt=>{buf.push(dt);if(buf.length<60)return;buf.sort((a,b)=>a-b);const bud=lite?33.3:16.7,x=Math.max(buf[30]/bud,cost/(bud*.6));buf.length=0;
    if(x>1.7)bail();else if(x>1.32&&scale>.5){scale=.5;meas()}};
  function frame(now){
    if(!S.vis||document.hidden||busy)return;
    if(lite&&now-lr<30)return;
    const step=lr?now-lr:16;lr=now;
    if(n++>5&&step<500)gov(step);if(!w)return;
    const auto=!S.pt||(S.touch&&now-S.pt>2500),tm=now/14000*6.2832;
    const tx=auto?W*(.5+.34*Math.sin(tm)):S.px,ty=auto?H*(.5+.3*Math.sin(tm*1.5+1)):S.py;
    const kk=fresh?1:1-Math.exp(-step/120);fresh=false;lx+=(tx-lx)*kk;ly+=(ty-ly)*kk;
    const a=Math.min(1,Math.max(0,(S.p-.12)/.43)),e=a*a*(3-2*a);
    busy=1;w.postMessage({t:'f',x:lx,y:ly,r:(lite?.36:.28)*Math.min(innerWidth,innerHeight),T:lite?0:now/1000,Of:e*.55*H,Cr:Math.min(1,S.p/.12),A:a});
  }
  new ResizeObserver(meas).observe(st);
  (document.fonts?document.fonts.ready:Promise.resolve()).then(meas);
  document.addEventListener('visibilitychange',wake);
  meas();fr=frame;sub(frame);S.live=true;wake();
}
