const M=require('./mom.js');
const seg=(a,b,n)=>{const P=[];for(let i=0;i<=n;i++)P.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);return P};
function mk(stub){const W=[{pts:seg([-0.15,0],[0.15,0],60)}];if(stub)W.push({pts:seg([0.075,0],[0.075,-0.10],20)});const m=M.build(W,0.001);
 // feed: NEC excites segment 1 of wire 2 => centre of first segment right of 0 : our nearest node x=0 (deg2)
 let fu=m.U.findIndex(u=>Math.abs(u.p[0])<1e-9&&u.deg===2);return{m,fu}}
for(const f of [350e6,450e6,550e6]){const r=[true,false].map(st=>{const {m,fu}=mk(st);const s=M.solve(m,f,[{u:fu,V:1}],null,0);const a=s.I.re[fu],b=s.I.im[fu],d=a*a+b*b;return[(a/d).toFixed(1),(-b/d).toFixed(1)]});console.log('MoM',f/1e6,r[0],r[1])}
