const M=require('./mom.js');
// misma geometría que sim/ifa.py: tierra 40x25 mm rejilla 2.5 mm, brazo a 5 mm, corto en x=2.5 mm, toma a s
function ifa(L,s,D=0.0025){const W=[],GW=0.04,GH=0.025,H=0.005,XS=0.0025,xf=XS+s;
  const xs=[];for(let x=0;x<=GW+1e-9;x+=D)xs.push(+x.toFixed(6));const ys=[];for(let y=-GH;y<=1e-9;y+=D)ys.push(+y.toFixed(6));
  for(const y of ys.slice(0,-1)){W.push({pts:xs.map(x=>[x,y])})}
  for(const x of xs)W.push({pts:ys.map(y=>[x,y])});
  const br=[...new Set([...xs,+xf.toFixed(6),XS])].sort((a,b)=>a-b);W.push({pts:br.map(x=>[x,0])});
  const seg=(a,b,n)=>{const P=[];for(let i=0;i<=n;i++)P.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);return P};
  W.push({pts:seg([XS,0],[XS,H],3)});const feed={pts:seg([xf,0],[xf,H],6)};W.push(feed);
  const arm=[...seg([XS,H],[xf,H],Math.max(1,Math.round(s/0.0015))),...seg([xf,H],[XS+L,H],Math.max(1,Math.round((L-s)/0.0015))).slice(1)];W.push({pts:arm});
  const m=M.build(W,0.000225);let fu=null,best=1e9;m.U.forEach((u,i)=>{if(u.deg===2&&Math.abs(u.p[0]-xf)<1e-6&&u.p[1]>0&&u.p[1]<H){const d=u.p[1];if(d<best){best=d;fu=i}}});
  return{m,fu}}
for(const DD of [0.005,0.0025]){const t=Date.now();const {m,fu}=ifa(0.028,0.004,DD);console.log('N',m.U.length,'feed node y',m.U[fu].p[1]);
for(const f of [2.35e9,2.45e9,2.55e9]){const s=M.solve(m,f,[{u:fu,V:1}],null,0);const r=s.I.re[fu],i=s.I.im[fu],d=r*r+i*i;console.log(f/1e9,(r/d).toFixed(1),(-i/d).toFixed(1))}
console.log('D',DD,'ms',Date.now()-t)}
const c=m=>0;
