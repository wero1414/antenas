{
const $=id=>document.getElementById(id);const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const cv=$('ed-cv'),c=cv.getContext('2d');let W=0,H=0;
const fit=(el,ctx)=>{const r=el.getBoundingClientRect(),d=devicePixelRatio||1;el.width=r.width*d;el.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);return[r.width,r.height]};
let wires=[],feed=null,mode='move',cur=null,res=null,hist=[],note='';
const BW=()=>+$('ed-bw').value/100,BH=()=>+$('ed-bh').value/100,TW=()=>+$('ed-w').value/1000,F0=()=>+$('ed-f').value*1e6;
const H_=()=>$('ed-r').value==='1'?+$('ed-h').value/1000:null;
const lam=()=>299792458/F0();
let VIEW={cx:0,cy:0,w:0.2,h:0.1},zoomAnt=true;
function setView(){let vx=0,vy=0,vw=BW(),vh=BH();const pts=wires.flatMap(w=>w.pts);
 if(zoomAnt&&pts.length&&!GND()){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),bw=Math.max(x1-x0,0.004),bh=Math.max(y1-y0,0.004);
  if(bw<0.6*BW()&&bh<0.6*BH()){vw=Math.max(bw*1.5,bh*1.5*W/Math.max(H,1),0.01);vh=Math.max(bh*1.8,vw*H/Math.max(W,1)*0.5,0.008);vx=(x0+x1)/2;vy=(y0+y1)/2}}
 VIEW={cx:vx,cy:vy,w:vw,h:vh}}
const sc=()=>Math.min((W-24)/VIEW.w,(H-24)/VIEW.h);
const toM=(x,y)=>{const s=sc();return[VIEW.cx+(x-W/2)/s,VIEW.cy-(y-H/2)/s]},toP=p=>{const s=sc();return[W/2+(p[0]-VIEW.cx)*s,H/2-(p[1]-VIEW.cy)*s]};
const clampB=p=>[Math.max(-BW()/2,Math.min(BW()/2,Math.round(p[0]*2000)/2000)),Math.max(-BH()/2,Math.min(BH()/2,Math.round(p[1]*2000)/2000))];
const save=()=>{note='Diseño modificado a mano.';hist.push(JSON.stringify({wires,feed}));if(hist.length>60)hist.shift()};
const HINT={move:'Arrastra un punto para cambiar la forma. La simulación se actualiza sola.',free:'Arrastra para dibujar un trazo nuevo.',line:'Toca para poner vértices y luego «Terminar línea».',feed:'Toca un trazo para mover ahí el generador.',erase:'Toca un trazo para borrarlo.'};
function hint(){$('ed-hint').textContent=HINT[mode]+` λ = ${fmt(lam()*100,1)} cm; λ/2 = ${fmt(lam()*50,1)} cm. `+' La rejilla es de 1 cm, o de 1 mm cuando la vista se acerca a la antena.'}

/* ---------- drawing ---------- */
function draw(){[W,H]=[cv.clientWidth,cv.clientHeight];if(!drag&&!drawing)setView();c.clearRect(0,0,W,H);const s=sc(),mut=col('--mut'),ln=col('--line'),acc=col('--acc'),blu=col('--blu'),ink=col('--ink');
 const [x0,y0]=toP([-BW()/2,BH()/2]);c.fillStyle='#1f6b3a';c.globalAlpha=0.25;c.fillRect(x0,y0,BW()*s,BH()*s);c.globalAlpha=1;
 {const gs=s*0.01>=6?0.01:s*0.001>=6?0.001:0;if(gs){c.save();c.beginPath();c.rect(x0,y0,BW()*s,BH()*s);c.clip();c.strokeStyle=ln;c.lineWidth=1;c.beginPath();const a=toM(0,0),b=toM(W,H);for(let x=Math.floor(a[0]/gs)*gs;x<=b[0];x+=gs){const X=toP([x,0])[0];c.moveTo(X,0);c.lineTo(X,H)}for(let y=Math.floor(b[1]/gs)*gs;y<=a[1];y+=gs){const Y=toP([0,y])[1];c.moveTo(0,Y);c.lineTo(W,Y)}c.stroke();c.restore()}VIEW.gs=gs}
 c.strokeStyle=mut;c.lineWidth=1;c.strokeRect(x0,y0,BW()*s,BH()*s);
 const wpx=Math.max(2,TW()*s);c.lineCap='round';c.lineJoin='round';
 const gd=GND();if(gd){const a=toP([gd.x0,gd.y1]);c.fillStyle='rgba(201,138,58,0.35)';c.fillRect(a[0],a[1],(gd.x1-gd.x0)*s,(gd.y1-gd.y0)*s);c.fillStyle=mut;c.font='12px Red Hat Text,sans-serif';c.fillText('plano de tierra',a[0]+4,a[1]+14)}
 if(res&&res.cur){c.lineCap='butt';res.cur.forEach(sg=>{if(sg.g){c.strokeStyle=`rgba(224,17,95,${0.15+0.6*sg.I/res.Imax})`;c.lineWidth=1.5}else{c.strokeStyle=`rgba(224,17,95,${0.3+0.7*sg.I/res.Imax})`;c.lineWidth=Math.max(2,wpx*(0.7+0.5*sg.I/res.Imax))}const a=toP(sg.a),b=toP(sg.b);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()})}
 wires.forEach((w,wi)=>{const cu=null;
  if(res&&res.cur){}
  else{c.strokeStyle='#c98a3a';c.lineWidth=wpx;c.beginPath();w.pts.forEach((p,i)=>{const q=toP(p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke()}
  if(mode==='move')w.pts.forEach(p=>{const q=toP(p);c.fillStyle='#fff';c.strokeStyle=blu;c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],5,0,7);c.fill();c.stroke()})});
 c.fillStyle=ink;c.font='bold 11px Red Hat Text,sans-serif';c.textAlign='center';wires.forEach(w=>{for(let i=0;i<w.pts.length-1;i++){const a=w.pts[i],b=w.pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L*s<26)continue;const pa=toP(a),pb=toP(b),mx=(pa[0]+pb[0])/2,my=(pa[1]+pb[1])/2,hz=Math.abs(pb[0]-pa[0])>Math.abs(pb[1]-pa[1]);const t=fmt(L*1000,0);const tx=mx+(hz?(Math.hypot(mx-(feed?toP(feed.p)[0]:-1e9),my-(feed?toP(feed.p)[1]:-1e9))<40?40:0):(mx>W/2?-18:18)),ty=my+(hz?16:4);c.fillStyle='rgba(0,0,0,0.55)';const tw=c.measureText(t).width+6;c.fillRect(tx-tw/2,ty-10,tw,13);c.fillStyle='#fff';c.fillText(t,tx,ty)}});c.textAlign='left';
 if(cur&&cur.length){c.strokeStyle=blu;c.lineWidth=wpx;c.beginPath();cur.forEach((p,i)=>{const q=toP(p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke()}
 if(feed){const q=toP(feed.p);c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill();c.stroke();c.fillStyle='#121826';c.font='bold 13px Red Hat Text,sans-serif';c.textAlign='center';c.fillText('~',q[0],q[1]+4);c.textAlign='left'}
 c.fillStyle=mut;c.font='12px Red Hat Text,sans-serif';c.fillText(`${fmt(F0()/1e6,2)} MHz · ${fmt(BW()*100,1)} × ${fmt(BH()*100,1)} cm`+(H_()!=null?` · placa a ${fmt(H_()*1000,0)} mm detrás`:'')+(EPS()!==1?` · εeff ${fmt(EPS(),2)}`:''),x0+4,y0-6>10?y0-6:y0+14)}
const resize=()=>{cv.style.height=Math.round(Math.max(200,Math.min(520,cv.clientWidth*BH()/BW()+30)))+'px';fit(cv,c);draw()};
new ResizeObserver(resize).observe(cv);

/* ---------- geometry helpers ---------- */
function nearestSeg(p){let best=null;wires.forEach((w,wi)=>{for(let i=0;i<w.pts.length-1;i++){const a=w.pts[i],b=w.pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1e-12;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2;t=Math.max(0,Math.min(1,t));const q=[a[0]+t*dx,a[1]+t*dy],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!best||d<best.d)best={d,wi,q}}});return best}
function nearestVtx(p){let best=null;wires.forEach((w,wi)=>w.pts.forEach((q,vi)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!best||d<best.d)best={d,wi,vi}}));return best}
function rdp(pts,eps){if(pts.length<3)return pts;let dm=0,id=0;const a=pts[0],b=pts.at(-1),L=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-12;for(let i=1;i<pts.length-1;i++){const d=Math.abs((b[0]-a[0])*(a[1]-pts[i][1])-(a[0]-pts[i][0])*(b[1]-a[1]))/L;if(d>dm){dm=d;id=i}}return dm>eps?[...rdp(pts.slice(0,id+1),eps).slice(0,-1),...rdp(pts.slice(id),eps)]:[a,b]}
function midFeed(wi){const w=wires[wi];let L=0;const seg=[];for(let i=1;i<w.pts.length;i++){const l=Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1]);seg.push(l);L+=l}let t=L/2;for(let i=0;i<seg.length;i++){if(t<=seg[i]+1e-12){const a=w.pts[i],b=w.pts[i+1],u=t/seg[i];return{wi,p:[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])]}}t-=seg[i]}return{wi,p:w.pts[0]}}

/* ---------- antenna generators (feed at the middle, arm length La) ---------- */
// returns {pts, kind} or null if it does not fit
function shape(La){const bw=BW(),bh=BH(),m=Math.max(0.003,2*TW()),xa=bw/2-m,ya=bh/2-m;
 if(La<=xa)return{pts:[[-La,0],[La,0]],kind:'dipolo recto'};
 // doblado: recto arriba, baja por los lados y regresa por abajo
 const yt=ya,down=2*ya,r=La-xa;
 if(r<=down)return{pts:[[-xa,yt-r],[-xa,yt],[xa,yt],[xa,yt-r]],kind:'dipolo con puntas dobladas'};
 const r2=r-down;if(r2<=xa*0.6)return{pts:[[-xa+r2,-ya],[-xa,-ya],[-xa,yt],[xa,yt],[xa,-ya],[xa-r2,-ya]],kind:'dipolo doblado en C'};
 // meandro centrado
 const A=ya,lead=Math.min(0.01,xa*0.2);let p=Math.max(4*TW(),0.004);
 const per=4*A+2*p;let need=lead+(La-lead)/per*2*p;if(need>xa){p=Math.max(2.5*TW(),0.0025);need=lead+(La-lead)/(4*A+2*p)*2*p;if(need>xa)return null}
 const R=[[0,0],[lead,0]];let x=lead,left=La-lead;const seq=[[0,A],[p,0],[0,-2*A],[p,0],[0,A]];
 outer:while(left>1e-6){for(const [dx,dy] of seq){const L=Math.abs(dx)+Math.abs(dy),f=Math.min(1,left/L),l=R.at(-1);R.push([l[0]+dx*f,l[1]+dy*f]);left-=L*f;if(left<=1e-6)break outer}}
 const pts=[...R.slice(1).map(q=>[-q[0],q[1]]).reverse(),...R.slice(1)];return{pts:pts.map(q=>[q[0],q[1]]),kind:'dipolo en meandro'}}
function yagi(Ld){const l=lam(),s=0.2*l;return[{pts:[[-Ld,0],[Ld,0]]},{pts:[[-0.255*l,-s],[0.255*l,-s]]},{pts:[[-0.22*l,s],[0.22*l,s]]}]}


/* F invertida y monopolo sobre el plano de tierra de la tarjeta */
function ifaGeo(La,sx){const g=GND();if(!g)return null;const m=Math.max(0.001,TW()),yg=g.y1,ha=BH()/2-yg-m;if(ha<0.0015)return null;
 const hA=Math.min(ha,lam()/KF()/16),x0=-BW()/2+m,xf=x0+sx,xmax=BW()/2-m;if(xf>=x0+La-0.001)return null;
 let arm=[[x0,yg+hA],[xf,yg+hA]];const run=xmax-x0;
 if(La<=run)arm.push([x0+La,yg+hA]);else{const down=La-run,maxd=hA-Math.max(0.0015,2*TW());if(down>maxd)return null;arm.push([xmax,yg+hA],[xmax,yg+hA-down])}
 return{ws:[{pts:[[x0,yg],[x0,yg+hA]]},{pts:[[xf,yg],[xf,yg+hA]]},{pts:arm}],fd:{wi:1,p:[xf,yg+hA*0.25]},kind:`F invertida (brazo ${fmt(La*1000,1)} mm, toma a ${fmt(sx*1000,1)} mm del corto, altura ${fmt(hA*1000,1)} mm)`}}

// F invertida en meandro: después de la toma, el brazo baja y sube en zigzag con ángulos de 90°, dentro del ancho permitido
function mifaGeo(La,sx){const g=GND();if(!g)return null;const m=Math.max(0.001,TW()),yg=g.y1,ha=BH()/2-yg-m;if(ha<0.002)return null;
 const hA=Math.min(ha,lam()/KF()/16),x0=-BW()/2+m,xf=x0+sx,xmax=Math.min(BW()/2-m,x0+(+$('ed-aw').value)/1000),p=Math.max(+$('ed-p').value/1000,2*TW()),cl=Math.max(0.001,TW()),yt=yg+hA,yb=yg+cl,v=yt-yb;
 if(v<=0||xf+p>xmax)return null;const lead=Math.min(p,0.002);let x=xf+lead,left=La-(x-x0);if(left<=0)return null;
 const arm=[[x0,yt],[xf,yt],[x,yt]];let y=yt,dir=-1;
 while(left>1e-6){const dv=Math.min(v,left);y+=dir*dv;arm.push([x,y]);left-=dv;if(left<=1e-6)break;if(x+p>xmax)return null;const dx=Math.min(p,left);x+=dx;arm.push([x,y]);left-=dx;dir=-dir}
 const nb=arm.length-3;return{ws:[{pts:[[x0,yg],[x0,yt]]},{pts:[[xf,yg],[xf,yt]]},{pts:arm}],fd:{wi:1,p:[xf,yg+hA*0.25]},kind:`F invertida en meandro: ${fmt(La*1000,1)} mm de cobre en el brazo, ${nb} vueltas de 90°, ocupa ${fmt((x-x0+TW())*1000,1)} × ${fmt(hA*1000,1)} mm, toma a ${fmt(sx*1000,1)} mm del corto`}}
function monoGeo(La){const g=GND();if(!g)return null;const m=Math.max(0.001,TW()),yg=g.y1,ha=BH()/2-yg-m;if(ha<0.003)return null;
 const up=Math.min(La,ha),side=La-up,xmax=BW()/2-m;if(side>xmax)return null;const pts=[[0,yg],[0,yg+up]];if(side>0)pts.push([side,yg+up]);
 return{ws:[{pts}],fd:{wi:0,p:[0,yg+Math.min(up*0.08,0.003)]},kind:side>0?`monopolo doblado en L (${fmt(La*1000,1)} mm)`:`monopolo recto de ${fmt(La*1000,1)} mm`}}
function tuneLen(make,lo,hi,f){let prev=null,br=null;const N=14;
 for(let i=0;i<=N;i++){const La=lo+(hi-lo)*i/N,g=make(La);if(!g)break;const z=zAt(g.ws,g.fd,f,true);const e={La,g,z};if(prev&&prev.z&&z&&prev.z[1]<0&&z[1]>=0){br=[prev,e];break}prev=e}
 if(!br)return prev?{...prev,res:false}:null;let [a,b]=br;for(let k=0;k<9;k++){const La=(a.La+b.La)/2,g=make(La);if(!g)break;const z=zAt(g.ws,g.fd,f,true);if(!z)break;const e={La,g,z};if(z[1]<0)a=e;else b=e}
 const e=Math.abs(a.z[1])<Math.abs(b.z[1])?a:b;return{...e,res:true}}

/* ---------- MoM wrappers ---------- */
const EPS=()=>{const m=$('ed-mat').value;return m==='air'?1:m==='fr4'?1.6:Math.min(6,Math.max(1,+$('ed-eps').value||1))};
const KF=()=>Math.sqrt(EPS()); // medio efectivo: Z(f) = Z_aire(f·√εeff)/√εeff
const GND=()=>{const t=$('ed-t').value;if(!(t==='ifa'||t==='mifa'||t==='mono'||$('ed-g').checked))return null;const gh=Math.min(BH()*0.95,+$('ed-gh').value/100);return{x0:-BW()/2,x1:BW()/2,y0:-BH()/2,y1:-BH()/2+gh}};
const CU=()=>$('ed-cu').value;
const RAD=()=>CU()==='wire'?TW()/2:TW()/4;
const Rp=f=>{const Rs=Math.sqrt(Math.PI*f*4e-7*Math.PI/5.8e7);return CU()==='wire'?Rs/(Math.PI*TW()):Rs/(2*(TW()+(+CU())*1e-6))};
function projSeg(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1e-18;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2;t=Math.max(0,Math.min(1,t));const q=[a[0]+t*dx,a[1]+t*dy];return{q,t,d:Math.hypot(q[0]-p[0],q[1]-p[1])}}
function discretize(ws,fd,fmax,coarse){const lamE=299792458/(fmax*KF()),step=Math.max(Math.min(lamE/40,0.02),TW()*1.5);let fu=null;
 const tr=ws.map(w=>({pts:w.pts.map(p=>p.slice())})),tol=2e-5,g=GND(),bx={top:[],bot:[],l:[],r:[]};
 // une puntas de trazos que tocan otro trazo (unión en T) o el plano de tierra
 tr.forEach((w,wi)=>{[0,w.pts.length-1].forEach(ei=>{const p=w.pts[ei];
  if(g){const inX=p[0]>=g.x0-tol&&p[0]<=g.x1+tol,inY=p[1]>=g.y0-tol&&p[1]<=g.y1+tol;if(inX&&inY){const c=[[Math.abs(p[1]-g.y1),'top'],[Math.abs(p[1]-g.y0),'bot'],[Math.abs(p[0]-g.x0),'l'],[Math.abs(p[0]-g.x1),'r']].sort((a,b)=>a[0]-b[0])[0][1];
   if(c==='top'){p[1]=g.y1;bx.top.push(p[0])}else if(c==='bot'){p[1]=g.y0;bx.bot.push(p[0])}else if(c==='l'){p[0]=g.x0;bx.l.push(p[1])}else{p[0]=g.x1;bx.r.push(p[1])}return}}
  let best=null;tr.forEach((o,oi)=>{for(let k=0;k<o.pts.length-1;k++){if(oi===wi&&(k===ei||k===ei-1))continue;const r=projSeg(p,o.pts[k],o.pts[k+1]);if(r.d<tol&&(!best||r.d<best.d))best={...r,oi,k}}});
  if(best){p[0]=best.q[0];p[1]=best.q[1];const o=tr[best.oi].pts;if(best.t>1e-6&&best.t<1-1e-6)o.splice(best.k+1,0,best.q.slice())}})});
 const out=tr.map(w=>{const P=[w.pts[0]];for(let i=1;i<w.pts.length;i++){const a=w.pts[i-1],b=w.pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)continue;const n=Math.max(1,Math.ceil(L/step));for(let k=1;k<=n;k++)P.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  if(P.length===2)P.splice(1,0,[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2]);return{pts:P}});
 const ntr=out.length;
 if(g){const gw=g.x1-g.x0,gh=g.y1-g.y0,sp=Math.max(2*TW(),Math.min(lamE/(coarse?12:20),Math.min(gw,gh)/(coarse?2:3)));
  const lin=(a,b,n)=>{const r=[];for(let i=0;i<=n;i++)r.push(a+(b-a)*i/n);return r};
  const xs=[...new Set([...lin(g.x0,g.x1,Math.max(1,Math.round(gw/sp))),...bx.top,...bx.bot].map(v=>Math.round(v*1e6)/1e6))].sort((a,b)=>a-b);
  const ys=[...new Set([...lin(g.y0,g.y1,Math.max(1,Math.round(gh/sp))),...bx.l,...bx.r].map(v=>Math.round(v*1e6)/1e6))].sort((a,b)=>a-b);
  ys.forEach(y=>out.push({pts:xs.map(x=>[x,y]),gnd:1}));xs.forEach(x=>out.push({pts:ys.map(y=>[x,y]),gnd:1}));}
 const model=MOM.build(out.map(w=>({pts:w.pts.map(p=>[Math.round(p[0]*1e7)/1e7,Math.round(p[1]*1e7)/1e7])})),RAD());
 if(fd){let best=1e9;model.U.forEach((u,i)=>{if(u.wi!==fd.wi||u.deg!==2)return;const d=Math.hypot(u.p[0]-fd.p[0],u.p[1]-fd.p[1]);if(d<best){best=d;fu=i}})}
 return{model,fu,out,ntr}}
const solveAt=(model,fu,f,h)=>MOM.solve(model,f*KF(),[{u:fu,V:1}],h,Rp(f));
function zin(sol,fu){const r=sol.I.re[fu],i=sol.I.im[fu],d=r*r+i*i,k=KF();return[r/d/k,-i/d/k]}
const s11=z=>{const nr=z[0]-50,dr=z[0]+50,d=dr*dr+z[1]*z[1];return 10*Math.log10((nr*nr+z[1]*z[1])/d)};
function zAt(ws,fd,f,coarse){const d=discretize(ws,fd,f,coarse);if(d.fu==null)return null;return zin(solveAt(d.model,d.fu,f,H_()),d.fu)}
function effRad(model,sol,fu,f){const Pin=0.5*sol.I.re[fu];let Pl=0;model.U.forEach((u,n)=>{const L=Math.hypot(u.q[0]-u.m[0],u.q[1]-u.m[1],u.q[2]-u.m[2]);Pl+=0.5*(sol.I.re[n]**2+sol.I.im[n]**2)*Rp(f)*L});return Pin>0?Math.max(0,1-Pl/Pin):0}

/* ---------- suggest: pick a shape that fits and tune its length to X=0 ---------- */
function suggest(){const f=F0(),l=lam(),t=$('ed-t').value;
 if(t==='ifa'||t==='mifa'||t==='mono'){note='';const le=l/KF();let best=null;
  if(t==='mono'){best=tuneLen(La=>monoGeo(La),0.1*le,0.4*le,f)}
  else{const geo=t==='mifa'?mifaGeo:ifaGeo;for(const sx of (t==='mifa'?[0.001,0.0015,0.002,0.0025,0.003,0.0035,0.004,0.005,0.006]:[0.0015,0.0025,0.004,0.006,0.009,0.013])){const r=tuneLen(La=>geo(La,sx),0.12*le,(t==='mifa'?0.7:0.4)*le,f);if(!r)continue;r.sx=sx;if(!best||(r.res&&!best.res)||(r.res===best.res&&Math.abs(r.z[0]-50)<Math.abs(best.z[0]-50)))best=r}}
  if(!best){$('ed-ver').className='verdict bad';$('ed-ver').textContent='No cabe: deja más espacio arriba del plano de tierra (alto de la tarjeta menos el alto del plano).';return}
  {const keep=note;save();note=keep}wires=best.g.ws;feed=best.g.fd;note=`Sugerencia: ${best.g.kind}`+(t==='mifa'?'. Cada vuelta de 90° deja dos tramos verticales vecinos con corrientes opuestas que se cancelan en parte: por eso lleva más cobre que una F recta (capítulo 15.3) y su banda es más angosta':'')+(best.res?`, sintonizada para ${fmt(f/1e6,2)} MHz.`:'. No llega a resonar en ese espacio: es la más larga que cabe.');
  res=null;draw();run();return}
 let make,lo,hi,kind;
 if($('ed-t').value==='yagi'){make=La=>({ws:yagi(La),kind:'Yagi de 3 elementos'});lo=0.2*l;hi=0.26*l}
 else{make=La=>{const s=shape(La);return s?{ws:[{pts:s.pts}],kind:s.kind}:null};lo=0.15*l;hi=0.9*l}
  const evalX=La=>{const g=make(La);if(!g)return{g:null};const save=wires;wires=g.ws;const fd=midFeed(0);wires=save;const z=zAt(g.ws,fd,f);return{g,fd,z}};
 // scan for sign change of X
 let prev=null,br=null;const N=25;note='';
 for(let i=0;i<=N;i++){const La=lo+(hi-lo)*i/N,e=evalX(La);if(!e.g){break}e.La=La;if(prev&&prev.z&&e.z&&prev.z[1]<0&&e.z[1]>=0){br=[prev,e];break}prev=e}
 let best=null;
 if(br){let [a,b]=br;for(let k=0;k<14;k++){const m=(a.La+b.La)/2,e=evalX(m);e.La=m;if(!e.z)break;if(e.z[1]<0)a=e;else b=e}best=Math.abs(a.z[1])<Math.abs(b.z[1])?a:b}
 else if(prev&&prev.g){best=prev;note='No cabe una antena resonante en ese espacio: te dejo la más larga que cabe. Es una antena corta: se conecta con una bobina grande en serie (la red de abajo) y pierde eficiencia.'}
 if(!best){$('ed-st').textContent='No cabe nada útil en ese espacio. Haz el espacio más grande.';return}
 {const keep=note;save();note=keep}wires=best.g.ws;feed=best.fd;note=(note?note+' ':'')+`Sugerencia: ${best.g.kind}, ${fmt(2*best.La*100,1)} cm de cable en total`+(br?`, sintonizado para ${fmt(f/1e6,2)} MHz.`:'.');
 if(best.g.kind==='dipolo en meandro')note+=' El meandro cabe, pero sus vueltas vecinas llevan corrientes opuestas que se cancelan: R baja y banda angosta.';
 res=null;draw();run()}

/* ---------- matching network with standard values ---------- */
const QL=40,QC=200,E24=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1];
const snap=v=>{const d=10**Math.floor(Math.log10(v));let b=E24[0]*d;for(const e of [...E24,10])if(Math.abs(Math.log(e*d/v))<Math.abs(Math.log(b/v)))b=e*d;return b};
const C_=(r,i=0)=>[r,i],cadd=(a,b)=>[a[0]+b[0],a[1]+b[1]],cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cdiv=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]};
function design(z,f){ // elements from source to antenna: {pos,k,v} v in H or F (snapped)
 if(s11(z)<-10)return[];const [R,X]=z,w=2*Math.PI*f,el=(x)=>x>0?{k:'L',v:snap(x/w)}:{k:'C',v:snap(1/(w*-x))};
 if(R<50){const Q=Math.sqrt(50/R-1),Xs=Q*R-X,Bp=Q/(R*(1+Q*Q));return[{pos:'sh',...el(-1/Bp)},{pos:'ser',...el(Xs)}]}
 const G=R/(R*R+X*X),B=-X/(R*R+X*X),Q=Math.sqrt(1/(G*50)-1),Bsh=Q*G-B;return[{pos:'ser',...el(Q*50)},{pos:'sh',...el(-1/Bsh)}]}
function zel(e,f){const w=2*Math.PI*f;if(e.k==='L'){const x=w*e.v;return[x/QL,x]}const x=1/(w*e.v);return[x/QC,-x]}
function net(elems,f,za){let M=[C_(1),C_(0),C_(0),C_(1)];
 for(const e of elems){const z=zel(e,f),T=e.pos==='ser'?[C_(1),z,C_(0),C_(1)]:[C_(1),C_(0),cdiv(C_(1),z),C_(1)];
  M=[cadd(cmul(M[0],T[0]),cmul(M[1],T[2])),cadd(cmul(M[0],T[1]),cmul(M[1],T[3])),cadd(cmul(M[2],T[0]),cmul(M[3],T[2])),cadd(cmul(M[2],T[1]),cmul(M[3],T[3]))]}
 const [A,B,Cc,D]=M,zL=C_(za[0],za[1]),zi=cdiv(cadd(cmul(A,zL),B),cadd(cmul(Cc,zL),D));
 const I2=cdiv(C_(1),cadd(cmul(A,zL),B)),V2=cmul(zL,I2),I1=cadd(cmul(Cc,V2),cmul(D,I2));
 const eta=(V2[0]*I2[0]+V2[1]*I2[1])/I1[0];return{z:zi,eta:elems.length?Math.min(1,eta):1}}
const fv=e=>e.k==='L'?fmt(e.v*1e9,1)+' nH':(e.v<1e-9?fmt(e.v*1e12,1)+' pF':fmt(e.v*1e9,1)+' nF');
function lmatchText(elems,z){if(!elems.length)return'Ya está cerca de 50 Ω: conéctala directo. Centro del coaxial a la mitad A, malla a la mitad B, y una ferrita (o varias vueltas del coaxial por un toroide) pegada a la antena para que la malla no radie (capítulo 13).';
 const d=elems.map(e=>`${e.k==='L'?'bobina':'capacitor'} de ${fv(e)} ${e.pos==='ser'?'en serie (en el cable que va a la mitad A)':'entre los dos cables'}`);
 return `Impedancia de la antena: ${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω. Red L (capítulo 12), del coaxial hacia la antena: primero ${d[0]}; luego ${d[1]}. Valores ya redondeados a la serie E24. Pon las piezas pegadas a la antena y la ferrita en el coaxial (capítulo 13). Deja espacio para ajustar: mide y cambia un valor a la vez.`}
function dims(){let tot=0;const arms=wires.map(w=>{let L=0;for(let i=1;i<w.pts.length;i++)L+=Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1]);tot+=L;return L});
 const xs=wires.flatMap(w=>w.pts.map(p=>p[0])),ys=wires.flatMap(w=>w.pts.map(p=>p[1]));
 $('ed-dim').textContent=`Ocupa ${fmt((Math.max(...xs)-Math.min(...xs))*1000,0)} × ${fmt((Math.max(...ys)-Math.min(...ys))*1000,0)} mm. Cobre total: ${fmt(tot*1000,0)} mm`+(wires.length>1?` en ${wires.length} piezas (${arms.map(a=>fmt(a*1000,0)).join(', ')} mm); solo la que tiene el círculo se conecta, las otras van sueltas.`:', cortado en dos mitades por la conexión.');return arms}
function conn(elems){const comp=(x,y,c,vert)=>c.k==='L'?(vert?`<path d="M${x} ${y-18}v6 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10v6" fill="none" stroke="#121826" stroke-width="2"/>`:`<path d="M${x-18} ${y}h6 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0h6" fill="none" stroke="#121826" stroke-width="2"/>`):(vert?`<path d="M${x} ${y-18}v14M${x-10} ${y-4}h20M${x-10} ${y+4}h20M${x} ${y+4}v14" stroke="#121826" stroke-width="2"/>`:`<path d="M${x-18} ${y}h14M${x-4} ${y-10}v20M${x+4} ${y-10}v20M${x+4} ${y}h14" stroke="#121826" stroke-width="2"/>`);
 const txt=(x,y,t,a='middle',sz=13,wt=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Red Hat Text,sans-serif" font-size="${sz}" font-weight="${wt}" fill="#121826">${t}</text>`;
 let g='<svg viewBox="0 0 520 190">'+`<rect x="10" y="60" width="90" height="70" rx="8" fill="#eef1f7" stroke="#121826"/>`+txt(55,52,'Coaxial 50 Ω','middle',13,700)+txt(55,92,'pin central',)+txt(55,122,'malla (GND)')+`<rect x="110" y="72" width="26" height="46" rx="4" fill="#555"/>`+txt(123,148,'ferrita');
 const yA=85,yB=115,x0=136;
 if(!elems.length)g+=`<path d="M${x0} ${yA}H400M${x0} ${yB}H400" stroke="#121826" stroke-width="2"/>`;
 else{const xp=[220,300];let path=`M${x0} ${yB}H400`;let lastX=x0;
  elems.forEach((e,i)=>{const x=xp[i];if(e.pos==='ser'){path+=`M${lastX} ${yA}H${x-18}`;g+=comp(x,yA,e,false)+txt(x,yA-16,(e.k==='L'?'bobina ':'capacitor ')+fv(e),'middle',13,700);lastX=x+18}
   else{path+=`M${lastX} ${yA}H${x}`;lastX=x;g+=`<path d="M${x} ${yA}V${yA+7}M${x} ${yB}V${yB-7}" stroke="#121826" stroke-width="2"/><circle cx="${x}" cy="${yA}" r="3"/><circle cx="${x}" cy="${yB}" r="3"/><g transform="translate(${x} ${(yA+yB)/2}) scale(0.9) translate(${-x} ${-(yA+yB)/2})">${comp(x,(yA+yB)/2,e,true)}</g>`+txt(x,yB+30,(e.k==='L'?'bobina ':'capacitor ')+fv(e),'middle',13,700)}});
  path+=`M${lastX} ${yA}H400`;g+=`<path d="${path}" stroke="#121826" stroke-width="2" fill="none"/>`}
 g+=`<path d="M400 ${yA}L430 ${yA}L430 40H510M400 ${yB}L430 ${yB}L430 160H510" stroke="#c98a3a" stroke-width="5" fill="none"/>`+txt(505,32,'mitad A de la antena','end',12)+txt(505,182,'mitad B de la antena','end',12)+'</svg>';$('ed-conn').innerHTML=g}
const BANDS={'315':[314,316],'433.92':[433.05,434.79],'868':[863,870],'915':[902,928],'2450':[2400,2483.5]};


/* ---------- construcción y footprint de KiCad ---------- */
const AWG=d=>Math.round(36-39*Math.log(d/0.127)/Math.log(92));
function segLens(w){const r=[];for(let i=1;i<w.pts.length;i++)r.push(Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1])*1000);return r}
function kicadCopper(){ // líneas de cobre y pads, origen en la toma, unidades mm, y hacia abajo (KiCad)
 const g=GND(),tw=TW()*1000,L=[],P=[];if(!feed)return null;const o=feed.p,K=p=>[(p[0]-o[0])*1000,-(p[1]-o[1])*1000];
 if(!g){const gap=Math.max(0.5,tw),ps=Math.max(tw,1.0);
  wires.forEach((w,wi)=>{if(wi!==feed.wi){for(let i=1;i<w.pts.length;i++)L.push([K(w.pts[i-1]),K(w.pts[i])]);return}
   let bi=0,bd=1e9;for(let i=0;i<w.pts.length-1;i++){const r=projSeg(feed.p,w.pts[i],w.pts[i+1]);if(r.d<bd){bd=r.d;bi=i}}
   const a=w.pts[bi],b=w.pts[bi+1],ln=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/ln,(b[1]-a[1])/ln],gm=gap/2000,e1=[feed.p[0]-u[0]*gm,feed.p[1]-u[1]*gm],e2=[feed.p[0]+u[0]*gm,feed.p[1]+u[1]*gm];
   const A=[...w.pts.slice(0,bi+1),e1],B=[e2,...w.pts.slice(bi+1)];[A,B].forEach(q=>{for(let i=1;i<q.length;i++)L.push([K(q[i-1]),K(q[i])])});
   const pm=ps/2000+gm;P.push({n:'1',at:K([feed.p[0]-u[0]*pm,feed.p[1]-u[1]*pm]),sz:ps},{n:'2',at:K([feed.p[0]+u[0]*pm,feed.p[1]+u[1]*pm]),sz:ps})})}
 else{wires.forEach(w=>{for(let i=1;i<w.pts.length;i++)L.push([K(w.pts[i-1]),K(w.pts[i])])});const ps=Math.max(tw,0.8);let k=2;
  wires.forEach((w,wi)=>{[w.pts[0],w.pts.at(-1)].forEach(p=>{if(Math.abs(p[1]-g.y1)<1e-6&&p[0]>=g.x0-1e-6&&p[0]<=g.x1+1e-6)P.push({n:wi===feed.wi?'1':String(k++),at:K(p),sz:ps})})})}
 const xs=L.flatMap(l=>[l[0][0],l[1][0]]),ys=L.flatMap(l=>[l[0][1],l[1][1]]);return{L,P,tw,bb:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)],g}}
function kicadMod(){const k=kicadCopper();if(!k)return null;const f=F0()/1e6,t=$('ed-t').value,nm=`ANT_${({auto:'DIPOLO',yagi:'YAGI',ifa:'IFA',mifa:'MIFA',mono:'MONOPOLO'})[t]||'ANTENA'}_${String(Math.round(f*100)/100).replace('.','p')}MHz`;
 const n=v=>(Math.round(v*1e4)/1e4).toFixed(4),cl=Math.max(2,0.05*299792458/F0()*1000);
 let o=`(footprint "${nm}" (version 20221018) (generator antenas)\n  (layer "F.Cu")\n  (descr "Antena ${fmt(f,2)} MHz, pista ${n(k.tw)} mm, εeff ${fmt(EPS(),2)}. Pad 1 = señal RF, pad 2 = GND. Generado en wero1414.github.io/antenas")\n  (attr smd exclude_from_pos_files exclude_from_bom)\n`;
 o+=`  (fp_text reference "ANT**" (at ${n(k.bb[0])} ${n(k.bb[1]-2)}) (layer "F.SilkS") (effects (font (size 1 1) (thickness 0.15))))\n  (fp_text value "${nm}" (at ${n(k.bb[0])} ${n(k.bb[3]+2.5)}) (layer "F.Fab") (effects (font (size 1 1) (thickness 0.15))))\n`;
 for(const [a,b] of k.L)o+=`  (fp_line (start ${n(a[0])} ${n(a[1])}) (end ${n(b[0])} ${n(b[1])}) (stroke (width ${n(k.tw)}) (type solid)) (layer "F.Cu"))\n`;
 const x0=k.bb[0]-cl,y0=k.bb[1]-cl,x1=k.bb[2]+cl,y1=k.g?Math.max(...k.P.map(p=>p.at[1])):k.bb[3]+cl;
 o+=`  (fp_rect (start ${n(x0)} ${n(y0)}) (end ${n(x1)} ${n(y1)}) (stroke (width 0.1) (type dash)) (fill none) (layer "Dwgs.User"))\n  (fp_text user "Sin cobre en ninguna capa dentro de este rectangulo" (at ${n((x0+x1)/2)} ${n(y0-1)}) (layer "Dwgs.User") (effects (font (size 0.8 0.8) (thickness 0.12))))\n`;
 if(k.g)o+=`  (fp_line (start ${n(x0)} ${n(y1)}) (end ${n(x1)} ${n(y1)}) (stroke (width 0.2) (type solid)) (layer "Dwgs.User"))\n  (fp_text user "Borde del plano de tierra (GND)" (at ${n((x0+x1)/2)} ${n(y1+1.2)}) (layer "Dwgs.User") (effects (font (size 0.8 0.8) (thickness 0.12))))\n`;
 o+=`  (fp_rect (start ${n(x0)} ${n(y0)}) (end ${n(x1)} ${n(y1)}) (stroke (width 0.05) (type solid)) (fill none) (layer "F.CrtYd"))\n`;
 for(const p of k.P)o+=`  (pad "${p.n}" smd rect (at ${n(p.at[0])} ${n(p.at[1])}) (size ${n(p.sz)} ${n(p.sz)}) (layers "F.Cu" "F.Paste" "F.Mask"))\n`;
 return{name:nm,txt:o+')\n'}}
$('kc-fp').onclick=()=>{const r=kicadMod();if(!r)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r.txt],{type:'text/plain'}));a.download=r.name+'.kicad_mod';a.click()};
function buildText(){const g=GND(),t=$('ed-t').value,f=F0(),wire=CU()==='wire',d=TW()*1000,h=H_(),le=299792458/f/KF();let o='';
 const lens=wires.map(segLens),fedLen=lens[feed?feed.wi:0].reduce((a,b)=>a+b,0);
 const NAMES=(t==='ifa'||t==='mifa')&&wires.length===3?['corto a tierra','toma','brazo']:null;const tramo=wires.map((w,i)=>`${NAMES?NAMES[i]+': ':wires.length>1?(i===(feed?feed.wi:0)?'pieza con la conexión':'pieza suelta '+(i+1))+': ':''}${lens[i].map(v=>fmt(v,1)).join(' → ')} mm`).join('; ');
 if(!g&&wire){o=`<b>Con alambre</b>Alambre de cobre de ${fmt(d,1)} mm (≈ calibre AWG ${AWG(d)}). Tramos, en orden de punta a punta: ${tramo}. Corta cada mitad 5 mm más largo para soldar y recorta midiendo (paso 6). Deja 2 mm de hueco en la conexión.<br><b>Conector</b>SMA hembra de panel: la mitad A al pin central y la mitad B al cuerpo del conector (o al ojal de tierra). Pon una ferrita en el coaxial, pegada al conector, para que la malla no radie (capítulo 13).`}
 else if(!g){o=`<b>En PCB</b>Pista de ${fmt(d,2)} mm en la capa de arriba, sobre FR-4 de 1.6 mm (simulado con εeff ${fmt(EPS(),2)}). Tramos: ${tramo}. Descarga el footprint de abajo y pégalo en tu tarjeta. Sin cobre en ninguna capa debajo ni alrededor de la antena (rectángulo punteado del footprint).<br><b>Conexión</b>El dipolo es balanceado: suelda un coaxial delgado (RG-178 o RG-316) con el centro al pad 1 y la malla al pad 2, y llévalo perpendicular a la antena con una ferrita junto a los pads. Si la vas a alimentar desde un radio en la misma tarjeta, necesitas un balun (de chip o impreso) entre el radio y los pads.`}
 else{o=`<b>En PCB</b>Pista de ${fmt(d,2)} mm, FR-4 de 1.6 mm (simulado con εeff ${fmt(EPS(),2)}). Tramos: ${tramo}. El plano de tierra de tu tarjeta es la otra mitad de la antena: tiene que llegar justo a la línea «Borde del plano de tierra» del footprint, y del borde hacia la antena no puede haber cobre en ninguna capa.<br><b>Conexión</b>Pad 1 = señal: llévale una pista de 50 Ω desde el radio o desde un conector U.FL o SMA (calculadora de pista en el capítulo 7.4). ${t==='mono'?'':'Pad 2 = GND: conéctalo al plano de tierra. '}Deja junto al pad 1 lugar para una red π de 3 componentes 0402 para ajustar ya armada (paso 6); si no se usa, va una resistencia de 0 Ω en serie.`}
 if(h!=null){const r=h/le;o+=`<br><b>Placa reflectora</b>Placa metálica paralela, a ${fmt(h*1000,0)} mm detrás (${fmt(r,2)} λ), más grande que la antena, sostenida con separadores de nylon.`+(()=>{const ph=Math.cos(4*Math.PI*r);if(r<0.04)return ` <b style="color:#d33">Ojo:</b> a ${fmt(r,2)} λ la placa está demasiado cerca: la R cae casi a cero. Pon la placa a ≈ λ/4 = ${fmt(le/4*1000,1)} mm.`;if(ph>0)return ` <b style="color:#d33">Ojo:</b> a ${fmt(r,2)} λ la onda que rebota en la placa regresa al frente casi al revés y le resta (pasa cerca de cada múltiplo de λ/2). Pon la placa a ≈ λ/4 = ${fmt(le/4*1000,1)} mm.`;return r>0.3?` A ${fmt(r,2)} λ funciona, pero el patrón saca lóbulos extra; lo normal es ≈ λ/4 = ${fmt(le/4*1000,1)} mm.`:''})()}
 $('bld').className='verdict';$('bld').innerHTML=o}

/* ---------- simulation ---------- */
let job=0,timer=null;
const schedule=(ms=250)=>{clearTimeout(timer);timer=setTimeout(run,ms)};
function run(){const my=++job;if(!wires.length){$('ed-st').textContent='Pulsa «Calcular antena» o dibuja un trazo.';return}
 if(!feed||feed.wi>=wires.length){feed=midFeed(0)}
 const f0=F0(),h=H_(),{model,fu,out,ntr}=discretize(wires,feed,f0*1.3);
 if(fu==null){$('ed-st').textContent='La conexión tiene que quedar sobre un trazo (no en una punta).';return}
 if(model.U.length>500){$('ed-st').textContent=`Demasiados segmentos (${model.U.length}). Usa menos trazo o una frecuencia más baja.`;return}
 const b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6,fs=[];for(let i=0;i<=40;i++)fs.push(f0*(0.7+0.6*i/40));if(b2>b1)for(let i=0;i<=8;i++)fs.push(b1+(b2-b1)*i/8);for(let i=0;i<=20;i++)fs.push(f0*(0.95+0.1*i/20));fs.push(f0);
 const F=[...new Set(fs.map(x=>Math.round(x)))].sort((a,b)=>a-b);const sw=[];let i=0;const t0=performance.now();
 const step=()=>{if(my!==job)return;const t=performance.now();while(i<F.length&&performance.now()-t<35){sw.push([F[i],zin(solveAt(model,fu,F[i],h),fu)]);i++}
  $('ed-st').textContent=`Calculando ${model.U.length} segmentos… ${Math.round(i/F.length*100)} %`;
  if(i<F.length){setTimeout(step,0);return}
  const sol=solveAt(model,fu,f0,h),z=zin(sol,fu),D=MOM.directivity(model,sol,h),er=effRad(model,sol,fu,f0);
  const SI=MOM.segCurrents(model,sol);let Imax=0;const cur=model.segs.map((sg,k)=>{const v=SI[k];Imax=Math.max(Imax,v);return{a:model.nodes[sg.a],b:model.nodes[sg.b],I:v,g:sg.wi>=ntr}});
  res={sw,z,D,h,cur,Imax,f0,er};show(performance.now()-t0,model.U.length)};
 step()}
function quick(){if(!feed)return;const d=discretize(wires,feed,F0());if(d.fu==null)return;const z=zin(solveAt(d.model,d.fu,F0(),H_()),d.fu);
 $('o-z').textContent=fmt(z[0],1)+(z[1]<0?' − j':' + j')+fmt(Math.abs(z[1]),1)+' Ω';$('o-s').textContent=fmt(s11(z),1)+' dB'}
const range=(pts,th,fc)=>{ // contiguous region around fc (or best point) below th, edges interpolated
 if(!pts.length)return null;let k=0;if(fc){let bd=1e99;pts.forEach((p,i)=>{if(p[1]<th&&Math.abs(p[0]-fc)<bd){bd=Math.abs(p[0]-fc);k=i}})}else pts.forEach((p,i)=>{if(p[1]<pts[k][1])k=i});
 if(!(pts[k][1]<th))return null;let a=k,b=k;while(a>0&&pts[a-1][1]<th)a--;while(b<pts.length-1&&pts[b+1][1]<th)b++;
 const ip=(i,j)=>pts[i][0]+(pts[j][0]-pts[i][0])*(th-pts[i][1])/(pts[j][1]-pts[i][1]);
 return[a>0?ip(a-1,a):pts[a][0],b<pts.length-1?ip(b,b+1):pts[b][0],a===0,b===pts.length-1]};
function show(ms,N){const {sw,z,D,h,f0,er}=res,b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6;
 $('o-z').textContent=fmt(z[0],1)+(z[1]<0?' − j':' + j')+fmt(Math.abs(z[1]),1)+' Ω';$('o-s').textContent=fmt(s11(z),1)+' dB';
 let fr=null,bi=0;sw.forEach((p,i)=>{if(s11(p[1])<s11(sw[bi][1]))bi=i});if(s11(sw[bi][1])<-3&&bi>0&&bi<sw.length-1)fr=sw[bi][0];else{for(let i=1;i<sw.length;i++){const a=sw[i-1],b=sw[i];if(a[1][1]<0&&b[1][1]>=0){fr=a[0]+(b[0]-a[0])*(-a[1][1])/(b[1][1]-a[1][1]);break}}}
 $('o-fr').textContent=fr?fmt(fr/1e6,1)+' MHz':'fuera de '+fmt(sw[0][0]/1e6,0)+'–'+fmt(sw.at(-1)[0]/1e6,0)+' MHz';
 const r0=range(sw.map(p=>[p[0],s11(p[1])]),-10,f0);$('o-bw').textContent=r0?fmt(r0[0]/1e6,1)+'–'+fmt(r0[1]/1e6,1)+' MHz':'no baja de −10 dB sin red';
 let gm=-1e9,bt=0,bp=0;const tm=h==null?180:90;for(let a=0;a<=tm;a+=3)for(let b=0;b<360;b+=6){const g=D(a*Math.PI/180,b*Math.PI/180);if(g>gm){gm=g;bt=a;bp=b}}
 const dir=bt<=15?(h==null?'hacia el frente y hacia atrás por igual':'hacia el frente'):bt>=165?'atrás':`a ${bt}° del frente, hacia ${['la derecha','arriba','la izquierda','abajo'][Math.round(bp/90)%4]} de la tarjeta`;
 $('o-gl').textContent='Ganancia máxima ('+dir+')';$('o-g').textContent=fmt(gm+10*Math.log10(Math.max(er,1e-6)),2)+' dBi';$('o-eff').textContent=fmt(er*100,1)+' %';
 const elems=design(z,f0);res.elems=elems;const m0=net(elems,f0,z),sm=s11(m0.z),gr=gm+10*Math.log10(Math.max(er,1e-6))+10*Math.log10(m0.eta)+10*Math.log10(1-10**(sm/10));res.gr=gr;
 $('o-gr').textContent=fmt(gr,2)+' dBi';
 const msw=sw.map(p=>[p[0],s11(net(elems,p[0],p[1]).z)]);res.msw=msw;const r1=range(msw,-10,f0);
 $('o-ms').textContent=fmt(sm,1)+' dB';$('o-mbw').textContent=r1?fmt(r1[0]/1e6,1)+'–'+fmt(r1[1]/1e6,1)+' MHz ('+fmt((r1[1]-r1[0])/1e6,1)+' MHz)':'no llega a −10 dB';$('o-ml').textContent=fmt((1-m0.eta)*100,1)+' %';
 const inb=msw.filter(p=>p[0]>=b1-1&&p[0]<=b2+1),ok=inb.length&&inb.every(p=>p[1]<-10),worst=inb.length?Math.max(...inb.map(p=>p[1])):NaN;
 $('o-band').textContent=!inb.length?'—':ok?`sí (peor: ${fmt(worst,1)} dB)`:`no (peor: ${fmt(worst,1)} dB)`;
 const arms=dims(),Lf=arms[feed?feed.wi:0]*1000,ftr=(fr||f0);$('o-trim').textContent=`≈ ${fmt(ftr/1e6*2/Lf,2)} MHz`;
 res.fr=fr;res.Lf=Lf;tuneCfg();tune();buildText();bwPanel();$('o-m').textContent=lmatchText(elems,z);conn(elems);verdict(z,f0,gm,dir,er,m0.eta,ok,r1);link();
 $('ed-st').textContent=(note?note+' ':'')+`(${N} segmentos, ${F_len()} frecuencias, ${fmt(ms/1000,1)} s)`;
 draw();plotS11();plotSmith();plotPat()}
const F_len=()=>res?res.sw.length:0;
function verdict(z,f,gm,dir,er,eta,ok,r1){const el=$('ed-ver'),s=s11(z),tot=er*eta;let cls,t,d;
 if(s<-10){cls=ok?'ok':'mid';t=ok?'Sí: se conecta directo al coaxial de 50 Ω y cubre tu banda.':'Se conecta directo, pero no cubre toda tu banda.'}
 else if(tot>0.6&&ok){cls='ok';t='Sí, con dos componentes entre el coaxial y la antena (paso 4).'}
 else if(tot>0.6){cls='mid';t='Con la red funciona en tu frecuencia, pero no cubre toda la banda: es muy angosta.'}
 else{cls='bad';t='Casi no: el espacio es muy chico para esta frecuencia.'}
 d=`Del total que entrega el transmisor, sale como onda alrededor de ${fmt(tot*100,0)} % (cobre: ${fmt(er*100,0)} %, red: ${fmt(eta*100,0)} %). Radia más fuerte ${dir}.`+(cls==='bad'?` Para ${fmt(f/1e6,0)} MHz un dipolo recto mide ${fmt(0.47*299792458/f*100,1)} cm: dale más espacio o acepta menos alcance.`:'');
 el.className='verdict '+cls;el.innerHTML=`<b>${t}</b>${d}`}
function link(){if(!res)return;const l=299792458/res.f0,p=+$('lb-tx').value+res.gr+ +$('lb-g').value- +$('lb-rx').value,m=+$('lb-m').value;
 const d=x=>{const v=l/(4*Math.PI)*10**(x/20);return v>=1000?fmt(v/1000,2)+' km':fmt(v,0)+' m'};$('lb-d').textContent=d(p-m);$('lb-d0').textContent=d(p)}
['lb-tx','lb-rx','lb-g','lb-m'].forEach(i=>$(i).addEventListener('input',link));
$('ed-s1p').onclick=()=>{if(!res)return;const L=['! Diseñador de antenas — wero1414.github.io/antenas','! antena sola, sin red; εeff '+EPS(),'# MHz S RI R 50'];
 res.sw.forEach(([f,z])=>{const g=cdiv([z[0]-50,z[1]],[z[0]+50,z[1]]);L.push(`${(f/1e6).toFixed(6)} ${g[0].toExponential(6)} ${g[1].toExponential(6)}`)});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\n')+'\n'],{type:'text/plain'}));a.download=`antena_${fmt(res.f0/1e6,2).replace(/[^0-9]/g,'_')}MHz.s1p`;a.click()};

/* ---------- pointer ---------- */
let drag=null,drawing=false,lastQ=0;
const pos=e=>{const r=cv.getBoundingClientRect();return clampB(toM(e.clientX-r.left,e.clientY-r.top))};
cv.addEventListener('pointerdown',e=>{const p=pos(e),tol=16/sc();
 if(mode==='move'){const v=nearestVtx(p);if(v&&v.d<tol){save();drag=v;cv.setPointerCapture(e.pointerId)}}
 else if(mode==='free'){drawing=true;cur=[p];cv.setPointerCapture(e.pointerId)}
 else if(mode==='line'){cur=cur||[];cur.push(p)}
 else{const n=nearestSeg(p);if(n&&n.d<tol){save();if(mode==='feed')feed={wi:n.wi,p:n.q};else{wires.splice(n.wi,1);feed=feed&&feed.wi===n.wi?null:feed&&feed.wi>n.wi?{wi:feed.wi-1,p:feed.p}:feed}res=null;schedule()}}
 draw()});
cv.addEventListener('pointermove',e=>{const p=pos(e);
 if(drag){const w=wires[drag.wi],old=w.pts[drag.vi];w.pts[drag.vi]=p;if(feed&&feed.wi===drag.wi){feed=midFeedKeep(drag.wi)}res=null;draw();const t=performance.now();if(t-lastQ>120){lastQ=t;quick()}}
 else if(drawing){const l=cur.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])>0.002){cur.push(p);draw()}}});
function midFeedKeep(wi){const n=nearestSegIn(wi,feed.p);return n?{wi,p:n}:midFeed(wi)}
function nearestSegIn(wi,p){const w=wires[wi];let best=null,bq=null;for(let i=0;i<w.pts.length-1;i++){const a=w.pts[i],b=w.pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1e-12;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2;t=Math.max(0.05,Math.min(0.95,t));const q=[a[0]+t*dx,a[1]+t*dy],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(best==null||d<best){best=d;bq=q}}return bq}
function snapEnd(p){const tol=14/sc();let best=null;wires.forEach(w=>{for(let k=0;k<w.pts.length-1;k++){const r=projSeg(p,w.pts[k],w.pts[k+1]);if(r.d<tol&&(!best||r.d<best.d))best=r}});
 const g=GND();if(g&&p[0]>=g.x0-tol&&p[0]<=g.x1+tol&&p[1]<=g.y1+tol&&p[1]>=g.y0-tol){const d=Math.abs(p[1]-g.y1);if(!best||d<best.d)best={q:[Math.max(g.x0,Math.min(g.x1,p[0])),g.y1],d}}
 return best?best.q.slice():p}
const endStroke=()=>{if(cur&&cur.length>1){const pts=rdp(cur,0.0015);pts[0]=snapEnd(pts[0]);pts[pts.length-1]=snapEnd(pts[pts.length-1]);let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(L>0.005){save();wires.push({pts});if(!feed)feed=midFeed(wires.length-1);res=null;schedule()}}cur=null;draw()};
cv.addEventListener('pointerup',()=>{if(drag){drag=null;schedule(50)}if(drawing){drawing=false;endStroke()}});
$('ed-done').onclick=endStroke;
$('ed-undo').onclick=()=>{const h=hist.pop();if(h){const o=JSON.parse(h);wires=o.wires;feed=o.feed;res=null;draw();schedule()}};
$('ed-clear').onclick=()=>{save();wires=[];feed=null;res=null;draw();$('ed-st').textContent='Pulsa «Sugerir antena» o dibuja un trazo.'};
document.querySelectorAll('#ed-mode [data-m]').forEach(b=>b.onclick=()=>{endStroke();mode=b.dataset.m;document.querySelectorAll('#ed-mode [data-m]').forEach(x=>x.classList.toggle('on',x===b));hint();draw()});
$('ed-sug').onclick=()=>{$('ed-ver').className='verdict';$('ed-ver').textContent='Calculando la antena que cabe y ajustando su largo…';setTimeout(suggest,20)};
['ed-bw','ed-bh'].forEach(i=>$(i).addEventListener('change',()=>{wires.forEach(w=>w.pts=w.pts.map(clampB));if(feed)feed.p=clampB(feed.p);resize();schedule()}));
['ed-f','ed-w','ed-h','ed-r','ed-cu','ed-mat','ed-eps','ed-b1','ed-b2','ed-g','ed-gh','ed-t','ed-aw','ed-p'].forEach(i=>$(i).addEventListener('change',()=>{$('ed-hl').style.display=$('ed-r').value==='1'?'':'none';const t=$('ed-t').value;$('ed-ghl').style.display=(t==='ifa'||t==='mifa'||t==='mono'||$('ed-g').checked)?'':'none';$('ed-awl').style.display=$('ed-pl').style.display=t==='mifa'?'':'none';$('ed-epsl').style.display=$('ed-mat').value==='custom'?'':'none';hint();res=null;draw();schedule()}));
document.querySelectorAll('#ed-pre button').forEach(b=>b.onclick=()=>{$('ed-f').value=b.dataset.f;const bb=BANDS[b.dataset.f];if(bb){$('ed-b1').value=bb[0];$('ed-b2').value=bb[1]};document.querySelectorAll('#ed-pre button').forEach(x=>x.classList.toggle('on',x===b));hint();$('ed-sug').click()});


function tuneCfg(){if(!res)return;const f0=res.f0/1e6,b1=+$('ed-b1').value,b2=+$('ed-b2').value,r=res.msw?null:null;
 const lo=Math.floor(f0*0.8),hi=Math.ceil(f0*1.2);
 $('tu-cfg').className='verdict';$('tu-cfg').innerHTML=`<b>Configura el analizador así</b>Modo: Reflexión → Pérdida de retorno (Return Loss), y luego Carta de Smith.<br>Inicio ${lo} MHz · Fin ${hi} MHz · el máximo de puntos que dé tu equipo.<br>Calibra OSL (abierto, corto, carga) en la punta del cable que vas a conectar a la antena.<br>Marcadores: M1 en ${fmt(f0,2)} MHz, M2 en ${fmt(b1,2)} MHz, M3 en ${fmt(b2,2)} MHz. Línea límite en 10 dB.<br>Mide con la antena ya en su caja y lejos de tus manos. Lo que esperas ver según el cálculo: el mínimo en ${res.fr?fmt(res.fr/1e6,1):'—'} MHz${EPS()!==1?' (ya con tu εeff)':''}.`}
function tune(){if(!res)return;const f0=res.f0/1e6,fm=+$('tu-f').value,rl=+$('tu-rl').value,R=$('tu-r').value,X=$('tu-x').value,out=$('tu-out');let h='';
 if(fm>0){const L=res.Lf,dL=L*(fm/f0-1),tip=Math.abs(dL)/2,frs=res.fr?res.fr/1e6:f0;
  if(Math.abs(fm-f0)/f0<0.003)h+=`<b>La frecuencia ya está bien</b> (a ${fmt(Math.abs(fm-f0),2)} MHz de la tuya).`;
  else if(fm<f0)h+=`<b>Está larga: corta ≈ ${fmt(tip,1)} mm en cada punta.</b> El mínimo está ${fmt(f0-fm,2)} MHz abajo de tu frecuencia. Empieza cortando la mitad (≈ ${fmt(tip/2,1)} mm por punta), mide y repite: es más fácil quitar que volver a poner.`;
  else h+=`<b>Está corta: agrega ≈ ${fmt(tip,1)} mm en cada punta.</b> El mínimo está ${fmt(fm-f0,2)} MHz arriba de tu frecuencia. Suelda alambre en las puntas o usa los trucos de abajo.`;
  h+=` (Cálculo: el largo cambia en proporción a la frecuencia, como en un dipolo; en un meandro el cobre necesario es mayor, así que ajusta por pasos.) Con tu medición, la εeff de tu material sería ${fmt(EPS()*(frs/fm)**2,3)} (ahorita uso ${fmt(EPS(),2)}).`;
  if(rl>0&&rl<10)h+=` El mínimo solo baja ${fmt(rl,1)} dB: aunque la frecuencia quede bien, falta adaptar. Mide R y X y ponlas arriba.`}
 if(R!==''&&X!==''){const z=[+R,+X],el=design(z,res.f0),m=net(el,res.f0,z);h+=`<br><br><b>Red para lo que mediste (${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω):</b> `+(el.length?el.map(e=>`${e.k==='L'?'bobina':'capacitor'} de ${fv(e)} ${e.pos==='ser'?'en serie':'entre los dos cables'}`).join(', luego ')+` (del coaxial hacia la antena, valores E24). Con eso: S11 ≈ ${fmt(s11(m.z),1)} dB.`:'ya está cerca de 50 Ω, conéctala directo.')}
 out.className='verdict'+(h?'':'');out.innerHTML=h||'Escribe lo que mides arriba.'}
['tu-f','tu-rl','tu-r','tu-x'].forEach(i=>$(i).addEventListener('input',tune));
$('tu-k').onclick=()=>{if(!res||!(+$('tu-f').value>0))return;const frs=res.fr?res.fr/1e6:res.f0/1e6,ne=EPS()*(frs/+$('tu-f').value)**2;$('ed-mat').value='custom';$('ed-eps').value=ne.toFixed(3);$('ed-epsl').style.display='';$('tu-f').value='';$('tu-rl').value='';$('ed-sug').click()};


function bwPanel(){if(!res)return;const th=+$('ed-thr').value,f0=res.f0,b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6;
 const a=range(res.sw.map(p=>[p[0],s11(p[1])]),th,f0),m=range(res.msw,th,f0),need=b2-b1;
 const show=(r)=>!r?'no llega':`${fmt((r[1]-r[0])/1e6,(r[1]-r[0])<1e7?2:1)} MHz${r[2]||r[3]?' o más':''} (${fmt(100*(r[1]-r[0])/f0,1)} %) · ${fmt(r[0]/1e6,1)}–${fmt(r[1]/1e6,1)}`;
 $('bw-a').textContent=show(a);$('bw-m').textContent=res.elems.length?show(m):'igual: no lleva red';$('bw-n').textContent=need>0?fmt(need/1e6,2)+' MHz ('+fmt(100*need/f0,2)+' %)':'—';
 const best=res.elems.length?m:a,Q=best?f0/(best[1]-best[0]):null;$('bw-q').textContent=Q?fmt(Q,0):'—';
 let t=`El ancho de banda es el rango de frecuencias donde rebota poco. Depende del Q de la antena (capítulo 4): una antena chica, pegada a metal o de pista angosta guarda mucha energía cerca y tiene Q alto, o sea banda angosta. `;
 if(best&&need>0){const ok=best[0]<=b1&&best[1]>=b2;t+=ok?`Cubre tu banda con ${fmt(((best[1]-best[0])-need)/1e6,2)} MHz de sobra. Ese margen es el que absorbe la desintonía de la caja, la mano o el FR-4: si es menor que unos porcentajes de la frecuencia, ajústala midiendo (paso 6).`:`No cubre tu banda.`}
 else if(!best)t+='No baja del umbral en ningún punto.';
 if(!best||(best&&need>0&&!(best[0]<=b1&&best[1]>=b2))||(Q&&Q>100))t+=' Para ensanchar: pista o alambre más ancho (grueso en «Conductor y material», paso 1), alejarla del metal, darle más espacio para que no se doble o haga meandro, o cambiar a una forma de banda ancha (dipolo grueso, bowtie). La red L no ensancha: solo adapta en una frecuencia, y con Q alto la banda adaptada queda más angosta.';
 $('bw-t').textContent=t}
$('ed-thr').addEventListener('change',bwPanel);

/* ---------- plots ---------- */
const sc11=$('ed-s11'),q1=sc11.getContext('2d'),pc=$('ed-pat'),q2=pc.getContext('2d'),smc=$('ed-sm'),q3=smc.getContext('2d');
function plotS11(){const [w,hh]=fit(sc11,q1);q1.clearRect(0,0,w,hh);if(!res)return;const {sw,f0,msw}=res,m=30,f1=sw[0][0],f2=sw.at(-1)[0],x=f=>m+(f-f1)/(f2-f1)*(w-m-8),y=d=>8+(-d/30)*(hh-30);
 const b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6;q1.fillStyle=col('--line');if(b2>b1)q1.fillRect(x(b1),8,Math.max(2,x(b2)-x(b1)),hh-30);
 q1.strokeStyle=col('--line');q1.fillStyle=col('--mut');q1.font='11px Red Hat Text,sans-serif';for(const d of [0,-10,-20,-30]){q1.beginPath();q1.moveTo(m,y(d));q1.lineTo(w-8,y(d));q1.stroke();q1.fillText(d,4,y(d)+4)}
 q1.fillText(fmt(f1/1e6,0)+' MHz',m,hh-4);q1.textAlign='right';q1.fillText(fmt(f2/1e6,0)+' MHz',w-8,hh-4);q1.textAlign='left';
 const line=(pts,cl,lw)=>{q1.strokeStyle=cl;q1.lineWidth=lw;q1.beginPath();pts.forEach((p,i)=>{const d=Math.max(-30,p[1]);i?q1.lineTo(x(p[0]),y(d)):q1.moveTo(x(p[0]),y(d))});q1.stroke()};
 line(sw.map(p=>[p[0],s11(p[1])]),col('--mut'),1.5);line(msw,col('--acc'),2.5);q1.lineWidth=1}
function plotSmith(){const [w,hh]=fit(smc,q3);q3.clearRect(0,0,w,hh);if(!res)return;const R=Math.min(w,hh)/2-12,cx=w/2,cy=hh/2,G=z=>cdiv([z[0]-50,z[1]],[z[0]+50,z[1]]),P=g=>[cx+g[0]*R,cy-g[1]*R];
 q3.save();q3.beginPath();q3.arc(cx,cy,R,0,7);q3.clip();q3.strokeStyle=col('--line');q3.lineWidth=1;for(const r of [0.2,0.5,1,2,5]){q3.beginPath();q3.arc(cx+r/(1+r)*R,cy,R/(1+r),0,7);q3.stroke()}
 for(const x of [0.2,0.5,1,2,5])for(const sg of [1,-1]){q3.beginPath();q3.arc(cx+R,cy-sg*R/x,R/x,0,7);q3.stroke()}q3.beginPath();q3.moveTo(cx-R,cy);q3.lineTo(cx+R,cy);q3.stroke();
 q3.setLineDash([4,4]);q3.strokeStyle=col('--mut');q3.beginPath();q3.arc(cx,cy,R*0.3162,0,7);q3.stroke();q3.setLineDash([]);q3.restore();q3.strokeStyle=col('--mut');q3.beginPath();q3.arc(cx,cy,R,0,7);q3.stroke();
 q3.fillStyle=col('--mut');q3.font='11px Red Hat Text,sans-serif';q3.fillText('−10 dB',cx+R*0.22,cy-R*0.24);
 const tr=(pts,cl,lw)=>{q3.strokeStyle=cl;q3.lineWidth=lw;q3.beginPath();pts.forEach((z,i)=>{const p=P(G(z));i?q3.lineTo(...p):q3.moveTo(...p)});q3.stroke()};
 tr(res.sw.map(p=>p[1]),col('--mut'),1.5);tr(res.sw.map(p=>net(res.elems,p[0],p[1]).z),col('--acc'),2.5);
 for(const z of [res.z,net(res.elems,res.f0,res.z).z]){const p=P(G(z));q3.fillStyle='#fff';q3.strokeStyle=col('--ink');q3.lineWidth=2;q3.beginPath();q3.arc(p[0],p[1],5,0,7);q3.fill();q3.stroke()}q3.lineWidth=1}
function plotPat(){const [w,hh]=fit(pc,q2);q2.clearRect(0,0,w,hh);if(!res)return;const {D}=res,cx=w/2,cy=hh/2,R=Math.min(w,hh)/2-16,r=g=>Math.max(0,(g+20)/32)*R;
 q2.strokeStyle=col('--line');q2.fillStyle=col('--mut');q2.font='11px Red Hat Text,sans-serif';for(const g of [-20,-10,0,10]){q2.beginPath();q2.arc(cx,cy,Math.max(1,r(g)),0,7);q2.stroke();q2.fillText(g+' dBi',cx+3,cy-r(g)-2)}
 q2.textAlign='right';q2.fillText('frente',cx-4,12);q2.fillText('atrás',cx-4,hh-4);q2.textAlign='left';
 [[0,col('--acc')],[Math.PI/2,col('--blu')]].forEach(([ph,cl])=>{q2.strokeStyle=cl;q2.lineWidth=2.5;q2.beginPath();for(let i=0;i<=144;i++){const psi=i*2*Math.PI/144;let th=psi,p=ph;if(psi>Math.PI){th=2*Math.PI-psi;p=ph+Math.PI}const g=D(Math.min(th,Math.PI-1e-6),p),rr=r(g),X=cx+rr*Math.sin(psi),Y=cy-rr*Math.cos(psi);i?q2.lineTo(X,Y):q2.moveTo(X,Y)}q2.stroke()});q2.lineWidth=1}
new ResizeObserver(()=>{plotS11();plotSmith();plotPat()}).observe(pc);
hint();resize();setTimeout(()=>$('ed-sug').click(),50);
}
