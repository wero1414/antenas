{
const $=id=>document.getElementById(id);const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const cv=$('ed-cv'),c=cv.getContext('2d');let W=0,H=0;
const fit=(el,ctx)=>{const r=el.getBoundingClientRect(),d=devicePixelRatio||1;el.width=r.width*d;el.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);return[r.width,r.height]};
let wires=[],feed=null,mode='move',cur=null,res=null,hist=[],note='';
const BW=()=>+$('ed-bw').value/100,BH=()=>+$('ed-bh').value/100,TW=()=>+$('ed-w').value/1000,F0=()=>+$('ed-f').value*1e6;
const H_=()=>$('ed-r').value==='1'?+$('ed-h').value/1000:null;
const lam=()=>299792458/F0();
const sc=()=>Math.min((W-24)/BW(),(H-24)/BH());
const toM=(x,y)=>{const s=sc();return[(x-W/2)/s,-(y-H/2)/s]},toP=p=>{const s=sc();return[W/2+p[0]*s,H/2-p[1]*s]};
const clampB=p=>[Math.max(-BW()/2,Math.min(BW()/2,Math.round(p[0]*2000)/2000)),Math.max(-BH()/2,Math.min(BH()/2,Math.round(p[1]*2000)/2000))];
const save=()=>{note='Diseño modificado a mano.';hist.push(JSON.stringify({wires,feed}));if(hist.length>60)hist.shift()};
const HINT={move:'Arrastra un punto para cambiar la forma. La simulación se actualiza sola.',free:'Arrastra para dibujar un trazo nuevo.',line:'Toca para poner vértices y luego «Terminar línea».',feed:'Toca un trazo para mover ahí el generador.',erase:'Toca un trazo para borrarlo.'};
function hint(){$('ed-hint').textContent=HINT[mode]+` λ = ${fmt(lam()*100,1)} cm; λ/2 = ${fmt(lam()*50,1)} cm. Rejilla de 1 cm.`}

/* ---------- drawing ---------- */
function draw(){[W,H]=[cv.clientWidth,cv.clientHeight];c.clearRect(0,0,W,H);const s=sc(),mut=col('--mut'),ln=col('--line'),acc=col('--acc'),blu=col('--blu'),ink=col('--ink');
 const [x0,y0]=toP([-BW()/2,BH()/2]);c.fillStyle='#1f6b3a';c.globalAlpha=0.25;c.fillRect(x0,y0,BW()*s,BH()*s);c.globalAlpha=1;
 if(s*0.01>=6){c.strokeStyle=ln;c.lineWidth=1;c.beginPath();for(let x=Math.ceil(-BW()*50);x<=BW()*50;x++){const X=W/2+x*0.01*s;c.moveTo(X,y0);c.lineTo(X,y0+BH()*s)}for(let y=Math.ceil(-BH()*50);y<=BH()*50;y++){const Y=H/2-y*0.01*s;c.moveTo(x0,Y);c.lineTo(x0+BW()*s,Y)}c.stroke()}
 c.strokeStyle=mut;c.lineWidth=1;c.strokeRect(x0,y0,BW()*s,BH()*s);
 const wpx=Math.max(2,TW()*s);c.lineCap='round';c.lineJoin='round';
 wires.forEach((w,wi)=>{const cu=res&&res.cur[wi];
  if(cu){for(let i=0;i<cu.pts.length-1;i++){const a=toP(cu.pts[i]),b=toP(cu.pts[i+1]),v=(cu.I[i]+cu.I[i+1])/2/res.Imax;c.strokeStyle=`rgba(224,17,95,${0.3+0.7*v})`;c.lineWidth=wpx+5*v;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}}
  else{c.strokeStyle='#c98a3a';c.lineWidth=wpx;c.beginPath();w.pts.forEach((p,i)=>{const q=toP(p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke()}
  if(mode==='move')w.pts.forEach(p=>{const q=toP(p);c.fillStyle='#fff';c.strokeStyle=blu;c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],5,0,7);c.fill();c.stroke()})});
 c.fillStyle=ink;c.font='bold 11px Red Hat Text,sans-serif';c.textAlign='center';wires.forEach(w=>{for(let i=0;i<w.pts.length-1;i++){const a=w.pts[i],b=w.pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L*s<26)continue;const pa=toP(a),pb=toP(b),mx=(pa[0]+pb[0])/2,my=(pa[1]+pb[1])/2,hz=Math.abs(pb[0]-pa[0])>Math.abs(pb[1]-pa[1]);const t=fmt(L*1000,0);const tx=mx+(hz?(Math.hypot(mx-(feed?toP(feed.p)[0]:-1e9),my-(feed?toP(feed.p)[1]:-1e9))<40?40:0):(mx>W/2?-18:18)),ty=my+(hz?16:4);c.fillStyle='rgba(0,0,0,0.55)';const tw=c.measureText(t).width+6;c.fillRect(tx-tw/2,ty-10,tw,13);c.fillStyle='#fff';c.fillText(t,tx,ty)}});c.textAlign='left';
 if(cur&&cur.length){c.strokeStyle=blu;c.lineWidth=wpx;c.beginPath();cur.forEach((p,i)=>{const q=toP(p);i?c.lineTo(...q):c.moveTo(...q)});c.stroke()}
 if(feed){const q=toP(feed.p);c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill();c.stroke();c.fillStyle='#121826';c.font='bold 13px Red Hat Text,sans-serif';c.textAlign='center';c.fillText('~',q[0],q[1]+4);c.textAlign='left'}
 c.fillStyle=mut;c.font='12px Red Hat Text,sans-serif';c.fillText(`${fmt(BW()*100,1)} × ${fmt(BH()*100,1)} cm`+(H_()!=null?` · placa a ${fmt(H_()*1000,0)} mm detrás`:''),x0+4,y0-6>10?y0-6:y0+14)}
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

/* ---------- MoM wrappers ---------- */
function discretize(ws,fd,fmax){const step=Math.max(Math.min(299792458/fmax/40,0.02),TW()*1.5);let fu=null;
 const out=ws.map(w=>{const P=[w.pts[0]];for(let i=1;i<w.pts.length;i++){const a=w.pts[i-1],b=w.pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)continue;const n=Math.max(1,Math.ceil(L/step));for(let k=1;k<=n;k++)P.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  if(P.length===2)P.splice(1,0,[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2]);return{pts:P}}).filter(w=>w.pts.length>2);
 const model=MOM.build(out,TW()/4);
 if(fd){let best=1e9;model.U.forEach((u,i)=>{if(u.wi!==fd.wi)return;const d=Math.hypot(u.p[0]-fd.p[0],u.p[1]-fd.p[1]);if(d<best){best=d;fu=i}})}
 return{model,fu,out}}
function zin(sol,fu){const r=sol.I.re[fu],i=sol.I.im[fu],d=r*r+i*i;return[r/d,-i/d]}
const s11=z=>{const nr=z[0]-50,dr=z[0]+50,d=dr*dr+z[1]*z[1];return 10*Math.log10((nr*nr+z[1]*z[1])/d)};
function zAt(ws,fd,f){const d=discretize(ws,fd,f);if(d.fu==null)return null;return zin(MOM.solve(d.model,f,[{u:d.fu,V:1}],H_()),d.fu)}

/* ---------- suggest: pick a shape that fits and tune its length to X=0 ---------- */
function suggest(){const f=F0(),l=lam();let make,lo,hi,kind;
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

/* ---------- matching network (L) from Z to 50 Ω at f ---------- */
const QL=40,QC=200;
function eff(R,Xs){return R/(R+Math.abs(Xs)/(Xs>0?QL:QC))}
function lmatch(z,f){const [R,X]=z,w=2*Math.PI*f,val=x=>x>0?`bobina de ${fmt(x/w*1e9,1)} nH`:`capacitor de ${fmt(1/(w*-x)*1e12,1)} pF`;
 if(R<=0)return'—';if(Math.abs(R-50)<5&&Math.abs(X)<10)return'Ya está cerca de 50 Ω: conéctala directo, centro del coaxial a un lado del generador y malla al otro, con una ferrita en el coaxial pegada a la antena (capítulo 13).';
 if(R<50){const Q=Math.sqrt(50/R-1),Xs=Q*R-X,Bp=Q/(R*(1+Q*Q));
  return `R = ${fmt(R,1)} Ω es menor que 50, así que usa una red L (capítulo 12): en serie con la antena, una ${val(Xs)}; después, entre el centro y la malla del coaxial, un ${val(-1/Bp)}. Ferrita en el coaxial pegada a la antena (capítulo 13). Usa el valor comercial más cercano y ajusta midiendo. Eficiencia estimada con bobina de Q = ${QL} y capacitor de Q = ${QC} [valores típicos, sin verificar]: ${fmt(eff(R,Xs)*100,0)} %.`}
 const G=R/(R*R+X*X),B=-X/(R*R+X*X),Q=Math.sqrt(1/(G*50)-1),Bsh=Q*G-B,Xs=Q*50;
 return `R = ${fmt(R,1)} Ω es mayor que 50, así que usa una red L (capítulo 12): entre los dos lados de la antena, ${Bsh>0?'un '+val(-1/Bsh):'una '+val(-1/Bsh)}; después, en serie hacia el centro del coaxial, una ${val(Xs)}. Ferrita en el coaxial pegada a la antena (capítulo 13). Usa el valor comercial más cercano y ajusta midiendo.`}


function dims(){let tot=0;const arms=wires.map(w=>{let L=0;for(let i=1;i<w.pts.length;i++)L+=Math.hypot(w.pts[i][0]-w.pts[i-1][0],w.pts[i][1]-w.pts[i-1][1]);tot+=L;return L});
 const xs=wires.flatMap(w=>w.pts.map(p=>p[0])),ys=wires.flatMap(w=>w.pts.map(p=>p[1]));
 $('ed-dim').textContent=`Ocupa ${fmt((Math.max(...xs)-Math.min(...xs))*1000,0)} × ${fmt((Math.max(...ys)-Math.min(...ys))*1000,0)} mm. Cobre total: ${fmt(tot*1000,0)} mm`+(wires.length>1?` en ${wires.length} piezas (${arms.map(a=>fmt(a*1000,0)).join(', ')} mm); solo la que tiene el círculo se conecta, las otras van sueltas.`:', cortado en dos mitades por la conexión.')}
function verdict(z,f,sw,gm,dir){const el=$('ed-ver'),s=s11(z),[R,X]=z;let lo=null,hi=null;sw.forEach(p=>{if(s11(p[1])<-10){if(lo==null)lo=p[0];hi=p[0]}});
 let cls,t,d;const e=R>0?effOf(z,f):0;
 if(s<-10){cls='ok';t='Sí: se conecta directo al coaxial de 50 Ω.';d=`En ${fmt(f/1e6,2)} MHz rebota ${100*10**(s/10)<0.1?'menos de 0.1':fmt(100*10**(s/10),1)} % de la potencia. Cubre de ${fmt(lo/1e6,1)} a ${fmt(hi/1e6,1)} MHz.`}
 else if(e>0.7){cls='mid';t='Sí, pero necesita dos componentes entre el coaxial y la antena.';d=`Su impedancia es ${fmt(R,1)} ${X<0?'−':'+'} j${fmt(Math.abs(X),1)} Ω, no 50 Ω. Con la red del paso 4 se aprovecha alrededor de ${fmt(e*100,0)} % de la potencia [estimado con bobinas de Q = 40].`}
 else{cls='bad';t='Casi no: el espacio es muy chico para esta frecuencia.';d=`Necesita una red con una bobina grande y se perdería alrededor de ${fmt((1-e)*100,0)} % de la potencia en ella [estimado]. Dale más espacio: para ${fmt(f/1e6,0)} MHz, un dipolo recto mide ${fmt(0.47*299792458/f*100,1)} cm.`}
 el.className='verdict '+cls;el.innerHTML=`<b>${t}</b>${d} Radia más fuerte ${dir}, con ${fmt(gm,1)} dBi.`}
function effOf(z,f){const [R,X]=z;if(R>=50)return 0.95;const Q=Math.sqrt(50/R-1),Xs=Q*R-X;return R/(R+Math.abs(Xs)/(Xs>0?QL:QC))}
function conn(z,f){const [R,X]=z,w=2*Math.PI*f,lab=x=>x>0?{k:'L',v:fmt(x/w*1e9,1)+' nH'}:{k:'C',v:fmt(1/(w*-x)*1e12,1)+' pF'};
 const direct=s11(z)<-10;let ser=null,sh=null,shFirst=false;
 if(!direct){if(R<50){const Q=Math.sqrt(50/R-1);ser=lab(Q*R-X);sh=lab(-1/(Q/(R*(1+Q*Q))))}else{const G=R/(R*R+X*X),B=-X/(R*R+X*X),Q=Math.sqrt(1/(G*50)-1);sh=lab(-1/(Q*G-B));ser=lab(Q*50);shFirst=true}}
 const comp=(x,y,c,vert)=>{const t=c.k==='L'?(vert?`<path d="M${x} ${y-18}v6 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10v6" fill="none" stroke="#121826" stroke-width="2"/>`:`<path d="M${x-18} ${y}h6 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0h6" fill="none" stroke="#121826" stroke-width="2"/>`):(vert?`<path d="M${x} ${y-18}v14M${x-10} ${y-4}h20M${x-10} ${y+4}h20M${x} ${y+4}v14" stroke="#121826" stroke-width="2"/>`:`<path d="M${x-18} ${y}h14M${x-4} ${y-10}v20M${x+4} ${y-10}v20M${x+4} ${y}h14" stroke="#121826" stroke-width="2"/>`);return t};
 const txt=(x,y,t,a='middle',sz=13,wt=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Red Hat Text,sans-serif" font-size="${sz}" font-weight="${wt}" fill="#121826">${t}</text>`;
 let g='<svg viewBox="0 0 520 190">';
 // coax
 g+=`<rect x="10" y="60" width="90" height="70" rx="8" fill="#eef1f7" stroke="#121826"/>`+txt(55,52,'Coaxial 50 Ω','middle',13,700)+txt(55,92,'centro')+txt(55,122,'malla');
 g+=`<rect x="110" y="72" width="26" height="46" rx="4" fill="#555"/>`+txt(123,148,'ferrita');
 const yA=85,yB=115,x0=136;
 if(direct){g+=`<path d="M${x0} ${yA}H400M${x0} ${yB}H400" stroke="#121826" stroke-width="2"/>`}
 else{const xs=shFirst?300:220,xp=shFirst?220:300;
  g+=`<path d="M${x0} ${yA}H${xs-18}M${xs+18} ${yA}H400M${x0} ${yB}H400" stroke="#121826" stroke-width="2"/>`+comp(xs,yA,ser,false)+txt(xs,yA-16,(ser.k==='L'?'bobina ':'capacitor ')+ser.v,'middle',13,700);
  g+=`<path d="M${xp} ${yA}V${yA+7}M${xp} ${yB}V${yB-7}" stroke="#121826" stroke-width="2"/><circle cx="${xp}" cy="${yA}" r="3"/><circle cx="${xp}" cy="${yB}" r="3"/>`;
  g+=`<g transform="translate(${xp} ${(yA+yB)/2}) scale(0.9) translate(${-xp} ${-(yA+yB)/2})">${comp(xp,(yA+yB)/2,sh,true)}</g>`+txt(xp,yB+30,(sh.k==='L'?'bobina ':'capacitor ')+sh.v,'middle',13,700)}
 g+=`<path d="M400 ${yA}L430 ${yA}L430 40H510M400 ${yB}L430 ${yB}L430 160H510" stroke="#c98a3a" stroke-width="5" fill="none"/>`+txt(505,32,'mitad A de la antena','end',12)+txt(505,182,'mitad B de la antena','end',12);
 g+='</svg>';$('ed-conn').innerHTML=g}

/* ---------- simulation ---------- */
let job=0,timer=null;
const schedule=(ms=250)=>{clearTimeout(timer);timer=setTimeout(run,ms)};
function run(){const my=++job;if(!wires.length){$('ed-st').textContent='Pulsa «Sugerir antena» o dibuja un trazo.';return}
 if(!feed||feed.wi>=wires.length){feed=midFeed(0)}
 const f0=F0(),h=H_(),{model,fu,out}=discretize(wires,feed,f0*1.3);
 if(fu==null){$('ed-st').textContent='La alimentación tiene que quedar sobre un trazo (no en una punta).';return}
 if(model.U.length>500){$('ed-st').textContent=`Demasiados segmentos (${model.U.length}). Usa menos trazo o una frecuencia más baja.`;return}
 const fs=[];for(let i=0;i<=40;i++)fs.push(f0*(0.7+0.6*i/40));const sw=[];let i=0;const t0=performance.now();
 const step=()=>{if(my!==job)return;const t=performance.now();while(i<fs.length&&performance.now()-t<35){sw.push([fs[i],zin(MOM.solve(model,fs[i],[{u:fu,V:1}],h),fu)]);i++}
  $('ed-st').textContent=`Simulando ${model.U.length} segmentos… ${Math.round(i/fs.length*100)} %`;
  if(i<fs.length){setTimeout(step,0);return}
  const sol=MOM.solve(model,f0,[{u:fu,V:1}],h),z=zin(sol,fu),D=MOM.directivity(model,sol,h);
  let Imax=0;const cur=out.map((w,wi)=>{const I=w.pts.map(()=>0);model.U.forEach((u,j)=>{if(u.wi===wi){I[u.ni]=Math.hypot(sol.I.re[j],sol.I.im[j]);Imax=Math.max(Imax,I[u.ni])}});return{pts:w.pts,I}});
  res={sw,z,D,h,cur,Imax,f0};show(performance.now()-t0,model.U.length)};
 step()}
function quick(){ // f0 only, while dragging
 if(!feed)return;const d=discretize(wires,feed,F0());if(d.fu==null)return;const z=zin(MOM.solve(d.model,F0(),[{u:d.fu,V:1}],H_()),d.fu);
 $('o-z').textContent=fmt(z[0],1)+(z[1]<0?' − j':' + j')+fmt(Math.abs(z[1]),1)+' Ω';$('o-s').textContent=fmt(s11(z),1)+' dB'}
function show(ms,N){const {sw,z,D,h,f0}=res;
 $('o-z').textContent=fmt(z[0],1)+(z[1]<0?' − j':' + j')+fmt(Math.abs(z[1]),1)+' Ω';$('o-s').textContent=fmt(s11(z),1)+' dB';
 // resonance = X crosses 0 upward near f0, else best S11
 let fr=null;for(let i=1;i<sw.length;i++){const a=sw[i-1],b=sw[i];if(a[1][1]<0&&b[1][1]>=0){fr=a[0]+(b[0]-a[0])*(-a[1][1])/(b[1][1]-a[1][1]);break}}
 $('o-fr').textContent=fr?fmt(fr/1e6,1)+' MHz':'fuera de '+fmt(sw[0][0]/1e6,0)+'–'+fmt(sw.at(-1)[0]/1e6,0)+' MHz';
 let lo=null,hi=null;sw.forEach(p=>{if(s11(p[1])<-10){if(lo==null)lo=p[0];hi=p[0]}});$('o-bw').textContent=lo==null?'no baja de −10 dB sin red':fmt((hi-lo)/1e6,1)+' MHz';
 let gm=-1e9,bt=0,bp=0;const tm=h==null?180:90;for(let a=0;a<=tm;a+=3)for(let b=0;b<360;b+=6){const g=D(a*Math.PI/180,b*Math.PI/180);if(g>gm){gm=g;bt=a;bp=b}}
 const dir=bt<=15?(h==null?'hacia el frente y hacia atrás por igual (perpendicular a la antena)':'hacia el frente'):bt>=165?'atrás':`a ${bt}° del frente, hacia ${['la derecha','arriba','la izquierda','abajo'][Math.round(bp/90)%4]} de la tarjeta`;
 $('o-gl').textContent='Ganancia máxima ('+dir+')';$('o-g').textContent=fmt(gm,2)+' dBi';
 
 $('o-m').textContent=lmatch(z,f0);conn(z,f0);verdict(z,f0,sw,gm,dir);dims();
 $('ed-st').textContent=(note?note+' ':'')+`(${N} segmentos, ${fmt(ms/1000,1)} s)`;
 draw();plotS11();plotPat()}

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
const endStroke=()=>{if(cur&&cur.length>1){const pts=rdp(cur,0.0015);let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(L>0.005){save();wires.push({pts});if(!feed)feed=midFeed(wires.length-1);res=null;schedule()}}cur=null;draw()};
cv.addEventListener('pointerup',()=>{if(drag){drag=null;schedule(50)}if(drawing){drawing=false;endStroke()}});
$('ed-done').onclick=endStroke;
$('ed-undo').onclick=()=>{const h=hist.pop();if(h){const o=JSON.parse(h);wires=o.wires;feed=o.feed;res=null;draw();schedule()}};
$('ed-clear').onclick=()=>{save();wires=[];feed=null;res=null;draw();$('ed-st').textContent='Pulsa «Sugerir antena» o dibuja un trazo.'};
document.querySelectorAll('#ed-mode [data-m]').forEach(b=>b.onclick=()=>{endStroke();mode=b.dataset.m;document.querySelectorAll('#ed-mode [data-m]').forEach(x=>x.classList.toggle('on',x===b));hint();draw()});
$('ed-sug').onclick=()=>{$('ed-ver').className='verdict';$('ed-ver').textContent='Calculando la antena que cabe y ajustando su largo…';setTimeout(suggest,20)};
['ed-bw','ed-bh'].forEach(i=>$(i).addEventListener('change',()=>{wires.forEach(w=>w.pts=w.pts.map(clampB));if(feed)feed.p=clampB(feed.p);resize();schedule()}));
['ed-f','ed-w','ed-h','ed-r'].forEach(i=>$(i).addEventListener('change',()=>{$('ed-hl').style.display=$('ed-r').value==='1'?'':'none';hint();res=null;draw();schedule()}));
document.querySelectorAll('#ed-pre button').forEach(b=>b.onclick=()=>{$('ed-f').value=b.dataset.f;document.querySelectorAll('#ed-pre button').forEach(x=>x.classList.toggle('on',x===b));hint();$('ed-sug').click()});

/* ---------- plots ---------- */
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
hint();resize();setTimeout(()=>$('ed-sug').click(),50);
}
