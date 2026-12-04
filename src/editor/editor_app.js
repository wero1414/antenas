{
const $=id=>document.getElementById(id);const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const cv=$('ed-cv'),c=cv.getContext('2d');let W=0,H=0;
const fit=(el,ctx)=>{const r=el.getBoundingClientRect(),d=devicePixelRatio||1;el.width=r.width*d;el.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);return[r.width,r.height]};
let wires=[],feed=null,mode='view',cur=null,res=null,hist=[],note='';
const BW=()=>+$('ed-bw').value/100,BH=()=>+$('ed-bh').value/100,TW=()=>+$('ed-w').value/1000,F0=()=>+$('ed-f').value*1e6;
const H_=()=>$('ed-r').value==='1'?+$('ed-h').value/1000:null;
const lam=()=>299792458/F0();
let VIEW={cx:0,cy:0,w:0.2,h:0.1},zoomAnt=true;
function setView(){let vx=0,vy=0,vw=BW(),vh=BH();const pts=wires.flatMap(w=>w.pts);
 if(zoomAnt&&pts.length){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs);let y0=Math.min(...ys);const y1=Math.max(...ys);if(GND())y0-=Math.max(0.004,(y1-y0)*0.6);const bw=Math.max(x1-x0,0.004),bh=Math.max(y1-y0,0.004);
  if(bw<0.6*BW()&&bh<0.6*BH()){vw=Math.max(bw*1.5,bh*1.5*W/Math.max(H,1),0.01);vh=Math.max(bh*1.8,vw*H/Math.max(W,1)*0.5,0.008);vx=(x0+x1)/2;vy=(y0+y1)/2}}
 VIEW={cx:vx,cy:vy,w:vw,h:vh}}
const sc=()=>Math.min((W-24)/VIEW.w,(H-24)/VIEW.h);
const toM=(x,y)=>{const s=sc();return[VIEW.cx+(x-W/2)/s,VIEW.cy-(y-H/2)/s]},toP=p=>{const s=sc();return[W/2+(p[0]-VIEW.cx)*s,H/2-(p[1]-VIEW.cy)*s]};
const clampB=p=>[Math.max(-BW()/2,Math.min(BW()/2,Math.round(p[0]*2000)/2000)),Math.max(-BH()/2,Math.min(BH()/2,Math.round(p[1]*2000)/2000))];
let handEdited=false;const save=()=>{handEdited=true;note='Diseño modificado a mano.';hist.push(JSON.stringify({wires,feed}));if(hist.length>60)hist.shift()};
const HINT={view:'Abre «Avanzado» y elige una herramienta para cambiar la forma a mano.',move:'Arrastra un punto para cambiar la forma. La simulación se actualiza sola.',free:'Arrastra para dibujar un trazo nuevo.',line:'Toca para poner vértices y luego «Terminar línea».',feed:'Toca un trazo para mover ahí el generador.',erase:'Toca un trazo para borrarlo.'};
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
  if(mode==='move'||mode==='view'&&false){const nv=wires.reduce((a,w)=>a+w.pts.length,0),rr=nv>16?3:5;w.pts.forEach(p=>{const q=toP(p);c.fillStyle='#fff';c.strokeStyle=blu;c.lineWidth=1.5;c.beginPath();c.arc(q[0],q[1],rr,0,7);c.fill();c.stroke()})}});
 c.fillStyle=ink;c.font='bold 11px Red Hat Text,sans-serif';c.textAlign='center';const LB=[];wires.forEach(w=>{for(let i=0;i<w.pts.length-1;i++){const a=w.pts[i],b=w.pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L*s<26)continue;const pa=toP(a),pb=toP(b),mx=(pa[0]+pb[0])/2,my=(pa[1]+pb[1])/2,hz=Math.abs(pb[0]-pa[0])>Math.abs(pb[1]-pa[1]);const t=fmt(L*1000,0);const tx=mx+(hz?(Math.hypot(mx-(feed?toP(feed.p)[0]:-1e9),my-(feed?toP(feed.p)[1]:-1e9))<40?40:0):(mx>W/2?-18:18)),ty=my+(hz?16:4);const tw=c.measureText(t).width+6;if(LB.some(r=>Math.abs(r[0]-tx)<(r[2]+tw)/2&&Math.abs(r[1]-ty)<14))continue;LB.push([tx,ty,tw]);c.fillStyle='rgba(0,0,0,0.55)';c.fillRect(tx-tw/2,ty-10,tw,13);c.fillStyle='#fff';c.fillText(t,tx,ty)}});c.textAlign='left';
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

/* ---------- parámetros, formas y cálculo en segundo plano ---------- */
let SHP='dipdob',VALS={},NAMES=null;
const EPS=()=>{const m=$('ed-mat').value;return m==='air'?1:m==='fr4'?1.6:Math.min(6,Math.max(1,+$('ed-eps').value||1))};
const KF=()=>Math.sqrt(EPS());
const CU=()=>$('ed-cu').value;
const needG=()=>GEO.SHAPES[SHP].gnd||$('ed-g').checked;
const DUAL=()=>!!GEO.SHAPES[SHP].dual,F2=()=>+$('ed-f2').value*1e6;
const P=()=>({f:F0(),f2:DUAL()?F2():null,eps:EPS(),tw:TW(),cu:CU(),BW:BW(),BH:BH(),gndH:needG()?Math.min(BH()*0.95,+$('ed-gh').value/100):null,h:H_()});
const GND=()=>GEO.GNDR(P());
const RAD=()=>CU()==='wire'?TW()/2:TW()/4;
const Rp=f=>GEO.Rp(P(),f);
const projSeg=GEO.projSeg;
const s11=z=>{const nr=z[0]-50,dr=z[0]+50,d=dr*dr+z[1]*z[1];return 10*Math.log10((nr*nr+z[1]*z[1])/d)};
function effRad(model,sol,fu,f){const Pin=0.5*sol.I.re[fu];let Pl=0;model.U.forEach((u,n)=>{const L=Math.hypot(u.q[0]-u.m[0],u.q[1]-u.m[1],u.q[2]-u.m[2]);Pl+=0.5*(sol.I.re[n]**2+sol.I.im[n]**2)*Rp(f)*L});return Pin>0?Math.max(0,1-Pl/Pin):0}
// worker
const WK={w:null,id:0,cb:{}};
function wk(){if(!WK.w){WK.w=new Worker(URL.createObjectURL(new Blob([WORKER_SRC],{type:'text/javascript'})));WK.w.onmessage=e=>{const m=e.data,c=WK.cb[m.id];if(c)c(m)}}return WK.w}
let POOL=[];
function wkCancel(){if(WK.w){WK.w.terminate();WK.w=null}WK.cb={};POOL.forEach(w=>w.terminate());POOL=[]}
// barrido repartido en varios hilos: el principal devuelve corrientes y modelo, los demás solo impedancias
function sweepPar(msg,cb){const k=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||2)-1,Math.floor(msg.freqs.length/8)));if(k<2){wkPost(msg,cb);return}
 const parts=Array.from({length:k},()=>[]);msg.freqs.forEach((f,i)=>parts[i%k].push(f));const prog=Array(k).fill(0);let done=0,main=null,sw=[],dead=false,N=0;
 const fin=()=>{if(dead||done<k)return;sw.sort((a,b)=>a[0]-b[0]);POOL.forEach(w=>w.terminate());POOL=[];cb({...main,sw})};
 parts.forEach((fr,j)=>{const w=new Worker(URL.createObjectURL(new Blob([WORKER_SRC],{type:'text/javascript'})));POOL.push(w);
  w.onmessage=e=>{const m=e.data;if(dead)return;if(m.error){dead=true;cb(m);return}if(m.progress!=null){prog[j]=m.progress;N=m.N||N;cb({progress:prog.reduce((a,b)=>a+b,0)/k,N});return}
   sw=sw.concat(m.sw);if(j===0)main=m;done++;fin()};w.postMessage({...msg,freqs:fr,part:j>0,id:1})})}
function wkPost(msg,cb){const id=++WK.id;WK.cb[id]=cb;wk().postMessage({...msg,id});return id}
// galería de formas y sus parámetros
const ICON={dip:'M10 20H90',dipdob:'M10 34V12H90V34',dipmea:'M10 20H22V10H30V30H38V10H46V30H54V10H62V30H70V10H78V20H90',fold:'M10 14H90V26H10Z',loop:'M30 4H70V36H30Z',ifa:'M14 34V14H86M26 34V14',mifa:'M14 34V12H38V30H46V12H54V30H62V12H70V30H78V12H86M24 34V12',mono:'M50 34V6',yagi:'M14 8H86M18 20H82M10 32H90',ifa2:'M14 34V10H86M28 34V10M28 22H60',dual:'M8 22H92M8 10V34M92 10V34M46 22L44 8H20M54 22L56 8H80'};
function gallery(){const g=$('shp');g.innerHTML=Object.entries(GEO.SHAPES).map(([k,S])=>`<button type="button" data-k="${k}" class="${k===SHP?'on':''}" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px;min-height:84px;width:132px"><svg viewBox="0 0 100 40" width="96" height="38"><path d="${ICON[k]}" fill="none" stroke="#c98a3a" stroke-width="4" stroke-linejoin="round"/>${GEO.SHAPES[k].gnd?'<rect x="4" y="34" width="92" height="6" fill="#7a6a4a"/>':''}</svg><span style="font-size:13px;line-height:1.2;text-align:center">${S.name}</span></button>`).join('');
 g.querySelectorAll('button').forEach(b=>b.onclick=()=>{SHP=b.dataset.k;VALS={};gallery();dualUI();params();fromParams();autoTune()})}
function dualUI(){const on=DUAL();$('tu-rl1').textContent=on?'R medida en la banda baja (Ω), con las ferritas y sin red':'Opcional: R medida en tu frecuencia (Ω), con la antena sin red';$('tu-xl1').textContent=on?'X medida en la banda baja (Ω)':'Opcional: X medida en tu frecuencia (Ω)';['ed-f2l','ed-b3l','ed-b4l','ed-pre2','tu-r2l','tu-x2l'].forEach(i=>{const e=$(i);if(e)e.style.display=on?'':'none'})}
function params(){const S=GEO.SHAPES[SHP],pp=S.params(P());pp.forEach(q=>{if(VALS[q.k]==null)VALS[q.k]=q.def});
 $('shp-p').innerHTML=pp.map(q=>`<label>${q.label} <b id="pv-${q.k}"></b><input type="number" id="pn-${q.k}" step="0.1" value="${(VALS[q.k]*1000).toFixed(1)}"> mm</label>`).join('');
 pp.forEach(q=>{const n=$('pn-'+q.k);n.addEventListener('input',()=>{const v=+n.value/1000;if(v>0){if(tuning){wkCancel();tuning=false;$('ed-sug').textContent='Ajustar a mi frecuencia'}VALS[q.k]=v;note='Medida cambiada a mano.';fromParams()}})})}
function syncParams(){trimUI();Object.entries(VALS).forEach(([k,v])=>{const n=$('pn-'+k);if(n&&document.activeElement!==n)n.value=(v*1000).toFixed(1)})}
/* ---------- prueba de recorte ---------- */
let TRIM={},BASE=null;
const TRIMS={dip:[['L',2,'las dos puntas']],dipdob:[['L',2,'las dos puntas']],dipmea:[['L',2,'las dos puntas del zigzag']],yagi:[['L',2,'las dos puntas del elemento alimentado']],
 dual:[['H1',2,'las puntas de los travesaños (banda baja)'],['L2',2,'las dos puntas del elemento corto (banda alta)']],ifa:[['L',1,'la punta del brazo']],mifa:[['L',1,'la punta del brazo']],mono:[['L',1,'la punta']],
 ifa2:[['L1',1,'la punta del brazo largo (banda baja)'],['L2',1,'la punta del brazo corto (banda alta)']]};
const trimOn=()=>Object.values(TRIM).some(v=>Math.abs(v)>1e-9);
const trimsOf=()=>SHP==='dual'&&VALS.H2>1e-4?[TRIMS.dual[0],['H2',1,'las puntas dobladas del elemento corto (banda alta)']]:TRIMS[SHP];
const effVals=()=>{const v={...VALS};(trimsOf()||[]).forEach(([k,n])=>{if(TRIM[k])v[k]=Math.max(0.0005,v[k]-n*TRIM[k]/1000)});return v};
function trimReset(){TRIM={};BASE=null;trimUI()}
function trimUI(){const el=$('trim');if(!el)return;const T=trimsOf();if(!T){el.innerHTML='<p class="exp">Esta forma no tiene puntas que recortar: se ajusta cambiando su perímetro o su largo en «Avanzado».</p>';return}
 const st=Math.max(0.1,Math.round(299792458/F0()/Math.sqrt(EPS())*1000*0.002*10)/10)>=1?1:Math.max(0.1,Math.round(299792458/F0()/Math.sqrt(EPS())*1000*0.002*10)/10);
 el.innerHTML=T.map(([k,n,lab])=>`<div class="row" style="align-items:center;margin:6px 0"><span style="flex:1 1 220px">Cortar en ${lab}: <b>${TRIM[k]>0?fmt(TRIM[k],1)+' mm cortados':TRIM[k]<0?fmt(-TRIM[k],1)+' mm agregados':'0 mm'}</b>${n>1?' en cada punta':''}</span><button type="button" data-k="${k}" data-d="${st}">Cortar ${fmt(st,1)} mm</button><button type="button" data-k="${k}" data-d="${-st}">Agregar ${fmt(st,1)} mm</button></div>`).join('')+'<div class="row"><button type="button" id="trim-rs">Deshacer los recortes</button></div>';
 el.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{if(!res||tuning)return;if(!BASE)BASE={msw:res.msw,elems:res.elems,fr:res.fr};TRIM[b.dataset.k]=Math.round(((TRIM[b.dataset.k]||0)+ +b.dataset.d)*10)/10;trimUI();fromParams(true)});
 $('trim-rs').onclick=()=>{TRIM={};trimUI();fromParams(true)}}
function trimOut(){const el=$('trim-out');if(!el||!res)return;if(!BASE||!trimOn()){el.innerHTML=BASE?'Sin recortes: igual que la original.':'Todavía no recortas nada.';return}
 const mn=(pts,fc)=>{let k=-1;pts.forEach((p,i)=>{if(Math.abs(p[0]-fc)/fc<0.12&&(k<0||p[1]<pts[k][1]))k=i});if(k<0)return null;if(k===0||k===pts.length-1)return pts[k];const [a,b,c]=[pts[k-1],pts[k],pts[k+1]],d1=(b[1]-a[1])/(b[0]-a[0]),d2=(c[1]-b[1])/(c[0]-b[0]);return d2>d1?[(a[0]+b[0])/2+((b[0]+c[0])/2-(a[0]+b[0])/2)*(-d1)/(d2-d1),b[1]]:b},at=(pts,fc)=>{let b=pts[0];pts.forEach(p=>{if(Math.abs(p[0]-fc)<Math.abs(b[0]-fc))b=p});return b[1]};
 const fs=DUAL()&&res.fd?res.fd:[res.f0];
 el.innerHTML=fs.map(fc=>{const a=mn(BASE.msw,fc),b=mn(res.msw,fc),sa=at(BASE.msw,fc),sb=at(res.msw,fc);if(!a||!b)return'';const d=(b[0]-a[0])/1e6;
  return`<div style="margin:3px 0"><b style="display:inline;font-size:inherit">${fmt(fc/1e6,2)} MHz:</b> el mínimo pasó de ${fmt(a[0]/1e6,1)} a ${fmt(b[0]/1e6,1)} MHz (${d>=0?'+':'−'}${fmt(Math.abs(d),1)} MHz). S11 en ${fmt(fc/1e6,2)} MHz: ${fmt(sa,1)} → ${fmt(sb,1)} dB${sb<-10?'':' — ya no cumple −10 dB'}.</div>`}).join('')+`<span class="exp">Cortar sube la frecuencia; agregar la baja. Resolución del barrido cerca de cada banda: ${fmt(fs[0]*0.04/(GND()?10:24)/1e6,2)} MHz.</span>`}
function fromParams(keep){if(keep!==true){TRIM={};BASE=null;trimUI()}const r=GEO.SHAPES[SHP].make(P(),effVals()),fl=GEO.fits(P(),r);$('shp-fit').textContent=fl?'⚠ '+fl+'.':'';$('shp-fit').style.color=fl?'#d33':'';
 if(!r.ws){wires=[];feed=null;res=null;draw();$('ed-ver').className='verdict bad';$('ed-ver').innerHTML=`<b>No se puede armar así</b>${r.fail}.`;return}
NAMES=r.names||null;handEdited=false;
 wires=r.ws.map(w=>({pts:w.pts.map(p=>p.slice())}));feed={wi:r.fd.wi,p:r.fd.p.slice()};res=null;draw();schedule(350)}
let tuning=false;
function autoTune(){wkCancel();tuning=true;$('ed-sug').textContent='Ajustando…';$('ed-ver').className='verdict';$('ed-ver').textContent=`Buscando el largo de ${GEO.SHAPES[SHP].name.toLowerCase()} que resuena en ${fmt(F0()/1e6,2)} MHz…`;
 wkPost({cmd:'tune',key:SHP,P:P(),vals:VALS},m=>{if(m.progress!=null){$('ed-st').textContent=`Ajustando… ${Math.round(m.progress*100)} %`;return}
  tuning=false;$('ed-sug').textContent='Ajustar a mi frecuencia';if(m.vals){VALS=m.vals;syncParams();note=m.res?`Ajustada para ${DUAL()?fmt(Math.min(F0(),F2())/1e6,2)+' y '+fmt(Math.max(F0(),F2())/1e6,2):fmt(F0()/1e6,2)} MHz.`:DUAL()?'Uno de los dos elementos no llega a resonar en ese espacio; la red lo compensa si el resultado de abajo dice que sí.':'No llega a resonar en el espacio que tienes: es lo más cerca que se puede.'}else note='No encontré un largo que funcione en ese espacio.';fromParams()})}
/* ---------- ferrita: pieza concreta y cuántas ---------- */
// Fair-Rite 2661302502, material 61, ID 5.08 mm, OD 9.0 mm, largo 19.05 mm. Z típica de su hoja de datos (una vuelta).
const FER_PN='Fair-Rite 2661302502',FER_Z=[[100e6,136],[250e6,202],[500e6,267],[1000e6,455]];
const ferZ=f=>{if(f<FER_Z[0][0]||f>FER_Z.at(-1)[0])return null;for(let i=1;i<FER_Z.length;i++)if(f<=FER_Z[i][0]){const [a,za]=FER_Z[i-1],[b,zb]=FER_Z[i],t=Math.log(f/a)/Math.log(b/a);return za*(zb/za)**t}};
function ferInfo(f){const z=ferZ(f);if(!z)return{n:0,txt:`<b>Choque en el coaxial</b>A ${fmt(f/1e6,0)} MHz la hoja de datos de las ferritas de material 61 ya no da impedancia (llega a 1 GHz), así que no te puedo decir cuántas poner. Arriba de 1 GHz usa un balun de chip entre el radio y la antena, o un balun de manga: un tubo de cobre o malla de λ/4 sobre el coaxial, unido a la malla en la punta lejana a la antena y suelto en la punta junto a la antena [ajústalo midiendo].`};
 const n=Math.max(1,Math.min(4,Math.ceil(500/z)));
 return{n,z,txt:`<b>Ferrita: ${n} × ${FER_PN}</b>Material 61, tubo de 9.0 mm por fuera, 5.08 mm por dentro, 19 mm de largo. En ${fmt(f/1e6,0)} MHz cada una da ≈ ${fmt(z,0)} Ω (interpolado de su hoja de datos: 202 Ω en 250 MHz, 267 Ω en 500 MHz, 455 Ω en 1 GHz); ${n} juntas dan ≈ ${fmt(n*z,0)} Ω contra la corriente que se sale por fuera de la malla. Entra RG-316, RG-174 y, justo, RG-58 (4.95 mm). Cómo: pasa el coaxial por dentro antes de soldarlo; ya soldado, empuja la primera contra los pads (a menos de 5 mm), pon las demás pegadas a ella y fíjalas con termoretráctil. <br><b>Qué es y dónde se consigue</b>Es un tubo de cerámica gris oscuro, duro y quebradizo, sin terminales: no se solda, solo se pasa el cable por el hoyo. Es la misma pieza que el bulto de plástico que traen los cables USB o de monitor cerca del conector, pero de un material para frecuencia más alta. Se compra por número de parte en DigiKey (1934-2661302502-ND) o Mouser, que envían a México; busca «2661302502». Si no quieres pasar el cable antes de soldar, la versión de clip que abre y cierra es la Fair-Rite 0461178181 (material 61, hoyo de 4.1 mm, 11.5 × 23 mm; su hoja de datos da unos 165 Ω en 250 MHz y de 215 a 240 Ω en 500 MHz): entra en RG-316 y RG-174 y se usan las mismas cantidades. Las ferritas sacadas de cables USB o de fuentes sirven de prueba, pero son para menos de 250 MHz y a esta frecuencia frenan menos [sin dato de hoja; mide con y sin ella]. Dibujo y pasos: <a href="index.html#ferrita">capítulo 13 del curso</a>. El coaxial debe salir derecho, perpendicular a la antena, al menos ${fmt(299792458/f/4*100,0)} cm (λ/4) antes de doblarlo.`}}
/* ---------- matching network with standard values ---------- */
const QL=40,QC=200,E24=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1];
const snap=v=>{const d=10**Math.floor(Math.log10(v));let b=E24[0]*d;for(const e of [...E24,10])if(Math.abs(Math.log(e*d/v))<Math.abs(Math.log(b/v)))b=e*d;return b};
const C_=(r,i=0)=>[r,i],cadd=(a,b)=>[a[0]+b[0],a[1]+b[1]],cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cdiv=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]};
function design(z,f){ // elements from source to antenna: {pos,k,v} v in H or F (snapped)
 if(s11(z)<-10)return[];const [R,X]=z,w=2*Math.PI*f,el=(x)=>x>0?{k:'L',v:snap(x/w)}:{k:'C',v:snap(1/(w*-x))};
 if(R<50){const Q=Math.sqrt(50/R-1),Xs=Q*R-X,Bp=Q/(R*(1+Q*Q));return[{pos:'sh',...el(-1/Bp)},{pos:'ser',...el(Xs)}]}
 const G=R/(R*R+X*X),B=-X/(R*R+X*X),Q=Math.sqrt(1/(G*50)-1),Bsh=Q*G-B;return[{pos:'ser',...el(Q*50)},{pos:'sh',...el(-1/Bsh)}]}
// red de 4 piezas para dos bandas: cuatro topologías escalera, Nelder-Mead en log(valor), luego redondeo E24 y búsqueda entre vecinos
function nm(fn,x0,it=1500){const n=x0.length;let S=[x0];for(let i=0;i<n;i++){const x=x0.slice();x[i]+=0.5;S.push(x)}let F=S.map(fn);
 for(let k=0;k<it;k++){const o=F.map((v,i)=>i).sort((a,b)=>F[a]-F[b]);S=o.map(i=>S[i]);F=o.map(i=>F[i]);if(F[n]-F[0]<1e-11)break;
  const c=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)c[j]+=S[i][j]/n;const pt=t=>c.map((v,j)=>v+t*(S[n][j]-v));
  const xr=pt(-1),fr=fn(xr);if(fr<F[0]){const xe=pt(-2),fe=fn(xe);if(fe<fr){S[n]=xe;F[n]=fe}else{S[n]=xr;F[n]=fr}}
  else if(fr<F[n-1]){S[n]=xr;F[n]=fr}else{const xc=pt(fr<F[n]?-0.5:0.5),fc=fn(xc);if(fc<Math.min(fr,F[n])){S[n]=xc;F[n]=fc}else{for(let i=1;i<=n;i++){S[i]=S[i].map((v,j)=>S[0][j]+0.5*(v-S[0][j]));F[i]=fn(S[i])}}}}
 return{x:S[0],f:F[0]}}
const TOPS2=[[['sh','C'],['ser','L'],['sh','L'],['ser','C']],[['sh','L'],['ser','C'],['sh','C'],['ser','L']],[['sh','L'],['ser','C'],['sh','L'],['ser','C']],[['sh','C'],['ser','L'],['sh','C'],['ser','L']],[['ser','L'],['sh','C'],['ser','C'],['sh','L']],[['ser','C'],['sh','L'],['ser','L'],['sh','C']]];
const LIM={L:[1,120],C:[0.5,100]}; // nH y pF que se consiguen en 0402/0603 de RF con autorresonancia arriba de la banda [rango típico, revisa la hoja de datos]
function design2(zs,fs){if(zs.every(z=>s11(z)<-10))return[];const Lmax=Math.min(LIM.L[1],500/(2*Math.PI*Math.max(...fs))*1e9),LM={L:[Math.min(1,Lmax/4),Lmax],C:LIM.C};const mk=(top,x)=>top.map(([pos,k],i)=>{const [a,b]=LM[k];return{pos,k,v:Math.exp(Math.max(Math.log(a),Math.min(Math.log(b),x[i])))*(k==='L'?1e-9:1e-12)}});
 const cost=el=>{let c=0;for(let i=0;i<2;i++){const r=net(el,fs[i],zs[i]),g=Math.hypot(r.z[0]-50,r.z[1])/Math.hypot(r.z[0]+50,r.z[1]);c+=g*g+0.3*(1-r.eta)}return c};
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;let best=null;
 for(const top of TOPS2){for(let t=0;t<14;t++){const r=nm(x=>cost(mk(top,x)),[0,1,2,3].map(()=>Math.log(1+60*rnd())));if(!best||r.f<best.f)best={f:r.f,el:mk(top,r.x)}}}
 const steps=[...E24.map(e=>e/10),...E24,...E24.map(e=>e*10),...E24.map(e=>e*100)];const okv=(k,v)=>{const u=k==='L'?1e-9:1e-12;return v/u>=LM[k][0]-1e-9&&v/u<=LM[k][1]+1e-9};let el=best.el.map(e=>({...e,v:snap(e.v)}));let c0=cost(el);
 for(let pass=0;pass<4;pass++)for(let i=0;i<el.length;i++){const u=el[i].k==='L'?1e-9:1e-12,k0=steps.findIndex(x=>Math.abs(x*u-el[i].v)/el[i].v<1e-6);for(let dk=-3;dk<=3;dk++){const k=k0+dk;if(k0<0||k<0||k>=steps.length||!dk||!okv(el[i].k,steps[k]*u))continue;const t=el.map((e,j)=>j===i?{...e,v:steps[k]*u}:e),c=cost(t);if(c<c0){c0=c;el=t}}}
 return el}
function zel(e,f){const w=2*Math.PI*f;if(e.k==='L'){const x=w*e.v;return[x/QL,x]}const x=1/(w*e.v);return[x/QC,-x]}
function net(elems,f,za){let M=[C_(1),C_(0),C_(0),C_(1)];
 for(const e of elems){const z=zel(e,f),T=e.pos==='ser'?[C_(1),z,C_(0),C_(1)]:[C_(1),C_(0),cdiv(C_(1),z),C_(1)];
  M=[cadd(cmul(M[0],T[0]),cmul(M[1],T[2])),cadd(cmul(M[0],T[1]),cmul(M[1],T[3])),cadd(cmul(M[2],T[0]),cmul(M[3],T[2])),cadd(cmul(M[2],T[1]),cmul(M[3],T[3]))]}
 const [A,B,Cc,D]=M,zL=C_(za[0],za[1]),zi=cdiv(cadd(cmul(A,zL),B),cadd(cmul(Cc,zL),D));
 const I2=cdiv(C_(1),cadd(cmul(A,zL),B)),V2=cmul(zL,I2),I1=cadd(cmul(Cc,V2),cmul(D,I2));
 const eta=(V2[0]*I2[0]+V2[1]*I2[1])/I1[0];return{z:zi,eta:elems.length?Math.min(1,eta):1}}
const fv=e=>e.k==='L'?fmt(e.v*1e9,e.v<1e-9?2:1)+' nH':(e.v<1e-9?fmt(e.v*1e12,e.v<1e-12?2:1)+' pF':fmt(e.v*1e9,1)+' nF');
function lmatchText(elems,z){if(!DUAL()&&z[0]>150&&z[0]<450&&Math.abs(z[1])<0.3*z[0])return `Impedancia de la antena: ${fmt(z[0],0)} Ω, unas cuatro veces 50 Ω. Lo normal aquí es un balun 4:1 (por ejemplo, el de media onda hecho con coaxial: un tramo de λ/2 eléctrica, ${fmt(299792458/F0()*0.66/2*1000,0)} mm de RG-58, capítulo 13). También sirve la red L de abajo.`;if(!elems.length)return`Ya está cerca de 50 Ω: conéctala directo. Centro del coaxial a la mitad A, malla a la mitad B, y ${ferInfo(F0()).n?ferInfo(F0()).n+' ferrita(s) '+FER_PN:'un balun'} pegada(s) a la antena para que la malla no radie (detalle en el paso 5).`;
 const gd=!!GND(),d=elems.map((e,i)=>`${i+1}) ${e.k==='L'?'bobina':'capacitor'} de ${fv(e)} ${e.pos==='ser'?(gd?'en serie (en la pista que va al pad 1)':'en serie (en el cable que va a la mitad A)'):(gd?'de la pista a tierra':'entre los dos cables')}`);
 if(DUAL())return `Impedancia de la antena: ${res.zd.map((q,i)=>`${fmt(res.fd[i]/1e6,2)} MHz: ${fmt(q[0],1)} ${q[1]<0?'−':'+'} j${fmt(Math.abs(q[1]),1)} Ω`).join('; ')}. Una red L adapta una sola frecuencia; para las dos a la vez van 4 piezas en escalera, del coaxial hacia la antena: ${d.join('; ')}. Valores E24. Se ajusta en el banco: ${gd?'con 0 Ω en los lugares en serie y los demás vacíos':'con las ferritas puestas y sin la red'}, mide R y X en las dos frecuencias, ponlas en el paso 6 y te da los valores nuevos.`;
 return `Impedancia de la antena: ${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω. Red L (capítulo 12), del coaxial hacia la antena: primero ${d[0]}; luego ${d[1]}. Valores ya redondeados a la serie E24. Pon las piezas pegadas a la antena y la ferrita del paso 5 en el coaxial. Deja espacio para ajustar: mide y cambia un valor a la vez.`}
function dims(){let tot=0;const arms=wires.map(w=>{let L=0;for(let i=1;i<w.pts.length;i++)L+=Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1]);tot+=L;return L});
 const xs=wires.flatMap(w=>w.pts.map(p=>p[0])),ys=wires.flatMap(w=>w.pts.map(p=>p[1]));
 $('ed-dim').textContent=`Ocupa ${fmt((Math.max(...xs)-Math.min(...xs))*1000,0)} × ${fmt((Math.max(...ys)-Math.min(...ys))*1000,0)} mm. Cobre total: ${fmt(tot*1000,0)} mm`+(NAMES&&NAMES.length===wires.length?`: ${wires.map((w,i)=>NAMES[i]+' '+fmt(arms[i]*1000,1)+' mm').join('; ')}. Todas las piezas van unidas: los dos elementos se tocan en la conexión y los travesaños cruzan la punta del elemento largo por su mitad.`:GND()&&wires.length===3?`: corto a tierra ${fmt(arms[0]*1000,1)} mm, toma ${fmt(arms[1]*1000,1)} mm y brazo ${fmt(arms[2]*1000,1)} mm, unidos entre sí y a la tierra.`:wires.length>1?` en ${wires.length} piezas (${arms.map(a=>fmt(a*1000,0)).join(', ')} mm); solo la que tiene el círculo se conecta, las otras van sueltas.`:', cortado en dos mitades por la conexión.');return arms}
function conn(elems){const comp=(x,y,c,vert)=>c.k==='L'?(vert?`<path d="M${x} ${y-18}v6 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10v6" fill="none" stroke="#121826" stroke-width="2"/>`:`<path d="M${x-18} ${y}h6 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0h6" fill="none" stroke="#121826" stroke-width="2"/>`):(vert?`<path d="M${x} ${y-18}v14M${x-10} ${y-4}h20M${x-10} ${y+4}h20M${x} ${y+4}v14" stroke="#121826" stroke-width="2"/>`:`<path d="M${x-18} ${y}h14M${x-4} ${y-10}v20M${x+4} ${y-10}v20M${x+4} ${y}h14" stroke="#121826" stroke-width="2"/>`);
 const txt=(x,y,t,a='middle',sz=13,wt=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Red Hat Text,sans-serif" font-size="${sz}" font-weight="${wt}" fill="#121826">${t}</text>`;
 let g='<svg viewBox="0 0 520 190">'+`<rect x="10" y="60" width="90" height="70" rx="8" fill="#eef1f7" stroke="#121826"/>`+txt(55,52,'Coaxial 50 Ω','middle',13,700)+txt(55,92,'pin central',)+txt(55,122,'malla (GND)')+`<rect x="110" y="72" width="26" height="46" rx="4" fill="#555"/>`+txt(123,180,ferInfo(F0()).n?ferInfo(F0()).n+' × ferrita 2661302502':'balun','middle',12);
 const yA=85,yB=115,x0=136;
 if(!elems.length)g+=`<path d="M${x0} ${yA}H400M${x0} ${yB}H400" stroke="#121826" stroke-width="2"/>`;
 else{const xp=elems.length>2?[170,225,280,335]:[220,300];let path=`M${x0} ${yB}H400`;let lastX=x0;
  elems.forEach((e,i)=>{const x=xp[i];if(e.pos==='ser'){path+=`M${lastX} ${yA}H${x-18}`;g+=comp(x,yA,e,false)+txt(x,yA-16-(elems.length>2&&i%2?14:0),(e.k==='L'?'L ':'C ')+fv(e),'middle',12,700);lastX=x+18}
   else{path+=`M${lastX} ${yA}H${x}`;lastX=x;g+=`<path d="M${x} ${yA}V${yA+7}M${x} ${yB}V${yB-7}" stroke="#121826" stroke-width="2"/><circle cx="${x}" cy="${yA}" r="3"/><circle cx="${x}" cy="${yB}" r="3"/><g transform="translate(${x} ${(yA+yB)/2}) scale(0.9) translate(${-x} ${-(yA+yB)/2})">${comp(x,(yA+yB)/2,e,true)}</g>`+txt(x,yB+30+(elems.length>2&&i%2?14:0),(e.k==='L'?'L ':'C ')+fv(e),'middle',12,700)}});
  path+=`M${lastX} ${yA}H400`;g+=`<path d="${path}" stroke="#121826" stroke-width="2" fill="none"/>`}
 g+=`<path d="M400 ${yA}L430 ${yA}L430 40H510M400 ${yB}L430 ${yB}L430 160H510" stroke="#c98a3a" stroke-width="5" fill="none"/>`+txt(505,32,'mitad A de la antena','end',12)+txt(505,182,'mitad B de la antena','end',12)+'</svg>';$('ed-conn').innerHTML=g}
const BANDS={'315':[314,316],'433.92':[433.05,434.79],'868':[863,870],'915':[902,928],'2450':[2400,2483.5],'5200':[5150,5350],'5800':[5725,5875]};


/* ---------- construcción y footprint de KiCad ---------- */
const AWG=d=>Math.round(36-39*Math.log(d/0.127)/Math.log(92));
function segLens(w){const r=[];for(let i=1;i<w.pts.length;i++)r.push(Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1])*1000);return r}
function kicadCopper(){ // origen en la toma, mm, y hacia abajo (KiCad). L: cobre [a,b,ancho,esAntena]; P: pads; S: serigrafía; T: textos
 const g=GND(),tw=TW()*1000,L=[],P=[],S=[],T=[];if(!feed)return null;const o=feed.p,K=p=>[(p[0]-o[0])*1000,-(p[1]-o[1])*1000];
 if(g){wires.forEach(w=>{for(let i=1;i<w.pts.length;i++)L.push([K(w.pts[i-1]),K(w.pts[i]),tw,1])});const ps=Math.max(tw,0.8);let k=2;
  wires.forEach((w,wi)=>{[w.pts[0],w.pts.at(-1)].forEach(p=>{if(Math.abs(p[1]-g.y1)<1e-6&&p[0]>=g.x0-1e-6&&p[0]<=g.x1+1e-6)P.push({n:wi===feed.wi?'1':String(k++),at:K(p),w:ps,h:ps,ang:0})})})}
 else{
  // polilínea alimentada; si es cerrada y la conexión cae en su primer vértice, se gira para que quede en medio
  let wp=wires[feed.wi].pts.map(q=>q.slice());{const a0=wp[0],aN=wp[wp.length-1];if(wp.length>3&&Math.hypot(a0[0]-aN[0],a0[1]-aN[1])<1e-9&&Math.hypot(a0[0]-feed.p[0],a0[1]-feed.p[1])<1e-6){const k=Math.floor(wp.length/2);wp=[...wp.slice(k),...wp.slice(1,k+1)]}}
  const w={pts:wp};let bi=0,bd=1e9;for(let i=0;i<w.pts.length-1;i++){const r=projSeg(feed.p,w.pts[i],w.pts[i+1]);if(r.d<bd-1e-12){bd=r.d;bi=i}}
  {const r=projSeg(feed.p,w.pts[bi],w.pts[bi+1]);if(r.t>1-1e-9&&bi<w.pts.length-2)bi++}
  const a=w.pts[bi],b=w.pts[bi+1],ln=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/ln,(b[1]-a[1])/ln],uK=[u[0],-u[1]];
  const c=0.95,wl=0.8,ga=Math.max(tw/2+0.45,c+0.45),t0=tw/2+1.2;
  // piezas, de la antena hacia el coaxial (res.elems va del coaxial hacia la antena)
  const el=res&&res.elems&&res.elems.length?res.elems:null,nE=el?el.length:3;
  const slots=el?el.map((e,i)=>({pos:e.pos,lab:`${e.k==='L'?'L':'C'}${i+1} ${fv(e).replace(' ','')}`})).reverse():[{pos:'sh',lab:'C3 sin poner'},{pos:'ser',lab:'R2 0 Ω'},{pos:'sh',lab:'C1 sin poner'}];
  const len=t0+0.8+slots.reduce((q,x)=>q+(x.pos==='ser'?3.4:3.0),0)+8;
  // lado: el que no choca con otro cobre de la antena
  const mk=sg=>{const n=[-uK[1]*sg,uK[0]*sg];return{n,X:(s,t)=>[s*uK[0]+t*n[0],s*uK[1]+t*n[1]]}};
  const hits=F=>{let h=0;wires.forEach(ww=>{for(let i=1;i<ww.pts.length;i++){const A=K(ww.pts[i-1]),B=K(ww.pts[i]);for(let q=0;q<=20;q++){const p=[A[0]+(B[0]-A[0])*q/20,A[1]+(B[1]-A[1])*q/20],s=p[0]*uK[0]+p[1]*uK[1],t=p[0]*F.n[0]+p[1]*F.n[1];if(Math.abs(s)<16&&t>tw/2+0.3&&t<len+70)h+=Math.abs(s)<6?4:1}}});return h};
  const F1=mk(-1),F2=mk(1),F=hits(F1)<=hits(F2)?F1:F2,X=F.X,ang=Math.atan2(-uK[1],uK[0])*180/Math.PI;
  // ¿la red y los pads del coaxial chocan con otro cobre de la antena (elementos de una Yagi, el otro lado de un plegado)?
  let compact=false;wires.forEach(ww=>{for(let i=1;i<ww.pts.length;i++){const A=K(ww.pts[i-1]),B=K(ww.pts[i]),n=Math.max(4,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/0.5));for(let q=0;q<=n;q++){const p=[A[0]+(B[0]-A[0])*q/n,A[1]+(B[1]-A[1])*q/n],sv=p[0]*uK[0]+p[1]*uK[1],tv=p[0]*F.n[0]+p[1]*F.n[1];if(sv>-3.2-tw/2&&sv<5.2+tw/2&&tv>tw/2+0.4&&tv<len+1+tw/2)compact=true}}});
  // antena cortada en la toma
  wires.forEach((ww,wi)=>{if(wi!==feed.wi){for(let i=1;i<ww.pts.length;i++)L.push([K(ww.pts[i-1]),K(ww.pts[i]),tw,1]);return}
   // se quita el tramo [s0−gm, s0+gm] medido a lo largo de la pista
   const pp=w.pts,cum=[0];for(let i=1;i<pp.length;i++)cum.push(cum[i-1]+Math.hypot(pp[i][0]-pp[i-1][0],pp[i][1]-pp[i-1][1]));
   const s0=cum[bi]+projSeg(feed.p,pp[bi],pp[bi+1]).t*(cum[bi+1]-cum[bi]),gm=ga/1000,at=sv=>{let i=1;while(i<pp.length-1&&cum[i]<sv)i++;const t=(sv-cum[i-1])/((cum[i]-cum[i-1])||1);return[pp[i-1][0]+t*(pp[i][0]-pp[i-1][0]),pp[i-1][1]+t*(pp[i][1]-pp[i-1][1])]};
   const sub=(sa,sb)=>{if(sb-sa<1e-7)return[];const q=[at(sa)];for(let i=0;i<pp.length;i++)if(cum[i]>sa+1e-9&&cum[i]<sb-1e-9)q.push(pp[i]);q.push(at(sb));return q};
   [sub(0,s0-gm),sub(s0+gm,cum[cum.length-1])].forEach(q=>{for(let i=1;i<q.length;i++)L.push([K(q[i-1]),K(q[i]),tw,1])})});
  if(compact){const ps=Math.max(tw,1);P.push({n:'1',at:X(-ga-ps/2+tw/2,0),w:ps,h:ps,ang},{n:'2',at:X(ga+ps/2-tw/2,0),w:ps,h:ps,ang});
   const ant=L.filter(l=>l[3]),xs=ant.flatMap(l=>[l[0][0],l[1][0]]),ys=ant.flatMap(l=>[l[0][1],l[1][1]]);return{L,P,S,T,tw,compact,bb:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)],g}}
  L.push([X(-ga,0),X(-c,t0),wl,0],[X(ga,0),X(c,t0),wl,0]);
  let t=t0+0.8,lastA=t0,nodeA='a0',an=3;const nodes=['a0'],pads=[];
  slots.forEach(sl=>{if(sl.pos==='sh'){const tc=t+0.75;pads.push({node:nodeA,at:X(-c,tc),w:1.0,h:1.45},{node:'2',at:X(c,tc),w:1.0,h:1.45});T.push({t:sl.lab,at:X(-c-1.2,tc),just:'right'});t+=3.0}
   else{const t1=t+0.5,t2=t1+1.9;L.push([X(-c,lastA),X(-c,t1),wl,0]);pads.push({node:nodeA,at:X(-c,t1),w:1.45,h:1.0});nodeA='a'+nodes.length;nodes.push(nodeA);pads.push({node:nodeA,at:X(-c,t2),w:1.45,h:1.0});T.push({t:sl.lab,at:X(-c-1.2,(t1+t2)/2),just:'right'});lastA=t2;t+=3.4}});
  const tx=t+1;L.push([X(-c,lastA),X(-c,tx+1.25),wl,0]);pads.push({node:nodeA,at:X(-c,tx+1.25),w:1.2,h:2.5});
  L.push([X(c,t0),X(c,tx-0.6),wl,0],[X(c,tx-0.6),X(c+2,tx+0.5),wl,0]);pads.push({node:'2',at:X(c+2,tx+3),w:2.8,h:6});
  const name={};nodes.forEach(q=>{name[q]=q===nodeA?'1':String(an++)});name['2']='2';
  pads.forEach(p=>P.push({n:name[p.node],at:p.at,w:p.w,h:p.h,ang}));
  // coaxial y ferritas dibujados en serigrafía
  const cs=1.0,r=1.3,tc0=tx+6.5,fi=ferInfo(F0()),nb=Math.max(1,fi.n||0);
  S.push([X(cs-r,tc0),X(cs-r,tc0+8+20*nb+10)],[X(cs+r,tc0),X(cs+r,tc0+8+20*nb+10)]);
  for(let k2=0;k2<nb;k2++){const ta=tc0+2+k2*19.5,tb=ta+19;S.push([X(cs-4.5,ta),X(cs+4.5,ta)],[X(cs+4.5,ta),X(cs+4.5,tb)],[X(cs+4.5,tb),X(cs-4.5,tb)],[X(cs-4.5,tb),X(cs-4.5,ta)])}
  T.push({t:'1 = centro del coaxial',at:X(c+5.5,tx+1),just:'left'},{t:'2 = malla',at:X(c+5.5,tx+3),just:'left'},{t:fi.n?`${fi.n} x ferrita 2661302502`:'balun (ver paso 5)',at:X(cs+5.5,tc0+6),just:'left'},{t:'coaxial RG-316 / RG-174',at:X(cs+5.5,tc0+8+20*nb+6),just:'left'})}
 const ant=L.filter(l=>l[3]),xs=ant.flatMap(l=>[l[0][0],l[1][0]]),ys=ant.flatMap(l=>[l[0][1],l[1][1]]);return{L,P,S,T,tw,bb:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)],g}}
function feedView(){const el=$('pcbv');if(!el)return;const k=kicadCopper();if(k&&k.compact){el.innerHTML='<p class="exp" style="padding:8px;color:#121826">En esta antena no hay lugar en el mismo plano para la red y los pads del coaxial: chocarían con otro cobre de la antena. El footprint trae solo el pad 1 y el pad 2 en el corte. El coaxial llega perpendicular a la tarjeta, por un barreno junto al corte: centro al pad 1, malla al pad 2. Si lleva red, va en una tarjeta aparte pegada a ese punto.</p>';return}if(!k||k.g){el.innerHTML='<p class="exp" style="padding:8px">Esta forma va sobre el plano de tierra: la conexión es el pad 1 al borde de la tierra (ver el footprint).</p>';return}
 const xs=k.P.map(p=>p.at[0]),ys=k.P.map(p=>p.at[1]),down=Math.max(...ys)>0;let x0=Math.min(...xs)-14,x1=Math.max(...xs)+20,y0=down?-6:Math.min(...ys)-14,y1=down?Math.max(...ys)+14:6;
 const W=x1-x0,H=y1-y0,sc=Math.min(520/W,560/H),X=x=>(x-x0)*sc,Y=y=>(y-y0)*sc;let g=`<svg viewBox="0 0 ${W*sc} ${H*sc}" style="background:#0b1a12;overflow:hidden">`;
 for(const [a,b2,w] of k.L)g+=`<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b2[0])}" y2="${Y(b2[1])}" stroke="#c83434" stroke-width="${w*sc}" stroke-linecap="round"/>`;
 for(const [a,b2] of k.S)g+=`<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b2[0])}" y2="${Y(b2[1])}" stroke="#bbb" stroke-width="1.2"/>`;
 for(const p of k.P)g+=`<g transform="translate(${X(p.at[0])} ${Y(p.at[1])}) rotate(${-(p.ang||0)})"><rect x="${-p.w*sc/2}" y="${-p.h*sc/2}" width="${p.w*sc}" height="${p.h*sc}" fill="#e0a030"/><text x="0" y="0" text-anchor="middle" font-size="${Math.min(p.w,p.h)*sc*0.8}" font-family="Red Hat Text,sans-serif" fill="#121826" font-weight="700" dominant-baseline="central">${p.n}</text></g>`;
 for(const t of k.T)g+=`<text x="${X(t.at[0])}" y="${Y(t.at[1])}" dominant-baseline="central" text-anchor="${t.just==='right'?'end':'start'}" font-size="${1.5*sc}" font-family="Red Hat Text,sans-serif" fill="#eee">${t.t}</text>`;
 const yb=down?y1-2:y0+5;g+=`<line x1="${X(x0+2)}" y1="${Y(yb)}" x2="${X(x0+12)}" y2="${Y(yb)}" stroke="#fff" stroke-width="2"/><text x="${X(x0+7)}" y="${Y(yb)-5}" text-anchor="middle" font-size="${1.5*sc}" fill="#fff" font-family="Red Hat Text,sans-serif">10 mm</text></svg>`;el.innerHTML=g}
function kicadMod(){const k=kicadCopper();if(!k)return null;const f=F0()/1e6,t=SHP,nm=(DUAL()?`ANT_${SHP==='ifa2'?'IFA':'DIPOLO'}_2BANDAS_${String(Math.round(Math.min(f,F2()/1e6)*100)/100).replace('.','p')}_${String(Math.round(Math.max(f,F2()/1e6)*100)/100).replace('.','p')}MHz`:null)||`ANT_${({dip:'DIPOLO',dipdob:'DIPOLO_DOBLADO',dipmea:'DIPOLO_MEANDRO',fold:'DIPOLO_PLEGADO',loop:'LAZO',yagi:'YAGI',ifa:'IFA',mifa:'MIFA',mono:'MONOPOLO'})[t]||'ANTENA'}_${String(Math.round(f*100)/100).replace('.','p')}MHz`;
 const n=v=>(Math.round(v*1e4)/1e4).toFixed(4),cl=Math.max(2,0.05*299792458/F0()*1000),fx=a=>{a=((a%360)+360)%360;return a>90&&a<=270?a-180:a};
 let o=`(footprint "${nm}" (version 20221018) (generator antenas)\n  (layer "F.Cu")\n  (descr "Antena ${fmt(f,2)} MHz, pista ${n(k.tw)} mm, εeff ${fmt(EPS(),2)}. Pad 1 = centro del coaxial, pad 2 = malla. Generado en wero1414.github.io/antenas")\n  (attr smd exclude_from_pos_files exclude_from_bom)\n`;
 o+=`  (fp_text reference "ANT**" (at ${n(k.bb[0])} ${n(k.bb[1]-2)}) (layer "F.SilkS") (effects (font (size 1 1) (thickness 0.15))))\n  (fp_text value "${nm}" (at ${n(k.bb[0])} ${n(k.bb[3]+2.5)}) (layer "F.Fab") (effects (font (size 1 1) (thickness 0.15))))\n`;
 for(const [a,b,w] of k.L)o+=`  (fp_line (start ${n(a[0])} ${n(a[1])}) (end ${n(b[0])} ${n(b[1])}) (stroke (width ${n(w)}) (type solid)) (layer "F.Cu"))\n`;
 for(const [a,b] of k.S)o+=`  (fp_line (start ${n(a[0])} ${n(a[1])}) (end ${n(b[0])} ${n(b[1])}) (stroke (width 0.15) (type solid)) (layer "F.SilkS"))\n`;
 for(const q of k.T)o+=`  (fp_text user "${q.t}" (at ${n(q.at[0])} ${n(q.at[1])}) (layer "F.SilkS") (effects (font (size 0.8 0.8) (thickness 0.12)) (justify ${q.just})))\n`;
 const x0=k.bb[0]-cl,y0=k.bb[1]-cl,x1=k.bb[2]+cl,y1=k.g?Math.max(...k.P.map(p=>p.at[1])):k.bb[3]+cl;
 o+=`  (fp_rect (start ${n(x0)} ${n(y0)}) (end ${n(x1)} ${n(y1)}) (stroke (width 0.1) (type dash)) (fill none) (layer "Dwgs.User"))\n  (fp_text user "Sin cobre en ninguna capa dentro de este rectangulo (salvo esta antena y su red)" (at ${n((x0+x1)/2)} ${n(y0-1)}) (layer "Dwgs.User") (effects (font (size 0.8 0.8) (thickness 0.12))))\n`;
 if(k.g)o+=`  (fp_line (start ${n(x0)} ${n(y1)}) (end ${n(x1)} ${n(y1)}) (stroke (width 0.2) (type solid)) (layer "Dwgs.User"))\n  (fp_text user "Borde del plano de tierra (GND)" (at ${n((x0+x1)/2)} ${n(y1+1.2)}) (layer "Dwgs.User") (effects (font (size 0.8 0.8) (thickness 0.12))))\n`;
 const all=[...k.L.flatMap(l=>[l[0],l[1]]),...k.P.map(p=>p.at),...k.S.flatMap(l=>[l[0],l[1]])],cx0=Math.min(x0,...all.map(p=>p[0]-2)),cy0=Math.min(y0,...all.map(p=>p[1]-2)),cx1=Math.max(x1,...all.map(p=>p[0]+2)),cy1=Math.max(y1,...all.map(p=>p[1]+2));
 o+=`  (fp_rect (start ${n(cx0)} ${n(cy0)}) (end ${n(cx1)} ${n(cy1)}) (stroke (width 0.05) (type solid)) (fill none) (layer "F.CrtYd"))\n`;
 for(const p of k.P)o+=`  (pad "${p.n}" smd rect (at ${n(p.at[0])} ${n(p.at[1])}${p.ang?' '+n(fx(p.ang)):''}) (size ${n(p.w)} ${n(p.h)}) (layers "F.Cu" "F.Paste" "F.Mask"))\n`;
 return{name:nm,txt:o+')\n'}}
$('kc-cp').onclick=async()=>{const r=kicadMod(),b=$('kc-cp');if(!r)return;let ok=false;try{await navigator.clipboard.writeText(r.txt);ok=true}catch(e){const t=document.createElement('textarea');t.value=r.txt;t.style.position='absolute';t.style.left='-9999px';document.body.appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(_){}t.remove()}
 const o=b.textContent;b.textContent=ok?'Copiado: pégalo en KiCad con Ctrl+V':'No se pudo copiar: usa Descargar';setTimeout(()=>b.textContent=o,2500)};
$('kc-fp').onclick=()=>{const r=kicadMod();if(!r)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r.txt],{type:'text/plain'}));a.download=r.name+'.kicad_mod';a.click()};
function buildText(){const g=GND(),t=SHP,f=F0(),wire=CU()==='wire',d=TW()*1000,h=H_(),le=299792458/f/KF();let o='';
 const lens=wires.map(segLens),fedLen=lens[feed?feed.wi:0].reduce((a,b)=>a+b,0);
 const NM=NAMES&&NAMES.length===wires.length?NAMES:(t==='ifa'||t==='mifa')&&wires.length===3?['corto a tierra','toma','brazo']:null;const tramo=wires.map((w,i)=>`${NM?NM[i]+': ':wires.length>1?(i===(feed?feed.wi:0)?'pieza con la conexión':'pieza suelta '+(i+1))+': ':''}${lens[i].map(v=>fmt(v,1)).join(' → ')} mm`).join('; ');
 const fi=ferInfo(f),ne=res&&res.elems?res.elems.length:0;
 if(!g&&wire){o=`<b>Con alambre</b>Alambre de cobre de ${fmt(d,1)} mm (≈ calibre AWG ${AWG(d)}). Tramos, en orden de punta a punta: ${tramo}. Corta cada mitad 5 mm más largo para soldar y recorta midiendo (paso 6). Deja 2 mm de hueco en la conexión.<br><b>Conector</b>SMA hembra de panel: la mitad A al pin central y la mitad B al cuerpo del conector (o al ojal de tierra)${ne?'; las piezas de la red van soldadas al aire entre el SMA y la antena, en el orden del dibujo de abajo':''}.<br>${fi.txt}`}
 else if(!g&&(kicadCopper()||{}).compact){o=`<b>En PCB</b>Pista de ${fmt(d,2)} mm en la capa de arriba, sobre FR-4 de 1.6 mm (simulado con εeff ${fmt(EPS(),2)}). Tramos: ${tramo}. Sin cobre en ninguna capa debajo ni alrededor de la antena.<br><b>Dónde va el cable</b>La red y los pads grandes del coaxial no caben en el plano sin tocar otro cobre de la antena, así que el footprint trae solo dos pads en el corte: pad 1 = centro del coaxial, pad 2 = malla. Lleva el coaxial perpendicular a la tarjeta por un barreno junto al corte.<br>${fi.txt}`}
 else if(!g){o=`<b>En PCB</b>Pista de ${fmt(d,2)} mm en la capa de arriba, sobre FR-4 de 1.6 mm (simulado con εeff ${fmt(EPS(),2)}). Tramos: ${tramo}. Descarga el footprint de abajo. Sin cobre en ninguna capa debajo ni alrededor de la antena (rectángulo punteado del footprint).<br><b>Dónde va el cable</b>En la conexión, la antena se corta y salen dos pistas de 0.8 mm perpendiculares a ella. Sobre esas pistas están los pads 0805 de ${ne?`la red (${ne} piezas, con su valor escrito junto a cada una)`:'una red π para ajustar: R2 de 0 Ω en serie y C1, C3 sin poner'}. Al final están los pads del coaxial: pad 1 (1.2 × 2.5 mm) para el centro y pad 2 (2.8 × 6 mm) para la malla. Pela el RG-316 así: 3 mm de centro y 5 mm de malla; el centro va acostado sobre el pad 1 y la malla, peinada hacia un lado, sobre el pad 2. El dibujo de serigrafía marca por dónde sale el coaxial y dónde van las ferritas.${f>1e9?` <b style="color:#d33">Ojo:</b> en ${fmt(f/1e9,2)} GHz los ≈ 15 mm de pista entre la antena y la red ya son ${fmt(0.015/(299792458/f)*Math.sqrt(EPS()),2)} λ y cambian la impedancia que ve la red: los valores son el punto de partida, ajústalos midiendo (paso 6).`:''}<br>${fi.txt}`}
 else{o=`<b>En PCB</b>Pista de ${fmt(d,2)} mm, FR-4 de 1.6 mm (simulado con εeff ${fmt(EPS(),2)}). Tramos: ${tramo}. El plano de tierra de tu tarjeta es la otra mitad de la antena: tiene que llegar justo a la línea «Borde del plano de tierra» del footprint, y del borde hacia la antena no puede haber cobre en ninguna capa.<br><b>Conexión</b>Pad 1 = señal: llévale una pista de 50 Ω desde el radio o desde un conector U.FL o SMA (calculadora de pista en el capítulo 7.4). ${t==='mono'?'':'Pad 2 = GND: conéctalo al plano de tierra. '}${ne>2?`Entre la pista de 50 Ω y el pad 1 van las ${ne} piezas de la red de abajo, en ese orden, con las piezas «entre los dos cables» conectadas del nodo a tierra.`:'Deja junto al pad 1 lugar para una red π de 3 componentes 0402 para ajustar ya armada (paso 6); si no se usa, va una resistencia de 0 Ω en serie.'}<br><b>Capas</b>En 2 capas: plano de tierra en las dos caras, unidas con vías a lo largo del borde frente a la antena, a no más de ${fmt(Math.min(5,299792458e3/F0()/Math.sqrt(4.4)/20),1)} mm entre vías (λ/20 en FR-4, regla práctica). En 4 capas: lo mismo en las 4. En la zona de la antena no va cobre en ninguna capa. JLCPCB hace por omisión tarjetas de 1.6 mm, que es lo que calcula el sitio; con otro grosor la frecuencia se mueve un poco: mide y usa «Guardar como calibración» en el paso 6.`}
 if(h!=null){const r=h/le;o+=`<br><b>Placa reflectora</b>Placa metálica paralela, a ${fmt(h*1000,0)} mm detrás (${fmt(r,2)} λ), más grande que la antena, sostenida con separadores de nylon.`+(()=>{const ph=Math.cos(4*Math.PI*r);if(r<0.04)return ` <b style="color:#d33">Ojo:</b> a ${fmt(r,2)} λ la placa está demasiado cerca: la R cae casi a cero. Pon la placa a ≈ λ/4 = ${fmt(le/4*1000,1)} mm.`;if(ph>0)return ` <b style="color:#d33">Ojo:</b> a ${fmt(r,2)} λ la onda que rebota en la placa regresa al frente casi al revés y le resta (pasa cerca de cada múltiplo de λ/2). Pon la placa a ≈ λ/4 = ${fmt(le/4*1000,1)} mm.`;return r>0.3?` A ${fmt(r,2)} λ funciona, pero el patrón saca lóbulos extra; lo normal es ≈ λ/4 = ${fmt(le/4*1000,1)} mm.`:''})()}
 $('bld').className='verdict';$('bld').innerHTML=o}

/* ---------- simulation ---------- */
let job=0,timer=null;
const schedule=(ms=250)=>{clearTimeout(timer);timer=setTimeout(run,ms)};
function run(){if(tuning)return;if(!wires.length){$('ed-st').textContent='Elige una forma o dibuja un trazo.';return}
 if(!feed||feed.wi>=wires.length){feed=midFeed(0)}
 const f0=F0(),h=H_(),b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6,fs=[];for(let i=0;i<=30;i++)fs.push(f0*(0.7+0.6*i/30));if(b2>b1)for(let i=0;i<=6;i++)fs.push(b1+(b2-b1)*i/6);for(let i=0;i<=12;i++)fs.push(f0*(0.95+0.1*i/12));fs.push(f0);
 if(DUAL()){const f2=F2(),lo=Math.min(f0,f2),hi=Math.max(f0,f2),b3=+$('ed-b3').value*1e6,b4=+$('ed-b4').value*1e6;fs.length=0;for(let i=0;i<=40;i++)fs.push(lo*0.85+(hi*1.15-lo*0.85)*i/40);for(const fc of [lo,hi])for(let i=0;i<=12;i++)fs.push(fc*(0.97+0.06*i/12));for(const [a,b] of [[b1,b2],[b3,b4]])if(b>a)for(let i=0;i<=6;i++)fs.push(a+(b-a)*i/6);fs.push(f0,f2)}
 {const nd=GND()?10:24;for(const fc of (DUAL()?[f0,F2()]:[f0]))for(let i=0;i<=nd;i++)fs.push(fc*(0.98+0.04*i/nd))}
 const F=[...new Set(fs.map(x=>Math.round(x)))].sort((a,b)=>a-b),t0=performance.now(),PP=P();wkCancel();
 $('ed-st').textContent='Calculando…';
 sweepPar({cmd:'sweep',P:PP,ws:wires,fd:feed,freqs:F,f0},m=>{if(m.progress!=null){$('ed-st').textContent=`Calculando ${m.N} segmentos… ${Math.round(m.progress*100)} %`;return}
  if(m.error){$('ed-st').textContent=m.error;return}
  const model=m.model,fu=m.fu,sol={I:m.I,k:2*Math.PI*f0*KF()/299792458},z=m.sw.find(q=>q[0]===Math.round(f0))[1];
  const D=MOM.directivity(model,sol,h),er=effRad(model,sol,fu,f0),SI=MOM.segCurrents(model,sol);let Imax=0;
  const cur=model.segs.map((sg,k)=>{const v=SI[k];Imax=Math.max(Imax,v);return{a:model.nodes[sg.a],b:model.nodes[sg.b],I:v,g:sg.wi>=m.ntr}});
  res={sw:m.sw,z,D,h,cur,Imax,f0,er};show(performance.now()-t0,model.U.length)})}
function quick(){}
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
 let elems;if(DUAL()){const f2=F2(),fd=[f0,f2].sort((a,b)=>a-b),zd=fd.map(fq=>sw.find(q=>q[0]===Math.round(fq))[1]);res.fd=fd;res.zd=zd;elems=design2(zd,fd)}else elems=design(z,f0);if(BASE&&trimOn())elems=BASE.elems;res.elems=elems;const m0=net(elems,f0,z),sm=s11(m0.z),gr=gm+10*Math.log10(Math.max(er,1e-6))+10*Math.log10(m0.eta)+10*Math.log10(1-10**(sm/10));res.gr=gr;
 $('o-gr').textContent=fmt(gr,2)+' dBi';
 const msw=sw.map(p=>[p[0],s11(net(elems,p[0],p[1]).z)]);res.msw=msw;const r1=range(msw,-10,f0);
 $('o-ms').textContent=fmt(sm,1)+' dB';$('o-mbw').textContent=r1?fmt(r1[0]/1e6,1)+'–'+fmt(r1[1]/1e6,1)+' MHz ('+fmt((r1[1]-r1[0])/1e6,1)+' MHz)':'no llega a −10 dB';$('o-ml').textContent=fmt((1-m0.eta)*100,1)+' %';
 const B2=DUAL()?[+$('ed-b3').value*1e6,+$('ed-b4').value*1e6]:null,inb=msw.filter(p=>(p[0]>=b1-1&&p[0]<=b2+1)||(B2&&p[0]>=B2[0]-1&&p[0]<=B2[1]+1)),ok=inb.length&&inb.every(p=>p[1]<-10),worst=inb.length?Math.max(...inb.map(p=>p[1])):NaN;
 dualPanel(D,er);
 $('o-band').textContent=!inb.length?'—':ok?`sí (peor: ${fmt(worst,1)} dB)`:`no (peor: ${fmt(worst,1)} dB)`;
 const arms=dims(),Lf=DUAL()&&VALS.L2&&F0()>F2()?VALS.L2*1000:arms[feed?feed.wi:0]*1000,ftr=(fr||f0);$('o-trim').textContent=`≈ ${fmt(ftr/1e6*2/Lf,2)} MHz`;
 res.fr=fr;res.Lf=Lf;tuneCfg();tune();buildText();feedView();trimOut();bwPanel();$('o-m').textContent=lmatchText(elems,z);conn(elems);verdict(z,f0,gm,dir,er,m0.eta,ok,r1);link();
 $('ed-st').textContent=(note?note+' ':'')+`(${N} segmentos, ${F_len()} frecuencias, ${fmt(ms/1000,1)} s)`;
 draw();mkInit();mkRead();plotS11();plotSmith();plotPat()}
const F_len=()=>res?res.sw.length:0;
function dualPanel(D,er){const el=$('dual-out');if(!DUAL()||!res.fd){el.innerHTML='';el.style.display='none';return}el.style.display='';
 const bands=[[+$('ed-b1').value*1e6,+$('ed-b2').value*1e6],[+$('ed-b3').value*1e6,+$('ed-b4').value*1e6]],bf=fq=>bands.find(b=>fq>=b[0]-2e6&&fq<=b[1]+2e6)||[fq,fq];
 const rows=res.fd.map((fq,i)=>{const za=res.zd[i],m=net(res.elems,fq,za),sm=s11(m.z),rr=range(res.msw,-10,fq),b=bf(fq),cov=rr&&rr[0]<=b[0]&&rr[1]>=b[1];
  const zt=`${fmt(za[0],1)} ${za[1]<0?'−':'+'} j${fmt(Math.abs(za[1]),1)} Ω`,cv=rr?fmt(rr[0]/1e6,1)+'–'+fmt(rr[1]/1e6,1)+' MHz'+(b[1]>b[0]?(cov?' (cubre tu banda)':' (no cubre tu banda de '+fmt(b[0]/1e6,2)+'–'+fmt(b[1]/1e6,2)+')'):''):'no llega a −10 dB';
  return`<div style="margin-top:8px"><b style="display:inline;font-size:17px">${fmt(fq/1e6,2)} MHz</b><br>Antena sola: ${zt}, S11 ${fmt(s11(za),1)} dB<br>Con la red: <b style="display:inline;font-size:inherit">S11 ${fmt(sm,1)} dB</b>, cubre ${cv}; se pierde en la red el ${fmt((1-m.eta)*100,0)} %</div>`}).join('');
 el.innerHTML=`<b>Las dos bandas</b>${rows}<span class="exp" style="display:block;margin-top:8px">La ganancia, el patrón y los demás números de arriba son en ${fmt(F0()/1e6,2)} MHz (la primera frecuencia del paso 1). Intercambia las dos frecuencias para verlos en la otra banda.</span>`}
function verdict(z,f,gm,dir,er,eta,ok,r1){const el=$('ed-ver'),s=s11(z),tot=er*eta;let cls,t,d;const nf=$('shp-fit').textContent.replace('⚠ ','');if(nf&&!handEdited){el.className='verdict bad';el.innerHTML=`<b>No cabe en el espacio que pusiste.</b>Para ${fmt(f/1e6,2)} MHz esta forma ${nf}. ${GND()?`Sobre una tarjeta con plano de tierra, a ${fmt(f/1e6,0)} MHz una antena impresa necesita alrededor de ${fmt(0.25*299792458/f/Math.sqrt(EPS())*1000,0)} mm de brazo: si no cabe ni en meandro, usa una antena de chip o una helicoidal de alambre con su diseño de referencia.`:'Agranda el espacio en el paso 2, o abre «Avanzado» y prueba otra forma.'}`;return}
 if(DUAL()&&res.fd){const bands=[[+$('ed-b1').value*1e6,+$('ed-b2').value*1e6],[+$('ed-b3').value*1e6,+$('ed-b4').value*1e6]],bf=fq=>bands.find(b=>fq>=b[0]-2e6&&fq<=b[1]+2e6)||[fq,fq];
  const st=res.fd.map((fq,i)=>{const m=net(res.elems,fq,res.zd[i]),r=range(res.msw,-10,fq),b=bf(fq);return{fq,s:s11(m.z),r,b,cov:r&&r[0]<=b[0]&&r[1]>=b[1]}});
  const all=st.every(q=>q.cov),both=st.every(q=>q.s<-10);cls=all&&tot>0.6?'ok':both?'mid':'bad';
  t=all?(tot<0.6?`Adapta las dos bandas, pero sale poca potencia: el espacio es chico para ${fmt(res.fd[0]/1e6,0)} MHz.`:`Sí, en las dos bandas${res.elems.length?`, con ${res.elems.length} piezas entre el coaxial y la antena`:''}.`):both?'Funciona en las dos frecuencias, pero no cubre completa alguna de las bandas:':'No llega a adaptar las dos bandas.';
  d=(all?'':st.filter(q=>!q.cov).map(q=>q.r?` en ${fmt(q.fq/1e6,2)} MHz cubre ${fmt(q.r[0]/1e6,1)}–${fmt(q.r[1]/1e6,1)} y tu banda es ${fmt(q.b[0]/1e6,1)}–${fmt(q.b[1]/1e6,1)}.`:` en ${fmt(q.fq/1e6,2)} MHz no baja de −10 dB.`).join('')+' Para ensanchar: pista más ancha o más espacio.')+` Sale como onda alrededor de ${fmt(tot*100,0)} % en ${fmt(f/1e6,2)} MHz.`;
  el.className='verdict '+cls;el.innerHTML=`<b>${t}</b>${d}`;return}
 if(s<-10){cls=ok?'ok':'mid';t=ok?'Sí: se conecta directo al coaxial de 50 Ω y cubre tu banda.':'Se conecta directo, pero no cubre toda tu banda.'}
 else if(tot>0.6&&ok){cls='ok';t=DUAL()?'Sí, en las dos bandas, con 4 componentes entre el coaxial y la antena (paso 5).':'Sí, con dos componentes entre el coaxial y la antena (paso 5).'}
 else if(tot>0.6){cls='mid';t=DUAL()?'Con la red funciona en las dos frecuencias, pero no cubre completas las dos bandas: son muy angostas.':'Con la red funciona en tu frecuencia, pero no cubre toda la banda: es muy angosta.'}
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
cv.addEventListener('pointerdown',e=>{if(mode==='view')return;const p=pos(e),tol=16/sc();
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
$('ed-clear').onclick=()=>{save();wires=[];feed=null;res=null;draw();$('ed-st').textContent='Elige una forma arriba o dibuja un trazo.'};
document.querySelectorAll('#ed-mode [data-m]').forEach(b=>b.onclick=()=>{endStroke();mode=b.dataset.m;cv.style.touchAction='none';document.querySelectorAll('#ed-mode [data-m]').forEach(x=>x.classList.toggle('on',x===b));hint();draw()});
$('ed-sug').onclick=autoTune;
['ed-bw','ed-bh'].forEach(i=>$(i).addEventListener('change',()=>{wires.forEach(w=>w.pts=w.pts.map(clampB));if(feed)feed.p=clampB(feed.p);resize();schedule()}));
['ed-f','ed-f2','ed-b3','ed-b4','ed-w','ed-h','ed-r','ed-cu','ed-mat','ed-eps','ed-b1','ed-b2','ed-g','ed-gh'].forEach(i=>$(i).addEventListener('change',()=>{if(!handEdited)fromParams();$('ed-hl').style.display=$('ed-r').value==='1'?'':'none';$('ed-epsl').style.display=$('ed-mat').value==='custom'?'':'none';hint();res=null;draw();schedule()}));
let GSEL=0;
function pickShape(){const le=299792458/F0()/Math.sqrt(EPS()),m=Math.max(0.001,TW()),w=BW()-2*m,h=BH()-2*m;if(GSEL&&CU()!=='wire')return w>=0.25*le?'ifa':'mifa';if(w>=0.5*le)return'dip';if(w+2*h>=0.56*le)return'dipdob';return'dipmea'}
let NB=1;const bandOf=f=>{const bb=BANDS[String(+f)];return bb?bb.slice():[+(f*0.998).toFixed(2),+(f*1.002).toFixed(2)]};
function go(){const f1=+$('sm-f1').value,f2=+$('sm-f2').value;let msg='';
 const pcb=$('ed-cu').value!=='wire',gs=pcb&&GSEL;$('ed-g').checked=!!gs;if(gs){const fr=Math.max(0.2,+$('sm-free').value/10);$('ed-gh').value=Math.max(0.5,+$('ed-bh').value-fr).toFixed(2)}
 $('sm-pcb').style.display=pcb?'':'none';$('sm-freel').style.display=gs?'':'none';
 $('sm-gx').innerHTML=!pcb?'':gs?`La antena va en la orilla de la tarjeta, en la zona sin cobre; el plano de tierra del resto de la tarjeta es la otra mitad de la antena. El número de capas no cambia el cálculo mientras en esa zona no haya cobre en ninguna capa (2 o 4).`:`Sin cobre debajo de la antena en ninguna capa. Si dejas tierra en la capa de abajo debajo de la antena, deja de radiar: con FR-4 de 1.6 mm un dipolo de 433 MHz baja de 57 Ω a 0.1 Ω y uno de 2.45 GHz de 57 Ω a 0.6 Ω (método de momentos del sitio), y casi toda la potencia se va en calor.`;

 {const fm=Math.max(f1,NB===2&&f2>0?f2:0),pcb=$('ed-cu').value!=='wire',le=299792.458/fm/(pcb?Math.sqrt(1.6):1);$('ed-w').value=(pcb&&GSEL?Math.min(1,Math.max(0.3,le/150)):pcb?Math.min(3,Math.max(0.5,le/50),Math.max(0.5,Math.min(+$('ed-bw').value,+$('ed-bh').value)*10/20)):Math.min(2,Math.max(0.8,le/60))).toFixed(1)}
 if(!(f1>0)){$('sm-fn').textContent='Escribe la frecuencia.';return}
 if(NB===2&&f2>0&&Math.abs(f2-f1)>1e-6){const lo=Math.min(f1,f2),hi=Math.max(f1,f2),bl=bandOf(lo),bh=bandOf(hi);
  if(hi/lo<1.3){const fc=Math.sqrt(bl[0]*bh[1]);$('ed-f').value=fc.toFixed(2);$('ed-b1').value=bl[0];$('ed-b2').value=bh[1];SHP=pickShape();msg=`${fmt(lo,2)} y ${fmt(hi,2)} MHz están a menos de 30 % una de otra: no se hace una antena de dos bandas, sino una sola antena centrada en ${fmt(fc,1)} MHz que tiene que cubrir de ${fmt(bl[0],2)} a ${fmt(bh[1],2)} MHz. Abajo dice si le alcanza el ancho de banda.`}
  else{$('ed-f').value=f1;$('ed-f2').value=f2;const b1=bandOf(f1),b2=bandOf(f2);$('ed-b1').value=b1[0];$('ed-b2').value=b1[1];$('ed-b3').value=b2[0];$('ed-b4').value=b2[1];SHP=gs?'ifa2':'dual';msg=gs?`F invertida con dos brazos sobre el borde de la tierra: el largo para ${fmt(lo,2)} MHz y el corto, que sale de la toma a media altura, para ${fmt(hi,2)} MHz. La red de 4 piezas termina de adaptar las dos bandas.`:`Dos elementos en el mismo punto de conexión: el largo, con travesaños en las puntas, para ${fmt(lo,2)} MHz y el corto para ${fmt(hi,2)} MHz, más una red de 4 piezas que adapta las dos bandas.`}}
 else{$('ed-f').value=f1;const b=bandOf(f1);$('ed-b1').value=b[0];$('ed-b2').value=b[1];SHP=pickShape()}
 $('sm-fn').textContent=msg;VALS={};handEdited=false;hint();gallery();dualUI();params();fromParams();autoTune()}
document.querySelectorAll('#sm-nb button').forEach(b=>b.onclick=()=>{NB=+b.dataset.n;$('sm-2').style.display=NB===2?'':'none';document.querySelectorAll('#sm-nb button').forEach(x=>x.classList.toggle('on',x===b));go()});
document.querySelectorAll('.sm-pre').forEach(r=>r.querySelectorAll('button').forEach(b=>b.onclick=()=>{$(r.dataset.t).value=b.dataset.f;r.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));go()}));
['sm-f1','sm-f2'].forEach(i=>$(i).addEventListener('change',go));
document.querySelectorAll('#sm-g button').forEach(b=>b.onclick=()=>{GSEL=+b.dataset.g;document.querySelectorAll('#sm-g button').forEach(x=>x.classList.toggle('on',x===b));go()});
$('sm-free').addEventListener('change',go);
document.querySelectorAll('#sm-how button').forEach(b=>b.onclick=()=>{const pcb=b.dataset.h==='pcb';$('ed-cu').value=pcb?'35':'wire';$('ed-mat').value=pcb?'fr4':'air';document.querySelectorAll('#sm-how button').forEach(x=>x.classList.toggle('on',x===b));go()});
$('sm-go').onclick=()=>{$('ed-hl').style.display=$('ed-r').value==='1'?'':'none';go();$('ed-st').scrollIntoView({block:'start'})};
$('ed-f').addEventListener('change',()=>{const v=String(+$('ed-f').value),bb=BANDS[v];if(bb){$('ed-b1').value=bb[0];$('ed-b2').value=bb[1]}else{$('ed-b1').value=(+v*0.998).toFixed(2);$('ed-b2').value=(+v*1.002).toFixed(2)}});


function tuneCfg(){if(!res)return;const f0=res.f0/1e6,b1=+$('ed-b1').value,b2=+$('ed-b2').value,r=res.msw?null:null;
 const lo=Math.floor(f0*0.8),hi=Math.ceil(f0*1.2);
 $('tu-cfg').className='verdict';$('tu-cfg').innerHTML=`<b>Configura el analizador así</b>Modo: Reflexión → Pérdida de retorno (Return Loss), y luego Carta de Smith.<br>Inicio ${lo} MHz · Fin ${hi} MHz · el máximo de puntos que dé tu equipo.<br>Calibra OSL (abierto, corto, carga) en la punta del cable que vas a conectar a la antena.<br>${DUAL()?`Para ver las dos bandas: Inicio ${Math.floor(Math.min(f0,F2()/1e6)*0.85)} MHz · Fin ${Math.ceil(Math.max(f0,F2()/1e6)*1.15)} MHz. Marcadores: M1 en ${fmt(Math.min(f0,F2()/1e6),2)} MHz y M2 en ${fmt(Math.max(f0,F2()/1e6),2)} MHz. El elemento largo (con travesaños) mueve la banda baja y el corto la alta: ajusta cada uno por separado, primero el largo.`:`Marcadores: M1 en ${fmt(f0,2)} MHz, M2 en ${fmt(b1,2)} MHz, M3 en ${fmt(b2,2)} MHz.`} Línea límite en 10 dB.<br>Mide con la antena ya en su caja y lejos de tus manos. Lo que esperas ver según el cálculo: el mínimo en ${res.fr?fmt(res.fr/1e6,1):'—'} MHz${EPS()!==1?' (ya con tu εeff)':''}.`}
function tune(){if(!res)return;const f0=res.f0/1e6,fm=+$('tu-f').value,rl=+$('tu-rl').value,R=$('tu-r').value,X=$('tu-x').value,out=$('tu-out');let h='';
 if(fm>0){const L=res.Lf,dL=L*(fm/f0-1),tip=Math.abs(dL)/2,frs=res.fr?res.fr/1e6:f0;
  if(Math.abs(fm-f0)/f0<0.003)h+=`<b>La frecuencia ya está bien</b> (a ${fmt(Math.abs(fm-f0),2)} MHz de la tuya).`;
  else if(fm<f0)h+=`<b>Está larga: corta ≈ ${fmt(tip,1)} mm en cada punta.</b> El mínimo está ${fmt(f0-fm,2)} MHz abajo de tu frecuencia. Empieza cortando la mitad (≈ ${fmt(tip/2,1)} mm por punta), mide y repite: es más fácil quitar que volver a poner.`;
  else h+=`<b>Está corta: agrega ≈ ${fmt(tip,1)} mm en cada punta.</b> El mínimo está ${fmt(fm-f0,2)} MHz arriba de tu frecuencia. Solda alambre en las puntas o usa los trucos de abajo.`;
  h+=` (Cálculo: el largo cambia en proporción a la frecuencia, como en un dipolo; en un meandro el cobre necesario es mayor, así que ajusta por pasos.) Con tu medición, la εeff de tu material sería ${fmt(EPS()*(frs/fm)**2,3)} (ahorita uso ${fmt(EPS(),2)}).`;
  if(rl>0&&rl<10)h+=` El mínimo solo baja ${fmt(rl,1)} dB: aunque la frecuencia quede bien, falta adaptar. Mide R y X y ponlas arriba.`}
 const R2=$('tu-r2').value,X2=$('tu-x2').value;
 if(DUAL()&&R!==''&&X!==''&&R2!==''&&X2!==''){const fl=Math.min(res.f0,F2()),fh=Math.max(res.f0,F2()),zs=[[+R,+X],[+R2,+X2]],el=design2(zs,[fl,fh]);
  h+=`<br><br><b>Red de 4 piezas para lo que mediste</b> (${fmt(fl/1e6,2)} MHz: ${fmt(zs[0][0],1)} ${zs[0][1]<0?'−':'+'} j${fmt(Math.abs(zs[0][1]),1)} Ω; ${fmt(fh/1e6,2)} MHz: ${fmt(zs[1][0],1)} ${zs[1][1]<0?'−':'+'} j${fmt(Math.abs(zs[1][1]),1)} Ω): `+(el.length?el.map((e,i)=>`${i+1}) ${e.k==='L'?'bobina':'capacitor'} de ${fv(e)} ${e.pos==='ser'?'en serie':'entre los dos cables'}`).join('; ')+` (del coaxial hacia la antena, E24). Con eso: ${[fl,fh].map((fq,i)=>fmt(fq/1e6,2)+' MHz '+fmt(s11(net(el,fq,zs[i]).z),1)+' dB').join(', ')}.`:'las dos ya están cerca de 50 Ω, conéctala directo.')}
 else if(R!==''&&X!==''){const z=[+R,+X],el=design(z,res.f0),m=net(el,res.f0,z);h+=`<br><br><b>Red para lo que mediste (${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω):</b> `+(el.length?el.map(e=>`${e.k==='L'?'bobina':'capacitor'} de ${fv(e)} ${e.pos==='ser'?'en serie':'entre los dos cables'}`).join(', luego ')+` (del coaxial hacia la antena, valores E24). Con eso: S11 ≈ ${fmt(s11(m.z),1)} dB.`:'ya está cerca de 50 Ω, conéctala directo.')}
 out.className='verdict'+(h?'':'');out.innerHTML=h||'Escribe lo que mides arriba.'}
['tu-f','tu-rl','tu-r','tu-x','tu-r2','tu-x2'].forEach(i=>$(i).addEventListener('input',tune));
$('tu-k').onclick=()=>{if(!res||!(+$('tu-f').value>0))return;const frs=res.fr?res.fr/1e6:res.f0/1e6,ne=EPS()*(frs/+$('tu-f').value)**2;$('ed-mat').value='custom';$('ed-eps').value=ne.toFixed(3);$('ed-epsl').style.display='';$('tu-f').value='';$('tu-rl').value='';$('ed-sug').click()};


function bwPanel(){if(!res)return;const th=+$('ed-thr').value,f0=res.f0,b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6;
 const a=range(res.sw.map(p=>[p[0],s11(p[1])]),th,f0),m=range(res.msw,th,f0),need=b2-b1;
 const show=(r)=>!r?'no llega':`${fmt((r[1]-r[0])/1e6,(r[1]-r[0])<1e7?2:1)} MHz${r[2]||r[3]?' o más':''} (${fmt(100*(r[1]-r[0])/f0,1)} %) · ${fmt(r[0]/1e6,1)}–${fmt(r[1]/1e6,1)}`;
 $('bw-a').textContent=show(a);$('bw-m').textContent=res.elems.length?show(m):'igual: no lleva red';$('bw-n').textContent=need>0?fmt(need/1e6,2)+' MHz ('+fmt(100*need/f0,2)+' %)':'—';
 const best=res.elems.length?m:a,Q=best?f0/(best[1]-best[0]):null;$('bw-q').textContent=Q?fmt(Q,0):'—';
 let t=`El ancho de banda es el rango de frecuencias donde rebota poco. Depende del Q de la antena (capítulo 4): una antena chica, pegada a metal o de pista angosta guarda mucha energía cerca y tiene Q alto, o sea banda angosta. `;
 if(best&&need>0){const ok=best[0]<=b1&&best[1]>=b2;t+=ok?`Cubre tu banda con ${fmt(((best[1]-best[0])-need)/1e6,2)} MHz de sobra. Ese margen es el que absorbe la desintonía de la caja, la mano o el FR-4: si es menor que unos porcentajes de la frecuencia, ajústala midiendo (paso 6).`:`No cubre tu banda.`}
 else if(!best)t+='No baja del umbral en ningún punto.';
 if(!best||(best&&need>0&&!(best[0]<=b1&&best[1]>=b2))||(Q&&Q>100))t+=' Para ensanchar: pista o alambre más ancho («Grueso del alambre o ancho de la pista», en Avanzado), alejarla del metal, darle más espacio para que no se doble o haga meandro, o cambiar a una forma de banda ancha (dipolo grueso, bowtie). La red L no ensancha: solo adapta en una frecuencia, y con Q alto la banda adaptada queda más angosta.';
 $('bw-t').textContent=t}
$('ed-thr').addEventListener('change',bwPanel);

/* ---------- plots ---------- */
const sc11=$('ed-s11'),q1=sc11.getContext('2d'),pc=$('ed-pat'),q2=pc.getContext('2d'),smc=$('ed-sm'),q3=smc.getContext('2d');
// marcadores: se arrastran en la carta de Smith o en S11; frecuencia interpolada entre puntos del barrido
let MK=[],MKA=0,SMG=null,S1G=null;
function mkInit(){if(!res)return;const f0=res.f0,b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6;MK=DUAL()&&res.fd?[res.fd[0],res.fd[1],f0]:[f0,b2>b1?b1:f0*0.98,b2>b1?b2:f0*1.02];MK=MK.map(f=>Math.min(res.sw.at(-1)[0],Math.max(res.sw[0][0],f)))}
function zAtF(f){const sw=res.sw;let i=1;while(i<sw.length-1&&sw[i][0]<f)i++;const a=sw[i-1],b=sw[i],t=Math.max(0,Math.min(1,(f-a[0])/((b[0]-a[0])||1)));return[a[1][0]+(b[1][0]-a[1][0])*t,a[1][1]+(b[1][1]-a[1][1])*t]}
const gOf=z=>cdiv([z[0]-50,z[1]],[z[0]+50,z[1]]);
function mkRead(){const el=$('mk-out');if(!el||!res)return;const zs=z=>`${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω`,sw=z=>{const g=Math.hypot(...gOf(z));return fmt((1+g)/(1-g),2)};
 el.innerHTML=MK.map((f,i)=>{const za=zAtF(f),zm=net(res.elems,f,za).z;return`<div style="margin:2px 0${i===MKA?';font-weight:600':''}">M${i+1} · ${fmt(f/1e6,2)} MHz — con la red: ${zs(zm)}, S11 ${fmt(s11(zm),1)} dB, ROE ${sw(zm)} · antena sola: ${zs(za)}, S11 ${fmt(s11(za),1)} dB</div>`}).join('')}
const MKC=['#ffffff','#5ad1ff','#ffd24a'];
function plotS11(){const [w,hh]=fit(sc11,q1);q1.clearRect(0,0,w,hh);if(!res)return;const {sw,f0,msw}=res,m=30,f1=sw[0][0],f2=sw.at(-1)[0],x=f=>m+(f-f1)/(f2-f1)*(w-m-8),y=d=>8+(-d/30)*(hh-30);S1G={m,w,f1,f2};
 const b1=+$('ed-b1').value*1e6,b2=+$('ed-b2').value*1e6;q1.fillStyle=col('--line');if(b2>b1)q1.fillRect(x(b1),8,Math.max(2,x(b2)-x(b1)),hh-30);if(DUAL()){const b3=+$('ed-b3').value*1e6,b4=+$('ed-b4').value*1e6;if(b4>b3)q1.fillRect(x(b3),8,Math.max(2,x(b4)-x(b3)),hh-30)}
 q1.strokeStyle=col('--line');q1.fillStyle=col('--mut');q1.font='11px Red Hat Text,sans-serif';for(const d of [0,-10,-20,-30]){q1.beginPath();q1.moveTo(m,y(d));q1.lineTo(w-8,y(d));q1.stroke();q1.fillText(d,4,y(d)+4)}
 q1.fillText(fmt(f1/1e6,0)+' MHz',m,hh-4);q1.textAlign='right';q1.fillText(fmt(f2/1e6,0)+' MHz',w-8,hh-4);q1.textAlign='left';
 const line=(pts,cl,lw)=>{q1.strokeStyle=cl;q1.lineWidth=lw;q1.beginPath();pts.forEach((p,i)=>{const d=Math.max(-30,p[1]);i?q1.lineTo(x(p[0]),y(d)):q1.moveTo(x(p[0]),y(d))});q1.stroke()};
 line(sw.map(p=>[p[0],s11(p[1])]),col('--mut'),1.5);if(BASE&&trimOn()){q1.setLineDash([5,4]);line(BASE.msw,'#ffffff',1.5);q1.setLineDash([])}line(msw,col('--acc'),2.5);q1.lineWidth=1;
 MK.forEach((f,i)=>{const d=Math.max(-30,s11(net(res.elems,f,zAtF(f)).z)),X=x(f);q1.strokeStyle=MKC[i];q1.setLineDash([3,3]);q1.beginPath();q1.moveTo(X,8);q1.lineTo(X,hh-22);q1.stroke();q1.setLineDash([]);q1.fillStyle=MKC[i];q1.beginPath();q1.arc(X,y(d),5,0,7);q1.fill();q1.font='bold 11px Red Hat Text,sans-serif';q1.fillText('M'+(i+1),X+5,18+12*i)})}
function plotSmith(){const [w,hh]=fit(smc,q3);q3.clearRect(0,0,w,hh);if(!res)return;const R=Math.min(w,hh)/2-12,cx=w/2,cy=hh/2,P=g=>[cx+g[0]*R,cy-g[1]*R];SMG={R,cx,cy};
 q3.save();q3.beginPath();q3.arc(cx,cy,R,0,7);q3.clip();q3.strokeStyle=col('--line');q3.lineWidth=1;for(const r of [0.2,0.5,1,2,5]){q3.beginPath();q3.arc(cx+r/(1+r)*R,cy,R/(1+r),0,7);q3.stroke()}
 for(const x of [0.2,0.5,1,2,5])for(const sg of [1,-1]){q3.beginPath();q3.arc(cx+R,cy-sg*R/x,R/x,0,7);q3.stroke()}q3.beginPath();q3.moveTo(cx-R,cy);q3.lineTo(cx+R,cy);q3.stroke();
 q3.setLineDash([4,4]);q3.strokeStyle=col('--mut');q3.beginPath();q3.arc(cx,cy,R*0.3162,0,7);q3.stroke();q3.setLineDash([]);q3.restore();q3.strokeStyle=col('--mut');q3.beginPath();q3.arc(cx,cy,R,0,7);q3.stroke();
 q3.fillStyle=col('--mut');q3.font='11px Red Hat Text,sans-serif';q3.fillText('−10 dB',cx+R*0.22,cy-R*0.24);
 const tr=(pts,cl,lw)=>{q3.strokeStyle=cl;q3.lineWidth=lw;q3.beginPath();pts.forEach((z,i)=>{const p=P(gOf(z));i?q3.lineTo(...p):q3.moveTo(...p)});q3.stroke()};
 tr(res.sw.map(p=>p[1]),col('--mut'),1.5);tr(res.sw.map(p=>net(res.elems,p[0],p[1]).z),col('--acc'),2.5);
 MK.forEach((f,i)=>{const za=zAtF(f),zm=net(res.elems,f,za).z;for(const [z,r] of [[za,4],[zm,7]]){const p=P(gOf(z));q3.fillStyle=MKC[i];q3.strokeStyle='#121826';q3.lineWidth=1.5;q3.beginPath();q3.arc(p[0],p[1],r,0,7);q3.fill();q3.stroke()}const p=P(gOf(zm));q3.fillStyle=MKC[i];q3.font='bold 12px Red Hat Text,sans-serif';q3.fillText('M'+(i+1),p[0]+9,p[1]-8)});q3.lineWidth=1}
function mkSmith(e,down){if(!res||!SMG)return;const r=smc.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,{R,cx,cy}=SMG;
 if(down){let bi=-1,bd=28;MK.forEach((f,i)=>{const z=net(res.elems,f,zAtF(f)).z,g=gOf(z),d=Math.hypot(cx+g[0]*R-px,cy-g[1]*R-py);if(d<bd){bd=d;bi=i}});if(bi>=0)MKA=bi}
 const g=[(px-cx)/R,(cy-py)/R];let best=null;const pts=res.sw.map(p=>[p[0],gOf(net(res.elems,p[0],p[1]).z)]);
 for(let i=1;i<pts.length;i++){const a=pts[i-1][1],b=pts[i][1],dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1e-12;let t=((g[0]-a[0])*dx+(g[1]-a[1])*dy)/L2;t=Math.max(0,Math.min(1,t));const d=Math.hypot(a[0]+t*dx-g[0],a[1]+t*dy-g[1]);if(!best||d<best.d)best={d,f:pts[i-1][0]+t*(pts[i][0]-pts[i-1][0])}}
 if(best){MK[MKA]=best.f;plotSmith();plotS11();mkRead()}}
function mkS11(e,down){if(!res||!S1G)return;const r=sc11.getBoundingClientRect(),px=e.clientX-r.left,{m,w,f1,f2}=S1G,f=Math.min(f2,Math.max(f1,f1+(px-m)/(w-m-8)*(f2-f1)));
 if(down){let bi=0,bd=1e99;MK.forEach((q,i)=>{const d=Math.abs(q-f);if(d<bd){bd=d;bi=i}});MKA=bi}MK[MKA]=f;plotSmith();plotS11();mkRead()}
for(const [cvs,fn] of [[smc,mkSmith],[sc11,mkS11]]){let dn=false;cvs.addEventListener('pointerdown',e=>{dn=true;cvs.setPointerCapture(e.pointerId);fn(e,true)});cvs.addEventListener('pointermove',e=>{if(dn)fn(e,false)});cvs.addEventListener('pointerup',()=>{dn=false});cvs.style.cursor='crosshair'}
function plotPat(){const [w,hh]=fit(pc,q2);q2.clearRect(0,0,w,hh);if(!res)return;const {D}=res,cx=w/2,cy=hh/2,R=Math.min(w,hh)/2-16,r=g=>Math.max(0,(g+20)/32)*R;
 q2.strokeStyle=col('--line');q2.fillStyle=col('--mut');q2.font='11px Red Hat Text,sans-serif';for(const g of [-20,-10,0,10]){q2.beginPath();q2.arc(cx,cy,Math.max(1,r(g)),0,7);q2.stroke();q2.fillText(g+' dBi',cx+3,cy-r(g)-2)}
 q2.textAlign='right';q2.fillText('frente',cx-4,12);q2.fillText('atrás',cx-4,hh-4);q2.textAlign='left';
 [[0,col('--acc')],[Math.PI/2,col('--blu')]].forEach(([ph,cl])=>{q2.strokeStyle=cl;q2.lineWidth=2.5;q2.beginPath();for(let i=0;i<=144;i++){const psi=i*2*Math.PI/144;let th=psi,p=ph;if(psi>Math.PI){th=2*Math.PI-psi;p=ph+Math.PI}const g=D(Math.min(th,Math.PI-1e-6),p),rr=r(g),X=cx+rr*Math.sin(psi),Y=cy-rr*Math.cos(psi);i?q2.lineTo(X,Y):q2.moveTo(X,Y)}q2.stroke()});q2.lineWidth=1}
{const ro=new ResizeObserver(()=>{plotS11();plotSmith();plotPat()});ro.observe(pc);ro.observe(smc)}
hint();cv.style.touchAction='pan-y';trimUI();gallery();dualUI();params();resize();fromParams();setTimeout(autoTune,50);
}
