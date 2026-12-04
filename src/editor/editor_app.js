{
const $=id=>document.getElementById(id);const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const cv=$('ed-cv'),c=cv.getContext('2d');let W=0,H=0;
const fit=(el,ctx)=>{const r=el.getBoundingClientRect(),d=devicePixelRatio||1;el.width=r.width*d;el.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);return[r.width,r.height]};
let wires=[],feed=null,mode='free',cur=null,res=null,hist=[];
const BW=()=>+$('ed-bw').value/100,BH=()=>+$('ed-bh').value/100;
const sc=()=>Math.min((W-20)/BW(),(H-20)/BH());
const toM=(x,y)=>{const s=sc();return[(x-W/2)/s,-(y-H/2)/s]},toP=(p)=>{const s=sc();return[W/2+p[0]*s,H/2-p[1]*s]};
const snap=p=>[Math.round(p[0]*1000)/1000,Math.round(p[1]*1000)/1000];
const save=()=>{hist.push(JSON.stringify({wires,feed}));if(hist.length>50)hist.shift();res=null};
const lam=()=>299792458/(+$('ed-f').value*1e6);
function hint(){$('ed-hint').textContent={free:'Arrastra para dibujar un trazo de cobre.',line:'Toca para poner cada vértice; luego «Terminar línea».',feed:'Toca un trazo para poner ahí el generador (alimentación).',erase:'Toca un trazo para borrarlo.'}[mode]+` Rejilla: 1 cm. λ = ${fmt(lam()*100,1)} cm, λ/2 = ${fmt(lam()*50,1)} cm.`}
function draw(){[W,H]=[cv.clientWidth,cv.clientHeight];c.clearRect(0,0,W,H);const s=sc(),ink=col('--ink'),mut=col('--mut'),ln=col('--line'),acc=col('--acc'),blu=col('--blu');
 const [x0,y0]=toP([-BW()/2,BH()/2]);c.fillStyle='#1f6b3a';c.globalAlpha=0.25;c.fillRect(x0,y0,BW()*s,BH()*s);c.globalAlpha=1;
 c.strokeStyle=ln;c.lineWidth=1;c.beginPath();for(let x=-Math.floor(BW()*50);x<=BW()*50;x++){const X=W/2+x*0.01*s;c.moveTo(X,y0);c.lineTo(X,y0+BH()*s)}for(let y=-Math.floor(BH()*50);y<=BH()*50;y++){const Y=H/2+y*0.01*s;c.moveTo(x0,Y);c.lineTo(x0+BW()*s,Y)}c.stroke();
 c.strokeStyle=mut;c.strokeRect(x0,y0,BW()*s,BH()*s);
 const wpx=Math.max(2,+$('ed-w').value/1000*s);
 wires.forEach((w,wi)=>{c.lineCap='round';c.lineJoin='round';
  if(res&&res.cur[wi]){const cu=res.cur[wi];for(let i=0;i<cu.pts.length-1;i++){const a=toP(cu.pts[i]),b=toP(cu.pts[i+1]),v=(cu.I[i]+cu.I[i+1])/2/res.Imax;c.strokeStyle=`hsl(${330-v*0},${40+60*v}%,${25+40*v}%)`;c.strokeStyle=v>0.5?acc:`rgba(224,17,95,${0.25+v})`;c.lineWidth=wpx+6*v;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}}
  else{c.strokeStyle='#c98a3a';c.lineWidth=wpx;c.beginPath();w.pts.forEach((p,i)=>{const q=toP(p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke()}});
 if(cur&&cur.length){c.strokeStyle=blu;c.lineWidth=wpx;c.beginPath();cur.forEach((p,i)=>{const q=toP(p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke();cur.forEach(p=>{const q=toP(p);c.fillStyle=blu;c.fillRect(q[0]-3,q[1]-3,6,6)})}
 if(feed){const q=toP(feed.p);c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill();c.stroke();c.fillStyle='#121826';c.font='bold 12px Red Hat Text,sans-serif';c.textAlign='center';c.fillText('~',q[0],q[1]+4);c.textAlign='left'}
 c.fillStyle=mut;c.font='12px Red Hat Text,sans-serif';c.fillText(`${fmt(BW()*100,0)} × ${fmt(BH()*100,0)} cm`,x0+4,y0+14);
 if(res&&res.cur.length){c.fillText('magenta = más corriente',x0+4,y0+BH()*s-6)}}
function nearest(p){let best=null;wires.forEach((w,wi)=>{for(let i=0;i<w.pts.length-1;i++){const a=w.pts[i],b=w.pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1e-12;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2;t=Math.max(0,Math.min(1,t));const q=[a[0]+t*dx,a[1]+t*dy],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!best||d<best.d)best={d,wi,q}}});return best}
function rdp(pts,eps){if(pts.length<3)return pts;let dm=0,id=0;const a=pts[0],b=pts.at(-1),L=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-12;for(let i=1;i<pts.length-1;i++){const d=Math.abs((b[0]-a[0])*(a[1]-pts[i][1])-(a[0]-pts[i][0])*(b[1]-a[1]))/L;if(d>dm){dm=d;id=i}}return dm>eps?[...rdp(pts.slice(0,id+1),eps).slice(0,-1),...rdp(pts.slice(id),eps)]:[a,b]}
let drawing=false;
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),p=snap(toM(e.clientX-r.left,e.clientY-r.top));
 if(mode==='free'){drawing=true;cur=[p];cv.setPointerCapture(e.pointerId)}
 else if(mode==='line'){cur=cur||[];cur.push(p)}
 else{const n=nearest(p);const tol=12/sc();if(n&&n.d<tol){save();if(mode==='feed')feed={wi:n.wi,p:n.q};else{wires.splice(n.wi,1);if(feed&&feed.wi===n.wi)feed=null;else if(feed&&feed.wi>n.wi)feed.wi--}}}
 draw()});
cv.addEventListener('pointermove',e=>{if(!drawing)return;const r=cv.getBoundingClientRect(),p=snap(toM(e.clientX-r.left,e.clientY-r.top)),l=cur.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])>0.002){cur.push(p);draw()}});
const endStroke=()=>{if(cur&&cur.length>1){const pts=rdp(cur,0.0015);let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(L>0.005){save();wires.push({pts});if(!feed&&wires.length===1)autoFeed(0)}}cur=null;draw()};
cv.addEventListener('pointerup',()=>{if(drawing){drawing=false;endStroke()}});
$('ed-done').onclick=endStroke;
$('ed-undo').onclick=()=>{const h=hist.pop();if(h){const o=JSON.parse(h);wires=o.wires;feed=o.feed;res=null;draw()}};
$('ed-clear').onclick=()=>{save();wires=[];feed=null;draw()};
document.querySelectorAll('#ed-mode button').forEach(b=>b.onclick=()=>{endStroke();mode=b.dataset.m;document.querySelectorAll('#ed-mode button').forEach(x=>x.classList.toggle('on',x===b));hint()});
function autoFeed(wi){const w=wires[wi];let L=0;const seg=[];for(let i=1;i<w.pts.length;i++){const l=Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1]);seg.push(l);L+=l}let t=L/2;for(let i=0;i<seg.length;i++){if(t<=seg[i]){const a=w.pts[i],b=w.pts[i+1],u=t/seg[i];feed={wi,p:[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])]};return}t-=seg[i]}}
document.querySelectorAll('#ed-tpl button').forEach(b=>b.onclick=()=>{save();const l=lam(),t=b.dataset.t;feed=null;
 if(t==='dip'){const L=0.47*l;wires=[{pts:[[-L/2,0],[L/2,0]]}];autoFeed(0)}
 if(t==='mea'){const half=0.47*l/2,pitch=0.01,amp=0.02,pts=[[0,0]];let x=0.005,len=0.005,up=1;pts[0]=[0.005,0];const P=[[0.005,0]];
   // meandro: tramo recto 2 cm, luego dientes de 2 cm de alto cada 1 cm hasta gastar el largo
   let cx=0.02;P.push([cx,0]);len=0.015;while(len<half*1.35){P.push([cx,up*amp]);cx+=pitch;P.push([cx,up*amp]);P.push([cx,0]);len+=2*amp+pitch;cx+=pitch;P.push([cx,0]);len+=pitch;up=-up}
   const R=P,Lw=R.map(p=>[-p[0],p[1]]).reverse();wires=[{pts:[...Lw,...R]}];autoFeed(0)}
 if(t==='yagi'){const d=0.475*l,r=0.51*l,dr=0.44*l,s=0.2*l;wires=[{pts:[[-d/2,0],[d/2,0]]},{pts:[[-r/2,-s],[r/2,-s]]},{pts:[[-dr/2,s],[dr/2,s]]}];autoFeed(0);$('ed-bh').value=Math.max(+$('ed-bh').value,Math.ceil(2.6*s*100))}
 const need=Math.ceil(Math.max(...wires.flatMap(w=>w.pts.map(p=>Math.abs(p[0])*2)))*100+4);if(need>+$('ed-bw').value)$('ed-bw').value=need;
 resize();hint()});
['ed-bw','ed-bh','ed-w'].forEach(i=>$(i).addEventListener('input',()=>{res=null;draw()}));$('ed-f').addEventListener('input',hint);
const resize=()=>{const w=cv.clientWidth;cv.style.height=Math.round(Math.max(220,Math.min(560,w*BH()/BW()+20)))+'px';fit(cv,c);draw()};new ResizeObserver(resize).observe(cv);['ed-bw','ed-bh'].forEach(i=>$(i).addEventListener('input',resize));
// --- simulation
function discretize(step){const out=[];let fu=null;wires.forEach((w,wi)=>{const P=[w.pts[0]];for(let i=1;i<w.pts.length;i++){const a=w.pts[i-1],b=w.pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/step));for(let k=1;k<=n;k++)P.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  if(P.length===2)P.splice(1,0,[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2]);if(P.length===3&&false);out.push({pts:P})});
 const model=MOM.build(out,+$('ed-w').value/1000/4);
 if(feed){let best=1e9;model.U.forEach((u,i)=>{if(u.wi!==feed.wi)return;const d=Math.hypot(u.p[0]-feed.p[0],u.p[1]-feed.p[1]);if(d<best){best=d;fu=i}})}
 return{model,fu,out}}
function zin(sol,fu){const r=sol.I.re[fu],i=sol.I.im[fu],d=r*r+i*i;return[r/d,-i/d]}
const s11=z=>{const nr=z[0]-50,ni=z[1],dr=z[0]+50,di=z[1],d=dr*dr+di*di;return 10*Math.log10((nr*nr+ni*ni)/d)};
let running=false;
$('ed-run').onclick=()=>{if(running)return;endStroke();if(!wires.length){$('ed-st').textContent='Dibuja al menos un trazo.';return}if(!feed){$('ed-st').textContent='Pon el punto de alimentación en un trazo.';return}
 const f0=+$('ed-f').value*1e6,refl=$('ed-r').checked,h=refl?+$('ed-h').value/1000:null,lmin=299792458/(f0*1.3);
 const step=Math.max(Math.min(lmin/40,0.02),+$('ed-w').value/1000*1.5);
 const {model,fu,out}=discretize(step);if(fu==null){$('ed-st').textContent='La alimentación debe estar en un tramo interior del trazo.';return}
 if(model.U.length>450){$('ed-st').textContent=`Demasiados segmentos (${model.U.length}). Usa una frecuencia más baja o menos trazo.`;return}
 running=true;const fs=[];for(let i=0;i<=40;i++)fs.push(f0*(0.7+0.6*i/40));const sw=[];let i=0;const t0=performance.now();
 const stepRun=()=>{const t=performance.now();while(i<fs.length&&performance.now()-t<40){const sol=MOM.solve(model,fs[i],[{u:fu,V:1}],h);sw.push([fs[i],zin(sol,fu)]);i++}
  $('ed-st').textContent=`Resolviendo ${model.U.length} incógnitas… ${Math.round(i/fs.length*100)} %`;
  if(i<fs.length){setTimeout(stepRun,0);return}
  const sol=MOM.solve(model,f0,[{u:fu,V:1}],h),z=zin(sol,fu),D=MOM.directivity(model,sol,h);
  let Imax=0;const cur=[];let k=0;out.forEach((w,wi)=>{const I=w.pts.map(()=>0);model.U.forEach((u,j)=>{if(u.wi===wi){I[u.ni]=Math.hypot(sol.I.re[j],sol.I.im[j]);Imax=Math.max(Imax,I[u.ni])}});cur.push({pts:w.pts,I})});
  res={sw,z,D,h,cur,Imax,f0};running=false;show(performance.now()-t0,model.U.length)};
 stepRun()};
function show(ms,N){const {sw,z,D,h,f0}=res;
 $('o-z').textContent=fmt(z[0],1)+(z[1]<0?' − j':' + j')+fmt(Math.abs(z[1]),1)+' Ω';$('o-s').textContent=fmt(s11(z),1)+' dB';
 let bi=0;sw.forEach((p,i)=>{if(s11(p[1])<s11(sw[bi][1]))bi=i});$('o-fr').textContent=fmt(sw[bi][0]/1e6,1)+' MHz';
 let lo=null,hi=null;sw.forEach(p=>{if(s11(p[1])<-10){if(lo==null)lo=p[0];hi=p[0]}});$('o-bw').textContent=lo==null?'no llega':fmt((hi-lo)/1e6,1)+' MHz';
 let gm=-1e9,bt=0,bp=0;const tm=h==null?180:90;for(let a=0;a<=tm;a+=3)for(let b=0;b<360;b+=6){const g=D(a*Math.PI/180,b*Math.PI/180);if(g>gm){gm=g;bt=a;bp=b}}
 const dir=bt<=15?'al frente':bt>=165?'atrás':`a ${bt}° del frente, ${['hacia la derecha','hacia arriba','hacia la izquierda','hacia abajo'][Math.round(bp/90)%4]} de la tarjeta`;
 $('o-g').textContent=fmt(gm,2)+' dBi';$('o-gl').textContent='Ganancia máxima ('+dir+')';
 const gb=h==null?D(Math.PI-bt*Math.PI/180,(bp+180)*Math.PI/180):-Infinity;$('o-fb').textContent=h==null?fmt(gm-gb,1)+' dB':'placa infinita: atrás ≈ 0';
 $('ed-st').textContent=`Listo: ${N} incógnitas, 41 frecuencias, ${fmt(ms/1000,1)} s. Mejor S11 ${fmt(s11(sw[bi][1]),1)} dB con Z = ${fmt(sw[bi][1][0],1)} ${sw[bi][1][1]<0?'−':'+'} j${fmt(Math.abs(sw[bi][1][1]),1)} Ω.`+(Math.abs(sw[bi][1][0]-50)>30?' La R está lejos de 50 Ω: necesitas red de adaptación (capítulo 12).':'');
 draw();plotS11();plotPat()}
const sc11=$('ed-s11'),q1=sc11.getContext('2d'),pc=$('ed-pat'),q2=pc.getContext('2d');
function plotS11(){const [w,hh]=fit(sc11,q1);q1.clearRect(0,0,w,hh);if(!res)return;const {sw,f0}=res,m=30,x=f=>m+(f-sw[0][0])/(sw.at(-1)[0]-sw[0][0])*(w-m-8),y=d=>8+(-d/30)*(hh-30);
 q1.strokeStyle=col('--line');q1.fillStyle=col('--mut');q1.font='11px Red Hat Text,sans-serif';for(const d of [0,-10,-20,-30]){q1.beginPath();q1.moveTo(m,y(d));q1.lineTo(w-8,y(d));q1.stroke();q1.fillText(d,4,y(d)+4)}
 q1.fillText(fmt(sw[0][0]/1e6,0)+' MHz',m,hh-4);q1.textAlign='right';q1.fillText(fmt(sw.at(-1)[0]/1e6,0)+' MHz',w-8,hh-4);q1.textAlign='left';
 q1.strokeStyle=col('--mut');q1.setLineDash([4,4]);q1.beginPath();q1.moveTo(x(f0),8);q1.lineTo(x(f0),hh-22);q1.stroke();q1.setLineDash([]);
 q1.strokeStyle=col('--acc');q1.lineWidth=2.5;q1.beginPath();sw.forEach((p,i)=>{const d=Math.max(-30,s11(p[1]));i?q1.lineTo(x(p[0]),y(d)):q1.moveTo(x(p[0]),y(d))});q1.stroke();q1.lineWidth=1}
function plotPat(){const [w,hh]=fit(pc,q2);q2.clearRect(0,0,w,hh);if(!res)return;const {D}=res,cx=w/2,cy=hh/2,R=Math.min(w,hh)/2-16,r=g=>Math.max(0,(g+20)/32)*R;
 q2.strokeStyle=col('--line');q2.fillStyle=col('--mut');q2.font='11px Red Hat Text,sans-serif';for(const g of [-20,-10,0,10]){q2.beginPath();q2.arc(cx,cy,Math.max(1,r(g)),0,7);q2.stroke();q2.fillText(g+' dBi',cx+3,cy-r(g)-2)}
 q2.textAlign='right';q2.fillText('frente',cx-4,12);q2.fillText('atrás',cx-4,hh-4);q2.textAlign='left';
 [[0,col('--acc')],[Math.PI/2,col('--blu')]].forEach(([ph,cl])=>{q2.strokeStyle=cl;q2.lineWidth=2.5;q2.beginPath();for(let i=0;i<=144;i++){const psi=i*2*Math.PI/144;let th=psi,p=ph;if(psi>Math.PI){th=2*Math.PI-psi;p=ph+Math.PI}const g=D(Math.min(th,Math.PI-1e-6),p),rr=r(g),X=cx+rr*Math.sin(psi),Y=cy-rr*Math.cos(psi);i?q2.lineTo(X,Y):q2.moveTo(X,Y)}q2.stroke()});q2.lineWidth=1}
new ResizeObserver(()=>{plotS11();plotPat()}).observe(pc);
document.querySelector('#ed-tpl [data-t="dip"]').click();hist=[];hint();
}
