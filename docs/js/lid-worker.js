/* Worker del lienzo: WebGL2 sobre OffscreenCanvas, fuera del hilo principal. */
const VS='#version 300 es\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}';
const FS=`#version 300 es
precision highp float;
uniform vec2 R,L;uniform float K,T,r,Sm,Of,Cr,A;uniform vec4 C[5];
uniform vec3 kc,kb,kt,kl;
out vec4 o;
float hs(vec2 c){vec3 q=fract(vec3(c.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ln(float d,float w){float a=fwidth(d)+1e-4;return 1.-smoothstep(w-a,w+a,d);}
float sb(vec2 p,vec4 b){vec2 d=abs(p-b.xy-b.zw*.5)-b.zw*.5+18.;return length(max(d,0.))+min(max(d.x,d.y),0.)-18.;}
vec3 board(vec2 p){
  vec2 g=p/24.,c=floor(g),q=(fract(g)-.5)*24.;float r=hs(c),d=99.;
  if(r>.15&&r<.45)d=abs(q.y);else if(r>=.45&&r<.75)d=abs(q.x);
  else if(r>=.75&&r<.9)d=min(q.x>0.?abs(q.y):length(q),q.y>0.?abs(q.x):length(q));
  else if(r>=.9)d=min(abs(length(q)-3.5),length(q)+1.);
  float l=ln(d,.75);
  float ph=fract(r*7.+T*.12-(p.x+p.y)/900.);
  float cm=0.,rim=0.,pins=0.;
  for(int i=0;i<5;i++){float s=sb(p,C[i]);cm=max(cm,1.-smoothstep(5.,7.,s));rim=max(rim,ln(abs(s-8.),.75));
    vec2 e=abs(p-C[i].xy-C[i].zw*.5)-C[i].zw*.5;float t=e.x>e.y?abs(fract(p.y/10.)-.5):abs(fract(p.x/10.)-.5);
    pins=max(pins,step(t,.12)*step(0.,s)*step(s,8.));}
  l*=1.-cm;
  vec3 col=mix(kb,kt,max(max(l,rim),pins));
  return mix(col,kl,l*pow(ph,14.)*.9);
}
vec3 lid(vec2 p,float y0,float W){
  vec3 c=kc*(1.+(hs(floor(p))-.5)*.03);
  vec2 m=min(mod(p,48.),48.-mod(p,48.));c+=.04*ln(min(m.x,m.y),.6)*(1.-c);
  vec2 u=p-vec2(p.x<W*.5?24.:W-24.,y0);float d=length(u);
  c=mix(c,kc*1.7,(1.-smoothstep(7.,8.,d))*.8);
  return mix(c,kc*.5,(1.-smoothstep(.5,1.2,abs(u.x+u.y)*.707))*step(d,5.));
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;float W=R.x/K,H=R.y/K;
  float d=distance(p,L),m=smoothstep(.72*r,r,d),amb=.3+.3*A;
  vec3 col=board(p)*(amb+(1.-amb)*(1.-m));
  float yt=Sm-Of,yb=Sm+Of;
  col*=1.-.5*step(.5,Of)*(exp(-max(p.y-yt,0.)/26.)*step(p.y,Sm)+exp(-max(yb-p.y,0.)/26.)*step(Sm,p.y));
  float a=mix(.15,1.,m);
  col=mix(col,lid(vec2(p.x,p.y+Of),64.,W),smoothstep(-.5,.5,yt-p.y)*a);
  col=mix(col,lid(vec2(p.x,p.y-Of),H-24.,W),smoothstep(-.5,.5,p.y-yb)*a);
  col=mix(col,kl,max(ln(abs(p.y-yt),.6),ln(abs(p.y-yb),.6))*step(p.x,W*Cr)*.9);
  col+=kl*.18*(1.-smoothstep(0.,r,d));
  float e=abs(d-.86*r);vec2 q=abs(p-L);
  col=mix(col,kl,.35*max(ln(e,.5),max(ln(q.x,.5),ln(q.y,.5))*step(e,9.)));
  col+=(hs(gl_FragCoord.xy)-.5)/255.;
  o=vec4(col,1);
}`;
let gl,U={},busy=0,t=[];
const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);return x};
function init(m){
  gl=m.cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});
  if(!gl)return postMessage({t:'fail'});
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return postMessage({t:'fail'});
  gl.useProgram(pr);gl.bindVertexArray(gl.createVertexArray());
  ['R','L','K','T','r','Sm','Of','Cr','A','C','kc','kb','kt','kl'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
  gl.uniform3fv(U.kc,m.kc);gl.uniform3fv(U.kb,m.kb);gl.uniform3fv(U.kt,m.kt);gl.uniform3fv(U.kl,m.kl);
}
onmessage=e=>{const m=e.data;
  if(m.t==='init')init(m);
  else if(!gl)return;
  else if(m.t==='size'){const c=gl.canvas;c.width=m.w;c.height=m.h;gl.viewport(0,0,m.w,m.h);
    gl.uniform2f(U.R,m.w,m.h);gl.uniform1f(U.K,m.k);gl.uniform1f(U.Sm,m.seam);gl.uniform4fv(U.C,m.chips)}
  else if(m.t==='f'){const t0=performance.now();
    gl.uniform2f(U.L,m.x,m.y);gl.uniform1f(U.r,m.r);gl.uniform1f(U.T,m.T);gl.uniform1f(U.Of,m.Of);gl.uniform1f(U.Cr,m.Cr);gl.uniform1f(U.A,m.A);
    gl.drawArrays(gl.TRIANGLES,0,3);gl.finish();postMessage({t:'d',ms:performance.now()-t0})}
};
