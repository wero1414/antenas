// Simulador de la cadena: generador → coaxial → balun/ferrita → red L → antena (capítulo 12.6)
{const $=id=>document.getElementById(id);if($('sy')){
const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const fit=(el)=>{const ctx=el.getContext('2d'),r=el.getBoundingClientRect(),d=devicePixelRatio||1;el.width=r.width*d;el.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);return[ctx,r.width,r.height]};
const C0=299792458,c=(r,i=0)=>[r,i],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},ab=a=>Math.hypot(a[0],a[1]),cj=a=>[a[0],-a[1]];
const cexp=a=>{const e=Math.exp(a[0]);return[e*Math.cos(a[1]),e*Math.sin(a[1])]},csh=a=>{const p=cexp(a),m=cexp([-a[0],-a[1]]);return[(p[0]-m[0])/2,(p[1]-m[1])/2]},cch=a=>{const p=cexp(a),m=cexp([-a[0],-a[1]]);return[(p[0]+m[0])/2,(p[1]+m[1])/2]};
const CAB={rg58:[50,0.66,16],rg174:[50,0.66,29],rg316:[50,0.695,27],lmr195:[50,0.80,10.5],lmr400:[50,0.85,4.3],rg6:[75,0.82,6.6]};
const v=id=>+$(id).value;
const S=()=>({f0:v('syg-f')*1e6,P:v('syg-p'),Rs:v('syg-rs'),f1:v('syg-f1')*1e6,f2:v('syg-f2')*1e6,len:v('syc-l'),Z0:v('syc-z'),VF:v('syc-v'),A:v('syc-a'),bal:$('syb-t').value,Zf:v('syb-z'),Lb:v('syb-l'),red:$('sym-t').value,at:$('sya-t').value,L:v('sya-l')/100,d:v('sya-d')/1000,eps:v('sya-e'),h:v('sya-h')/1000,R:v('sya-r'),X:v('sya-x')});
// antena
let AC={key:'',B:null};
function antenna(s,f){const nr={r50:[[50,0],'Se calienta la carga (no sale como onda)'],open:[[1e6,0],'Llega a la carga'],short:[[1e-3,0],'Llega a la carga'],rx:[[s.R,s.X],'Llega a la carga (calor u onda: con solo R + jX no se sabe)']}[s.at];if(nr)return{Z:nr[0],carga:nr[1],cm:null,eCu:1,eCh:0};
 const type=s.at==='pcb'?'dip':s.at,shield=(s.bal==='none'||s.bal==='fer')&&s.at!=='mono'?{len:Math.max(s.len,0.05),Zch:s.bal==='fer'?[s.Zf,0]:null}:null;
 const cfg={type,L:s.L,a:s.at==='pcb'?s.d/4:s.d/2,h:s.h,eps:s.at==='pcb'?s.eps:1,shield,fmax:Math.max(s.f2,s.f0)*1.05},key=JSON.stringify(cfg);
 if(AC.key!==key){AC={key,B:ANT.build(cfg)}}const r=ANT.solve(AC.B,f);return{Z:r.Z,cm:r.cm,eCu:r.eCu,eCh:r.eCh,sol:r.sol}}
// red L hacia R0 con valores E24 y Q de las piezas
const E24=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1],snap=x=>{const d=10**Math.floor(Math.log10(x));let b=d;for(const e of [...E24,10])if(Math.abs(Math.log(e*d/x))<Math.abs(Math.log(b/x)))b=e*d;return b};
function design(z,f,R0){const [R,X]=z,w=2*Math.PI*f,el=x=>x>0?{k:'L',v:snap(x/w)}:{k:'C',v:snap(1/(w*-x))};if(R<=0||Math.hypot(R-R0,X)<0.02*R0)return[];
 if(R<R0){const Q=Math.sqrt(R0/R-1),Xs=Q*R-X,Bp=Q/(R*(1+Q*Q));return[{pos:'sh',...el(-1/Bp)},{pos:'ser',...el(Xs)}]}
 const G=R/(R*R+X*X),B=-X/(R*R+X*X),Q=Math.sqrt(1/(G*R0)-1);return[{pos:'ser',...el(Q*R0)},{pos:'sh',...el(-1/(Q*G-B))}]}
const zel=(e,f)=>{const w=2*Math.PI*f;if(e.k==='L'){const x=w*e.v;return[x/40,x]}const x=1/(w*e.v);return[x/200,-x]};
function abcd(elems,f){let M=[c(1),c(0),c(0),c(1)];for(const e of elems){const z=zel(e,f),T=e.pos==='ser'?[c(1),z,c(0),c(1)]:[c(1),c(0),div(c(1),z),c(1)];M=[add(mul(M[0],T[0]),mul(M[1],T[2])),add(mul(M[0],T[1]),mul(M[1],T[3])),add(mul(M[2],T[0]),mul(M[3],T[2])),add(mul(M[2],T[1]),mul(M[3],T[3]))]}return M}
const zin=(M,zl)=>div(add(mul(M[0],zl),M[1]),add(mul(M[2],zl),M[3]));
function cable(s,f){const a=s.A/100/8.686*Math.sqrt(f/1e8),b=2*Math.PI*f/(s.VF*C0),g=[a*s.len,b*s.len];return[cch(g),mul(c(s.Z0),csh(g)),div(csh(g),c(s.Z0)),cch(g)]}
const gam=(z,z0)=>div(sub(z,c(z0)),add(z,c(z0)));
let elems=[];
function chain(s,f,an){const n=s.bal==='b41'?4:1,eb=(s.bal==='b11'||s.bal==='b41')?10**(-s.Lb/10):1;
 const Mr=abcd(elems,f),Zr=zin(Mr,an.Z),Zb=div(Zr,c(n)),Mc=cable(s,f),Zg=zin(Mc,Zb);
 const Vs=Math.sqrt(8*s.Rs*10**(s.P/10)/1000),I1=div(c(Vs),add(c(s.Rs),Zg)),V1=mul(I1,Zg),Pav=10**(s.P/10)/1000,Pin=0.5*ab(I1)**2*Zg[0];
 const V2=sub(mul(Mc[3],V1),mul(Mc[1],I1)),I2=sub(mul(Mc[0],I1),mul(Mc[2],V1)),P2=0.5*mul(V2,cj(I2))[0];
 // eficiencia de la red con carga Z_ant
 let er=1;if(elems.length){const I=div(c(1),add(mul(Mr[0],an.Z),Mr[1])),V=mul(an.Z,I),Ii=add(mul(Mr[2],V),mul(Mr[3],I));er=Math.min(1,(0.5*mul(V,cj(I))[0])/(0.5*mul(c(1),cj(Ii))[0]))}
 const Pb=P2*eb,Pa=Pb*er,Pch=Pa*an.eCh,Pcu=Pa*(1-an.eCu),Prad=Math.max(0,Pa-Pch-Pcu);
 return{Zr,Zb,Zg,Pav,Pin,P2,Pb,Pa,Pch,Pcu,Prad,Vs}}
// barrido
let R=null,busy=0;
function run(){const s=S(),my=++busy;$('sy-st').textContent='Calculando…';
 const an0=antenna(s,s.f0),n=s.bal==='b41'?4:1;elems=s.red==='auto'?design(an0.Z,s.f0,s.Z0*n):[];
 $('sym-d').textContent=s.red==='auto'?(elems.length?'Red calculada para tu frecuencia: '+elems.map(e=>`${e.k==='L'?'bobina':'capacitor'} de ${e.k==='L'?fmt(e.v*1e9,1)+' nH':fmt(e.v*1e12,1)+' pF'} ${e.pos==='ser'?'en serie':'en paralelo'}`).join(', luego ')+' (del balun hacia la antena; E24, Q 40 y 200).':'No hace falta: la antena ya está cerca de la impedancia del cable.'):'';
 const F=[];for(let i=0;i<=40;i++)F.push(s.f1+(s.f2-s.f1)*i/40);const sw=[];let i=0;
 const step=()=>{if(my!==busy)return;const t=performance.now();while(i<F.length&&performance.now()-t<30){const an=antenna(s,F[i]),ch=chain(s,F[i],an);sw.push({f:F[i],Za:an.Z,Zb:ch.Zb,Zg:ch.Zg});i++}
  if(i<F.length){$('sy-st').textContent=`Calculando… ${Math.round(i/F.length*100)} %`;setTimeout(step,0);return}
  const ch=chain(s,s.f0,an0);R={s,sw,an:an0,ch};show();plots()};step()}
const pw=p=>{const d=10*Math.log10(Math.max(p,1e-15)*1000);return`${fmt(d,1)} dBm = ${p>=1e-3?fmt(p*1e3,2)+' mW':fmt(p*1e6,1)+' µW'}`};
function show(){const {s,an,ch}=R,G=z=>ab(gam(z,s.Z0)),rl=z=>-20*Math.log10(Math.max(G(z),1e-6)),roe=z=>{const g=G(z);return g>0.999?'∞':fmt((1+g)/(1-g),2)},zt=z=>z[0]>1e5?'abierto':`${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω`;
 const nb=s.bal==='b41'?4:1,rows=[['Generador (lo que mide el JDSU, de 50 Ω)',ch.Zg,50],['Entrada del balun (fin del cable)',ch.Zb,s.Z0],[nb>1?`Entrada de la red (referida a ${fmt(s.Z0*nb,0)} Ω)`:'Entrada de la red',ch.Zr,s.Z0*nb],[nb>1?`Antena (referida a ${fmt(s.Z0*nb,0)} Ω)`:'Antena',an.Z,s.Z0*nb]];
 $('sy-tab').innerHTML='<thead><tr><th>Punto</th><th>Z</th><th>ROE</th><th>Pérdida de retorno</th></tr></thead><tbody>'+rows.map(([n,z,z0])=>{const g=ab(gam(z,z0));return`<tr><td>${n}</td><td>${zt(z)}</td><td>${g>0.999?'∞':fmt((1+g)/(1-g),2)}</td><td>${fmt(-20*Math.log10(Math.max(g,1e-6)),1)} dB</td></tr>`}).join('')+'</tbody>';
 const items=[['Disponible en el generador',ch.Pav],['Rebota y regresa al generador',ch.Pav-ch.Pin],['Se calienta el cable',ch.Pin-ch.P2],['Se pierde en el balun',ch.P2-ch.Pb],['Se pierde en la red',ch.Pb-ch.Pa],['Se calienta la ferrita',ch.Pch],['Se calienta el cobre de la antena',ch.Pcu],[an.carga||'Sale como onda',ch.Prad]];
 $('sy-bars').innerHTML=items.map(([n,p],k)=>`<div class="bar"><span>${n}: <b>${fmt(100*p/ch.Pav,1)} %</b></span><i style="width:${Math.max(0.5,100*p/ch.Pav)}%;${k===7?'':'background:'+(k===0?'var(--mut)':'#f0a030')}"></i></div>`).join('')+`<p class="exp">${an.carga||'Sale como onda'}: ${pw(ch.Prad)} de ${pw(ch.Pav)} disponibles.</p>`;
 $('sy-cm').textContent=an.cm!=null?`Corriente que se escapa por el lado de afuera de la malla, junto a la antena: ${fmt(an.cm*100,0)} % de la que entra al brazo. `+(an.cm>0.2?'El cable está radiando como parte de la antena: el patrón cambia y la impedancia depende de cómo acomodes el cable. Pon dos ferritas Fair-Rite 2661302502 en el coaxial, pegadas a la antena, o un balun (cuál y cómo: capítulo 13, «La ferrita»).':an.cm>0.05?'Todavía se escapa algo: agrega otra ferrita junto a las que ya tiene o un balun de corriente.':'Casi nada: la malla ya no radia.'):(s.at==='mono'?'Monopolo: la malla va al plano de tierra, que es la otra mitad de la antena; no hay modo común que modelar aquí.':an.carga?'Sin antena no se calcula la corriente que se escapa por la malla.':'Con balun ideal no se escapa corriente por la malla.');
 $('sy-st').textContent=`Antena calculada con el método de momentos${AC.B?` (${AC.B.m.U.length} segmentos)`:''}; 41 frecuencias de ${fmt(s.f1/1e6,1)} a ${fmt(s.f2/1e6,1)} MHz.`;
 // onda estacionaria en el cable
 const [cx,W,H]=fit($('sy-sw'));cx.clearRect(0,0,W,H);const a=s.A/100/8.686*Math.sqrt(s.f0/1e8),b=2*Math.PI*s.f0/(s.VF*C0),GL=gam(ch.Zb,s.Z0),N=300,pts=[];let mx=0;
 for(let k=0;k<=N;k++){const d=s.len*(1-k/N),e1=cexp([a*d,b*d]),e2=mul(GL,cexp([-a*d,-b*d])),m=ab(add(e1,e2));pts.push(m);mx=Math.max(mx,m)}
 const m0=24,X=k=>m0+k/N*(W-2*m0),Y=m=>H-22-(m/mx)*(H-40);cx.strokeStyle=col('--line');cx.beginPath();cx.moveTo(m0,H-22);cx.lineTo(W-m0,H-22);cx.stroke();
 cx.strokeStyle=col('--acc');cx.lineWidth=2.5;cx.beginPath();pts.forEach((m,k)=>k?cx.lineTo(X(k),Y(m)):cx.moveTo(X(k),Y(m)));cx.stroke();cx.lineWidth=1;cx.fillStyle=col('--mut');cx.font='12px Red Hat Text,sans-serif';cx.fillText('generador',m0,H-6);cx.textAlign='right';cx.fillText('balun / antena ('+fmt(s.len,2)+' m)',W-m0,H-6);cx.textAlign='left';
 const lg=s.VF*C0/s.f0;$('sy-swt').textContent=`Voltaje a lo largo del cable (tamaño de la onda en cada punto). Los máximos y mínimos se repiten cada λ/2 dentro del cable = ${fmt(lg/2*100,1)} cm; ROE al final del cable = ${roe(ch.Zb)} (máx ÷ mín, si el cable alcanza a mostrar los dos y no pierde). Si la línea es plana a lo largo de λ/4 o más, el cable está bien adaptado y no hay onda estacionaria. Con pérdida, la onda que va se ve más grande cerca del generador.`}
function smith(cv,traces,mark){const [q,W,H]=fit(cv),Rr=Math.min(W,H)/2-12,cx=W/2,cy=H/2,Z0=R.s.Z0,P=g=>[cx+g[0]*Rr,cy-g[1]*Rr];q.clearRect(0,0,W,H);q.save();q.beginPath();q.arc(cx,cy,Rr,0,7);q.clip();q.strokeStyle=col('--line');
 for(const r of [0.2,0.5,1,2,5]){q.beginPath();q.arc(cx+r/(1+r)*Rr,cy,Rr/(1+r),0,7);q.stroke()}for(const x of [0.2,0.5,1,2,5])for(const sg of [1,-1]){q.beginPath();q.arc(cx+Rr,cy-sg*Rr/x,Rr/x,0,7);q.stroke()}q.beginPath();q.moveTo(cx-Rr,cy);q.lineTo(cx+Rr,cy);q.stroke();q.restore();q.strokeStyle=col('--mut');q.beginPath();q.arc(cx,cy,Rr,0,7);q.stroke();
 traces.forEach(([k,cl])=>{q.strokeStyle=cl;q.lineWidth=2;q.beginPath();R.sw.forEach((p,i)=>{const z=p[k],g=z[0]>1e5?c(1):gam(z,Z0),pt=P(g);i?q.lineTo(...pt):q.moveTo(...pt)});q.stroke();q.lineWidth=1;const k0=R.sw.reduce((bi,p,i)=>Math.abs(p.f-R.s.f0)<Math.abs(R.sw[bi].f-R.s.f0)?i:bi,0),z=R.sw[k0][k],pt=P(z[0]>1e5?c(1):gam(z,Z0));q.fillStyle=cl;q.beginPath();q.arc(pt[0],pt[1],4.5,0,7);q.fill()})}
function plots(){smith($('sy-sm'),[['Za','#e0115f'],['Zb','#7fb0ff'],['Zg','#f0a030']]);
 const [q,W,H]=fit($('sy-rl'));q.clearRect(0,0,W,H);const m=34,f1=R.sw[0].f,f2=R.sw.at(-1).f,X=f=>m+(f-f1)/(f2-f1)*(W-m-8),Y=d=>8+(Math.min(d,30)/30)*(H-30);q.strokeStyle=col('--line');q.fillStyle=col('--mut');q.font='11px Red Hat Text,sans-serif';
 [0,10,20,30].forEach(d=>{q.beginPath();q.moveTo(m,Y(d));q.lineTo(W-8,Y(d));q.stroke();q.fillText(d+' dB',0,Y(d)+4)});q.fillText(fmt(f1/1e6,0)+' MHz',m,H-4);q.textAlign='right';q.fillText(fmt(f2/1e6,0)+' MHz',W-8,H-4);q.textAlign='left';
 q.setLineDash([4,4]);q.strokeStyle=col('--mut');q.beginPath();q.moveTo(X(R.s.f0),8);q.lineTo(X(R.s.f0),H-22);q.stroke();q.setLineDash([]);
 [['Za','#e0115f'],['Zb','#7fb0ff'],['Zg','#f0a030']].forEach(([k,cl])=>{q.strokeStyle=cl;q.lineWidth=2;q.beginPath();R.sw.forEach((p,i)=>{const z=p[k],g=z[0]>1e5?1:ab(gam(z,k==='Zg'?50:R.s.Z0)),d=-20*Math.log10(Math.max(g,1e-6));i?q.lineTo(X(p.f),Y(d)):q.moveTo(X(p.f),Y(d))});q.stroke()});q.lineWidth=1}
// animación del circuito
let t=0;function anim(){const cv=$('sy-cv');if(!cv.width){}const [q,W,H]=fit(cv);q.clearRect(0,0,W,H);if(R){const {s,an,ch}=R,ink=col('--ink'),mut=col('--mut'),acc=col('--acc');
 const gx=34,gy=H/2,cx0=gx+40,cx1=W*0.62,bx=cx1+8,ax=W-70,ay=gy;q.font='12px Red Hat Text,sans-serif';
 // generador
 q.strokeStyle=ink;q.lineWidth=2;q.beginPath();q.arc(gx,gy,22,0,7);q.stroke();q.beginPath();for(let k=0;k<=30;k++){const x=gx-14+k*28/30,y=gy-7*Math.sin(k/30*2*Math.PI*2+t*2);k?q.lineTo(x,y):q.moveTo(x,y)}q.stroke();
 q.fillStyle=mut;q.fillText(fmt(s.f0/1e6,2)+' MHz · '+fmt(s.P,0)+' dBm',8,16);q.strokeStyle=ink;q.lineWidth=1.5;q.beginPath();q.moveTo(gx,gy+22);q.lineTo(gx,gy+30);q.lineTo(cx0+6,gy+30);q.lineTo(cx0+6,gy+11);q.stroke();q.font='10px Red Hat Text,sans-serif';q.fillText('señal',gx+24,gy-4);q.fillText('GND → malla',gx+4,gy+42);q.font='12px Red Hat Text,sans-serif';
 // coaxial
 q.fillStyle='#3a3f4c';q.fillRect(cx0,gy-11,cx1-cx0,22);q.strokeStyle=an.cm>0.2?`rgba(224,17,95,${0.4+an.cm})`:'#888';q.lineWidth=an.cm>0.05?3:1.5;q.strokeRect(cx0,gy-11,cx1-cx0,22);q.lineWidth=1;
 q.strokeStyle='#d9a05b';q.lineWidth=2;q.beginPath();q.moveTo(gx+22,gy);q.lineTo(cx1,gy);q.stroke();q.lineWidth=1;q.fillStyle=mut;q.fillText('coaxial '+fmt(s.len,2)+' m',cx0+(cx1-cx0)/2-30,gy-18);
 const Gg=ab(gam(ch.Zg,s.Z0)),loss=ch.P2/Math.max(ch.Pin,1e-12),nF=10,nR=Math.round(10*Gg*Gg);
 for(let k=0;k<nF;k++){const u=((t*0.15+k/nF)%1),x=cx0+u*(cx1-cx0),al=1-(1-loss)*u;q.fillStyle=`rgba(127,176,255,${al})`;q.beginPath();q.arc(x,gy-4,3,0,7);q.fill()}
 for(let k=0;k<nR;k++){const u=((t*0.15+k/Math.max(nR,1))%1),x=cx1-u*(cx1-cx0);q.fillStyle='rgba(240,160,48,0.9)';q.beginPath();q.arc(x,gy+4,3,0,7);q.fill()}
 // balun / ferrita / red
 const lab=s.bal==='none'?'directo':s.bal==='fer'?'ferrita':s.bal==='b11'?'balun 1:1':'balun 4:1';
 if(s.bal==='fer'){q.fillStyle='#444';q.fillRect(cx1-40,gy-14,24,28)}else if(s.bal!=='none'){q.strokeStyle=ink;q.strokeRect(bx,gy-18,30,36)}
 q.fillStyle=mut;q.textAlign='right';q.fillText(lab,cx1+(s.bal==='b11'||s.bal==='b41'?34:0),gy+34);q.textAlign='left';if(elems.length){q.strokeStyle=ink;q.strokeRect(bx+38,gy-18,30,36);q.fillText('red',bx+42,gy-24)}
 // antena
 const ex=elems.length?bx+76:bx+(s.bal==='b11'||s.bal==='b41'?36:0);q.strokeStyle='#c98a3a';q.lineWidth=3;q.beginPath();q.moveTo(ex,gy);q.lineTo(ax,gy);q.stroke();
 if(['dip','pcb','refl'].includes(s.at)){q.beginPath();q.moveTo(ax,gy-4);q.lineTo(ax,12);q.moveTo(ax,gy+4);q.lineTo(ax,H-12);q.stroke();if(s.at==='refl'){q.strokeStyle='#9aa3ad';q.lineWidth=5;q.beginPath();q.moveTo(ax+26,14);q.lineTo(ax+26,H-14);q.stroke()}}
 else if(s.at==='mono'){q.beginPath();q.moveTo(ax,gy);q.lineTo(ax,12);q.stroke();q.strokeStyle='#9aa3ad';q.lineWidth=5;q.beginPath();q.moveTo(ax-30,gy+6);q.lineTo(ax+30,gy+6);q.stroke()}
 else{q.fillStyle=mut;q.fillText(s.at==='r50'?'50 Ω':s.at==='open'?'abierto':s.at==='short'?'corto':'R + jX',ax-10,gy-12)}
 q.lineWidth=1;const fr=an.carga?0:ch.Prad/ch.Pav;if(fr>0.01)for(let k=0;k<3;k++){const r=((t*20+k*30)%90)+10;q.strokeStyle=acc;q.globalAlpha=fr*(1-r/100);q.beginPath();q.arc(ax,gy,r,0,7);q.stroke()}q.globalAlpha=1;
 if(an.cm!=null&&an.cm>0.05){q.fillStyle=acc;q.fillText(`la malla radia: ${fmt(an.cm*100,0)} % de la corriente se sale por fuera`,8,H-10)}}
 t+=0.03;requestAnimationFrame(anim)}
// controles
function vis(){const a=$('sya-t').value,d=a==='dip'||a==='pcb'||a==='refl'||a==='mono';$('sya-ll').style.display=$('sya-dl').style.display=d?'':'none';$('sya-el').style.display=a==='pcb'?'':'none';$('sya-hl').style.display=a==='refl'?'':'none';$('sya-rl').style.display=$('sya-xl').style.display=a==='rx'?'':'none';$('syb-zl').style.display=$('syb-t').value==='fer'?'':'none';$('syb-ll').style.display=($('syb-t').value==='b11'||$('syb-t').value==='b41')?'':'none';
 const ct=$('syc-t').value;['syc-z','syc-v','syc-a'].forEach(i=>$(i).closest('label').style.display=ct==='custom'?'':'none')}
$('syc-t').addEventListener('change',()=>{const k=$('syc-t').value;if(CAB[k]){$('syc-z').value=CAB[k][0];$('syc-v').value=CAB[k][1];$('syc-a').value=CAB[k][2]}vis();later()});
$('sya-t').addEventListener('change',()=>{const a=$('sya-t').value;if(a==='mono')$('sya-l').value=fmt(C0/v('syg-f')/1e6*0.24*100,1).replace(',','');vis();later()});
let tm=null;const later=()=>{clearTimeout(tm);tm=setTimeout(run,250)};
document.querySelectorAll('#sy input,#sy select').forEach(x=>{if(x.id!=='syc-t'&&x.id!=='sya-t'){x.addEventListener('input',later);x.addEventListener('change',()=>{vis();later()})}});
$('sya-tune').onclick=()=>{const s=S();if(['r50','open','short','rx'].includes(s.at))return;let lo=0.3*C0/s.f0,hi=0.6*C0/s.f0;if(s.at==='mono'){lo/=2;hi/=2}if(s.at==='pcb'){lo/=Math.sqrt(s.eps);hi/=Math.sqrt(s.eps)}
 const X=L=>{const ss={...s,L,bal:'b11'};return antenna(ss,s.f0).Z[1]};let xl=X(lo);for(let k=0;k<30;k++){const m=(lo+hi)/2,xm=X(m);if(Math.sign(xm)===Math.sign(xl)){lo=m;xl=xm}else hi=m}$('sya-l').value=((lo+hi)/2*100).toFixed(1);run()};
vis();run();requestAnimationFrame(anim);new ResizeObserver(()=>{if(R){show();plots()}}).observe($('sy-sm'))}}
