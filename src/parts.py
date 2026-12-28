HEAD = r"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Curso de antenas</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600;700&family=Red+Hat+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<style>
/* VOICE: lab notebook that explains patiently, every number shown with its origin
   IDEA: a bench instrument panel beside a textbook page
   PICTURE: live calculators and curves you move with your thumb
   COLOUR and TYPE: oxford blue band, white panels, magenta for results; Red Hat Display + Text
   LAYOUT: one reading column, sticky chapter picker, instruments inline after each idea */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#070f26);--ink:light-dark(#121826,#e8ecf6);--mut:light-dark(#4d5670,#a7b0c8);--band:#0b1f4b;--pan:light-dark(#f2f5fb,#0f1d42);--line:light-dark(#d5dbe8,#24345f);--acc:#e0115f;--blu:light-dark(#1f5fbf,#7fb0ff);--org:light-dark(#c4561c,#ff9a62)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 "Red Hat Text",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Red Hat Display",system-ui,sans-serif;line-height:1.15;text-wrap:balance}
html{scroll-padding-top:64px;scroll-behavior:auto}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
</style></head><body>
"""

TOP = r"""<style>
.hero{background:var(--band);color:#fff;padding:clamp(28px,6vw,56px) max(5vw,16px) 28px}
.hero h1{font-size:clamp(30px,6vw,48px);margin:0 0 10px;max-width:16ch}
.hero p{margin:0;max-width:60ch;color:#c9d4f0}
.hero .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.hero .tags span{border:1px solid #3a4f86;border-radius:20px;padding:3px 12px;font-size:14px;color:#dfe6f7}
.bar{position:sticky;top:0;z-index:5;background:var(--band);padding:8px max(5vw,16px);display:flex;gap:8px;align-items:center}
.bar select{flex:1;font:16px "Red Hat Text",sans-serif;padding:10px;border-radius:8px;border:0;min-height:44px;background:#fff;color:#121826}
.bar button{min-height:44px;min-width:44px;border:0;border-radius:8px;background:#1b3270;color:#fff;font-size:18px}
main{max-width:760px;margin:0 auto;padding:8px max(4vw,16px) 64px}
main h2{font-size:clamp(26px,5vw,34px);margin:56px 0 12px;padding-top:12px;border-top:3px solid var(--band)}
:root[data-theme=dark] main h2,main h2{border-color:light-dark(var(--band),#3a4f86)}
main h3{font-size:21px;margin:28px 0 8px;color:var(--blu)}
p,li{max-width:70ch}
table{border-collapse:collapse;width:100%;font-size:15px;margin:12px 0}
th,td{border-bottom:1px solid var(--line);padding:8px 8px;text-align:left;vertical-align:top}
th{background:var(--pan);font-weight:600}
.scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
code{background:var(--pan);padding:1px 5px;border-radius:4px;font-size:.9em;overflow-wrap:anywhere}
a{color:var(--blu)}
.eq{background:var(--pan);border-radius:10px;padding:10px 12px;margin:12px 0;overflow-x:auto;font-size:19px}
.eq math{display:block;margin:auto}
.dia{margin:18px 0;border:1px solid var(--line);border-radius:12px;background:#fff;overflow:hidden}
.dia .in{overflow-x:auto}
.dia svg{display:block;width:100%;height:auto}
.dia.big svg{width:760px;max-width:none}
.dia .cap{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;background:var(--pan);color:var(--mut);font-size:14px}
.dia .cap button{min-height:40px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;padding:0 12px;font:14px "Red Hat Text",sans-serif;flex:none}
</style>
"""

LAB = r"""<style>
.lab{margin:22px 0;border-radius:14px;background:var(--pan);border:1px solid var(--line);padding:16px}
.lab h4{font:700 18px "Red Hat Display",sans-serif;margin:0 0 4px}
.lab .why{margin:0 0 12px;color:var(--mut);font-size:15px}
.lab .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px 14px}
.lab label{display:block;font-size:14px;color:var(--mut)}
.lab label b{color:var(--ink);font-weight:600;float:right}
.lab input[type=range]{width:100%;height:32px;accent-color:var(--acc)}
.lab input[type=number],.lab select{width:100%;font:16px "Red Hat Text",sans-serif;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-height:44px}
.out{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:8px;margin-top:12px}
.out div{background:var(--bg);border-radius:10px;padding:8px 10px;border:1px solid var(--line)}
.out span{display:block;font-size:13px;color:var(--mut)}
.out strong{font:700 clamp(20px,5vw,26px) "Red Hat Display",sans-serif;color:var(--acc);white-space:nowrap}
.lab .steps{font-size:14px;color:var(--mut);margin:10px 0 0;white-space:pre-wrap}
.fig{position:relative;height:260px;margin-top:12px;background:var(--bg);border-radius:10px;border:1px solid var(--line)}
.fig>svg{position:absolute;inset:0;width:100%;height:100%}
.meter{height:18px;border-radius:9px;background:var(--line);overflow:hidden;display:flex;margin-top:10px}
.meter i{display:block;height:100%}
.legend{font-size:13px;color:var(--mut);margin-top:6px}
.legend b{display:inline-block;width:14px;height:4px;vertical-align:middle;margin:0 4px 0 10px}
</style>
"""

W = {}
W['c2'] = r"""<div class="lab" id="lab-x"><h4>Calculadora de reactancia</h4><p class="why">Cambia la frecuencia y mira cómo sube la bobina y baja el capacitor (capítulo 2).</p>
<div class="grid"><label>Frecuencia <b id="x-fv"></b><input id="x-f" type="range" min="1" max="3.5" step="0.005" value="2.6374"></label>
<label>Bobina L (nH)<input id="x-l" type="number" value="10" min="0.1" step="0.1"></label>
<label>Capacitor C (pF)<input id="x-c" type="number" value="10" min="0.1" step="0.1"></label></div>
<div class="out"><div><span>X bobina = 2πfL</span><strong id="x-xl"></strong></div><div><span>X capacitor = 1 ÷ 2πfC</span><strong id="x-xc"></strong></div></div>
<p class="steps" id="x-st"></p></div>"""

W['c4'] = r"""<div class="lab" id="lab-lc"><h4>Resonancia LC en vivo</h4><p class="why">La curva es la reactancia total X = X<sub>L</sub> − X<sub>C</sub>. Donde cruza cero está la resonancia. Baja R y mira cómo se angosta la banda.</p>
<div class="grid"><label>L <b id="lc-lv"></b><input id="lc-l" type="range" min="1" max="100" step="0.1" value="10"></label>
<label>C <b id="lc-cv"></b><input id="lc-c" type="range" min="1" max="100" step="0.05" value="13.45"></label>
<label>R en serie <b id="lc-rv"></b><input id="lc-r" type="range" min="1" max="100" step="0.5" value="50"></label></div>
<div class="out"><div><span>f₀ = 1 ÷ 2π√(LC)</span><strong id="lc-f0"></strong></div><div><span>Q = X<sub>L</sub> ÷ R</span><strong id="lc-q"></strong></div><div><span>Ancho de banda ≈ f₀ ÷ Q</span><strong id="lc-bw"></strong></div></div>
<div class="fig" id="lc-fig"><svg></svg></div><p class="legend"><b style="background:var(--acc)"></b>X total<b style="background:var(--mut)"></b>cero</p></div>"""

W['c5'] = r"""<div class="lab" id="lab-db"><h4>Convertidor de decibeles</h4><p class="why">Escribe cualquiera de los cuatro valores (capítulo 5).</p>
<div class="grid"><label>Proporción de potencia (×)<input id="db-r" type="number" value="2" step="any"></label><label>Decibeles (dB)<input id="db-d" type="number" step="any"></label>
<label>Potencia (mW)<input id="db-mw" type="number" value="10" step="any"></label><label>Potencia (dBm)<input id="db-dbm" type="number" step="any"></label></div>
<p class="steps" id="db-st"></p></div>"""

W['c6'] = r"""<div class="lab" id="lab-wl"><h4>Longitud de onda</h4><p class="why">λ = c ÷ f. Dentro de un cable o una PCB la onda va más lenta y λ se acorta (capítulo 7).</p>
<div class="grid"><label>Frecuencia (MHz)<input id="wl-f" type="number" value="433.92" step="any" min="1"></label>
<label>Medio<select id="wl-m"><option value="1">Aire (1.00)</option><option value="0.69">Coaxial PTFE (0.69)</option><option value="0.66">Coaxial PE (0.66)</option><option value="0.548">Microstrip FR-4 (0.55)</option></select></label></div>
<div class="out"><div><span>λ</span><strong id="wl-1"></strong></div><div><span>λ/2 (dipolo)</span><strong id="wl-2"></strong></div><div><span>λ/4 (monopolo)</span><strong id="wl-4"></strong></div><div><span>λ/10 (ya es línea)</span><strong id="wl-10"></strong></div></div></div>"""

W['c7'] = r"""<div class="lab" id="lab-g"><h4>¿Cuánta potencia rebota?</h4><p class="why">Pon la impedancia de la antena y mira el cálculo de Γ paso a paso (capítulo 7.2). El cable es de 50 Ω.</p>
<div class="grid"><label>R antena <b id="g-rv"></b><input id="g-r" type="range" min="0" max="3" step="0.005" value="1.8692"></label>
<label>X antena <b id="g-xv"></b><input id="g-x" type="range" min="-200" max="200" step="1" value="0"></label></div>
<div class="out"><div><span>|Γ|</span><strong id="g-g"></strong></div><div><span>Potencia que rebota</span><strong id="g-p"></strong></div><div><span>S11</span><strong id="g-s"></strong></div><div><span>ROE (VSWR)</span><strong id="g-v"></strong></div></div>
<div class="meter"><i id="g-in" style="background:var(--blu)"></i><i id="g-back" style="background:var(--acc)"></i></div>
<p class="legend"><b style="background:var(--blu)"></b>entra a la antena<b style="background:var(--acc)"></b>regresa al radio</p>
<p class="steps" id="g-st"></p></div>"""

W['c9'] = r"""<div class="lab" id="lab-dp"><h4>El dipolo fuera de resonancia</h4><p class="why">Simulado en NEC2: dipolo de 325.7 mm, alambre de 2 mm, espacio libre. Mueve la frecuencia (capítulo 9.3).</p>
<label>Frecuencia <b id="dp-fv"></b><input id="dp-f" type="range" min="0" max="90" step="1" value="37"></label>
<div class="out"><div><span>R</span><strong id="dp-r"></strong></div><div><span>X</span><strong id="dp-x"></strong></div><div><span>Se comporta como</span><strong id="dp-k" style="font-size:18px"></strong></div><div><span>Rebota en 50 Ω</span><strong id="dp-p"></strong></div></div>
<div class="fig" id="dp-fig"><svg></svg></div><p class="legend"><b style="background:var(--blu)"></b>R<b style="background:var(--org)"></b>X<b style="background:var(--acc)"></b>frecuencia elegida</p></div>"""

W['c11'] = r"""<div class="lab" id="lab-h"><h4>Altura del dipolo sobre la placa</h4><p class="why">Simulado en NEC2 a 433.92 MHz sobre placa ideal infinita, con el largo ajustado a resonancia en cada altura. Agrega pérdida real y mira dónde conviene (capítulo 11.2).</p>
<div class="grid"><label>Altura <b id="h-hv"></b><input id="h-h" type="range" min="0" max="15" step="1" value="6"></label>
<label>Pérdida real en serie <b id="h-lv"></b><input id="h-l" type="range" min="0" max="3" step="0.1" value="1"></label></div>
<div class="out"><div><span>R de radiación</span><strong id="h-r"></strong></div><div><span>Largo resonante</span><strong id="h-len"></strong></div><div><span>Eficiencia</span><strong id="h-e"></strong></div><div><span>Ganancia real</span><strong id="h-g"></strong></div></div>
<div class="fig" id="h-fig"><svg></svg></div><p class="legend"><b style="background:var(--blu)"></b>ganancia sin pérdidas<b style="background:var(--acc)"></b>ganancia con la pérdida elegida</p></div>"""

W['c12'] = r"""<div class="lab" id="lab-m"><h4>Calculadora de red L</h4><p class="why">Bobina en serie con la antena y capacitor en paralelo del lado del cable (capítulo 12.1). Sirve cuando la antena es menor de 50 Ω y X = 0.</p>
<div class="grid"><label>R antena (Ω)<input id="m-r" type="number" value="3" min="0.1" max="49.9" step="0.1"></label>
<label>Frecuencia (MHz)<input id="m-f" type="number" value="433.92" step="any"></label>
<label>Q de la bobina<input id="m-q" type="number" value="40" min="5" step="1"></label></div>
<div class="out"><div><span>Q de la red</span><strong id="m-qn"></strong></div><div><span>Bobina serie</span><strong id="m-l"></strong></div><div><span>Capacitor paralelo</span><strong id="m-c"></strong></div><div><span>Eficiencia de la red</span><strong id="m-e"></strong></div></div>
<p class="steps" id="m-st"></p></div>"""

W['c14'] = r"""<div class="lab" id="lab-k"><h4>Presupuesto de enlace</h4><p class="why">Todo en dB se suma (capítulos 5 y 14). La sensibilidad la da la hoja de datos de tu receptor.</p>
<div class="grid"><label>Transmisor (dBm)<input id="k-pt" type="number" value="10" step="any"></label><label>Ganancia antena TX (dBi)<input id="k-gt" type="number" value="2.15" step="any"></label>
<label>Ganancia antena RX (dBi)<input id="k-gr" type="number" value="2.15" step="any"></label><label>Pérdida de cables (dB, total)<input id="k-lc" type="number" value="2" step="any"></label>
<label>Frecuencia (MHz)<input id="k-f" type="number" value="433.92" step="any"></label><label>Distancia (m)<input id="k-d" type="number" value="100" step="any" min="1"></label>
<label>Sensibilidad del receptor (dBm)<input id="k-s" type="number" value="-110" step="any"></label></div>
<div class="out"><div><span>Pérdida en espacio libre</span><strong id="k-fs"></strong></div><div><span>Potencia recibida</span><strong id="k-pr"></strong></div><div><span>Margen</span><strong id="k-mg"></strong></div><div><span>Alcance en espacio libre</span><strong id="k-rg"></strong></div></div>
<p class="steps" id="k-st"></p></div>"""

JS = r"""<script>
{
const $=id=>document.getElementById(id);
const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d,minimumFractionDigits:0}):'—';
const fq=m=>m>=1000?fmt(m/1000,3)+' GHz':fmt(m,m<100?2:1)+' MHz';
const len=m=>m>=1?fmt(m,2)+' m':m>=0.01?fmt(m*100,1)+' cm':fmt(m*1000,1)+' mm';
const C0=299792458, TAU=2*Math.PI;
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
function chart(box,o){const s=box.querySelector('svg');const draw=()=>{const W=box.clientWidth,H=box.clientHeight,small=W<520;const L=small?40:52,R=12,T=12,B=30;const xs=o.x0,xe=o.x1,ys=o.y0,ye=o.y1;
const X=v=>L+(v-xs)/(xe-xs)*(W-L-R),Y=v=>T+(ye-v)/(ye-ys)*(H-T-B);let g='';
for(const t of o.yt){g+=`<line x1="${L}" x2="${W-R}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(t)+4}" font-size="12" text-anchor="end" fill="var(--mut)">${t}</text>`}
for(const t of o.xt){g+=`<text x="${X(t)}" y="${H-10}" font-size="12" text-anchor="middle" fill="var(--mut)">${small&&o.xs?o.xs(t):t}</text>`}
if(o.xl)g+=`<text x="${W-R}" y="${H-10}" font-size="12" text-anchor="end" fill="var(--mut)">${small?'':o.xl}</text>`;
for(const ln of o.lines()){const pts=ln.pts.filter(p=>p[1]>=ys-1e9).map(p=>`${X(p[0]).toFixed(1)},${Y(Math.max(ys,Math.min(ye,p[1]))).toFixed(1)}`).join(' ');g+=`<polyline points="${pts}" fill="none" stroke="${ln.c}" stroke-width="${ln.w||2.5}" ${ln.d?'stroke-dasharray="5 4"':''}/>`}
const m=o.mark&&o.mark();if(m!=null)g+=`<line x1="${X(m)}" x2="${X(m)}" y1="${T}" y2="${H-B}" stroke="var(--acc)" stroke-width="2"/>`;
s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=g};const ro=new ResizeObserver(draw);ro.observe(box);return draw}

/* reactance */
{const up=()=>{const f=10**+$('x-f').value*1e6,L=+$('x-l').value*1e-9,Cc=+$('x-c').value*1e-12;$('x-fv').textContent=fq(f/1e6);
const xl=TAU*f*L,xc=1/(TAU*f*Cc);$('x-xl').textContent=fmt(xl,2)+' Ω';$('x-xc').textContent=fmt(xc,2)+' Ω';
$('x-st').textContent=`2π × ${fmt(f/1e6,2)} MHz × ${$('x-l').value} nH = ${fmt(xl,2)} Ω\n1 ÷ (2π × ${fmt(f/1e6,2)} MHz × ${$('x-c').value} pF) = ${fmt(xc,2)} Ω`};
['x-f','x-l','x-c'].forEach(i=>$(i).addEventListener('input',up));up()}

/* LC resonance */
{let L,Cc,R,f0;const calc=()=>{L=+$('lc-l').value*1e-9;Cc=+$('lc-c').value*1e-12;R=+$('lc-r').value;f0=1/(TAU*Math.sqrt(L*Cc));const q=TAU*f0*L/R;
$('lc-lv').textContent=fmt(+$('lc-l').value,1)+' nH';$('lc-cv').textContent=fmt(+$('lc-c').value,2)+' pF';$('lc-rv').textContent=fmt(R,1)+' Ω';
$('lc-f0').textContent=fq(f0/1e6);$('lc-q').textContent=fmt(q,2);$('lc-bw').textContent=fq(f0/q/1e6)};
const o={x0:0.5,x1:1.5,y0:-60,y1:60,yt:[-60,-30,0,30,60],xt:[0.5,0.75,1,1.25,1.5],xs:t=>t===1?'f₀':'',xl:'× f₀',
lines:()=>{const p=[];for(let k=0.5;k<=1.5001;k+=0.01){const w=TAU*f0*k;p.push([k,w*L-1/(w*Cc)])}return[{pts:[[0.5,0],[1.5,0]],c:'var(--mut)',w:1},{pts:p,c:'var(--acc)'}]},mark:()=>1};
o.xs=t=>t===1?'f₀':t;const d=chart($('lc-fig'),o);const up=()=>{calc();d()};['lc-l','lc-c','lc-r'].forEach(i=>$(i).addEventListener('input',up));calc()}

/* dB */
{const st=$('db-st');const show=t=>st.textContent=t;
$('db-r').addEventListener('input',()=>{const r=+$('db-r').value;if(r>0){const d=10*Math.log10(r);$('db-d').value=+d.toFixed(3);show(`10 × log10(${r}) = ${fmt(d,2)} dB`)}});
$('db-d').addEventListener('input',()=>{const d=+$('db-d').value,r=10**(d/10);$('db-r').value=+r.toPrecision(4);show(`10^(${d} ÷ 10) = ×${fmt(r,4)}`)});
$('db-mw').addEventListener('input',()=>{const m=+$('db-mw').value;if(m>0){const d=10*Math.log10(m);$('db-dbm').value=+d.toFixed(2);show(`10 × log10(${m} mW ÷ 1 mW) = ${fmt(d,2)} dBm`)}});
$('db-dbm').addEventListener('input',()=>{const d=+$('db-dbm').value,m=10**(d/10);$('db-mw').value=+m.toPrecision(4);show(`10^(${d} ÷ 10) = ${m<0.001?m.toExponential(2):fmt(m,4)} mW`)});
$('db-r').dispatchEvent(new Event('input'));$('db-mw').dispatchEvent(new Event('input'))}

/* wavelength */
{const up=()=>{const f=+$('wl-f').value*1e6,v=+$('wl-m').value;if(!(f>0))return;const l=C0*v/f;$('wl-1').textContent=len(l);$('wl-2').textContent=len(l/2);$('wl-4').textContent=len(l/4);$('wl-10').textContent=len(l/10)};
$('wl-f').addEventListener('input',up);$('wl-m').addEventListener('input',up);up()}

/* reflection */
{const up=()=>{const R=Math.max(0,10**+$('g-r').value-1),X=+$('g-x').value;$('g-rv').textContent=fmt(R,1)+' Ω';$('g-xv').textContent=(X>0?'+':'')+X+' Ω';
const nr=R-50,ni=X,dr=R+50,di=X,den=dr*dr+di*di,gr=(nr*dr+ni*di)/den,gi=(ni*dr-nr*di)/den,g=Math.hypot(gr,gi),p=g*g;
$('g-g').textContent=fmt(g,3);$('g-p').textContent=fmt(p*100,1)+' %';$('g-s').textContent=g>1e-6?fmt(20*Math.log10(g),1)+' dB':'−∞';$('g-v').textContent=g<0.999?fmt((1+g)/(1-g),2):'∞';
$('g-in').style.width=(100-p*100)+'%';$('g-back').style.width=(p*100)+'%';
$('g-st').textContent=X===0?`1. Diferencia: ${fmt(R,1)} − 50 = ${fmt(R-50,1)}\n2. Suma: ${fmt(R,1)} + 50 = ${fmt(R+50,1)}\n3. Γ = ${fmt(R-50,1)} ÷ ${fmt(R+50,1)} = ${fmt(gr,3)}\n4. Potencia: ${fmt(g,3)}² = ${fmt(p,4)} → ${fmt(p*100,1)} %\n5. S11 = 10 × log10(${fmt(p,4)}) = ${g>1e-6?fmt(10*Math.log10(p),1):'−∞'} dB`:`Con X ≠ 0 la misma fórmula se hace con números complejos:\nΓ = (${fmt(R,1)} ${X<0?'−':'+'} j${Math.abs(X)} − 50) ÷ (${fmt(R,1)} ${X<0?'−':'+'} j${Math.abs(X)} + 50), |Γ| = ${fmt(g,3)}`};
['g-r','g-x'].forEach(i=>$(i).addEventListener('input',up));up()}

/* dipole sweep */
{const S=NEC.sweep;let i;const up=()=>{i=+$('dp-f').value;const[f,R,X]=S[i];$('dp-fv').textContent=f+' MHz';$('dp-r').textContent=fmt(R,1)+' Ω';$('dp-x').textContent=(X>0?'+':'')+fmt(X,1)+' Ω';
$('dp-k').textContent=Math.abs(X)<10?'resistencia':X<0?'capacitor':'bobina';const d=(R+50)**2+X*X,g2=((R-50)**2+X*X)/d;$('dp-p').textContent=fmt(g2*100,0)+' %'};
const d=chart($('dp-fig'),{x0:250,x1:700,y0:-800,y1:1400,yt:[-800,-400,0,400,800,1200],xt:[300,400,500,600,700],xl:'MHz',
lines:()=>[{pts:[[250,0],[700,0]],c:'var(--mut)',w:1},{pts:S.map(p=>[p[0],p[1]]),c:'var(--blu)'},{pts:S.map(p=>[p[0],p[2]]),c:'var(--org)'}],mark:()=>S[i][0]});
$('dp-f').addEventListener('input',()=>{up();d()});up()}

/* height */
{const Hs=NEC.heights;let i;const up=()=>{i=+$('h-h').value;const loss=+$('h-l').value;const[h,Lm,R,G]=Hs[i];const e=R/(R+loss);
$('h-hv').textContent=h+' mm';$('h-lv').textContent=fmt(loss,1)+' Ω';$('h-r').textContent=fmt(R,1)+' Ω';$('h-len').textContent=Lm+' mm';$('h-e').textContent=fmt(e*100,0)+' %';$('h-g').textContent=fmt(G+10*Math.log10(e),1)+' dBi'};
const d=chart($('h-fig'),{x0:10,x1:180,y0:0,y1:10,yt:[0,2,4,6,8,10],xt:[10,50,100,150],xl:'mm sobre la placa',
lines:()=>{const loss=+$('h-l').value;return[{pts:Hs.map(p=>[p[0],p[3]]),c:'var(--blu)'},{pts:Hs.map(p=>[p[0],p[3]+10*Math.log10(p[2]/(p[2]+loss))]),c:'var(--acc)'}]},mark:()=>Hs[i][0]});
['h-h','h-l'].forEach(k=>$(k).addEventListener('input',()=>{up();d()}));up()}

/* L match */
{const up=()=>{const R=+$('m-r').value,f=+$('m-f').value*1e6,Qc=+$('m-q').value;if(!(R>0&&R<50&&f>0)){['m-qn','m-l','m-c','m-e'].forEach(i=>$(i).textContent='—');$('m-st').textContent='Esta red es para antenas de menos de 50 Ω. Con más de 50, el capacitor va del lado de la antena.';return}const Q=Math.sqrt(50/R-1),Xs=Q*R,Xp=50/Q,L=Xs/(TAU*f),Cp=1/(TAU*f*Xp),e=R/(R+Xs/Qc);
$('m-qn').textContent=fmt(Q,2);$('m-l').textContent=fmt(L*1e9,2)+' nH';$('m-c').textContent=fmt(Cp*1e12,1)+' pF';$('m-e').textContent=fmt(e*100,0)+' %';
$('m-st').textContent=`1. Q = √(50 ÷ ${R} − 1) = ${fmt(Q,2)}\n2. X serie = Q × R = ${fmt(Xs,2)} Ω → L = X ÷ 2πf = ${fmt(L*1e9,2)} nH\n3. X paralelo = 50 ÷ Q = ${fmt(Xp,2)} Ω → C = 1 ÷ (2πf × X) = ${fmt(Cp*1e12,1)} pF\n4. Pérdida de la bobina = ${fmt(Xs,2)} ÷ ${Qc} = ${fmt(Xs/Qc,2)} Ω → eficiencia = ${R} ÷ ${fmt(R+Xs/Qc,2)} = ${fmt(e*100,0)} %`};
['m-r','m-f','m-q'].forEach(i=>$(i).addEventListener('input',up));up()}

/* link budget */
{const up=()=>{const v=i=>+$(i).value;const f=v('k-f'),dk=v('k-d')/1000;if(!(f>0&&dk>0))return;const fs=20*Math.log10(dk)+20*Math.log10(f)+32.44;const pr=v('k-pt')+v('k-gt')+v('k-gr')-v('k-lc')-fs;const mg=pr-v('k-s');
const allow=v('k-pt')+v('k-gt')+v('k-gr')-v('k-lc')-v('k-s');const rg=10**((allow-32.44-20*Math.log10(f))/20)*1000;
$('k-fs').textContent=fmt(fs,1)+' dB';$('k-pr').textContent=fmt(pr,1)+' dBm';$('k-mg').textContent=fmt(mg,1)+' dB';$('k-rg').textContent=rg>=1000?fmt(rg/1000,1)+' km':fmt(rg,0)+' m';
$('k-st').textContent=`FSPL = 20·log10(${fmt(dk,3)} km) + 20·log10(${f} MHz) + 32.44 = ${fmt(fs,1)} dB\nRecibida = ${v('k-pt')} + ${v('k-gt')} + ${v('k-gr')} − ${v('k-lc')} − ${fmt(fs,1)} = ${fmt(pr,1)} dBm\nEl alcance es en espacio libre, sin margen; en la vida real deja 10 a 20 dB de margen.`};
document.querySelectorAll('#lab-k input').forEach(i=>i.addEventListener('input',up));up()}

/* diagrams zoom + chapter nav */
document.querySelectorAll('.dia button').forEach(b=>b.addEventListener('click',()=>{const d=b.closest('.dia');d.classList.toggle('big');b.textContent=d.classList.contains('big')?'Ajustar':'Ampliar'}));
const sel=$('nav');sel.addEventListener('change',()=>{location.hash=sel.value});
$('up').addEventListener('click',()=>window.scrollTo({top:0}));
}
</script>"""

W['c7'] = W['c7'] + r"""
<div class="lab" id="lab-t"><h4>Calculadora de pista en PCB (stackups de JLCPCB)</h4><p class="why">Mueve el ancho de la pista y mira cómo cambia su impedancia según la tarjeta (capítulo 7.4). Fórmulas de Hammerstad–Jensen (microstrip) y de CPWG, sin máscara; confirma con la calculadora de JLCPCB antes de fabricar.</p>
<div class="grid"><label>Tarjeta<select id="t-s"><option value="1.53,4.5">2 capas, 1.6 mm (h 1.53 mm, εr 4.5)</option><option value="0.2,4.4">4 capas JLC7628 (h 0.2 mm, εr 4.4)</option><option value="0.1,4.1">4 capas JLC3313 (h 0.1 mm, εr 4.1)</option></select></label>
<label>Tipo de línea<select id="t-m"><option value="ms">Microstrip (tierra solo abajo)</option><option value="cp">CPWG (tierra abajo y a los lados)</option></select></label>
<label>Ancho de pista w <b id="t-wv"></b><input id="t-w" type="range" min="0.1" max="4" step="0.01" value="0.2"></label>
<label id="t-gl">Hueco a tierra lateral s <b id="t-gv"></b><input id="t-g" type="range" min="0.1" max="1" step="0.01" value="0.15"></label>
<label>Frecuencia (MHz)<input id="t-f" type="number" value="433.92" step="any"></label></div>
<div class="out"><div><span>Z0 de la pista</span><strong id="t-z"></strong></div><div><span>Rebota al unir con 50 Ω</span><strong id="t-p"></strong></div><div><span>ε efectiva</span><strong id="t-e"></strong></div><div><span>λ/10 en la pista</span><strong id="t-l"></strong></div><div><span>Ancho para 50 Ω</span><strong id="t-50"></strong></div></div>
<div class="fig" id="t-fig" style="height:170px"><svg></svg></div><p class="legend">Corte a escala: pista y tierras en negro, material en azul.</p></div>"""

JS = JS.replace("/* diagrams zoom", r"""/* PCB trace */
{const agm=(a,b)=>{for(let i=0;i<40;i++){const a2=(a+b)/2;b=Math.sqrt(a*b);a=a2}return a};const K=k=>Math.PI/(2*agm(1,Math.sqrt(1-k*k)));
const ms=(w,h,er,t=0.035)=>{const dw=t/Math.PI*Math.log(1+4*Math.E/(t/h*(1/Math.tanh(Math.sqrt(6.517*w/h)))**2));w=w+dw*(1+1/Math.cosh(Math.sqrt(er-1)))/2;const u=w/h;
const a=1+Math.log((u**4+(u/52)**2)/(u**4+0.432))/49+Math.log(1+(u/18.1)**3)/18.7,b=0.564*((er-0.9)/(er+3))**0.053;const ee=(er+1)/2+(er-1)/2*(1+10/u)**(-a*b);
const f=6+(2*Math.PI-6)*Math.exp(-((30.666/u)**0.7528));return[60/Math.sqrt(ee)*Math.log(f/u+Math.sqrt(1+(2/u)**2)),ee]};
const cp=(w,s,h,er)=>{const a=w/2,b=w/2+s,k=a/b,k3=Math.tanh(Math.PI*a/(2*h))/Math.tanh(Math.PI*b/(2*h));const kp=Math.sqrt(1-k*k),k3p=Math.sqrt(1-k3*k3);
const r=K(kp)/K(k)*K(k3)/K(k3p),ee=(1+er*r)/(1+r);return[60*Math.PI/Math.sqrt(ee)/(K(k)/K(kp)+K(k3)/K(k3p)),ee]};
const fig=$('t-fig'),sv=fig.querySelector('svg');let st={};
const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight,{w,s,h,mode}=st;const span=Math.max(w+2*(mode==='cp'?s:0)+1.2,h*3.2,1);const sc=Math.min((W-40)/span,(H-40)/(h+0.2));
const cx=W/2,y0=24,hp=h*sc,wp=w*sc,sp=s*sc,tc=Math.max(2,0.035*sc);let g=`<rect x="10" y="${y0}" width="${W-20}" height="${hp}" fill="var(--blu)" fill-opacity="0.15"/><rect x="10" y="${y0+hp}" width="${W-20}" height="${tc}" fill="var(--ink)"/><rect x="${cx-wp/2}" y="${y0-tc}" width="${wp}" height="${tc}" fill="var(--ink)"/>`;
if(mode==='cp'){g+=`<rect x="10" y="${y0-tc}" width="${Math.max(0,cx-wp/2-sp-10)}" height="${tc}" fill="var(--ink)"/><rect x="${cx+wp/2+sp}" y="${y0-tc}" width="${Math.max(0,W-10-(cx+wp/2+sp))}" height="${tc}" fill="var(--ink)"/>`}
g+=`<text x="${cx}" y="${y0-tc-6}" font-size="12" text-anchor="middle" fill="var(--mut)">w = ${fmt(w,2)} mm</text><text x="14" y="${y0+hp/2+4}" font-size="12" fill="var(--mut)">${hp>16?'h = '+h+' mm':''}</text>`;
sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.innerHTML=g};const ro=new ResizeObserver(draw);ro.observe(fig);
const up=()=>{const [h,er]=$('t-s').value.split(',').map(Number),mode=$('t-m').value,w=+$('t-w').value,s=+$('t-g').value,f=+$('t-f').value;$('t-gl').style.display=mode==='cp'?'':'none';
const [z,ee]=mode==='cp'?cp(w,s,h,er):ms(w,h,er);const g=(z-50)/(z+50);$('t-wv').textContent=fmt(w,2)+' mm';$('t-gv').textContent=fmt(s,2)+' mm';
$('t-z').textContent=fmt(z,1)+' Ω';$('t-p').textContent=fmt(g*g*100,1)+' %';$('t-e').textContent=ee.toFixed(2);$('t-l').textContent=f>0?len(C0/(f*1e6)/Math.sqrt(ee)/10):'—';
let lo=0.01,hi=20;for(let i=0;i<60;i++){const m=(lo+hi)/2,zz=mode==='cp'?cp(m,s,h,er)[0]:ms(m,h,er)[0];if(zz>50)lo=m;else hi=m}$('t-50').textContent=fmt(lo,2)+' mm';
st={w,s,h,mode};draw()};['t-s','t-m','t-w','t-g','t-f'].forEach(i=>$(i).addEventListener('input',up));up()}

/* diagrams zoom""")

W['c8'] = r"""<div class="lab" id="lab-sq"><h4>De cuadrada a senoidal con un filtro LC</h4><p class="why">Cambia la frecuencia de corte y el número de elementos del filtro pasa-bajas Butterworth para 50 Ω, y mira qué queda de cada armónica (capítulo 8.1, caso 2).</p>
<div class="grid"><label>Frecuencia de la cuadrada (MHz)<input id="sq-f" type="number" value="10" step="any" min="0.001"></label>
<label>Corte del filtro <b id="sq-cv"></b><input id="sq-c" type="range" min="1" max="4" step="0.05" value="1.5"></label>
<label>Elementos del filtro<select id="sq-n"><option value="0">Sin filtro</option><option value="3" selected>3 (C–L–C)</option><option value="5">5 (C–L–C–L–C)</option><option value="7">7</option></select></label></div>
<div class="fig" id="sq-fig" style="height:200px"><svg></svg></div><p class="legend"><b style="background:var(--mut)"></b>cuadrada original<b style="background:var(--acc)"></b>después del filtro (forma aproximada, sin el desfase del filtro)</p>
<div id="sq-bars"></div><p class="steps" id="sq-st"></p></div>"""

JS = JS.replace("/* diagrams zoom", r"""/* square to sine */
{const bars=$('sq-bars'),fig=$('sq-fig'),sv=fig.querySelector('svg');let H=[];
const draw=()=>{const W=fig.clientWidth,Ht=fig.clientHeight,m=14,y0=Ht/2,A=(Ht/2-m)/1.35;let p1='',p2='';for(let i=0;i<=400;i++){const t=i/400*2;let s=0,s2=0;for(const [n,amp,g] of H){s+=amp*Math.sin(2*Math.PI*n*t);s2+=amp*g*Math.sin(2*Math.PI*n*t)}const x=m+i/400*(W-2*m);p1+=`${x.toFixed(1)},${(y0-s*A).toFixed(1)} `;p2+=`${x.toFixed(1)},${(y0-s2*A).toFixed(1)} `}
sv.setAttribute('viewBox',`0 0 ${W} ${Ht}`);sv.innerHTML=`<line x1="${m}" x2="${W-m}" y1="${y0}" y2="${y0}" stroke="var(--line)"/><polyline points="${p1}" fill="none" stroke="var(--mut)" stroke-width="1.5"/><polyline points="${p2}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`};
const ro=new ResizeObserver(draw);ro.observe(fig);
const up=()=>{const f=+$('sq-f').value,r=+$('sq-c').value,n=+$('sq-n').value,fc=f*r;$('sq-cv').textContent=fmt(fc,2)+' MHz ('+fmt(r,2)+' × f)';H=[];let rows='';
for(let k=1;k<=29;k+=2){const amp=4/Math.PI/k,att=n?10*Math.log10(1+(k*f/fc)**(2*n)):0,g=10**(-att/20);H.push([k,amp,g]);
if(k<=9){const db=20*Math.log10(1/k)-att;rows+=`<div style="display:grid;grid-template-columns:5.5em 1fr 4.5em;gap:8px;align-items:center;font-size:14px;margin:4px 0"><span>${fmt(k*f,2)} MHz</span><div class="meter" style="margin:0"><i style="width:${Math.max(0,(80+db)/80*100)}%;background:${k===1?'var(--blu)':'var(--acc)'}"></i></div><b style="text-align:right;white-space:nowrap">${fmt(db,1)} dB</b></div>`}}
bars.innerHTML=rows;let comp='';if(n){const R=50,w=2*Math.PI*fc*1e6;const parts=[];for(let k=1;k<=n;k++){const g=2*Math.sin((2*k-1)*Math.PI/(2*n));parts.push(k%2?`C${(k+1)/2} = ${fmt(g/(w*R)*1e12,0)} pF a tierra`:(()=>{const nh=g*R/w*1e9;return `L${k/2} = ${nh>=1000?fmt(nh/1000,2)+' µH':fmt(nh,0)+' nH'} en serie`})())}comp='Componentes (Butterworth, 50 Ω): '+parts.join(' · ')}
$('sq-st').textContent='Barras: nivel de cada armónica a la salida, comparado con la fundamental de la cuadrada (0 dB); la barra vacía es −80 dB. '+comp;draw()};
['sq-f','sq-c','sq-n'].forEach(i=>$(i).addEventListener('input',up));up()}

/* diagrams zoom""")

ANIM_CSS = r"""<style>
.sim canvas{display:block;width:100%;height:340px;background:var(--bg);border-radius:10px;border:1px solid var(--line);touch-action:pan-y}
.sim .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.sim .row button{min-height:44px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:15px "Red Hat Text",sans-serif}
.sim .row button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.sch{background:#fff;border-radius:10px;border:1px solid var(--line);margin-top:10px}
.sch svg{display:block;width:100%;height:auto}
</style>"""

INS = {}
INS['open'] = ("Eso es un <strong>dipolo</strong>", r"""<div class="lab sim" id="sim-open"><h4>Experimento real: abre los cables</h4><p class="why">Dos cables de 17.3 cm conectados a una fuente real. Elige la fuente: un Arduino, un ESP32, un transmisor FS1000A de 433 MHz o un generador con amplificador. Luego abre los cables. Los números salen de NEC2, un simulador de antenas, con alambre de cobre de 1 mm. A 3 m hay un SDR (HackRF o RTL-SDR) que mide lo que llega.</p>
<div class="row" id="op-src"><button type="button" data-s="uno" class="on">Arduino UNO</button><button type="button" data-s="esp">ESP32</button><button type="button" data-s="fs">Arduino + FS1000A</button><button type="button" data-s="gen">Generador + amp</button></div>
<div class="grid" style="margin-top:10px" id="op-fbox"><label>Frecuencia <b id="op-fv"></b><select id="op-f"></select></label></div>
<canvas id="op-cv" style="height:420px;margin-top:10px"></canvas>
<div class="grid" style="margin-top:10px"><label>Ángulo entre los cables <b id="op-av"></b><input id="op-a" type="range" min="0" max="180" step="1" value="0"></label></div>
<div class="row"><button id="op-p" type="button">Pausa</button><button type="button" data-a="0">Juntos (0°)</button><button type="button" data-a="90">90°</button><button type="button" data-a="180">Dipolo (180°)</button></div>
<div class="out" style="grid-template-columns:1fr"><div><span>Impedancia de los cables (NEC)</span><strong id="op-z"></strong></div><div><span>Potencia que entra a los cables</span><strong id="op-pin"></strong></div><div><span>Potencia que se va como onda</span><strong id="op-prad"></strong></div><div><span>Se pierde en el cobre</span><strong id="op-ploss"></strong></div><div><span>El SDR a 3 m mide</span><strong id="op-rx"></strong></div></div>
<div class="meter"><i id="op-m" style="background:var(--acc)"></i></div>
<p class="steps" id="op-how"></p>
<pre id="op-code" style="white-space:pre-wrap;font-size:13px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px;overflow-x:auto"></pre>
<p class="steps">Cómo sale cada número. La fuente es un voltaje V con su resistencia interna Rs. Corriente: I = V ÷ (Rs + Z). Potencia que entra: |I|² × R. NEC da dos R: una con alambre perfecto (solo radiación, R<sub>rad</sub>) y otra con cobre (R<sub>rad</sub> + pérdidas). Lo radiado es |I|² × R<sub>rad</sub>. Lo que llega al SDR: Friis (cap. 14) con la ganancia que da NEC y 0 dBi en el receptor. Si 3 m es menos de 2λ, el SDR está en campo cercano y Friis no aplica. Lo marcado [sin verificar] es un valor típico que no saqué de una hoja de datos; mídelos con tu equipo.</p>
<p class="steps"><b>Legal:</b> 433.92 MHz es banda ISM y el FS1000A es para eso. En otras frecuencias, transmitir con antena sin permiso del IFT puede interferir servicios (aviación, FM, radioaficionados). Con el generador, hazlo con potencias mínimas, cables cortos y por poco tiempo, o mide con el SDR pegado.</p></div>""")

INS['refl'] = ("<strong>Lo que enseña la tabla", r"""<div class="lab sim" id="sim-refl"><h4>Experimento real: el dipolo sobre la placa</h4><p class="why">Es el mismo montaje del capítulo 8: FS1000A a 433.92 MHz con los dos cables de 17.3 cm abiertos en línea recta. Ahora hay una placa de aluminio detrás y tú mueves la distancia. NEC2 simula el dipolo en cobre y la placa como una rejilla de aluminio. Hay un SDR a 3 m al frente y otro a 3 m atrás.</p>
<div class="row" id="rf-pl"><button type="button" data-p="none">Sin placa</button><button type="button" data-p="box" class="on">Placa 32×18 cm</button><button type="button" data-p="big">Placa 60×60 cm</button></div>
<div class="grid" style="margin-top:10px"><label>Distancia dipolo–placa <b id="rf-hv"></b><input id="rf-h" type="range" min="0" max="12" step="1" value="6"></label></div>
<canvas id="rf-cv" style="height:250px;margin-top:10px"></canvas>
<p class="legend"><b style="background:var(--acc)"></b>patrón con placa (dBi)<b style="background:var(--mut)"></b>dipolo solo, 2.2 dBi</p>
<canvas id="rf-pc" style="height:300px"></canvas>
<div class="out" style="grid-template-columns:1fr"><div><span>Impedancia del dipolo (NEC)</span><strong id="rf-z"></strong></div><div><span>Potencia que acepta del FS1000A</span><strong id="rf-pin"></strong></div><div><span>SDR al frente, 3 m</span><strong id="rf-f"></strong></div><div><span>SDR atrás, 3 m</span><strong id="rf-b"></strong></div><div><span>Frente ÷ atrás</span><strong id="rf-fb"></strong></div></div>
<p class="steps" id="rf-msg"></p>
<p class="steps">Cómo sale cada número. El FS1000A es una fuente de 2 V pico con Rs = 50 Ω, que equivale a 10 mW disponibles [sin verificar, igual que en el capítulo 8]. Potencia que acepta el dipolo: |I|² × R ÷ 2, con I = V ÷ (50 + Z). Lo que llega a cada SDR sale de Friis con la ganancia que da NEC en esa dirección (frente: 0°, atrás: 180°) y 0 dBi en el receptor. El patrón es el corte perpendicular al dipolo.</p></div>""")

INS['line'] = ("(Todo calculado con las fórmulas de arriba.", r"""<div class="lab sim" id="sim-line"><h4>Simulación: la onda en el cable</h4><p class="why">El radio está a la izquierda y la carga a la derecha, al final de dos λ de cable de 50 Ω. Azul: onda que va. Naranja: onda que rebota. Magenta: lo que mides de verdad, la suma. Las líneas punteadas son el voltaje máximo en cada punto: la onda estacionaria.</p>
<canvas id="ln-cv"></canvas>
<div class="grid" style="margin-top:10px"><label>Carga al final <b id="ln-rv"></b><input id="ln-r" type="range" min="0" max="4" step="0.005" value="1.699"></label></div>
<div class="out"><div><span>Γ</span><strong id="ln-g"></strong></div><div><span>Potencia que rebota</span><strong id="ln-p"></strong></div><div><span>ROE</span><strong id="ln-v"></strong></div></div>
<div class="row"><button id="ln-pb" type="button">Pausa</button><button type="button" data-r="short">Corto (0 Ω)</button><button type="button" data-r="1.4">25 Ω</button><button type="button" data-r="1.699">50 Ω</button><button type="button" data-r="1.8633">73 Ω</button><button type="button" data-r="open">Abierto (∞)</button></div></div>""")

INS['opamp'] = ("Además, un op-amp común solo trabaja hasta unos MHz", r"""<div class="lab sim" id="sim-int"><h4>Simulación del caso 1: op-amp integrador</h4><p class="why">Circuito real con su resistencia de 1 MΩ en paralelo al capacitor (sin ella, cualquier desbalance de DC hace que la salida se vaya al riel). Simulación paso a paso en el tiempo, op-amp ideal con rieles de ±12 V.</p>
<div class="sch"><svg viewBox="0 0 520 200" role="img" aria-label="Integrador inversor con op-amp"><g fill="none" stroke="#121826" stroke-width="2"><circle cx="40" cy="110" r="16"/><path d="M30 110h6v-8h8v16h6"/><path d="M40 126v34M40 94v-4h40"/><path d="M80 90l6-8 8 16 8-16 8 16 8-16 8 16 6-8h20"/><path d="M162 90h40M202 90v-50h40M262 40h60v50M202 90h20M222 90l0 0M322 90"/><path d="M242 28v24M262 28v24"/><path d="M202 40v-26h22l6-8 8 16 8-16 8 16 8-16 6 8h18v26"/><path d="M222 75l0 70 70-35z"/><path d="M200 130h22M210 130v30"/><path d="M292 110h70"/><path d="M322 90v20"/><path d="M362 110h30l6-8 8 16 8-16 8 16 8-16 6 8h20M450 110v20M440 130h20M440 138h20M450 138v22"/><path d="M30 160h440"/></g><g font-family="Red Hat Text, sans-serif" font-size="13" fill="#121826"><text x="8" y="80">Cuadrada</text><text x="100" y="76">R = 10 kΩ</text><text x="226" y="62" id="sch-c">C = 100 nF</text><text x="218" y="10">1 MΩ</text><text x="236" y="98">−</text><text x="236" y="138">+</text><text x="330" y="102">triangular</text><text x="392" y="98">R2</text><text x="464" y="128">C2</text><text x="436" y="186">≈ senoidal</text></g></svg></div>
<canvas id="in-cv" style="height:240px"></canvas>
<div class="grid" style="margin-top:10px"><label>C del integrador <b id="in-cvv"></b><input id="in-c" type="range" min="10" max="470" step="1" value="100"></label>
<label>Filtro R2–C2 (corte) <b id="in-fv"></b><input id="in-f" type="range" min="0.5" max="5" step="0.1" value="1.5"></label></div>
<p class="legend"><b style="background:var(--mut)"></b>entrada cuadrada ±1 V, 1 kHz<b style="background:var(--blu)"></b>salida del integrador<b style="background:var(--acc)"></b>después del filtro R2–C2 (×3 para verla)</p>
<p class="steps" id="in-st"></p></div>""")

ANIM_JS = r"""<script>
{
const $=id=>document.getElementById(id);const fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color||'#888'};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setup(cv){const ctx=cv.getContext('2d');const fit=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0)};new ResizeObserver(fit).observe(cv);fit();return ctx}
function arrow(c,x,y,dx,dy,color){const L=Math.hypot(dx,dy);if(L<2)return;c.strokeStyle=color;c.fillStyle=color;c.lineWidth=2.5;c.beginPath();c.moveTo(x-dx/2,y-dy/2);c.lineTo(x+dx/2,y+dy/2);c.stroke();const ux=dx/L,uy=dy/L,hx=x+dx/2,hy=y+dy/2;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx-ux*7-uy*4,hy-uy*7+ux*4);c.lineTo(hx-ux*7+uy*4,hy-uy*7-ux*4);c.fill()}

/* open the wires: real sources + NEC */
{const cv=$('op-cv');if(cv){const c=setup(cv);let t=0,run=!reduce,rings=[],last=0;const N=__NEC_VDIP__;
const SRC={
uno:{name:'Arduino UNO',fs:[1,8],f0:1,col:'#00878f',a:'D9',b:'GND',V:4/Math.PI*2.5,Rs:25,
 how:'Cable A al pin D9, cable B a GND. El Timer1 en modo CTC invierte D9 por hardware: f = 16 MHz ÷ (2 × (1 + OCR1A)). Con OCR1A = 0 sale lo máximo, 8 MHz. Es una cuadrada de 5 V. Su armónica fundamental tiene 4/π × 2.5 V = 3.18 V pico. Rs ≈ 25 Ω es la resistencia del pin [sin verificar].',
 code:f=>`// Arduino UNO: cuadrada en D9 (OC1A) a ${f} MHz\nvoid setup(){\n  pinMode(9, OUTPUT);\n  TCCR1A = _BV(COM1A0);            // invierte OC1A en cada match\n  TCCR1B = _BV(WGM12) | _BV(CS10); // CTC, sin prescaler\n  OCR1A = ${f==8?0:7};                       // 16 MHz / (2*(1+OCR1A)) = ${f} MHz\n}\nvoid loop(){}`},
esp:{name:'ESP32',fs:[1,8,40],f0:40,col:'#1d1d1f',a:'GPIO18',b:'GND',V:4/Math.PI*1.65,Rs:30,
 how:'Cable A a GPIO18, cable B a GND. El periférico LEDC usa un reloj de 80 MHz. Con 1 bit de resolución, la frecuencia máxima es 80 ÷ 2 = 40 MHz. Es una cuadrada de 3.3 V. Su fundamental tiene 4/π × 1.65 V = 2.1 V pico. Rs ≈ 30 Ω [sin verificar].',
 code:f=>`// ESP32 (core Arduino 3.x): cuadrada en GPIO18 a ${f} MHz\nvoid setup(){\n  ledcAttach(18, ${f}000000, 1); // pin, Hz, 1 bit\n  ledcWrite(18, 1);              // 1 de 2 = 50 %\n}\nvoid loop(){}`},
fs:{name:'FS1000A',fs:[433.92],f0:433.92,col:'#1f7a3a',a:'ANT',b:'GND',V:Math.sqrt(8*50*0.01),Rs:50,
 how:'El FS1000A es el transmisor de 433 MHz barato de 3 pines. Conexiones: VCC a 5 V, GND a GND, DATA al pin D10 del Arduino. Cable A al pad ANT del módulo, cable B a su GND. Con DATA en alto, la portadora queda encendida. El modelo supone 10 mW (+10 dBm) disponibles con Rs = 50 Ω [sin verificar, varía por módulo].',
 code:f=>`// Arduino + FS1000A: portadora fija a 433.92 MHz\nvoid setup(){\n  pinMode(10, OUTPUT);\n  digitalWrite(10, HIGH); // DATA alto = transmite\n}\nvoid loop(){}`},
gen:{name:'Generador + amp',fs:[1,8,40,100,200,433.92],f0:100,col:'#4a5468',a:'centro',b:'malla',V:Math.sqrt(8*50*0.01),Rs:50,
 how:'Generador de RF seguido de un amplificador con salida de 50 Ω. Cable A al pin central del SMA, cable B a la malla. Ajustado para +10 dBm disponibles. Aquí puedes barrer cualquier frecuencia con la misma fuente y ver que solo cambia lo que radian los cables.',
 code:f=>`Generador: ${f} MHz, onda senoidal\nAmplificador: salida +10 dBm en 50 Ω\nSMA centro -> cable A, malla -> cable B`}};
let src='uno';
const fsel=$('op-f');
const setSrc=s=>{src=s;const S=SRC[s];fsel.innerHTML=S.fs.map(f=>`<option value="${f}"${f===S.f0?' selected':''}>${f} MHz</option>`).join('');document.querySelectorAll('#op-src button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));ui()};
const interp=(arr,fi,a)=>{const k=a/10,i=Math.min(17,Math.floor(k)),u=k-i;return arr[fi][i]*(1-u)+arr[fi][i+1]*u};
const st=()=>{const S=SRC[src],a=+$('op-a').value,f=+fsel.value,fi=N.f.indexOf(f),R0=interp(N.R0,fi,a),R=interp(N.R,fi,a),X=interp(N.X,fi,a),G=interp(N.G,fi,a);
 const den=(S.Rs+R)**2+X*X,I2=S.V*S.V/den/2,Pin=I2*R,Prad=I2*R0,lam=299.792458/f,d=3,Prx=Pin*10**(G/10)*(lam/(4*Math.PI*d))**2;return{S,a,f,R0,R,X,G,Pin,Prad,Prx,lam,far:d>=2*lam}};
const dbm=p=>p>0?10*Math.log10(p*1000):-Infinity;
const pw=p=>{const d=dbm(p);return fmt(d,1)+' dBm = '+(p>=1e-3?fmt(p*1e3,2)+' mW':p>=1e-6?fmt(p*1e6,2)+' µW':p>=1e-9?fmt(p*1e9,2)+' nW':fmt(p*1e12,3)+' pW')};
const ui=()=>{const s=st();$('op-av').textContent=s.a+'°';$('op-fv').textContent='λ = '+(s.lam>=1?fmt(s.lam,2)+' m':fmt(s.lam*100,1)+' cm');
 $('op-z').textContent=fmt(s.R,s.R<1?3:1)+(s.X<0?' − j':' + j')+fmt(Math.abs(s.X),0)+' Ω';$('op-pin').textContent=pw(s.Pin);$('op-prad').textContent=pw(s.Prad);
 $('op-ploss').textContent=fmt((1-s.R0/s.R)*100,1)+' % de lo que entra';$('op-rx').textContent=s.far?pw(s.Prx):'— (campo cercano, λ = '+fmt(s.lam,1)+' m)';
 $('op-m').style.width=Math.max(0,Math.min(100,(dbm(s.Prad)+80)/90*100))+'%';$('op-how').textContent=s.S.how;$('op-code').textContent=s.S.code(s.f)};
const box=(x,y,w,h,fill,lines)=>{c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,6);c.fill();c.fillStyle='#fff';c.textAlign='center';c.font='600 13px Red Hat Text, sans-serif';lines.forEach((l,i)=>c.fillText(l,x+w/2,y+18+i*15));c.textAlign='left'};
const draw=()=>{const W=cv.clientWidth,H=cv.clientHeight,s=st(),S=s.S;c.clearRect(0,0,W,H);const ink=col('--ink'),acc=col('--acc'),blu=col('--blu'),mut=col('--mut');
 const bw=Math.min(190,W*0.55),bh=56,bx=W/2-bw/2,by=H-bh-8,fx=W/2,fy=by-40,arm=Math.min(W*0.4,(fy-60)*0.95),sp=7;
 const k=Math.max(0,Math.min(1,(dbm(s.Prad)+80)/90));
 for(const g of rings){g.r+=1.8;const al=Math.max(0,g.s*(1-g.r/Math.max(W,H)));c.strokeStyle=acc;c.globalAlpha=al;c.lineWidth=2;c.beginPath();c.arc(fx,fy,g.r,0,Math.PI*2);c.stroke()}c.globalAlpha=1;rings=rings.filter(g=>g.r<Math.max(W,H));
 /* SDR */
 const rx=W-92,ry=10;c.fillStyle='#2b2f3a';c.beginPath();c.roundRect(rx,ry+22,84,40,6);c.fill();c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(rx+70,ry+22);c.lineTo(rx+70,ry);c.stroke();
 c.fillStyle='#fff';c.font='600 11px Red Hat Text, sans-serif';c.fillText('SDR a 3 m',rx+6,ry+38);c.font='12px Red Hat Text, sans-serif';c.fillText(s.far?fmt(dbm(s.Prx),0)+' dBm':'cercano',rx+6,ry+55);
 /* feed + arms */
 const th=s.a*Math.PI/360,ph=Math.sin(t);
 c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(fx-sp,by);c.lineTo(fx-sp,fy);c.moveTo(fx+sp,by);c.lineTo(fx+sp,fy);c.stroke();
 [[-1],[1]].forEach(([sd],i)=>{const x0=fx+sd*sp,dx=sd*Math.sin(th),dy=-Math.cos(th);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(x0,fy);c.lineTo(x0+dx*arm,fy+dy*arm);c.stroke();
  for(let j=1;j<=5;j++){const sN=j/6,amp=Math.cos(sN*Math.PI/2)*ph*(i?-1:1),len=24*amp,px=x0+dx*arm*sN+(-dy)*13*sd,py=fy+dy*arm*sN+dx*13*sd;arrow(c,px,py,dx*len,dy*len,blu)}});
 for(let j=1;j<=2;j++){const y=fy+(by-fy)*j/3;arrow(c,fx-sp-13,y,0,-20*ph,blu);arrow(c,fx+sp+13,y,0,20*ph,blu)}
 c.fillStyle=mut;c.font='12px Red Hat Text, sans-serif';c.fillText('cable A',fx-sp-60,fy-6);c.fillText('cable B',fx+sp+12,fy-6);
 /* source board */
 box(bx,by,bw,bh,S.col,[S.name,s.f+' MHz']);c.fillStyle='#fff';c.font='11px Red Hat Text, sans-serif';c.textAlign='right';c.fillText(S.a,fx-sp-4,by+bh-6);c.textAlign='left';c.fillText(S.b,fx+sp+4,by+bh-6);
 c.fillStyle='#d4a017';c.fillRect(fx-sp-3,by-2,6,6);c.fillRect(fx+sp-3,by-2,6,6);
 c.fillStyle=mut;c.font='12px Red Hat Text, sans-serif';c.fillText(s.a<20?'corrientes opuestas: se cancelan':s.a>160?'mismo sentido: se suman':'se cancelan en parte',10,18);
 c.fillText('radiado: '+fmt(dbm(s.Prad),1)+' dBm',10,36)};
const loop=ts=>{if(run){t+=0.06;if(Math.sin(t)>0.995&&ts-last>300){last=ts;const s=st(),k=(dbm(s.Prad)+80)/90;if(k>0.02)rings.push({r:10,s:Math.min(1,k)})}}draw();requestAnimationFrame(loop)};
$('op-a').addEventListener('input',ui);fsel.addEventListener('change',ui);$('op-p').addEventListener('click',e=>{run=!run;e.target.textContent=run?'Pausa':'Reproducir'});if(!run)$('op-p').textContent='Reproducir';
document.querySelectorAll('#op-src button').forEach(b=>b.addEventListener('click',()=>setSrc(b.dataset.s)));
document.querySelectorAll('#sim-open [data-a]').forEach(b=>b.addEventListener('click',()=>{$('op-a').value=b.dataset.a;ui()}));setSrc('uno');requestAnimationFrame(loop)}}

/* reflector */
{const cv=$('rf-cv'),pc=$('rf-pc');if(cv){const c=setup(cv),q=setup(pc);const D=__NEC_REFL__;let pl='box',t=0,run=!reduce;
const st=()=>{const hi=+$('rf-h').value,h=D.h[hi],row=pl==='none'?D.plates.none[0]:D.plates[pl][hi];const Z={R:row.R,X:row.X},V=2,Rs=50,I2=V*V/((Rs+Z.R)**2+Z.X**2),Pin=I2*Z.R/2,lam=299.792458/D.f,fr=(lam/(4*Math.PI*3))**2;
 const Gf=row.p[0],Gb=row.p[36];return{h,row,Pin,Gf,Gb,Pf:Pin*10**(Gf/10)*fr,Pb:Pin*10**(Gb/10)*fr,lam}};
const dbm=p=>10*Math.log10(p*1000);
const ui=()=>{const s=st();$('rf-hv').textContent=pl==='none'?'—':fmt(s.h*100,0)+' cm = '+fmt(s.h/s.lam,2)+' λ';$('rf-h').disabled=pl==='none';
 $('rf-z').textContent=fmt(s.row.R,1)+(s.row.X<0?' − j':' + j')+fmt(Math.abs(s.row.X),0)+' Ω';$('rf-pin').textContent=fmt(dbm(s.Pin),1)+' dBm = '+fmt(s.Pin*1e3,2)+' mW';
 $('rf-f').textContent=fmt(dbm(s.Pf),1)+' dBm';$('rf-b').textContent=fmt(dbm(s.Pb),1)+' dBm';$('rf-fb').textContent=fmt(s.Gf-s.Gb,1)+' dB';
 let m='';if(pl==='none')m='Sin placa el dipolo radia igual hacia el frente y hacia atrás: 2.2 dBi en los dos lados.';
 else if(pl==='box')m='La placa de 32 cm es más corta que el dipolo, que mide 35.8 cm de punta a punta. La onda le da la vuelta por los bordes: atrás llega, a lo mucho, unos 8 dB menos que al frente, y a 2 cm llega más atrás que al frente. Para que funcione como espejo, la placa tiene que ser más grande que la antena.';
 else m='La placa de 60 cm es más grande que el dipolo: funciona como espejo. Atrás llega entre 9 y 22 dB menos que al frente, según la distancia.';
 if(pl!=='none'&&s.h<0.05)m+=' Muy cerca de la placa, la R baja a pocos ohms (la imagen cancela la corriente). El FS1000A ya no le puede entregar potencia: mira cómo cae la potencia que acepta.';
 $('rf-msg').textContent=m;drawP()};
const drawG=()=>{const W=cv.clientWidth,H=cv.clientHeight,s=st(),ink=col('--ink'),acc=col('--acc'),mut=col('--mut'),blu=col('--blu');c.clearRect(0,0,W,H);
 const sc=(W-40)/0.62,cx=W/2,py=H*0.62,dy=py-(pl==='none'?0.1:s.h)*sc*0.9;
 /* waves */
 const af=Math.min(1,10**(s.Gf/10)/8),ab=Math.min(1,10**(s.Gb/10)/8);
 for(let k=0;k<4;k++){const r=((t*30+k*40)%160)+8;const fade=1-r/170;c.lineWidth=2;c.strokeStyle=acc;c.globalAlpha=af*fade;c.beginPath();c.arc(cx,dy,r,Math.PI*1.1,Math.PI*1.9);c.stroke();c.globalAlpha=ab*fade;c.beginPath();c.arc(cx,dy,r,Math.PI*0.1,Math.PI*0.9);c.stroke()}c.globalAlpha=1;
 /* plate */
 if(pl!=='none'){const Lx=pl==='box'?0.32:0.60;c.fillStyle='#9aa3ad';c.fillRect(cx-Lx/2*sc,py,Lx*sc,6);c.fillStyle=mut;c.font='12px Red Hat Text, sans-serif';c.textAlign='center';c.fillText('placa de aluminio '+(pl==='box'?'32 cm':'60 cm'),cx,py+22);c.textAlign='left'}
 /* dipole */
 c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(cx-0.179*sc,dy);c.lineTo(cx+0.179*sc,dy);c.stroke();c.fillStyle='#1f7a3a';c.fillRect(cx-14,dy+4,28,14);c.fillStyle='#fff';c.font='9px Red Hat Text, sans-serif';c.textAlign='center';c.fillText('FS1000A',cx,dy+14);
 c.fillStyle=mut;c.font='12px Red Hat Text, sans-serif';c.fillText('dipolo 35.8 cm',cx,dy-8);
 if(pl!=='none'){c.strokeStyle=blu;c.lineWidth=1;c.beginPath();c.moveTo(cx+0.2*sc,dy);c.lineTo(cx+0.2*sc,py);c.stroke();c.fillStyle=blu;c.textAlign='left';c.fillText(fmt(s.h*100,0)+' cm',cx+0.2*sc+4,(dy+py)/2+4)}
 c.textAlign='left';c.fillStyle=mut;c.fillText('↑ frente: SDR a 3 m',8,16);c.fillText('↓ atrás: SDR a 3 m',8,H-8)};
const drawP=()=>{const W=pc.clientWidth,H=pc.clientHeight,s=st(),ink=col('--ink'),acc=col('--acc'),mut=col('--mut'),ln=col('--line');q.clearRect(0,0,W,H);
 const cx=W/2,cy=H/2,R=Math.min(W,H)/2-18,r=g=>Math.max(0,(g+20)/30)*R;
 q.strokeStyle=ln;q.lineWidth=1;q.fillStyle=mut;q.font='11px Red Hat Text, sans-serif';
 for(const g of [-20,-10,0,10]){q.beginPath();q.arc(cx,cy,r(g)||1,0,Math.PI*2);q.stroke();q.fillText(g+' dBi',cx+3,cy-r(g)-2)}
 q.beginPath();q.moveTo(cx,cy-R);q.lineTo(cx,cy+R);q.moveTo(cx-R,cy);q.lineTo(cx+R,cy);q.stroke();
 q.textAlign='right';q.fillText('frente',cx-4,12);q.fillText('atrás',cx-4,H-4);q.textAlign='left';
 const path=(p,color,w,dash)=>{q.strokeStyle=color;q.lineWidth=w;q.setLineDash(dash);q.beginPath();p.forEach((g,k)=>{const a=k*5*Math.PI/180,x=cx+r(g)*Math.sin(a),y=cy-r(g)*Math.cos(a);k?q.lineTo(x,y):q.moveTo(x,y)});q.closePath();q.stroke();q.setLineDash([])};
 path(D.plates.none[0].p,mut,1.5,[5,4]);if(pl!=='none')path(s.row.p,acc,3,[])};
const loop=()=>{if(run)t+=0.05;drawG();requestAnimationFrame(loop)};
$('rf-h').addEventListener('input',ui);document.querySelectorAll('#rf-pl button').forEach(b=>b.addEventListener('click',()=>{pl=b.dataset.p;document.querySelectorAll('#rf-pl button').forEach(x=>x.classList.toggle('on',x===b));ui()}));
new ResizeObserver(drawP).observe(pc);ui();requestAnimationFrame(loop)}}

/* standing wave */
{const cv=$('ln-cv');if(cv){const c=setup(cv);let t=0,run=!reduce,mode=null;
const G=()=>{if(mode==='open')return 1;if(mode==='short')return -1;const R=Math.max(0,10**+$('ln-r').value-1);return (R-50)/(R+50)};
const ui=()=>{const g=G();const R=mode==='open'?'∞':mode==='short'?'0':fmt(Math.max(0,10**+$('ln-r').value-1),1);$('ln-rv').textContent=R+' Ω';$('ln-g').textContent=fmt(g,3);$('ln-p').textContent=fmt(g*g*100,1)+' %';$('ln-v').textContent=Math.abs(g)>0.999?'∞':fmt((1+Math.abs(g))/(1-Math.abs(g)),2)};
const draw=()=>{const W=cv.clientWidth,H=cv.clientHeight,g=G(),m=16,y0=H/2,A=(H/2-28)/2.05,k=2*Math.PI*2;c.clearRect(0,0,W,H);const X=u=>m+u*(W-2*m);
const lines=[[u=>Math.cos(t-k*u),col('--blu'),1.5,[]],[u=>g*Math.cos(t+k*u-2*k),col('--org'),1.5,[]],[u=>Math.cos(t-k*u)+g*Math.cos(t+k*u-2*k),col('--acc'),3,[]],[u=>Math.sqrt(1+g*g+2*g*Math.cos(2*k*u-2*k)),col('--mut'),1,[5,4]],[u=>-Math.sqrt(1+g*g+2*g*Math.cos(2*k*u-2*k)),col('--mut'),1,[5,4]]];
c.strokeStyle=col('--line');c.lineWidth=1;c.beginPath();c.moveTo(X(0),y0);c.lineTo(X(1),y0);c.stroke();
for(const [fn,cl,w,d] of lines){c.strokeStyle=cl;c.lineWidth=w;c.setLineDash(d);c.beginPath();for(let i=0;i<=300;i++){const u=i/300,v=fn(u);i?c.lineTo(X(u),y0-v*A):c.moveTo(X(u),y0-v*A)}c.stroke()}c.setLineDash([]);
c.fillStyle=col('--mut');c.font='12px Red Hat Text, sans-serif';c.fillText('radio',m,H-8);c.textAlign='right';c.fillText('carga',W-m,H-8);c.textAlign='left'};
const loop=()=>{if(run)t+=0.05;draw();requestAnimationFrame(loop)};
$('ln-r').addEventListener('input',()=>{mode=null;ui()});$('ln-pb').addEventListener('click',e=>{run=!run;e.target.textContent=run?'Pausa':'Reproducir'});if(!run)$('ln-pb').textContent='Reproducir';
document.querySelectorAll('#sim-line [data-r]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.r;if(v==='open'||v==='short'){mode=v}else{mode=null;$('ln-r').value=v}ui()}));ui();requestAnimationFrame(loop)}}

/* integrator */
{const cv=$('in-cv');if(cv){const c=setup(cv);
const sim=()=>{const R=10e3,Rf=1e6,C=+$('in-c').value*1e-9,fc=+$('in-f').value*1e3,R2=10e3,C2=1/(2*Math.PI*fc*R2);const T=1e-3,dt=T/2000,N=2000*6;let vo=0.5e-3/(4*R*C),vf=0;const out=[];
for(let i=0;i<N;i++){const tt=i*dt,vin=(tt%T)<T/2?1:-1;const dv=(-vin/R-vo/Rf)/C*dt;vo=Math.max(-12,Math.min(12,vo+dv));vf+= (vo-vf)/(R2*C2)*dt;if(i>=N-4000&&i%10===0)out.push([tt,vin,vo,vf])}
return{out,C,fc,C2}};
const draw=()=>{const W=cv.clientWidth,H=cv.clientHeight,{out,C,fc,C2}=sim();c.clearRect(0,0,W,H);const m=12,y0=H/2;let mx=1.2;for(const p of out)mx=Math.max(mx,Math.abs(p[2])*1.1,Math.abs(p[3]*3)*1.1);const A=(H/2-m)/mx,t0=out[0][0],t1=out.at(-1)[0];const X=tt=>m+(tt-t0)/(t1-t0)*(W-2*m);
c.strokeStyle=col('--line');c.beginPath();c.moveTo(m,y0);c.lineTo(W-m,y0);c.stroke();
[[1,col('--mut'),1.5,1],[2,col('--blu'),2.5,1],[3,col('--acc'),2.5,3]].forEach(([j,cl,w,sc])=>{c.strokeStyle=cl;c.lineWidth=w;c.beginPath();out.forEach((p,i)=>{const y=y0-p[j]*sc*A;i?c.lineTo(X(p[0]),y):c.moveTo(X(p[0]),y)});c.stroke()});
let a=Infinity,b=-Infinity,e=Infinity,d=-Infinity;for(const p of out){a=Math.min(a,p[2]);b=Math.max(b,p[2]);e=Math.min(e,p[3]);d=Math.max(d,p[3])}const pk=(b-a)/2,pf=(d-e)/2;
$('in-cvv').textContent=fmt(C*1e9,0)+' nF';$('in-fv').textContent=fmt(fc/1e3,1)+' kHz';document.getElementById('sch-c').textContent='C = '+fmt(C*1e9,0)+' nF';
$('in-st').textContent=`Triangular: ${fmt(2*pk,2)} V pico a pico (fórmula: 1 V × 0.5 ms ÷ (10 kΩ × ${fmt(C*1e9,0)} nF) = ${fmt(0.0005/(10e3*C),2)} V). Filtro R2 = 10 kΩ, C2 = ${fmt(C2*1e9,1)} nF. Salida filtrada: ${fmt(2*pf,3)} V pico a pico.`};
['in-c','in-f'].forEach(i=>$(i).addEventListener('input',draw));new ResizeObserver(draw).observe(cv)}}
}
</script>"""

W['c16'] = r"""<style>#lab-wg .out strong{white-space:normal;font-size:19px;line-height:1.2}</style><div class="lab sim" id="lab-wg"><h4>Simulador de guía de onda</h4><p class="why">Elige la forma, el tamaño, el material y la frecuencia. Ves qué modos pasan, cuánto pierde por metro, la longitud de onda adentro y dónde poner la puntita del coaxial. La animación es el campo eléctrico del primer modo visto desde arriba: la onda entra por la izquierda.</p>
<div class="grid">
<label>Forma<select id="wg-s"><option value="r">Rectangular</option><option value="c">Circular (tubo, lata)</option></select></label>
<label>Guía estándar<select id="wg-std"><option value="">— a mano —</option><option value="109.22,54.61">WR-430</option><option value="86.36,43.18">WR-340</option><option value="72.14,34.04">WR-284</option><option value="47.55,22.15">WR-187</option><option value="34.85,15.8">WR-137</option><option value="22.86,10.16" selected>WR-90</option><option value="15.8,7.9">WR-62</option><option value="10.67,4.32">WR-42</option><option value="7.11,3.56">WR-28</option></select></label>
<label><span id="wg-al">Lado ancho a (mm)</span><input id="wg-a" type="number" value="22.86" step="0.01" min="1"></label>
<label id="wg-bl">Lado corto b (mm)<input id="wg-b" type="number" value="10.16" step="0.01" min="0.5"></label>
<label>Material de las paredes<select id="wg-m"><option value="6.30e7">Plata (6.30×10⁷ S/m)</option><option value="5.80e7" selected>Cobre (5.80×10⁷ S/m)</option><option value="4.10e7">Oro (4.10×10⁷ S/m)</option><option value="3.77e7">Aluminio puro (3.77×10⁷ S/m)</option><option value="1.50e7">Latón (≈1.5×10⁷ S/m) [sin verificar]</option><option value="1.40e6">Acero inoxidable (≈1.4×10⁶ S/m) [sin verificar]</option></select></label>
<label>Relleno<select id="wg-d"><option value="1,0">Aire</option><option value="2.1,0.0002">PTFE (εr 2.1, tan δ 0.0002)</option></select></label>
<label>Frecuencia <b id="wg-fv"></b><input id="wg-f" type="range" min="8" max="10.7" step="0.001" value="10"></label>
<label>Largo del tramo (m)<input id="wg-L" type="number" value="1" step="0.1" min="0.01"></label>
</div>
<canvas id="wg-cv" style="height:170px;margin-top:10px"></canvas>
<div class="out"><div><span>Estado</span><strong id="wg-st"></strong></div><div><span>Corte del primer modo</span><strong id="wg-fc"></strong></div><div><span>Banda de un solo modo</span><strong id="wg-sb"></strong></div><div><span>λ adentro (λg)</span><strong id="wg-lg"></strong></div><div><span>Pérdida</span><strong id="wg-at"></strong></div><div><span>Profundidad de piel</span><strong id="wg-sk"></strong></div></div>
<p class="steps" id="wg-modes"></p><p class="steps" id="wg-pr"></p>
<p class="steps">Fórmulas (Pozar, <i>Microwave Engineering</i>, 4.ª ed., cap. 3). Corte: rectangular f<sub>c,mn</sub> = c/(2√εr)·√((m/a)² + (n/b)²); circular f<sub>c</sub> = p·c/(2π r √εr), con p = 1.841 (TE11), 2.405 (TM01), 3.054 (TE21), 3.832 (TE01 y TM11). λg = λ/√(1 − (fc/f)²), con λ medida dentro del relleno. Pérdida en las paredes del modo TE10: α = Rs(2bπ² + a³k²)/(a³ b β k η), con Rs = √(π f μ0 / σ). En el TE11 circular: α = Rs(kc² + k²/(p² − 1))/(a k η β). En el relleno: α = k² tan δ/(2β). Abajo del corte la onda no avanza: decae 8.686·√(kc² − k²) dB por metro. Comprobación: WR-90 de cobre a 10 GHz da 0.108 dB/m.</p>
<script>{
const $=id=>document.getElementById(id),fmt=(v,d=2)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const C=299792458,MU=4e-7*Math.PI,ETA0=376.730;const cv=$('wg-cv'),c=cv.getContext('2d');let t=0,S=null;
const fit=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;c.setTransform(d,0,0,d,0,0)};new ResizeObserver(fit).observe(cv);fit();
const ff=f=>f>=1e9?fmt(f/1e9,3)+' GHz':fmt(f/1e6,1)+' MHz';
function modes(sh,a,b,er){const s=C/(2*Math.sqrt(er)),L=[];
 if(sh==='r'){for(let m=0;m<=3;m++)for(let n=0;n<=3;n++){if(!m&&!n)continue;const fc=s*Math.hypot(m/a,n/b);if(m&&n)L.push(['TE'+m+n+' y TM'+m+n,fc]);else L.push(['TE'+m+n,fc])}}
 else{const r=a/2;[['TE11',1.8412],['TM01',2.4049],['TE21',3.0542],['TE01 y TM11',3.8317],['TE31',4.2012]].forEach(([n,p])=>L.push([n,p*C/(2*Math.PI*r*Math.sqrt(er))]))}
 return L.sort((x,y)=>x[1]-y[1]).slice(0,5)}
function calc(){const sh=$('wg-s').value,a=+$('wg-a').value/1000,b=+$('wg-b').value/1000,sg=+$('wg-m').value,[er,td]=$('wg-d').value.split(',').map(Number),f=10**+$('wg-f').value,Lm=+$('wg-L').value;
 const M=modes(sh,a,b,er),fc=M[0][1],f2=M[1][1],k=2*Math.PI*f*Math.sqrt(er)/C,kc=2*Math.PI*fc*Math.sqrt(er)/C,eta=ETA0/Math.sqrt(er),Rs=Math.sqrt(Math.PI*f*MU/sg),sk=1/Math.sqrt(Math.PI*f*MU*sg);
 let beta=null,al=null,dec=null;if(f>fc){beta=Math.sqrt(k*k-kc*kc);let ac;if(sh==='r')ac=Rs*(2*b*Math.PI**2+a**3*k*k)/(a**3*b*beta*k*eta);else{const r=a/2,p=1.8412;ac=Rs*(kc*kc+k*k/(p*p-1))/(r*k*eta*beta)}al=(ac+k*k*td/(2*beta))*8.686}else dec=8.686*Math.sqrt(kc*kc-k*k);
 const lg=beta?2*Math.PI/beta:Infinity,l0=C/f;
 S={sh,a,b,f,fc,beta,dec,lg};
 $('wg-fv').textContent=ff(f);$('wg-fc').textContent=M[0][0]+': '+ff(fc);$('wg-sb').textContent=ff(fc)+' a '+ff(f2);
 const n=M.filter(m=>m[1]<f).length;$('wg-st').textContent=!beta?'no pasa (abajo del corte)':n>1?`pasan ${n} modos: mala señal`:'pasa, un solo modo';
 $('wg-lg').textContent=beta?fmt(lg*1000,1)+' mm':'—';$('wg-at').textContent=beta?fmt(al,3)+' dB/m · '+fmt(al*Lm,2)+' dB en '+fmt(Lm,2)+' m':fmt(dec/100,1)+' dB por cm (se apaga)';
 $('wg-sk').textContent=fmt(sk*1e6,2)+' µm';
 $('wg-modes').textContent='Primeros modos y su corte: '+M.map(m=>`${m[0]} ${ff(m[1])}${m[1]<f?' (pasa)':''}`).join(' · ')+'. Para trabajar bien, quédate entre 1.25 y 1.9 veces el corte del primer modo: más abajo pierde mucho y la onda va lenta; más arriba aparece el segundo modo.';
 $('wg-pr').textContent=beta?`Transición desde coaxial: cierra un extremo con una tapa de metal. Pon la puntita (el pin central del conector, sin malla) a λg/4 = ${fmt(lg/4*1000,1)} mm de la tapa, ${sh==='r'?'en el centro del lado ancho, ':''}entrando unos λ/4 = ${fmt(l0/4/Math.sqrt(er)*1000,1)} mm para empezar [regla práctica, sin verificar], y ajusta el largo midiendo S11. La malla del conector va soldada a la pared. Las paredes deben tener metal de por lo menos unas 3 a 5 profundidades de piel (${fmt(5*sk*1e6,1)} µm) [regla práctica, sin verificar]; por eso un plateado delgado basta y por eso una superficie rugosa pierde más.`:'Abajo del corte no se puede usar: agranda la guía o sube la frecuencia.'}
function draw(){const W=cv.clientWidth,H=cv.clientHeight;c.clearRect(0,0,W,H);if(!S)return;const m=14,x0=m,x1=W-m,y0=22,y1=H-22,acc=[224,17,95],blu=[60,120,230];
 const span=S.beta?3*S.lg:Math.min(0.2,6/(S.dec/8.686));const img=c.createImageData(1,1);
 const nx=Math.floor((x1-x0)/3),ny=Math.floor((y1-y0)/3);
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const xm=i/nx*span,yy=(j+0.5)/ny,tr=Math.sin(Math.PI*yy);let v;
  if(S.beta)v=tr*Math.cos(t-S.beta*xm);else v=tr*Math.exp(-S.dec/8.686*xm)*Math.cos(t);
  const cl=v>0?acc:blu,al=Math.min(1,Math.abs(v));c.fillStyle=`rgba(${cl[0]},${cl[1]},${cl[2]},${al})`;c.fillRect(x0+i*3,y0+j*3,3,3)}
 c.strokeStyle=col('--ink');c.lineWidth=3;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.moveTo(x0,y0+ny*3);c.lineTo(x1,y0+ny*3);c.stroke();
 c.fillStyle=col('--mut');c.font='12px Red Hat Text, sans-serif';c.fillText(S.beta?`3 λg = ${fmt(3*S.lg*1000,0)} mm de guía · magenta y azul = campo en sentidos opuestos`:`${fmt(span*1000,0)} mm: la onda se apaga, no avanza`,x0,14);
 c.fillText(S.sh==='r'?`lado ancho a = ${fmt(S.a*1000,2)} mm (de arriba a abajo)`:`diámetro = ${fmt(S.a*1000,1)} mm`,x0,H-6)}
const loop=()=>{t+=0.08;draw();requestAnimationFrame(loop)};
const shape=()=>{const r=$('wg-s').value==='r';$('wg-bl').style.display=r?'':'none';$('wg-std').disabled=!r;$('wg-al').textContent=r?'Lado ancho a (mm)':'Diámetro interior (mm)';if(!r&&+$('wg-a').value<30){$('wg-a').value=92;$('wg-f').value=Math.log10(2.437e9)}calc()};
$('wg-std').addEventListener('change',e=>{if(!e.target.value)return;const [a,b]=e.target.value.split(',');$('wg-a').value=a;$('wg-b').value=b;const fc=C/(2*a/1000);$('wg-f').value=Math.log10(fc*1.5);calc()});
$('wg-s').addEventListener('change',shape);['wg-a','wg-b'].forEach(i=>$(i).addEventListener('input',()=>{$('wg-std').value='';calc()}));['wg-m','wg-d','wg-f','wg-L'].forEach(i=>$(i).addEventListener('input',calc));
calc();requestAnimationFrame(loop)}
</script></div>"""

LAB2_JS = r"""<script>{
const $=id=>document.getElementById(id),fmt=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);const col=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const fit=(el)=>{const ctx=el.getContext('2d'),r=el.getBoundingClientRect(),d=devicePixelRatio||1;el.width=r.width*d;el.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);return[ctx,r.width,r.height]};
const s11=z=>{const nr=z[0]-50,dr=z[0]+50,d=dr*dr+z[1]*z[1];return 10*Math.log10((nr*nr+z[1]*z[1])/d)};
/* IFA */
{const D=__IFA2__,cv=$('ifa-cv'),ch=$('ifa-ch');if(cv){let sh='recta',eps=1;
 const lin=(x,xs,ys)=>{if(x<=xs[0])return ys[0];for(let i=1;i<xs.length;i++)if(x<=xs[i]){const u=(x-xs[i-1])/(xs[i]-xs[i-1]);return[ys[i-1][0]+(ys[i][0]-ys[i-1][0])*u,ys[i-1][1]+(ys[i][1]-ys[i-1][1])*u]}return ys.at(-1)};
 const Zf=(Zs,f)=>{const k=Math.sqrt(eps),z=lin(f*k,D.f,Zs);return[z[0]/k,z[1]/k]};
 const mea=(L,xf)=>{const XS=2.5,H=5;let pts=[[XS,H],[xf,H]],x=xf+2,left=L-(x-XS),y=H,down=true;pts.push([x,H]);while(left>1e-6){const dv=Math.min(H-1,left);y=down?y-dv:y+dv;pts.push([x,y]);left-=dv;if(left<=1e-6)break;const dx=Math.min(2,left);x+=dx;pts.push([x,y]);left-=dx;down=!down}return pts};
 const setR=()=>{const S=D.shapes[sh];$('ifa-l').max=S.L.length-1;$('ifa-s').max=S.s.length-1;if(+$('ifa-l').value>S.L.length-1)$('ifa-l').value=S.L.length-1;if(+$('ifa-s').value>S.s.length-1)$('ifa-s').value=S.s.length-1};
 const draw=()=>{const S=D.shapes[sh],li=+$('ifa-l').value,si=+$('ifa-s').value,L=S.L[li],s=S.s[si],Zs=S.Z[li][si];
  $('ifa-lv').textContent=L+' mm';$('ifa-sv').textContent=s+' mm';
  const F=[];for(let f=2000;f<=3000;f+=10)F.push([f,Zf(Zs,f)]);let bi=0;F.forEach((q,i)=>{if(s11(q[1])<s11(F[bi][1]))bi=i});const z=Zf(Zs,2450);
  $('ifa-fr').textContent=F[bi][0]+' MHz ('+fmt(s11(F[bi][1]),1)+' dB)';$('ifa-z').textContent=fmt(z[0],1)+(z[1]<0?' − j':' + j')+fmt(Math.abs(z[1]),1)+' Ω';$('ifa-s11').textContent=fmt(s11(z),1)+' dB';
  const arm=sh==='recta'?[[2.5,5],[2.5+s,5],[2.5+L,5]]:mea(L,2.5+s),xmax=Math.max(...arm.map(p=>p[0]));
  let [c,W,H]=fit(cv);c.clearRect(0,0,W,H);const span=Math.max(40,xmax+3),sc=Math.min((W-20)/span,(H-20)/(25*0.45+7)),ox=(W-span*sc)/2,oy=10+7*sc,P=(x,y)=>[ox+x*sc,oy-y*sc];
  c.fillStyle='#b87333';c.globalAlpha=0.35;c.fillRect(ox,oy,40*sc,H-oy-4);c.globalAlpha=1;c.fillStyle=col('--mut');c.font='12px Red Hat Text,sans-serif';c.fillText('plano de tierra 40 × 25 mm (la otra mitad de la antena)',ox+6,oy+18);
  c.strokeStyle='#d9822b';c.lineWidth=Math.max(1.5,(sh==='recta'?0.9:0.5)*sc);c.lineCap='square';c.beginPath();c.moveTo(...P(2.5,0));c.lineTo(...P(2.5,5));c.moveTo(...P(2.5+s,0));c.lineTo(...P(2.5+s,5));arm.forEach((p,i)=>i?c.lineTo(...P(...p)):c.moveTo(...P(...p)));c.stroke();
  const q=P(2.5+s,1.2);c.fillStyle='#fff';c.strokeStyle=col('--ink');c.lineWidth=1.5;c.beginPath();c.arc(q[0],q[1],6,0,7);c.fill();c.stroke();
  c.fillStyle=col('--mut');c.fillText('corto',P(2.5,0)[0]-2,P(0,6.2)[1]);c.fillText('toma',q[0]+8,q[1]+4);c.textAlign='right';c.fillText((sh==='recta'?'brazo ':'')+L+' mm de cobre'+(sh==='recta'?'':`, ocupa ${fmt(xmax-2.5,1)} mm`),W-8,P(0,6.2)[1]);c.textAlign='left';
  [c,W,H]=fit(ch);c.clearRect(0,0,W,H);const m=30,x=f=>m+(f-2000)/1000*(W-m-8),y=d=>8+(-d/30)*(H-30);
  c.fillStyle=col('--line');c.fillRect(x(2400),8,x(2483.5)-x(2400),H-30);
  c.strokeStyle=col('--line');c.fillStyle=col('--mut');c.font='11px Red Hat Text,sans-serif';for(const d of [0,-10,-20,-30]){c.beginPath();c.moveTo(m,y(d));c.lineTo(W-8,y(d));c.stroke();c.fillText(d,4,y(d)+4)}
  c.fillText('2000 MHz',m,H-4);c.textAlign='right';c.fillText('3000 MHz',W-8,H-4);c.textAlign='left';
  c.strokeStyle=col('--acc');c.lineWidth=2.5;c.beginPath();F.forEach((q,i)=>{const d=Math.max(-30,s11(q[1]));i?c.lineTo(x(q[0]),y(d)):c.moveTo(x(q[0]),y(d))});c.stroke();c.lineWidth=1};
 const grp=(id,fn)=>document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v);setR();draw()});
 grp('ifa-sh',v=>{sh=v;$('ifa-l').value=v==='recta'?6:6;$('ifa-s').value=2});grp('ifa-mat',v=>{eps=+v});
 setR();['ifa-l','ifa-s'].forEach(i=>$(i).addEventListener('input',draw));new ResizeObserver(draw).observe(cv);}}
/* NFC */
{const cv=$('nf-cv');if(cv){const MU=4e-7*Math.PI,F=13.56e6,W0=2*Math.PI*F,RHO=1.72e-8;
 const calc=()=>{const dout=+$('nf-d').value/1000,N=+$('nf-n').value,w=+$('nf-w').value/1000,s=+$('nf-s').value/1000,t=+$('nf-t').value*1e-6,Cc=+$('nf-c').value*1e-12,I=+$('nf-i').value/1000;
  const din=dout-2*N*w-2*(N-1)*s;if(din<=0){$('nf-st').textContent='No caben tantas vueltas: el hueco del centro queda negativo.';return}
  const davg=(dout+din)/2,rho=(dout-din)/(dout+din),L=2.34*MU*N*N*davg/(1+2.75*rho);
  const Ct=1/(W0*W0*L),Cx=Ct-Cc,len=4*N*davg,dl=Math.sqrt(RHO/(Math.PI*F*MU)),R=RHO*len/(w*Math.min(t,2*dl)),Q=W0*L/R,bw=F/Q;
  const Hz=z=>N*I*davg*davg/(2*Math.PI*(z*z+davg*davg/4)*Math.sqrt(z*z+davg*davg/2));
  let r=null;for(let z=0;z<=0.3;z+=0.0005){if(Hz(z)<1.5){r=z;break}}
  $('nf-L').textContent=fmt(L*1e6,2)+' µH';$('nf-C').textContent=fmt(Ct*1e12,1)+' pF';$('nf-Cx').textContent=Cx>=0?fmt(Cx*1e12,1)+' pF':'demasiada L: quita vueltas';
  $('nf-Q').textContent=fmt(Q,0);$('nf-bw').textContent=fmt(bw/1e3,0)+' kHz';$('nf-r').textContent=Hz(0)<1.5?'ni en el centro':r==null?'más de 30 cm':fmt(r*100,1)+' cm';
  $('nf-st').textContent=`Hueco interior ${fmt(din*1000,1)} mm, cobre de ${fmt(len*1000,0)} mm. R ≈ ${fmt(R,2)} Ω, contando la profundidad de piel de ${fmt(dl*1e6,1)} µm a 13.56 MHz y sin el efecto de proximidad entre vueltas; la R real es mayor y el Q real menor [estimación]. `+(bw<1.7e6?`El ancho de banda queda menor que 2 × 848 kHz = 1.7 MHz: para un lector conviene bajar el Q con una resistencia en serie de unos ${fmt(W0*L/(F/1.7e6)-R,1)} Ω.`:'El ancho de banda cubre las bandas laterales de ±848 kHz.')+` Campo en el centro con ${fmt(I*1000,0)} mA: ${fmt(Hz(0),2)} A/m.`;
  const [c,Wd,H]=fit(cv);c.clearRect(0,0,Wd,H);const m=34,zmax=0.1,x=z=>m+z/zmax*(Wd-m-8),hmax=Math.max(8,Hz(0)*1.1),y=h=>8+(1-Math.min(h,hmax)/hmax)*(H-30);
  c.strokeStyle=col('--line');c.fillStyle=col('--mut');c.font='11px Red Hat Text,sans-serif';[0,1.5,7.5].filter(h=>h<=hmax).forEach(h=>{c.beginPath();c.moveTo(m,y(h));c.lineTo(Wd-8,y(h));c.stroke();c.fillText(h+'',4,y(h)+4)});
  c.fillText('0 cm',m,H-4);c.textAlign='right';c.fillText('10 cm · A/m en el eje',Wd-8,H-4);c.textAlign='left';
  c.strokeStyle=col('--acc');c.lineWidth=2.5;c.beginPath();for(let i=0;i<=200;i++){const z=zmax*i/200;i?c.lineTo(x(z),y(Hz(z))):c.moveTo(x(z),y(Hz(z)))}c.stroke();c.lineWidth=1};
 ['nf-d','nf-n','nf-w','nf-s','nf-t','nf-c','nf-i'].forEach(i=>$(i).addEventListener('input',calc));new ResizeObserver(calc).observe(cv)}}

/* Smith */
{const cv=$('sm-cv');if(cv&&typeof MOM!=='undefined'){const C=299792458;
 const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cdiv=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]};
 const G=z=>cdiv([z[0]-50,z[1]],[z[0]+50,z[1]]),Zg=g=>{const z=cdiv([1+g[0],g[1]],[1-g[0],-g[1]]);return[50*z[0],50*z[1]]};
 const thru=(z,f,l,adb)=>{if(l===0&&adb===0)return z;const b=2*Math.PI*f/(0.66*C),g=G(z),ph=-2*b*l,att=Math.pow(10,-2*adb*l/20);return Zg(cmul(g,[att*Math.cos(ph),att*Math.sin(ph)]))};
 let cache={key:'',pts:[]};
 const ui=()=>{const a=$('sm-ant').value;$('sm-p2l').style.display=(a==='refl'||a==='rlc')?'':'none';
  $('sm-p1t').textContent={dip:'Largo del dipolo (cm)',refl:'Largo del dipolo (cm)',rlc:'R (Ω)',r:'R (Ω)'}[a];$('sm-p2t').textContent=a==='rlc'?'Resonancia (MHz) con Q = 10':'Distancia a la placa (mm)'};
 function antZ(f){const a=$('sm-ant').value,p1=+$('sm-p1').value,p2=+$('sm-p2').value;
  if(a==='r')return[p1,0];
  if(a==='rlc'){const f0=p2*1e6,Q=10,w0=2*Math.PI*f0,L=Q*p1/w0,Cc=1/(w0*w0*L),w=2*Math.PI*f;return[p1,w*L-1/(w*Cc)]}
  return null}
 function sweep(){const a=$('sm-ant').value,p1=+$('sm-p1').value,p2=+$('sm-p2').value,f1=+$('sm-f1').value*1e6,f2=+$('sm-f2').value*1e6,n=Math.max(11,Math.min(401,+$('sm-n').value|0));
  const key=[a,p1,p2,f1,f2,n].join();if(cache.key===key)return cache.pts;const pts=[];
  let model=null,fu=0;if(a==='dip'||a==='refl'){const L=p1/100,seg=Math.max(21,Math.min(81,Math.round(L/(C/f2/30))|1));const P=[];for(let i=0;i<=seg;i++)P.push([-L/2+L*i/seg,0]);model=MOM.build([{pts:P}],0.001);fu=(seg/2|0)-1}
  for(let i=0;i<n;i++){const f=f1+(f2-f1)*i/(n-1);let z=antZ(f);if(!z){const s=MOM.solve(model,f,[{u:fu,V:1}],a==='refl'?p2/1000:null),r=s.I.re[fu],im=s.I.im[fu],d=r*r+im*im;z=[r/d,-im/d]}pts.push([f,z])}
  cache={key,pts};return pts}
 const draw=()=>{ui();const l=+$('sm-l').value/100,adb=+$('sm-a').value,f1=+$('sm-f1').value*1e6,f2=+$('sm-f2').value*1e6;if(!(f2>f1)){$('sm-st').textContent='La frecuencia final tiene que ser mayor que la inicial.';return}
  const pts=sweep().map(([f,z])=>[f,thru(z,f,l,adb)]);
  let [c,W,H]=fit(cv);const R=Math.min(W,H)/2-14,cx=W/2,cy=H/2,P=g=>[cx+g[0]*R,cy-g[1]*R];
  c.clearRect(0,0,W,H);c.save();c.beginPath();c.arc(cx,cy,R,0,7);c.clip();c.strokeStyle=col('--line');c.lineWidth=1;
  for(const r of [0.2,0.5,1,2,5]){c.beginPath();c.arc(cx+r/(1+r)*R,cy,R/(1+r),0,7);c.stroke()}
  for(const x of [0.2,0.5,1,2,5])for(const sg of [1,-1]){c.beginPath();c.arc(cx+R,cy-sg*R/x,R/x,0,7);c.stroke()}
  c.beginPath();c.moveTo(cx-R,cy);c.lineTo(cx+R,cy);c.stroke();c.setLineDash([4,4]);c.strokeStyle=col('--mut');c.beginPath();c.arc(cx,cy,R/3,0,7);c.stroke();c.setLineDash([]);c.restore();
  c.strokeStyle=col('--mut');c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
  c.fillStyle=col('--mut');c.font='11px Red Hat Text,sans-serif';[[0.2,'10'],[0.5,'25'],[1,'50'],[2,'100'],[5,'250']].forEach(([r,t])=>{c.fillText(t,cx+(r-1)/(r+1)*R+2,cy-3)});
  c.fillText('corto',cx-R+2,cy+14);c.textAlign='right';c.fillText('abierto',cx+R-2,cy+14);c.textAlign='left';c.fillText('inductivo',cx-20,cy-R+24);c.fillText('capacitivo',cx-24,cy+R-14);c.fillText('ROE 2',cx+R/3*0.72,cy-R/3*0.72);
  c.strokeStyle=col('--acc');c.lineWidth=2;c.beginPath();pts.forEach((p,i)=>{const q=P(G(p[1]));i?c.lineTo(...q):c.moveTo(...q)});c.stroke();
  const st=P(G(pts[0][1])),en=P(G(pts.at(-1)[1]));c.fillStyle=col('--mut');c.fillText('inicio',st[0]+6,st[1]+4);c.fillText('fin',en[0]+6,en[1]+4);
  const at=f=>{if(!(f>=f1&&f<=f2))return null;const k=(f-f1)/(f2-f1)*(pts.length-1),i=Math.min(pts.length-2,Math.floor(k)),u=k-i,a=pts[i][1],b=pts[i+1][1];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]};
  const cols=['#ffffff','#7fb0ff','#ff9a62'];let rows='<thead><tr><th>Marcador</th><th>f</th><th>Z</th><th>ROE</th><th>Pérdida de retorno</th></tr></thead><tbody>';
  ['sm-m1','sm-m2','sm-m3'].forEach((id,k)=>{const v=$(id).value;if(v==='')return;const f=+v*1e6,z=at(f);if(!z){rows+=`<tr><td>M${k+1}</td><td>${fmt(f/1e6,2)} MHz</td><td colspan="3">fuera del barrido</td></tr>`;return}
   const g=G(z),m=Math.hypot(...g),q=P(g);c.fillStyle=cols[k];c.strokeStyle=col('--ink');c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],7,0,7);c.fill();c.stroke();c.fillStyle=col('--ink');c.font='bold 11px Red Hat Text,sans-serif';c.fillText('M'+(k+1),q[0]+9,q[1]-6);c.font='11px Red Hat Text,sans-serif';
   rows+=`<tr><td>M${k+1}</td><td>${fmt(f/1e6,2)} MHz</td><td>${fmt(z[0],1)} ${z[1]<0?'−':'+'} j${fmt(Math.abs(z[1]),1)} Ω</td><td>${m>0.999?'∞':fmt((1+m)/(1-m),2)}</td><td>${fmt(-20*Math.log10(m),1)} dB</td></tr>`});
  $('sm-tab').innerHTML=rows+'</tbody>';
  // RL vs f
  [c,W,H]=fit($('sm-rlc'));c.clearRect(0,0,W,H);const m0=30,x=f=>m0+(f-f1)/(f2-f1)*(W-m0-8),y=d=>8+(Math.min(d,30)/30)*(H-30);
  c.strokeStyle=col('--line');c.fillStyle=col('--mut');[0,10,20,30].forEach(d=>{c.beginPath();c.moveTo(m0,y(d));c.lineTo(W-8,y(d));c.stroke();c.fillText(d+' dB',0,y(d)+4)});
  c.fillText(fmt(f1/1e6,1)+' MHz',m0,H-4);c.textAlign='right';c.fillText(fmt(f2/1e6,1)+' MHz',W-8,H-4);c.textAlign='left';
  c.strokeStyle=col('--acc');c.lineWidth=2;c.beginPath();pts.forEach((p,i)=>{const d=-20*Math.log10(Math.hypot(...G(p[1])));i?c.lineTo(x(p[0]),y(d)):c.moveTo(x(p[0]),y(d))});c.stroke();c.lineWidth=1;
  ['sm-m1','sm-m2','sm-m3'].forEach((id,k)=>{const v=$(id).value;if(v===''||!(+v*1e6>=f1&&+v*1e6<=f2))return;c.strokeStyle=cols[k]==='#ffffff'?col('--ink'):cols[k];c.setLineDash([3,3]);c.beginPath();c.moveTo(x(+v*1e6),8);c.lineTo(x(+v*1e6),H-22);c.stroke();c.setLineDash([])});
  $('sm-st').textContent=`${pts.length} frecuencias de ${fmt(f1/1e6,1)} a ${fmt(f2/1e6,1)} MHz. `+(l>0?`Con ${fmt(l*100,0)} cm de cable sin calibrar la línea gira alrededor del centro${adb>0?' y se encoge hacia él por la pérdida':''}; más cable o más ancho de barrido = más vueltas.`:'Sin cable: es la Z real de lo que está conectado.')};
 let tm=null;const later=()=>{clearTimeout(tm);tm=setTimeout(draw,120)};
 ['sm-ant','sm-p1','sm-p2','sm-f1','sm-f2','sm-n','sm-l','sm-a','sm-m1','sm-m2','sm-m3'].forEach(i=>$(i).addEventListener('input',later));
 $('sm-ant').addEventListener('change',()=>{const a=$('sm-ant').value;if(a==='rlc'){$('sm-p1').value=20;$('sm-p2').value=433.92}else if(a==='r'){$('sm-p1').value=100}else{$('sm-p1').value=32.6;$('sm-p2').value=50}later()});
 new ResizeObserver(later).observe(cv)}}
/* DTF */
{if($('dt-s')){const calc=()=>{const sp=+$('dt-s').value*1e6,vf=+$('dt-v').value,n=+$('dt-n').value,a=+$('dt-a').value/100,L=+$('dt-L').value,rl=+$('dt-r').value;
 const res=1.5e8*vf/sp,one=a*L;$('dt-res').textContent=res<1?fmt(res*100,1)+' cm':fmt(res,2)+' m';$('dt-max').textContent=fmt((n-1)*res,1)+' m';$('dt-one').textContent=fmt(one,2)+' dB';
 const m=rl+2*one;$('dt-rl').textContent=fmt(m,1)+' dB (ROE '+fmt((1+10**(-m/20))/(1-10**(-m/20)),2)+' en vez de '+fmt((1+10**(-rl/20))/(1-10**(-rl/20)),2)+')'};
 ['dt-s','dt-v','dt-n','dt-a','dt-L','dt-r'].forEach(i=>$(i).addEventListener('input',calc));calc()}}

/* Array */
{const cv=$('ar-cv');if(cv){let mode='bf';
 const amps=(N,t)=>{const a=[];for(let n=0;n<N;n++){if(t==='u')a.push(1);else if(t==='c')a.push(Math.cos(Math.PI*(n-(N-1)/2)/N));else{let c=1;for(let k=0;k<n;k++)c=c*(N-1-k)/(k+1);a.push(c)}}return a};
 const calc=()=>{const N=+$('ar-n').value,d=+$('ar-d').value,ang=+$('ar-a').value,t=$('ar-t').value,el=$('ar-e').value,f=+$('ar-f').value*1e6,H=+$('ar-h').value;
  const a=amps(N,t),k=2*Math.PI,u0=mode==='tilt'?-Math.sin(ang*Math.PI/180):Math.sin(ang*Math.PI/180),beta=-k*d*u0;
  const AF=u=>{let re=0,im=0;for(let n=0;n<N;n++){const p=n*(k*d*u+beta);re+=a[n]*Math.cos(p);im+=a[n]*Math.sin(p)}return re*re+im*im};
  const EPc=al=>el==='iso'?1:el==='dip'?Math.cos(al)**2:(Math.cos(al)>0?Math.cos(al)**2:0.001);// power, cut plane, al from front
  const P=al=>AF(Math.sin(al))*EPc(al);
  // directivity 3D: axis = z, u = cos(theta); front = +x
  let tot=0,mx=0;const nt=180,np=72;for(let i=0;i<nt;i++){const th=(i+0.5)*Math.PI/nt,u=Math.cos(th),af=AF(u);for(let j=0;j<np;j++){const ph=(j+0.5)*2*Math.PI/np;let ep=1;if(el==='dip')ep=Math.sin(th)**2;else if(el==='pan'){const x=Math.sin(th)*Math.cos(ph);ep=x>0?x*x:0.001}const v=af*ep;tot+=v*Math.sin(th);if(v>mx)mx=v}}
  tot*=(Math.PI/nt)*(2*Math.PI/np);const D=10*Math.log10(4*Math.PI*mx/tot);
  // cut pattern
  const M=720,pat=[];let pm=0,pi=0;for(let i=0;i<M;i++){const al=-Math.PI+2*Math.PI*i/M,v=P(al);pat.push(v);if(Math.abs(al)<=Math.PI/2+1e-9&&v>pm*1.000001){pm=v;pi=i}}const front=i=>Math.abs(-180+360*i/M)<90;
  const db=v=>10*Math.log10(Math.max(v/pm,1e-6)),alAt=i=>-180+360*i/M;
  let l=pi,r=pi;while(db(pat[(l-1+M)%M])>-3&&r-l<M)l--;while(db(pat[(r+1)%M])>-3&&r-l<M)r++;const bw=(r-l+1)*360/M;
  let ln=pi;while(pat[(ln-1+M)%M]<pat[(ln+M)%M]&&pi-ln<M/2)ln--;let rn=pi;while(pat[(rn+1)%M]<pat[rn%M]&&rn-pi<M/2)rn++;
  let sl=-Infinity;for(let i=0;i<M;i++){const di=Math.min(Math.abs(i-pi),M-Math.abs(i-pi));const inside=(i>=((ln%M)+M)%M&&i<=rn%M)||di<=Math.max(pi-ln,rn-pi);if(!inside&&front(i))sl=Math.max(sl,db(pat[i]))}
  const peak=alAt(pi);
  $('ar-nv').textContent=N;$('ar-dv').textContent=fmt(d,2)+' λ';$('ar-av').textContent=ang+'°';
  $('ar-g').textContent=fmt(Math.abs(D)<0.05?0:D,1)+' dBi';$('ar-bw').textContent=bw>=359?'no hay haz':fmt(bw,1)+'°';$('ar-sl').textContent=N<2?'—':Number.isFinite(sl)&&sl>-60?fmt(sl,1)+' dB':'ninguno visible';
  const pk=mode==='tilt'?-peak:peak;$('ar-xl').textContent=mode==='tilt'?'Haz principal (positivo = hacia abajo)':'Haz principal';$('ar-pk').textContent=fmt(pk,1)+'°';
  const gl=N>1&&d>=1/(1+Math.abs(u0));
  let st=gl?`⚠ Lóbulo de rejilla: con d = ${fmt(d,2)} λ y ${ang}° aparece otro haz igual de fuerte. Límite: d < λ/(1 + |sen ${ang}°|) = ${fmt(1/(1+Math.abs(u0)),2)} λ. `:'';
  if(mode==='tilt'){const tilt=pk,up=pk-bw/2,dn=pk+bw/2;const g=x=>x>0.05?fmt(H/Math.tan(x*Math.PI/180),0)+' m':'hasta el horizonte';
   st+=tilt>0?`Desde ${fmt(H,0)} m de altura el centro del haz toca el suelo a ${g(tilt)}; el borde de arriba (−3 dB) a ${g(up)} y el de abajo a ${g(dn)}. Suelo plano, sin curvatura de la Tierra.`:'Con el haz horizontal o hacia arriba no toca el suelo: inclínalo hacia abajo (ángulo positivo).'}
  else st+=N>1?`Aproximación ${fmt(50.8/(N*d),1)}° = 50.8° · λ/(N·d) para amplitudes iguales al frente; el ancho crece al apuntar de lado (÷ cos ψ0).`:'Con una sola antena no hay arreglo: es su patrón propio.';
  $('ar-st').textContent=st;
  const lam=299792458/f,ph=[];for(let n=0;n<Math.min(N,8);n++){const deg=((n*beta*180/Math.PI)%360+360)%360;ph.push(`#${n+1}: ${fmt(deg,0)}° → +${fmt(deg/360*lam*0.66*1000,1)} mm de RG-58`)}
  $('ar-ph').textContent=N>1?`Desfase de cada antena y cable extra (VF 0.66, a ${fmt(f/1e6,2)} MHz): `+ph.join(' · ')+(N>8?' · …':'')+`. Amplitudes relativas: ${a.slice(0,8).map(x=>fmt(x/Math.max(...a),2)).join(', ')}${N>8?'…':''}.`:'';
  // draw
  const [c,W,Hh]=fit(cv),cx=W/2,cy=Hh/2,R=Math.min(W,Hh)/2-18,rr=v=>Math.max(0,(db(v)+30)/30)*R;
  c.clearRect(0,0,W,Hh);c.strokeStyle=col('--line');c.fillStyle=col('--mut');c.font='11px Red Hat Text,sans-serif';
  for(const g of [-30,-20,-10,0]){c.beginPath();c.arc(cx,cy,Math.max(1,(g+30)/30*R),0,7);c.stroke();if(g>-30)c.fillText(g+' dB',cx+3,cy-(g+30)/30*R-2)}
  // orientation: bf -> front up, axis horizontal; tilt -> front right, axis vertical (down = positive tilt)
  const XY=(al,r)=>mode==='tilt'?[cx+r*Math.cos(al),cy-r*Math.sin(al)]:[cx+r*Math.sin(al),cy-r*Math.cos(al)];
  c.beginPath();c.moveTo(...XY(0,-R));c.lineTo(...XY(0,R));c.moveTo(...XY(Math.PI/2,-R));c.lineTo(...XY(Math.PI/2,R));c.stroke();
  if(mode==='tilt'){c.fillText('horizonte →',W-80,cy-4);c.fillText('cielo',cx+4,12);c.fillText('suelo',cx+4,Hh-4)}else{c.fillText('frente',cx+4,12);c.fillText('atrás',cx+4,Hh-4)}
  c.strokeStyle=col('--acc');c.lineWidth=2.5;c.beginPath();pat.forEach((v,i)=>{const q=XY(alAt(i)*Math.PI/180,rr(v));i?c.lineTo(...q):c.moveTo(...q)});c.closePath();c.stroke();c.lineWidth=1;
  // elements
  const sp=Math.min(12,(R*0.8)/Math.max(1,N-1));c.fillStyle=col('--ink');for(let n=0;n<N;n++){const o=(n-(N-1)/2)*sp;const q=mode==='tilt'?[cx,cy+o]:[cx+o,cy];c.beginPath();c.arc(q[0],q[1],2.5,0,7);c.fill()}};
 ['ar-n','ar-d','ar-a','ar-t','ar-e','ar-f','ar-h'].forEach(i=>$(i).addEventListener('input',calc));
 document.querySelectorAll('#ar-mode button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;document.querySelectorAll('#ar-mode button').forEach(x=>x.classList.toggle('on',x===b));
  $('ar-hl').style.display=mode==='tilt'?'':'none';$('ar-al').textContent=mode==='tilt'?'Tilt (positivo = hacia abajo)':'Ángulo del haz';
  if(mode==='tilt'){$('ar-n').value=8;$('ar-a').value=6;$('ar-e').value='pan';$('ar-d').value=0.8;$('ar-f').value=1950}else{$('ar-n').value=4;$('ar-a').value=0;$('ar-e').value='iso';$('ar-d').value=0.5;$('ar-f').value=433.92}calc()});
 new ResizeObserver(calc).observe(cv)}}

/* Amplificadores */
{const E24=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1];
 const E12=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];const up=v=>{const d=10**Math.floor(Math.log10(v));for(const e of [...E12,10])if(e*d>=v*0.999)return e*d;return 10*d},near=v=>{const d=10**Math.floor(Math.log10(v));let b=d;for(const e of [...E24,10])if(Math.abs(Math.log(e*d/v))<Math.abs(Math.log(b/v)))b=e*d;return b};
 const eng=(v,u)=>{const a=Math.abs(v);const [k,s]=a>=1e6?[1e-6,'M']:a>=1e3?[1e-3,'k']:a>=1?[1,'']:a>=1e-3?[1e3,'m']:a>=1e-6?[1e6,'µ']:a>=1e-9?[1e9,'n']:[1e12,'p'];return fmt(v*k,3)+' '+s+u};
 const box=(id,items)=>{$(id.replace('#','')).innerHTML=items.map(([a,b])=>`<div><span>${a}</span><strong>${b}</strong></div>`).join('')};
 /* bias */
 if($('lab-bias')){const calc=()=>{const f=+$('bi-f').value*1e6,V=+$('bi-v').value,Ic=+$('bi-i').value/1000,B=+$('bi-b').value,VE=+$('bi-e').value,w=2*Math.PI*f;
  const RE=near(VE/Ic),VB=VE+0.7,IB=Ic/B,Id=10*IB,R2=near(VB/Id),R1=near((V-VB)/(Id+IB)),L=up(500/w),C=up(1/(w*5)),CE=up(1/(w*1)),Pd=(V-VE)*Ic,Vce=V-VE;
  box('#bi-out',[['R1 (de Vcc a la base)',eng(R1,'Ω')],['R2 (de la base a tierra)',eng(R2,'Ω')],['RE (emisor)',eng(RE,'Ω')],['Bobina de choque (×2)',eng(L,'H')+' (mínimo '+fmt(500/w*1e9,0)+' nH)'],['Capacitores de bloqueo',eng(C,'F')+' (mínimo '+fmt(1/(w*5)*1e12,0)+' pF)'],['Bypass del emisor',eng(CE,'F')],['Vce',fmt(Vce,2)+' V'],['Potencia en el transistor',fmt(Pd*1000,0)+' mW']]);
  $('bi-st').textContent=`Cómo sale: RE = VE/Ic = ${fmt(VE,2)}/${fmt(Ic*1000,1)} mA. VB = VE + 0.7 V = ${fmt(VB,2)} V. Corriente de base IB = Ic/β = ${fmt(IB*1e6,0)} µA; el divisor lleva 10 veces eso (${fmt(Id*1000,2)} mA) para que la base casi no lo cargue: R2 = VB/(10·IB), R1 = (Vcc − VB)/(11·IB). Bobina: X ≥ 500 Ω; bloqueo: X ≤ 5 Ω; bypass del emisor: X ≤ 1 Ω, todo a ${fmt(f/1e6,2)} MHz. Resistencias redondeadas a la serie E24; bobinas y capacitores, al valor E12 siguiente hacia arriba. Revisa que la SRF de la bobina quede arriba de tu frecuencia y que ${fmt(Pd*1000,0)} mW no pasen de la potencia máxima del transistor. La ganancia real depende del transistor y de las redes de adaptación de entrada y salida (capítulo 12).`;
  const T=(x,y,t,a='middle',w=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Red Hat Text,sans-serif" font-size="12" font-weight="${w}" fill="#121826">${t}</text>`,K='#121826';
  const res=(x,y,vert)=>vert?`<path d="M${x} ${y-16}v4l5 2-10 4 10 4-10 4 10 4-5 2v4" fill="none" stroke="${K}" stroke-width="1.6"/>`:`<path d="M${x-16} ${y}h4l2-5 4 10 4-10 4 10 4-10 2 5h4" fill="none" stroke="${K}" stroke-width="1.6"/>`;
  const ind=(x,y)=>`<path d="M${x} ${y-16}v4a4 4 0 0 1 0 8a4 4 0 0 1 0 8a4 4 0 0 1 0 8v4" fill="none" stroke="${K}" stroke-width="1.6"/>`;
  const cap=(x,y,vert)=>vert?`<path d="M${x} ${y-12}v9M${x-8} ${y-3}h16M${x-8} ${y+3}h16M${x} ${y+3}v9" stroke="${K}" stroke-width="1.6"/>`:`<path d="M${x-12} ${y}h9M${x-3} ${y-8}v16M${x+3} ${y-8}v16M${x+3} ${y}h9" stroke="${K}" stroke-width="1.6"/>`;
  const gnd=(x,y)=>`<path d="M${x} ${y}v6M${x-8} ${y+6}h16M${x-5} ${y+9}h10M${x-2} ${y+12}h4" stroke="${K}" stroke-width="1.6"/>`;
  let g=`<svg viewBox="0 0 600 300"><g fill="none" stroke="${K}" stroke-width="1.6">`;
  g+=`<path d="M60 30H540"/>`;
  g+=`<path d="M180 30V54M180 86V110M180 110V139M180 171V200"/>`;
  g+=`<path d="M180 110H224M256 110H300V170M200 170H238M262 170H330"/>`;
  g+=`<path d="M330 150V190M330 162L360 140M330 178L360 200"/>`;
  g+=`<path d="M360 140V86M360 54V30M360 120H428M452 120H560"/>`;
  g+=`<path d="M360 200V234M360 266V280M360 220H420V238M420 262V280M360 280H420"/>`;
  g+=`<path d="M490 30V48M490 72V86"/></g>`;
  const indH=(x,y)=>`<path d="M${x-16} ${y}h4a4 4 0 0 1 8 0a4 4 0 0 1 8 0a4 4 0 0 1 8 0h4" fill="none" stroke="${K}" stroke-width="1.6"/>`;
  g+=res(180,70,true)+res(180,155,true)+indH(240,110)+ind(360,70)+cap(250,170,false)+cap(440,120,false)+res(360,250,true)+cap(420,250,true)+cap(490,60,true);
  g+=gnd(180,200)+gnd(390,280)+gnd(490,86)+`<path d="M352 196l8 4-4-9z" fill="${K}"/>`+`<circle cx="180" cy="110" r="2.5" fill="${K}"/><circle cx="300" cy="170" r="2.5" fill="${K}"/><circle cx="360" cy="120" r="2.5" fill="${K}"/><circle cx="360" cy="220" r="2.5" fill="${K}"/>`;
  g+=T(60,22,'Vcc '+fmt(V,1)+' V','start',700)+T(200,162,'RF entra','start')+T(560,112,'RF sale','end')+T(250,196,'C '+eng(C,'F'))+T(440,146,'C '+eng(C,'F'))+T(170,74,'R1 '+eng(R1,'Ω'),'end')+T(170,159,'R2 '+eng(R2,'Ω'),'end')+T(240,98,'RFC '+eng(L,'H'))+T(372,70,'RFC '+eng(L,'H'),'start')+T(348,254,'RE '+eng(RE,'Ω'),'end')+T(432,254,'CE '+eng(CE,'F'),'start')+T(502,58,'desacoplo:','start')+T(502,72,'100 pF y','start')+T(502,86,'100 nF','start')+T(368,160,'BJT','start',700)+T(306,186,'base','end');
  $('bi-sch').innerHTML=g+'</svg>'};
 ['bi-f','bi-v','bi-i','bi-b','bi-e'].forEach(i=>$(i).addEventListener('input',calc));calc()}
 /* cascada */
 if($('lab-cas')){let st=[{n:'Cable de la antena',g:-1,nf:1,ip:100},{n:'LNA',g:18,nf:0.8,ip:30},{n:'Filtro',g:-2,nf:2,ip:100},{n:'Bloque de ganancia',g:15,nf:4,ip:32}];
  const dB=x=>10*Math.log10(x),li=x=>10**(x/10);
  const tab=()=>{$('ca-tab').innerHTML='<thead><tr><th></th><th>Etapa</th><th>Ganancia (dB)</th><th>NF (dB)</th><th>OIP3 (dBm)</th></tr></thead><tbody>'+st.map((e,i)=>`<tr><td><button type="button" data-u="${i}" ${i?'':'disabled'} style="min-height:34px">↑</button></td><td><input data-i="${i}" data-k="n" value="${e.n}" style="width:9em"></td><td><input data-i="${i}" data-k="g" type="number" step="0.5" value="${e.g}" style="width:5em"></td><td><input data-i="${i}" data-k="nf" type="number" step="0.1" value="${e.nf}" style="width:5em"></td><td><input data-i="${i}" data-k="ip" type="number" step="1" value="${e.ip}" style="width:5em"></td></tr>`).join('')+'</tbody>';
   $('ca-tab').querySelectorAll('input').forEach(x=>x.addEventListener('input',()=>{const e=st[+x.dataset.i];e[x.dataset.k]=x.dataset.k==='n'?x.value:+x.value;calc()}));
   $('ca-tab').querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=+b.dataset.u;[st[i-1],st[i]]=[st[i],st[i-1]];tab();calc()})};
  const calc=()=>{let G=1,F=1,iip=0;st.forEach((e,i)=>{const g=li(e.g),f=li(e.nf);F+= (f-1)/(i?G:1)-(i?0:0);if(i===0)F=f;iip+=G/li(e.ip-e.g);G*=g});
   F=st.reduce((acc,e,i)=>{const Gb=st.slice(0,i).reduce((a,x)=>a*li(x.g),1);return i===0?li(e.nf):acc+(li(e.nf)-1)/Gb},0);
   const Gt=dB(G),NF=dB(F),IIP3=-dB(iip)+0,OIP3=IIP3+Gt,B=+$('ca-bw').value*1e3,S=-174+10*Math.log10(B)+NF+(+$('ca-snr').value);
   box('#ca-out',[['Ganancia total',fmt(Gt,1)+' dB'],['Figura de ruido total',fmt(NF,2)+' dB'],['IIP3 de la cadena',fmt(IIP3,1)+' dBm'],['Sensibilidad',fmt(S,1)+' dBm']]);
   $('ca-st').textContent=`Sensibilidad = −174 dBm/Hz + 10·log(${fmt(B/1e3,0)} kHz) + NF + SNR = −174 + ${fmt(10*Math.log10(B),1)} + ${fmt(NF,2)} + ${$('ca-snr').value} = ${fmt(S,1)} dBm. IIP3 de la cadena: 1/IIP3 = 1/IIP3₁ + G₁/IIP3₂ + G₁G₂/IIP3₃ + … (en mW); la última etapa pesa más en la linealidad, la primera en el ruido.`};
  ['ca-bw','ca-snr'].forEach(i=>$(i).addEventListener('input',calc));tab();calc()}
 /* dos tonos */
 if($('lab-ip3')){const u1=(()=>{let lo=0.01,hi=2;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Math.tanh(m)/m>10**(-1/20))lo=m;else hi=m}return lo})();
  const N=64;
  const sim=(pin,G,P1)=>{const g=10**(G/20),Vs=Math.sqrt(2*50*10**(P1/10)/1000)/Math.tanh(u1),A=Math.sqrt(2*50*10**(pin/10)/1000);
   const re=new Float64Array(N),im=new Float64Array(N);for(let n=0;n<N;n++){const t=2*Math.PI*n/N,xr=A*(Math.cos(t/2)+Math.cos(-t/2))*1,xi=A*(Math.sin(t/2)+Math.sin(-t/2));
    // envolvente compleja con tonos en ±Δ/2: x = A e^{jωt/2} + A e^{-jωt/2}
    const er=A*Math.cos(t/2)+A*Math.cos(t/2),ei=A*Math.sin(t/2)-A*Math.sin(t/2),m=Math.hypot(er,ei),k=m>0?Vs*Math.tanh(g*m/Vs)/m:g;re[n]=er*k;im[n]=ei*k}
   // componentes en ±1/2, ±3/2, ±5/2 del batido: se usa un periodo de 2 vueltas (N muestras cubren t de 0 a 2π → semifrecuencias)
   const comp=h=>{let r=0,i=0;for(let n=0;n<N;n++){const t=2*Math.PI*n/N,a=-h*t/2;r+=re[n]*Math.cos(a)-im[n]*Math.sin(a);i+=re[n]*Math.sin(a)+im[n]*Math.cos(a)}return Math.hypot(r,i)/N};
   const P=a=>10*Math.log10(a*a/(2*50)*1000);return{f:P(comp(1)),im3:P(comp(3)),im5:P(comp(5))}};
  const draw=()=>{const G=+$('ip-g').value,P1=+$('ip-p').value,pin=+$('ip-i').value;$('ip-iv').textContent=fmt(pin,1)+' dBm';
   const r=sim(pin,G,P1),lo=sim(-50,G,P1),OIP3=lo.f+(lo.f-lo.im3)/2;
   const z0=v=>Math.abs(v)<0.05?0:v;box('#ip-out',[['Salida por tono',fmt(z0(r.f),1)+' dBm'],['IM3 por tono',fmt(r.im3,1)+' dBm'],['Diferencia (IMD3)',fmt(r.f-r.im3,1)+' dBc'],['OIP3 de este modelo',fmt(OIP3,1)+' dBm']]);
   $('ip-st').textContent=`Con la fórmula: P_IM3 = 3·P_out − 2·OIP3 = 3·(${fmt(Math.abs(r.f)<0.05?0:r.f,1)}) − 2·(${fmt(OIP3,1)}) = ${fmt(3*r.f-2*OIP3,1)} dBm; la FFT da ${fmt(r.im3,1)} dBm. Cerca del P1dB la fórmula deja de valer porque el amplificador ya está saturando. En este modelo de saturación suave el OIP3 queda ${fmt(OIP3-P1,1)} dB arriba del P1dB; en un amplificador real tómalo de su hoja de datos.`;
   // espectro
   let [c,W,H]=fit($('ip-sp'));c.clearRect(0,0,W,H);const top=Math.ceil((G+P1)/10)*10>0?Math.max(30,Math.ceil(P1/10)*10+10):30,bot=top-110,y=v=>8+(top-v)/(top-bot)*(H-30),X=k=>W/2+k*(W/9);
   c.strokeStyle=col('--line');c.fillStyle=col('--mut');c.font='11px Red Hat Text,sans-serif';for(let v=bot;v<=top;v+=20){c.beginPath();c.moveTo(30,y(v));c.lineTo(W-6,y(v));c.stroke();c.fillText(v,2,y(v)+4)}
   [[-0.5,r.f,col('--acc'),'f₁'],[0.5,r.f,col('--acc'),'f₂'],[-1.5,r.im3,'#f0a030','2f₁−f₂'],[1.5,r.im3,'#f0a030','2f₂−f₁'],[-2.5,r.im5,'#7fb0ff','IM5'],[2.5,r.im5,'#7fb0ff','IM5']].forEach(([k,v,cl,t])=>{c.strokeStyle=cl;c.lineWidth=5;c.beginPath();c.moveTo(X(k),y(bot));c.lineTo(X(k),y(Math.max(bot,v)));c.stroke();c.fillStyle=col('--mut');c.textAlign='center';c.fillText(t,X(k),H-6)});c.textAlign='left';c.lineWidth=1;
   // curvas de transferencia
   [c,W,H]=fit($('ip-tr'));c.clearRect(0,0,W,H);const xi0=-40,xi1=Math.max(15,OIP3-G+5),yo0=-100,yo1=Math.max(OIP3+5,P1+10),Xp=v=>34+(v-xi0)/(xi1-xi0)*(W-40),Yp=v=>8+(yo1-v)/(yo1-yo0)*(H-30);
   c.strokeStyle=col('--line');for(let v=Math.ceil(yo0/20)*20;v<=yo1;v+=20){c.beginPath();c.moveTo(34,Yp(v));c.lineTo(W-6,Yp(v));c.stroke();c.fillStyle=col('--mut');c.fillText(v,2,Yp(v)+4)}
   c.fillText('entrada por tono (dBm) →',W-150,H-6);
   c.setLineDash([4,4]);c.strokeStyle=col('--mut');c.beginPath();c.moveTo(Xp(xi0),Yp(xi0+G));c.lineTo(Xp(xi1),Yp(xi1+G));c.moveTo(Xp(xi0),Yp(3*(xi0+G)-2*OIP3));c.lineTo(Xp(xi1),Yp(3*(xi1+G)-2*OIP3));c.stroke();c.setLineDash([]);
   const pts=[];for(let v=xi0;v<=xi1;v+=1)pts.push([v,sim(v,G,P1)]);
   [['f',col('--acc')],['im3','#f0a030']].forEach(([k,cl])=>{c.strokeStyle=cl;c.lineWidth=2.5;c.beginPath();pts.forEach((q,i)=>{const yy=Yp(Math.max(yo0,q[1][k]));i?c.lineTo(Xp(q[0]),yy):c.moveTo(Xp(q[0]),yy)});c.stroke()});c.lineWidth=1;
   c.fillStyle=col('--ink');c.beginPath();c.arc(Xp(OIP3-G),Yp(OIP3),4,0,7);c.fill();c.fillText('OIP3',Xp(OIP3-G)+6,Yp(OIP3)-4);
   c.strokeStyle=col('--ink');c.beginPath();c.moveTo(Xp(pin),8);c.lineTo(Xp(pin),H-22);c.stroke()};
  ['ip-g','ip-p','ip-i'].forEach(i=>$(i).addEventListener('input',draw));new ResizeObserver(draw).observe($('ip-sp'))}
 /* K */
 if($('lab-stab')){const D={s11:[0.6,-150],s21:[4,80],s12:[0.05,40],s22:[0.5,-60]};
  $('sk-in').innerHTML=Object.entries(D).map(([k,[m,a]])=>`<label>${k.toUpperCase()} magnitud<input id="sk-${k}m" type="number" step="0.01" value="${m}"></label><label>${k.toUpperCase()} ángulo (°)<input id="sk-${k}a" type="number" step="1" value="${a}"></label>`).join('');
  const cx=k=>{const m=+$('sk-'+k+'m').value,a=+$('sk-'+k+'a').value*Math.PI/180;return[m*Math.cos(a),m*Math.sin(a)]},mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],ab=a=>Math.hypot(a[0],a[1]);
  const calc=()=>{const s11=cx('s11'),s21=cx('s21'),s12=cx('s12'),s22=cx('s22'),p=mul(s11,s22),q=mul(s12,s21),Dl=[p[0]-q[0],p[1]-q[1]],dm=ab(Dl),K=(1-ab(s11)**2-ab(s22)**2+dm**2)/(2*ab(s12)*ab(s21)),ok=K>1&&dm<1,MAG=ok?10*Math.log10(ab(s21)/ab(s12)*(K-Math.sqrt(K*K-1))):null;
   box('#sk-out',[['K',fmt(K,3)],['|Δ|',fmt(dm,3)],['¿Estable con cualquier carga?',ok?'sí':'no'],['Ganancia máxima disponible',ok?fmt(MAG,1)+' dB':'— (inestable)']]);
   $('sk-st').textContent=ok?`K > 1 y |Δ| < 1: estable con cualquier impedancia pasiva. Ganancia máxima con las dos redes adaptadas: |S21/S12|·(K − √(K²−1)) = ${fmt(MAG,1)} dB; la ganancia sin adaptar es |S21|² = ${fmt(20*Math.log10(ab(s21)),1)} dB.`:`Potencialmente inestable: hay impedancias de fuente o de carga con las que oscila. Opciones: resistencia en serie en la entrada o en paralelo en la salida, menos ganancia en las frecuencias que no usas, buen desacoplo y vías a tierra. Revisa también otras frecuencias del .s2p: un amplificador puede ser estable en tu banda y oscilar en otra.`};
  $('sk-in').querySelectorAll('input').forEach(x=>x.addEventListener('input',calc));calc()}
}
}</script>"""
