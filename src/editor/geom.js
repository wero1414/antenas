// Geometría de las antenas y discretización. Puro: no toca la página, sirve en el hilo principal y en el worker.
// Unidades: metros. P = {f, eps, tw, cu, BW, BH, gndH, h}
(function(root){
const C0=299792458;
const KF=P=>Math.sqrt(P.eps||1);
const lamE=P=>C0/P.f/KF(P);
const RAD=P=>P.cu==='wire'?P.tw/2:P.tw/4;
const Rp=(P,f)=>{const Rs=Math.sqrt(Math.PI*f*4e-7*Math.PI/5.8e7);return P.cu==='wire'?Rs/(Math.PI*P.tw):Rs/(2*(P.tw+(+P.cu)*1e-6))};
const margin=P=>Math.max(0.001,P.tw);
const GNDR=P=>P.gndH?{x0:-P.BW/2,x1:P.BW/2,y0:-P.BH/2,y1:-P.BH/2+P.gndH}:null;
const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const mm=v=>fmt(v*1000,1)+' mm';

// cada forma: parámetros (en m), cuál se ajusta para resonar, rango de búsqueda en λ efectivas y el generador
const SHAPES={
 dip:{name:'Dipolo recto',gnd:false,tune:'L',rng:[0.35,0.6],
  params:P=>[{k:'L',label:'Largo total',def:0.47*lamE(P),min:0.005,max:2}],
  make(P,v){const L=v.L;return{ws:[{pts:[[-L/2,0],[L/2,0]]}],fd:{wi:0,p:[0,0]},need:[L+2*margin(P),2*margin(P)]}}},
 dipdob:{name:'Dipolo con puntas dobladas',gnd:false,tune:'L',rng:[0.35,0.7],
  params:P=>[{k:'L',label:'Largo total del alambre',def:0.47*lamE(P),min:0.005,max:2}],
  make(P,v){const m=margin(P),xa=P.BW/2-m,ya=P.BH/2-m,La=v.L/2;if(La<=xa)return{ws:[{pts:[[-La,0],[La,0]]}],fd:{wi:0,p:[0,0]}};
   const r=La-xa;if(r<=2*ya)return{ws:[{pts:[[-xa,ya-r],[-xa,ya],[xa,ya],[xa,ya-r]]}],fd:{wi:0,p:[0,ya]}};
   const r2=r-2*ya;if(r2<=xa*0.7)return{ws:[{pts:[[-xa+r2,-ya],[-xa,-ya],[-xa,ya],[xa,ya],[xa,-ya],[xa-r2,-ya]]}],fd:{wi:0,p:[0,ya]}};
   return{fail:`no cabe: ${mm(v.L)} de alambre no caben doblados en ${mm(P.BW)} × ${mm(P.BH)}`}}},
 dipmea:{name:'Dipolo en meandro',gnd:false,tune:'L',rng:[0.35,2.2],
  params:P=>[{k:'L',label:'Largo total del alambre',def:0.6*lamE(P),min:0.005,max:3},{k:'A',label:'Alto del zigzag',def:Math.min(P.BH-2*margin(P),0.12*lamE(P)),min:0.001,max:0.5},{k:'p',label:'Paso del zigzag',def:Math.max(3*P.tw,0.003,0.012*lamE(P)),min:0.0005,max:0.1}],
  make(P,v){const A=v.A/2,p=v.p,lead=Math.min(0.01,p*2),xa=P.BW/2-margin(P);if(2*A>P.BH-2*margin(P))return{fail:`el zigzag de ${mm(v.A)} no cabe en ${mm(P.BH)} de alto`};
   const R=[[0,0],[lead,0]];let left=v.L/2-lead;if(left<0)return{fail:'demasiado corto'};const seq=[[0,A],[p,0],[0,-2*A],[p,0],[0,A]];
   outer:while(left>1e-7){for(const [dx,dy] of seq){const L=Math.abs(dx)+Math.abs(dy),f=Math.min(1,left/L),l=R.at(-1);R.push([l[0]+dx*f,l[1]+dy*f]);left-=L*f;if(left<=1e-7)break outer}}
   const w=R.at(-1)[0];const pts=[...R.slice(1).map(q=>[-q[0],q[1]]).reverse(),...R.slice(1)];
   return{ws:[{pts}],fd:{wi:0,p:[0,0]},need:[2*w+2*margin(P),2*A+2*margin(P)],fail:w>xa?`el meandro mide ${mm(2*w+2*margin(P))} de ancho y tienes ${mm(P.BW)}`:null}}},
 fold:{name:'Dipolo plegado (≈ 300 Ω)',gnd:false,tune:'L',rng:[0.35,0.6],
  params:P=>[{k:'L',label:'Largo',def:0.46*lamE(P),min:0.005,max:2},{k:'d',label:'Separación entre los dos alambres',def:Math.max(0.01*lamE(P),4*P.tw),min:0.001,max:0.2}],
  make(P,v){const L=v.L,d=v.d;return{ws:[{pts:[[0,-d/2],[L/2,-d/2],[L/2,d/2],[-L/2,d/2],[-L/2,-d/2],[0,-d/2]]}],fd:{wi:0,p:[0,-d/2]},need:[L+2*margin(P),d+2*margin(P)]}}},
 loop:{name:'Lazo cuadrado de 1 λ',gnd:false,tune:'P',rng:[0.8,1.3],
  params:P=>[{k:'P',label:'Perímetro',def:1.02*lamE(P),min:0.01,max:6}],
  make(P,v){const a=v.P/4;return{ws:[{pts:[[0,-a/2],[a/2,-a/2],[a/2,a/2],[-a/2,a/2],[-a/2,-a/2],[0,-a/2]]}],fd:{wi:0,p:[0,-a/2]},need:[a+2*margin(P),a+2*margin(P)]}}},
 ifa:{name:'F invertida recta (sobre la tierra)',gnd:true,tune:'L',rng:[0.12,0.4],feedSearch:true,
  params:P=>[{k:'L',label:'Largo del brazo (desde el corto)',def:0.22*lamE(P),min:0.002,max:1},{k:'s',label:'Distancia del corto a la toma',def:Math.max(0.002,0.02*lamE(P)),min:0.0005,max:0.1},{k:'hA',label:'Altura sobre la tierra',def:Math.min(0.06*lamE(P),Math.max(0.002,P.BH-P.gndH-2*margin(P))),min:0.001,max:0.2}],
  make(P,v){const g=GNDR(P);if(!g)return{fail:'necesita plano de tierra'};const m=margin(P),yg=g.y1,top=P.BH/2-m;if(yg+v.hA>top)return{fail:`la altura de ${mm(v.hA)} no cabe: sobre la tierra hay ${mm(top-yg)}`};
   const x0=-P.BW/2+m,xf=x0+v.s,xe=x0+v.L,yt=yg+v.hA;if(v.s>=v.L-0.0005)return{fail:'la toma queda fuera del brazo'};
   return{ws:[{pts:[[x0,yg],[x0,yt]]},{pts:[[xf,yg],[xf,yt]]},{pts:[[x0,yt],[xf,yt],[xe,yt]]}],fd:{wi:1,p:[xf,yg+v.hA*0.25]},need:[v.L+2*m,P.gndH+v.hA+m],fail:xe>P.BW/2-m?`el brazo de ${mm(v.L)} no cabe en ${mm(P.BW)} de ancho`:null}}},
 mifa:{name:'F invertida en meandro (como ESP32)',gnd:true,tune:'L',rng:[0.15,0.8],feedSearch:true,
  params:P=>[{k:'L',label:'Cobre del brazo (desde el corto)',def:0.3*lamE(P),min:0.002,max:1},{k:'s',label:'Distancia del corto a la toma',def:Math.max(0.0015,0.015*lamE(P)),min:0.0005,max:0.05},{k:'hA',label:'Altura sobre la tierra',def:Math.min(0.045*lamE(P),Math.max(0.002,P.BH-P.gndH-2*margin(P))),min:0.001,max:0.1},{k:'p',label:'Paso del zigzag',def:Math.max(4*P.tw,0.002,0.016*lamE(P)),min:0.0005,max:0.05}],
  make(P,v){const g=GNDR(P);if(!g)return{fail:'necesita plano de tierra'};const m=margin(P),yg=g.y1,top=P.BH/2-m;if(yg+v.hA>top)return{fail:`la altura de ${mm(v.hA)} no cabe: sobre la tierra hay ${mm(top-yg)}`};
   const x0=-P.BW/2+m,xf=x0+v.s,yt=yg+v.hA,yb=yg+Math.max(0.0008,P.tw*1.5),vv=yt-yb;if(vv<=0)return{fail:'altura demasiado chica para el zigzag'};
   let x=xf+Math.min(v.p,0.002),left=v.L-(x-x0);if(left<=0)return{fail:'brazo demasiado corto'};const arm=[[x0,yt],[xf,yt],[x,yt]];let y=yt,dir=-1,turns=0;
   while(left>1e-7){const dv=Math.min(vv,left);y+=dir*dv;arm.push([x,y]);left-=dv;turns++;if(left<=1e-7)break;const dx=Math.min(v.p,left);x+=dx;arm.push([x,y]);left-=dx;turns++;dir=-dir}
   return{ws:[{pts:[[x0,yg],[x0,yt]]},{pts:[[xf,yg],[xf,yt]]},{pts:arm}],fd:{wi:1,p:[xf,yg+v.hA*0.25]},turns,need:[x-x0+2*m,P.gndH+v.hA+m],fail:x>P.BW/2-m?`el meandro ocupa ${mm(x-x0)} y tienes ${mm(P.BW-2*m)}`:null}}},
 ifa2:{name:'F invertida de dos brazos (dos bandas, sobre la tierra)',gnd:true,dual:true,tune:'L1',rng:[0.15,0.3],
  params:P=>{const lo=C0/Math.min(P.f,P.f2||P.f)/KF(P),hi=C0/Math.max(P.f,P.f2||P.f)/KF(P);return[{k:'L1',label:'Brazo largo, banda baja (desde el corto)',def:Math.min(0.23*lo,P.BW-2*margin(P)),min:0.002,max:1},{k:'L2',label:'Brazo corto, banda alta (desde la toma)',def:0.2*hi,min:0.001,max:1},{k:'s',label:'Distancia del corto a la toma',def:0.06*lo,min:0.0005,max:0.2},{k:'hA',label:'Altura del brazo largo sobre la tierra',def:Math.min(0.065*lo,Math.max(0.002,P.BH-P.gndH-2*margin(P))),min:0.001,max:0.2}]},
  make(P,v){const g=GNDR(P);if(!g)return{fail:'necesita plano de tierra'};const m=margin(P),yg=g.y1,top=P.BH/2-m;if(yg+v.hA>top+1e-9)return{fail:`la altura de ${mm(v.hA)} no cabe: sobre la tierra hay ${mm(top-yg)}`};
   const x0=-P.BW/2+m,xf=x0+v.s,yt=yg+v.hA,y2=yg+v.hA*0.5;if(v.s>=v.L1-0.0005)return{fail:'la toma queda fuera del brazo largo'};if(v.hA*0.5<1.5*P.tw)return{fail:'la altura es muy chica para meter el segundo brazo'};
   const fail=x0+v.L1>P.BW/2-m+1e-9?`el brazo largo de ${mm(v.L1)} no cabe en ${mm(P.BW)} de ancho`:xf+v.L2>P.BW/2-m+1e-9?`el brazo corto no cabe en ${mm(P.BW)} de ancho`:null;
   return{ws:[{pts:[[x0,yg],[x0,yt]]},{pts:[[xf,yg],[xf,y2],[xf,yt]]},{pts:[[x0,yt],[xf,yt],[x0+v.L1,yt]]},{pts:[[xf,y2],[xf+v.L2,y2]]}],fd:{wi:1,p:[xf,yg+v.hA*0.2]},names:['corto a tierra','toma (sube de la tierra al brazo largo)','brazo largo, banda baja','brazo corto, banda alta (sale de la toma a media altura)'],need:[Math.max(v.L1,v.s+v.L2)+2*m,P.gndH+v.hA+m],fail}}},
 mono:{name:'Monopolo (sobre la tierra)',gnd:true,tune:'L',rng:[0.12,0.45],
  params:P=>[{k:'L',label:'Largo',def:0.24*lamE(P),min:0.002,max:1}],
  make(P,v){const g=GNDR(P);if(!g)return{fail:'necesita plano de tierra'};const m=margin(P),yg=g.y1,ha=P.BH/2-m-yg;if(ha<0.002)return{fail:'no hay espacio arriba de la tierra'};
   const up=Math.min(v.L,ha),side=v.L-up,pts=[[0,yg],[0,yg+up]];if(side>0)pts.push([side,yg+up]);
   return{ws:[{pts}],fd:{wi:0,p:[0,yg+Math.min(up*0.08,0.003)]},need:[side+2*m,P.gndH+up+m],fail:side>P.BW/2-m?`le faltan ${mm(side-(P.BW/2-m))} de ancho`:null}}},
 dual:{name:'Dipolo de dos bandas con travesaños (un solo cable)',gnd:false,dual:true,tune:'L1',rng:[0.2,0.56],
  params:P=>{const lo=C0/Math.min(P.f,P.f2||P.f)/KF(P),hi=C0/Math.max(P.f,P.f2||P.f)/KF(P),m=margin(P),L1=Math.min(0.31*lo,P.BW-2*m);return[{k:'L1',label:'Elemento de la banda baja, punta a punta',def:L1,min:0.005,max:3},{k:'H1',label:'Travesaño en cada punta (banda baja)',def:Math.min(0.115*lo,P.BH-2*m),min:0,max:1},{k:'L2',label:'Elemento de la banda alta, punta a punta (parte recta)',def:Math.min(0.44*hi,0.85*L1),min:0.005,max:3},{k:'H2',label:'Punta doblada del elemento de la banda alta',def:0,min:0,max:1},{k:'d',label:'Separación entre los dos elementos',def:Math.max(0.01,Math.min(0.1*hi,0.07,P.BH-2*m-Math.min(0.115*lo,P.BH-2*m)/2)),min:0.002,max:0.5}]},
  make(P,v){const m=margin(P),g=Math.max(2*P.tw,0.001,Math.min(0.01,v.L2/12)),L1=v.L1,H1=v.H1,L2=v.L2,H2=v.H2||0,d=v.d;if(L2>=L1)return{fail:'el elemento de la banda alta tiene que ser más corto que el de la baja'};
   const bot=Math.min(-H1/2,0),top=Math.max(H1/2,d+H2),y0=-(top+bot)/2,j=Math.min(0.005,d/2);
   const ws=[{pts:[[-L1/2,y0],[-g/2,y0],[0,y0],[g/2,y0],[L1/2,y0]]}];const names=['elemento de la banda baja (la conexión va al centro)'];
   if(H1>0)for(const s of [-1,1]){ws.push({pts:[[s*L1/2,y0-H1/2],[s*L1/2,y0+H1/2]]});names.push(`travesaño ${s<0?'izquierdo':'derecho'} (centrado en la punta)`)}
   for(const s of [-1,1]){const q=[[s*g/2,y0],[s*(g/2+j),y0+d],[s*L2/2,y0+d]];if(H2>1e-6)q.push([s*L2/2,y0+d+H2]);ws.push({pts:q});names.push(`mitad ${s<0?'izquierda':'derecha'} del elemento de la banda alta (sale de la conexión${H2>1e-6?'; la punta se dobla hacia afuera':''})`)}
   return{ws,fd:{wi:0,p:[0,y0]},names,need:[L1+2*m,top-bot+2*m]}}},
 yagi:{name:'Yagi de 3 elementos',gnd:false,tune:'L',rng:[0.38,0.55],
  params:P=>[{k:'L',label:'Largo del elemento alimentado',def:0.47*lamE(P),min:0.005,max:2},{k:'S',label:'Separación entre elementos',def:0.2*lamE(P),min:0.005,max:1}],
  make(P,v){const L=v.L,S=v.S;return{ws:[{pts:[[-L/2,0],[L/2,0]]},{pts:[[-1.08*L/2,-S],[1.08*L/2,-S]]},{pts:[[-0.93*L/2,S],[0.93*L/2,S]]}],fd:{wi:0,p:[0,0]},need:[1.08*L+2*margin(P),2*S+2*margin(P)]}}}
};
function fits(P,r){if(r.fail)return r.fail;if(r.need&&(r.need[0]>P.BW+1e-9||r.need[1]>P.BH+1e-9))return`necesita ${mm(r.need[0])} × ${mm(r.need[1])} y tienes ${mm(P.BW)} × ${mm(P.BH)}`;return null}

function projSeg(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1e-18;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2;t=Math.max(0,Math.min(1,t));const q=[a[0]+t*dx,a[1]+t*dy];return{q,t,d:Math.hypot(q[0]-p[0],q[1]-p[1])}}
// une puntas que tocan otro trazo o la tierra, discretiza y arma la rejilla del plano de tierra
function discretize(P,ws,fd,fmax,coarse){const le=C0/(fmax*KF(P)),step=Math.max(Math.min(le/40,0.02),P.tw*1.5);let fu=null;
 const tr=ws.map(w=>({pts:w.pts.map(p=>p.slice())})),tol=2e-5,g=GNDR(P),bx={top:[],bot:[],l:[],r:[]};
 tr.forEach((w,wi)=>{[0,w.pts.length-1].forEach(ei=>{const p=w.pts[ei];
  if(g){const inX=p[0]>=g.x0-tol&&p[0]<=g.x1+tol,inY=p[1]>=g.y0-tol&&p[1]<=g.y1+tol;if(inX&&inY){const c=[[Math.abs(p[1]-g.y1),'top'],[Math.abs(p[1]-g.y0),'bot'],[Math.abs(p[0]-g.x0),'l'],[Math.abs(p[0]-g.x1),'r']].sort((a,b)=>a[0]-b[0])[0][1];
   if(c==='top'){p[1]=g.y1;bx.top.push(p[0])}else if(c==='bot'){p[1]=g.y0;bx.bot.push(p[0])}else if(c==='l'){p[0]=g.x0;bx.l.push(p[1])}else{p[0]=g.x1;bx.r.push(p[1])}return}}
  let best=null;tr.forEach((o,oi)=>{for(let k=0;k<o.pts.length-1;k++){if(oi===wi&&(k===ei||k===ei-1))continue;const r=projSeg(p,o.pts[k],o.pts[k+1]);if(r.d<tol&&(!best||r.d<best.d))best={...r,oi,k}}});
  if(best){p[0]=best.q[0];p[1]=best.q[1];const o=tr[best.oi].pts;if(best.t>1e-6&&best.t<1-1e-6)o.splice(best.k+1,0,best.q.slice())}})});
 const out=tr.map(w=>{const Q=[w.pts[0]];for(let i=1;i<w.pts.length;i++){const a=w.pts[i-1],b=w.pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-7)continue;const n=Math.max(1,Math.ceil(L/step));for(let k=1;k<=n;k++)Q.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  if(Q.length===2)Q.splice(1,0,[(Q[0][0]+Q[1][0])/2,(Q[0][1]+Q[1][1])/2]);return{pts:Q}});
 const ntr=out.length;
 if(g){const gw=g.x1-g.x0,gh=g.y1-g.y0,sp=Math.max(2*P.tw,Math.sqrt(gw*gh/(coarse?50:80)),Math.min(le/(coarse?12:20),Math.min(gw,gh)/(coarse?2:3)));
  const lin=(a,b,n)=>{const r=[];for(let i=0;i<=n;i++)r.push(a+(b-a)*i/n);return r};
  const xs=[...new Set([...lin(g.x0,g.x1,Math.max(1,Math.round(gw/sp))),...bx.top,...bx.bot].map(v=>Math.round(v*1e6)/1e6))].sort((a,b)=>a-b);
  const ys=[...new Set([...lin(g.y0,g.y1,Math.max(1,Math.round(gh/sp))),...bx.l,...bx.r].map(v=>Math.round(v*1e6)/1e6))].sort((a,b)=>a-b);
  ys.forEach(y=>out.push({pts:xs.map(x=>[x,y])}));xs.forEach(x=>out.push({pts:ys.map(y=>[x,y])}))}
 const model=MOM.build(out.map(w=>({pts:w.pts.map(p=>[Math.round(p[0]*1e7)/1e7,Math.round(p[1]*1e7)/1e7])})),RAD(P));
 if(fd){let best=1e9;model.U.forEach((u,i)=>{if(u.wi!==fd.wi||u.deg!==2)return;const d=Math.hypot(u.p[0]-fd.p[0],u.p[1]-fd.p[1]);if(d<best){best=d;fu=i}})}
 return{model,fu,ntr}}
function zFrom(P,sol,fu){const r=sol.I.re[fu],i=sol.I.im[fu],d=r*r+i*i,k=KF(P);return[r/d/k,-i/d/k]}
function zAt(P,ws,fd,f,coarse){const d=discretize(P,ws,fd,f,coarse);if(d.fu==null)return null;return zFrom(P,MOM.solve(d.model,f*KF(P),[{u:d.fu,V:1}],P.h,Rp(P,f)),d.fu)}
// ajusta el parámetro de largo de la forma para que X = 0 en P.f (y la toma, si aplica, para R cerca de 50 Ω)
function tune(key,P,vals,progress){const S=SHAPES[key],le=lamE(P),f=P.f,k=S.tune;
 const gam=z=>Math.hypot(z[0]-50,z[1])/Math.hypot(z[0]+50,z[1]);
 const ev=(v0,x,co)=>{const v={...v0,[k]:x},r=S.make(P,v);if(!r.ws||fits(P,r))return null;const z=zAt(P,r.ws,r.fd,f,co);return z?{v,z,r,g:gam(z)}:null};
 const minG=(v0,coarseScan=true)=>{const [a,b]=S.rng,N=8;let best=null,list=[];for(let i=0;i<=N;i++){const e=ev(v0,(a+(b-a)*i/N)*le,coarseScan);if(!e)break;list.push(e);if(!best||e.g<best.g)best=e}
  if(!best)return null;let i=list.indexOf(best),lo=list[Math.max(0,i-1)].v[k],hi=list[Math.min(list.length-1,i+1)].v[k];best=ev(v0,best.v[k],false)||best;
  for(let j=0;j<4;j++){const m1=lo+(hi-lo)/3,m2=hi-(hi-lo)/3,e1=ev(v0,m1,false),e2=ev(v0,m2,false);if(!e1||!e2)break;if(e1.g<e2.g)hi=m2;else lo=m1;for(const e of [e1,e2])if(e.g<best.g)best=e}
  return{...best,res:best.g<0.32}};
 const one=(v0)=>{if(S.gnd)return minG(v0);let prev=null,br=null;const N=12,[a,b]=S.rng;
  for(let i=0;i<=N;i++){const v={...v0,[k]:(a+(b-a)*i/N)*le},r=S.make(P,v);if(r.fail&&!r.ws)break;if(key==='dipmea'&&r.fail)break;const z=r.ws?zAt(P,r.ws,r.fd,f,true):null;if(!z)continue;const e={v,z,r};if(prev&&Math.sign(prev.z[1])!==Math.sign(z[1])&&Math.abs(prev.z[1]-z[1])<5*Math.max(Math.abs(prev.z[1]),Math.abs(z[1]))){br=[prev,e];break}prev=e}
  if(!br)return prev?{...prev,res:false}:null;let [lo,hi]=br;const sl=Math.sign(lo.z[1]);for(let j=0;j<9;j++){const v={...v0,[k]:(lo.v[k]+hi.v[k])/2},r=S.make(P,v);if(!r.ws)break;const z=zAt(P,r.ws,r.fd,f,true);if(!z)break;const e={v,z,r};if(Math.sign(z[1])===sl)lo=e;else hi=e}
  return{...(Math.abs(lo.z[1])<Math.abs(hi.z[1])?lo:hi),res:true}};
 if(key==='ifa2'){const fl=Math.min(P.f,P.f2),fh=Math.max(P.f,P.f2),ll=C0/fl/KF(P),lh=C0/fh/KF(P),gm=z=>Math.hypot(z[0]-50,z[1])/Math.hypot(z[0]+50,z[1]);
  const cost=(v,co)=>{const r=S.make(P,v);if(!r.ws||fits(P,r))return null;const z1=zAt(P,r.ws,r.fd,fl,co),z2=zAt(P,r.ws,r.fd,fh,co);return z1&&z2?{c:Math.max(gm(z1),gm(z2)),v,r}:null};
  let best=null,n=0;const L1s=[0.19,0.22,0.25],L2s=[0.15,0.2,0.25],Ss=[0.03,0.05,0.07];
  for(const a of L1s)for(const b of L2s)for(const c of Ss){if(progress)progress(0.5*(n++)/27);const e=cost({...vals,L1:a*ll,L2:b*lh,s:c*ll},true);if(e&&(!best||e.c<best.c))best=e}
  if(!best)return null;
  const pass=(steps,co,ds)=>{for(const [k2,st] of steps)for(const d of ds){const w={...best.v,[k2]:best.v[k2]*(1+d*st)};if(w.s<0.0006)continue;const e=cost(w,co);if(e&&e.c<best.c)best=e}};
  if(progress)progress(0.55);pass([['L1',0.05],['L2',0.07],['s',0.15],['L1',0.02],['L2',0.03],['s',0.07]],true,[-2,-1,1,2]);
  if(progress)progress(0.8);{const e=cost(best.v,false);if(e)best=e}pass([['L1',0.015],['L2',0.02],['s',0.06]],false,[-1,1]);
  const z=zAt(P,best.r.ws,best.r.fd,P.f,false);return{v:best.v,z,r:best.r,res:best.c<0.6}}
 if(S.dual){const fl=Math.min(P.f,P.f2),fh=Math.max(P.f,P.f2);let v={...vals},last=null,ok=[false,false];
  const zero=(key,fq,a,b)=>{if(!(b>a))return false;const N=14,pts=[];for(let i=0;i<=N;i++){const vv={...v,[key]:a+(b-a)*i/N},r=S.make(P,vv);if(!r.ws){pts.push(null);continue}const z=zAt(P,r.ws,r.fd,fq,true);pts.push(z?{v:vv,z}:null)}
   const gam=z=>Math.hypot(z[0]-50,z[1])/Math.hypot(z[0]+50,z[1]);let best=null;
   for(let i=1;i<pts.length;i++){const p0=pts[i-1],p1=pts[i];if(!p0||!p1||Math.sign(p0.z[1])===Math.sign(p1.z[1]))continue;if(Math.abs(p0.z[1]-p1.z[1])>5*Math.max(Math.abs(p0.z[1]),Math.abs(p1.z[1])))continue;
    let lo=p0,hi=p1;const sl=Math.sign(lo.z[1]);for(let j=0;j<10;j++){const vv={...v,[key]:(lo.v[key]+hi.v[key])/2},r=S.make(P,vv);if(!r.ws)break;const z=zAt(P,r.ws,r.fd,fq,true);if(!z)break;const e={v:vv,z};if(Math.sign(z[1])===sl)lo=e;else hi=e}
    const e=Math.abs(lo.z[1])<Math.abs(hi.z[1])?lo:hi;if(!best||gam(e.z)<gam(best.z))best=e}
   if(!best)return false;v=best.v;return true};
  const lel=C0/fl/KF(P),leh=C0/fh/KF(P);
  const G2=w=>{const r=S.make(P,w);if(!r.ws||fits(P,r))return 9;return Math.max(...[fl,fh].map(fq=>{const z=zAt(P,r.ws,r.fd,fq,true);return z?Math.hypot(z[0]-50,z[1])/Math.hypot(z[0]+50,z[1]):1}))};
  const run1=()=>{for(let r=0;r<2;r++){ok[0]=zero('L1',fl,Math.max(v.L2*1.05,0.15*lel),Math.min(0.56*lel,P.BW-2*margin(P)));ok[1]=zero('L2',fh,0.3*leh,Math.min(0.56*leh,v.L1*0.97))}return{v:{...v},ok:[...ok],g:G2(v)}};
  const v0={...v};let best=run1();if(progress)progress(0.4);
  if(best.g>0.5){const ds=[0.05,0.15,0.25].map(x=>x*leh).filter(d=>Math.abs(d-v0.d)/v0.d>0.2&&d+v0.H1/2<P.BH-2*margin(P));let n=0;for(const d of ds){v={...v0,d};const c=run1();if(progress)progress(0.4+0.5*(++n)/ds.length);if(c.g<best.g)best=c}}
  v=best.v;ok=best.ok;{const r=S.make(P,v);if(r.ws&&!fits(P,r)&&ok[0]&&ok[1]){const z=zAt(P,r.ws,r.fd,P.f,false);return{v,z,r,res:true}}}
  // no cabe o no resuena: largo al máximo del espacio, travesaños más largos y puntas dobladas en el elemento corto
  const mg=margin(P),Wm=P.BW-2*mg,Hm=P.BH-2*mg,sep=Math.max(0.008,4*P.tw),gmm=z=>Math.hypot(z[0]-50,z[1])/Math.hypot(z[0]+50,z[1]);
  const scan=(key,fq,a,b)=>{if(!(b>a))return;let q=null;for(let i=0;i<=16;i++){const vv={...v,[key]:a+(b-a)*i/16},r=S.make(P,vv);if(!r.ws||fits(P,r))continue;const z=zAt(P,r.ws,r.fd,fq,true);if(z&&(!q||gmm(z)<q.g))q={g:gmm(z),v:vv}}if(q)v=q.v};
  let bestB=null;for(const df of [0.12,0.25,0.4]){v={...vals,H2:0,L1:Math.min(vals.L1,Wm)};v.L2=Math.min(v.L2,v.L1-2*sep);
   for(let r=0;r<2;r++){scan('L1',fl,0.6*Wm,Wm);scan('H1',fl,0.005,Hm);v.d=Math.max(0.01,(Hm-v.H1/2)*df);v.L2=Math.min(v.L2,v.L1-2*sep);v.H2=Math.min(v.H2,Math.max(0,Hm-v.H1/2-v.d));
    scan('L2',fh,0.3*Math.min(leh,v.L1),v.L1-2*sep);scan('H2',fh,0,Math.max(0,Hm-v.H1/2-v.d))}
   const r=S.make(P,v);if(!r.ws||fits(P,r))continue;const g=G2(v);if(!bestB||g<bestB.g)bestB={g,v:{...v}}}
  let bestC=null;{v={...vals,H2:0,L1:Wm};v.L2=Math.min(v.L2,Wm-2*sep);for(let r=0;r<2;r++){if(!zero('L1',fl,0.6*Wm,Wm))v.L1=Wm;zero('H1',fl,0.005,Hm);v={...v,d:Math.max(0.01,Math.min(v.d,(Hm-v.H1/2)*0.4))};
    v={...v,H2:0};if(!zero('L2',fh,0.3*leh,Math.min(0.56*leh,v.L1-2*sep))){v={...v,L2:v.L1-2*sep};const hm=Hm-v.H1/2-v.d;if(hm>0.004)zero('H2',fh,0.002,hm)}}
   const r=S.make(P,v);if(r.ws&&!fits(P,r))bestC={g:G2(v),v:{...v}}}
  if(progress)progress(0.95);const cand=[];if(bestC)cand.push(bestC);{const r=S.make(P,best.v);if(r.ws&&!fits(P,r))cand.push({g:best.g,v:best.v})}if(bestB)cand.push(bestB);if(!cand.length)cand.push({g:9,v:best.v});
  cand.sort((a,b)=>a.g-b.g);v=cand[0].v;const r=S.make(P,v),z=r.ws?zAt(P,r.ws,r.fd,P.f,false):null;return{v,z,r,res:cand[0].g<0.5}}
 if(key==='dipmea'){ // si el meandro no cabe: zigzag a todo lo alto y paso cada vez más apretado; si ni así, el más largo que quepa (la red hace el resto)
  const m=margin(P),pmin=Math.max(2.2*P.tw,0.001),A=Math.max(0.002,P.BH-2*m),ps=[...new Set([vals.p,vals.p/2,vals.p/4,pmin].map(x=>Math.max(pmin,x)))];let last=null;
  for(const pp of ps){const r=one({...vals,A,p:pp});if(r&&r.res&&!fits(P,r.r))return r;last={A,p:pp}}
  const v0={...vals,...last};let lo=0.1*le,hi=2.2*le;const okL=L=>{const r=S.make(P,{...v0,L});return r.ws&&!fits(P,r)};if(!okL(lo))return one(vals);
  for(let j=0;j<14;j++){const mid=(lo+hi)/2;if(okL(mid))lo=mid;else hi=mid}const v={...v0,L:lo},r=S.make(P,v);return{v,z:zAt(P,r.ws,r.fd,f,true),r,res:false}}
 if(!S.feedSearch)return one(vals);
 // F invertida: barrido en 2D (largo × toma), luego se afinan los dos por turnos
 const big=P.BW*(P.gndH||0)/(le*le)>0.08,[ra,rb]=S.rng,Ls=[],Ss=[0.012,0.025,0.045,0.07,0.095].map(x=>x*le);for(let i=0;i<=8;i++)Ls.push((ra+(rb-ra)*i/8)*le);
 let best=null,n=0;for(const sv of Ss)for(const Lv of Ls){if(progress)progress(0.7*(n++)/(Ss.length*Ls.length));const e=ev({...vals,s:sv},Lv,big);if(e&&(!best||e.g<best.g))best=e}
 if(!best)return null;if(big)best=ev(best.v,best.v[k],false)||best;
 const gold=(key,lo,hi)=>{for(let j=0;j<4;j++){const m1=lo+(hi-lo)/3,m2=hi-(hi-lo)/3,e1=ev({...best.v,[key]:m1},key===k?m1:best.v[k],false),e2=ev({...best.v,[key]:m2},key===k?m2:best.v[k],false);if(!e1||!e2)break;if(e1.g<e2.g)hi=m2;else lo=m1;for(const e of [e1,e2])if(e.g<best.g)best=e}};
 for(let r=0;r<2;r++){if(progress)progress(0.75+0.12*r);gold(k,best.v[k]*(r?0.96:0.86),best.v[k]*(r?1.04:1.14));gold('s',Math.max(0.0005,best.v.s*(r?0.85:0.6)),best.v.s*(r?1.2:1.6))}
 return{...best,res:best.g<0.32}}
const api={SHAPES,fits,discretize,zAt,zFrom,tune,Rp,KF,lamE,GNDR,projSeg};
if(typeof module!=='undefined')module.exports=api;else root.GEO=api;
})(this);
