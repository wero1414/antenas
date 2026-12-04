// Modelo de la antena para el simulador de cadena (usa MOM). Devuelve funciones para Z, corriente de modo común y patrón.
(function(root){
const C=299792458;
function lin(a,b,n){const P=[];for(let i=0;i<=n;i++)P.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,(a[2]||0)+((b[2]||0)-(a[2]||0))*i/n]);return P}
// cfg: {type:'dip'|'pcb'|'refl'|'mono', L (m), a (m), h (m), eps, shield: null | {len, Zch:[R,X]}, fmax}
function build(cfg){const lamE=C/(cfg.fmax*Math.sqrt(cfg.eps||1)),seg=Math.max(lamE/60,cfg.a*3);
 const L=cfg.type==='mono'?2*cfg.L:cfg.L,n=Math.max(2,Math.round(L/2/seg));
 const arm1=lin([-L/2,0,0],[0,0,0],n),arm2=lin([0,0,0],[L/2,0,0],n);
 const wires=[{pts:[...arm1,...arm2.slice(1)].map(p=>[p[0],p[1],0])}];let sh=null;
 if(cfg.shield&&cfg.type!=='mono'){const x0=arm2[1][0],ls=Math.min(cfg.shield.len,1.5*C/cfg.fmax),ns=Math.max(3,Math.round(ls/seg));
  wires.push({pts:lin([x0,0,0],[x0,-ls,0],ns)});sh={x0}}
 const m=MOM.build(wires,cfg.a);
 const feed=m.U.findIndex(u=>Math.abs(u.p[0])<1e-9&&Math.abs(u.p[1])<1e-9&&u.deg===2);
 let chk=null,shU=null,armU=null;
 if(sh){ // primera incógnita sobre la malla (cerca de la unión) para la ferrita, y la del brazo junto a la unión
  let best=1e9;m.U.forEach((u,i)=>{if(u.deg===2&&Math.abs(u.p[0]-sh.x0)<1e-9&&u.p[1]<0){const d=-u.p[1];if(d<best){best=d;chk=i}}});shU=chk;
  best=1e9;m.U.forEach((u,i)=>{if(u.deg===2&&Math.abs(u.p[1])<1e-9&&u.p[0]>sh.x0){const d=u.p[0];if(d<best){best=d;armU=i}}})}
 return{m,feed,chk,shU,armU,cfg}}
function solve(B,f){const {m,feed,chk,cfg}=B,k=Math.sqrt(cfg.eps||1),h=cfg.type==='refl'?cfg.h:null;
 const Rs=Math.sqrt(Math.PI*f*4e-7*Math.PI/5.8e7),Rp=Rs/(2*Math.PI*cfg.a);
 const loads=chk!=null&&cfg.shield&&cfg.shield.Zch?[{u:chk,R:cfg.shield.Zch[0]/k,X:cfg.shield.Zch[1]/k}]:null; // la ferrita no se escala con el material
 const sol=MOM.solve(m,f*k,[{u:feed,V:1}],h,Rp,loads);const r=sol.I.re[feed],i=sol.I.im[feed],d=r*r+i*i;
 let Z=[r/d/k,-i/d/k];if(cfg.type==='mono')Z=[Z[0]/2,Z[1]/2];
 let cm=null;if(B.shU!=null){const a=Math.hypot(sol.I.re[B.shU],sol.I.im[B.shU]),b=Math.hypot(sol.I.re[feed],sol.I.im[feed]);cm=a/b}
 // eficiencia del cobre y potencia en la ferrita, relativas a la potencia de entrada
 const Pin=0.5*r;let Pl=0;m.U.forEach((u,n)=>{const Lq=Math.hypot(u.q[0]-u.m[0],u.q[1]-u.m[1],u.q[2]-u.m[2]);Pl+=0.5*(sol.I.re[n]**2+sol.I.im[n]**2)*Rp*Lq});
 let Pch=0;if(loads)Pch=0.5*(sol.I.re[chk]**2+sol.I.im[chk]**2)*loads[0].R;
 return{Z,cm,sol,eCu:Math.max(0,1-Pl/Pin),eCh:Pin>0?Pch/Pin:0}}
const api={build,solve};if(typeof module!=='undefined')module.exports=api;else root.ANT=api;
})(this);
