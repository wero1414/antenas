const M=require('./mom.js');
function dip(L,n){const p=[];for(let i=0;i<=n;i++)p.push([-L/2+L*i/n,0]);return[{pts:p}]}
function zin(L,n,f,h,a=0.001){const m=M.build(dip(L,n),a);const fe=(n/2|0)-1;const s=M.solve(m,f,[{u:fe,V:1}],h);const I=[s.I.re[fe],s.I.im[fe]],d=I[0]**2+I[1]**2;return{R:I[0]/d,X:-I[1]/d,m,s}}
for(const n of [20,30,40,60]){const z=zin(0.3257,n,430e6,null);console.log('free n',n,z.R.toFixed(1),z.X.toFixed(1),'(NEC 69.8 -7.5)')}
const z2=zin(0.321,40,433.92e6,0.05);console.log('h50',z2.R.toFixed(2),z2.X.toFixed(1),'(NEC 11.23, ~0)');
const D=M.directivity(z2.m,z2.s,0.05);console.log('gain front',D(0,0).toFixed(2),'(NEC 8.9)');
const z3=zin(0.3257,40,430e6,null);const D3=M.directivity(z3.m,z3.s,null);console.log('free D broadside',D3(Math.PI/2,Math.PI/2).toFixed(2),'(2.15)');
let t=Date.now();zin(0.3257,200,430e6,null);console.log('N200 ms',Date.now()-t);
