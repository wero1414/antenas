// Solver de momentos (Harrington 1968, cap. 4) para alambres delgados de forma arbitraria.
// Polilíneas en el plano z=0, radio equivalente a; reflector opcional = plano conductor infinito en z=-h (teoría de imágenes).
(function(root){
const C0=299792458, MU=4e-7*Math.PI, EPS=1/(MU*C0*C0);
const GX=[-0.8611363116,-0.3399810436,0.3399810436,0.8611363116], GW=[0.3478548451,0.6521451549,0.6521451549,0.3478548451];
// ∫ over straight piece A->B of e^{-jkR}/(4πR) dl, observed at P, reduced kernel R=sqrt(d²+a²). Returns [re,im].
function piece(A,B,P,a,k){
  const dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dy,dz); if(L<1e-12)return[0,0];
  const ux=dx/L,uy=dy/L,uz=dz/L,px=P[0]-A[0],py=P[1]-A[1],pz=P[2]-A[2],t=px*ux+py*uy+pz*uz;
  const r2=Math.max(0,px*px+py*py+pz*pz-t*t)+a*a,r=Math.sqrt(r2);
  let re=Math.asinh((L-t)/r)-Math.asinh(-t/r), im=0; // static part
  for(let i=0;i<4;i++){const s=(GX[i]+1)/2*L,z=s-t,R=Math.sqrt(z*z+r2),w=GW[i]*L/2;re+=w*(Math.cos(k*R)-1)/R;im-=w*Math.sin(k*R)/R}
  return[re/(4*Math.PI),im/(4*Math.PI)];
}
function mid(p,q){return[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2]}
// wires: [{pts:[[x,y],...]}] (ya discretizados). Une nodos que coinciden entre alambres (uniones en T, en X, plano en rejilla).
// Incógnitas: en cada nodo con k segmentos hay k-1 funciones de corriente, del segmento 0 a cada uno de los demás.
function build(wires,a){
  const nodes=[],key=new Map(),segs=[],adj=[];
  const nid=q=>{const k=Math.round(q[0]*1e6)+','+Math.round(q[1]*1e6)+','+Math.round((q[2]||0)*1e6);if(!key.has(k)){key.set(k,nodes.length);nodes.push([q[0],q[1],q[2]||0]);adj.push([])}return key.get(k)};
  wires.forEach((w,wi)=>{for(let i=0;i<w.pts.length-1;i++){const A=nid(w.pts[i]),B=nid(w.pts[i+1]);if(A===B)continue;const s=segs.length;segs.push({a:A,b:B,wi});adj[A].push(s);adj[B].push(s)}});
  const U=[];const other=(s,n)=>segs[s].a===n?segs[s].b:segs[s].a;
  adj.forEach((L,n)=>{if(L.length<2)return;const s0=L[0];for(let k=1;k<L.length;k++){const si=L[k],P=nodes[n],A0=nodes[other(s0,n)],A1=nodes[other(si,n)];
    U.push({m:mid(A0,P),p:P,q:mid(P,A1),a0:A0,a1:A1,node:n,s0,si,wi:segs[si].wi,deg:L.length})}});
  return{U,a,nodes,segs,adj};
}
// corriente en cada segmento (promedio de sus dos mitades), con signo según el sentido a->b del segmento
function segCurrents(model,sol){const {U,segs}=model,out=segs.map(()=>[0,0,0,0]);
  U.forEach((u,n)=>{const ir=sol.I.re[n],ii=sol.I.im[n];
    const add=(s,sg)=>{const S=segs[s],half=S.a===u.node?0:2;out[s][half]+=sg*ir;out[s][half+1]+=sg*ii};
    // s0: corriente entra al nodo; si: sale del nodo. Sentido positivo del segmento: a->b
    add(u.s0,segs[u.s0].b===u.node?1:-1);add(u.si,segs[u.si].a===u.node?1:-1)});
  return out.map(v=>Math.hypot((v[0]+v[2])/2,(v[1]+v[3])/2))}
const mir=(p,h)=>[p[0],p[1],-2*h-p[2]];
function solve(model,f,feeds,h,Rp,loads){ // feeds: [{u:index,V}] ; h=null -> free space
  const {U,a}=model,N=U.length,k=2*Math.PI*f/C0,w=2*Math.PI*f;
  const Zr=new Float64Array(N*N),Zi=new Float64Array(N*N);
  const cf=1/(w*EPS); // 1/(jωε) = -j cf
  for(let n=0;n<N;n++){const un=U[n];
    const srcs=[[un.m,un.p,un.q,1]]; // ΔL_n pieces: m->p, p->q ; cells n-: a0->p ; n+: p->a1
    const imgs=h==null?[1]:[1,-1];
    const dLn=[un.q[0]-un.m[0],un.q[1]-un.m[1],un.q[2]-un.m[2]],lenN=Math.hypot(...dLn);
    const cm=Math.hypot(un.p[0]-un.a0[0],un.p[1]-un.a0[1]), cp=Math.hypot(un.a1[0]-un.p[0],un.a1[1]-un.p[1]);
    for(let m=0;m<N;m++){const um=U[m];const dLm=[um.q[0]-um.m[0],um.q[1]-um.m[1],um.q[2]-um.m[2]];
      let zr=0,zi=0;
      for(const sg of imgs){
        const T=sg===1?(x=>x):(x=>mir(x,h));
        // término vectorial: corriente uniforme en las dos mitades de la base de n (con su propia dirección),
        // probado con la integral de línea de A sobre las dos mitades de la base de m (evaluada en sus puntos medios)
        let vr=0,vi=0;
        for(const [t0,t1] of [[um.m,um.p],[um.p,um.q]]){const P=mid(t0,t1),dl=[t1[0]-t0[0],t1[1]-t0[1],t1[2]-t0[2]];
          for(const [h0,h1] of [[un.m,un.p],[un.p,un.q]]){const A=T(h0),B=T(h1),L=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]);if(L<1e-12)continue;
            const c=(dl[0]*(B[0]-A[0])+dl[1]*(B[1]-A[1])+dl[2]*(B[2]-A[2]))/L,g=piece(A,B,P,a,k);vr+=c*g[0];vi+=c*g[1]}}
        zr+=sg*(-w*MU*vi); zi+=sg*(w*MU*vr);
        // scalar term: (1/jωε)[ψ(n+,m+)-ψ(n-,m+)-ψ(n+,m-)+ψ(n-,m-)], cells normalized by their length
        const pp=piece(T(un.p),T(un.a1),um.q,a,k),mp=piece(T(un.a0),T(un.p),um.q,a,k),pm=piece(T(un.p),T(un.a1),um.m,a,k),mm=piece(T(un.a0),T(un.p),um.m,a,k);
        const sr=pp[0]/cp-mp[0]/cm-pm[0]/cp+mm[0]/cm, si=pp[1]/cp-mp[1]/cm-pm[1]/cp+mm[1]/cm;
        // multiply by -j cf: (sr+j si)(-j cf) = si cf - j sr cf
        zr+=sg*(si*cf); zi+=sg*(-sr*cf);
      }
      if(m===n&&Rp)zr+=Rp*lenN;
      Zr[m*N+n]=zr;Zi[m*N+n]=zi;}}
  if(loads)for(const L of loads){Zr[L.u*N+L.u]+=L.R;Zi[L.u*N+L.u]+=L.X}
  const Vr=new Float64Array(N),Vi=new Float64Array(N);for(const fd of feeds)Vr[fd.u]+=fd.V;
  const I=csolve(Zr,Zi,Vr,Vi,N);
  return{I,k};
}
function csolve(Ar,Ai,br,bi,N){ // Gaussian elimination with partial pivoting
  for(let c=0;c<N;c++){let p=c,best=0;for(let r=c;r<N;r++){const v=Ar[r*N+c]**2+Ai[r*N+c]**2;if(v>best){best=v;p=r}}
    if(p!==c){for(let j=0;j<N;j++){let t=Ar[c*N+j];Ar[c*N+j]=Ar[p*N+j];Ar[p*N+j]=t;t=Ai[c*N+j];Ai[c*N+j]=Ai[p*N+j];Ai[p*N+j]=t}let t=br[c];br[c]=br[p];br[p]=t;t=bi[c];bi[c]=bi[p];bi[p]=t}
    const dr=Ar[c*N+c],di=Ai[c*N+c],dd=dr*dr+di*di;
    for(let r=c+1;r<N;r++){const er=Ar[r*N+c],ei=Ai[r*N+c],fr=(er*dr+ei*di)/dd,fi=(ei*dr-er*di)/dd;if(fr===0&&fi===0)continue;
      for(let j=c;j<N;j++){const xr=Ar[c*N+j],xi=Ai[c*N+j];Ar[r*N+j]-=fr*xr-fi*xi;Ai[r*N+j]-=fr*xi+fi*xr}
      br[r]-=fr*br[c]-fi*bi[c];bi[r]-=fr*bi[c]+fi*br[c];}}
  const xr=new Float64Array(N),xi=new Float64Array(N);
  for(let r=N-1;r>=0;r--){let sr=br[r],si=bi[r];for(let j=r+1;j<N;j++){sr-=Ar[r*N+j]*xr[j]-Ai[r*N+j]*xi[j];si-=Ar[r*N+j]*xi[j]+Ai[r*N+j]*xr[j]}
    const dr=Ar[r*N+r],di=Ai[r*N+r],dd=dr*dr+di*di;xr[r]=(sr*dr+si*di)/dd;xi[r]=(si*dr-sr*di)/dd}
  return{re:xr,im:xi};
}
// far field: radiation intensity ∝ |A_perp|², A = Σ I ΔL e^{jk r̂·r}
function farU(model,sol,h,th,ph){const {U}=model,{I,k}=sol;const rx=Math.sin(th)*Math.cos(ph),ry=Math.sin(th)*Math.sin(ph),rz=Math.cos(th);
  let ax=0,ay=0,az=0,bx=0,by=0,bz=0;const imgs=h==null?[1]:[1,-1];
  U.forEach((u,n)=>{const d=[u.q[0]-u.m[0],u.q[1]-u.m[1],0];for(const sg of imgs){const z=sg===1?0:-2*h,phs=k*(rx*u.p[0]+ry*u.p[1]+rz*z),c=Math.cos(phs),s=Math.sin(phs);
    const ir=sg*(I.re[n]*c-I.im[n]*s),ii=sg*(I.re[n]*s+I.im[n]*c);ax+=d[0]*ir;ay+=d[1]*ir;bx+=d[0]*ii;by+=d[1]*ii}});
  const dr=rx*ax+ry*ay+rz*az,di=rx*bx+ry*by+rz*bz;return ax*ax+ay*ay+az*az+bx*bx+by*by+bz*bz-dr*dr-di*di}
function directivity(model,sol,h){ // returns function(th,ph)->dBi, plus Prad-normalizer
  const nt=36,np=72;let tot=0;const tmax=h==null?Math.PI:Math.PI/2;
  for(let i=0;i<nt;i++){const th=(i+0.5)*tmax/nt;for(let j=0;j<np;j++){const ph=(j+0.5)*2*Math.PI/np;tot+=farU(model,sol,h,th,ph)*Math.sin(th)*(tmax/nt)*(2*Math.PI/np)}}
  return (th,ph)=>{if(h!=null&&th>Math.PI/2)return-Infinity;const u=farU(model,sol,h,th,ph);return 10*Math.log10(4*Math.PI*u/tot)}}
const api={build,solve,directivity,farU,segCurrents,C0};
if(typeof module!=='undefined')module.exports=api;else root.MOM=api;
})(this);
