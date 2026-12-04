global.MOM=require('../editor/mom.js');const A=require('./model.js');
for(const sh of [null,{len:1,Zch:null},{len:1,Zch:[300,0]}]){const B=A.build({type:'dip',L:0.3257,a:0.001,eps:1,shield:sh,fmax:5e8});const r=A.solve(B,433.92e6);console.log(sh?JSON.stringify(sh):'balun ideal',r.Z.map(v=>v.toFixed(1)),'CM',r.cm&&r.cm.toFixed(3),'Pch',r.eCh.toFixed(3),'N',B.m.U.length)}
const Bm=A.build({type:'mono',L:0.1628,a:0.001,eps:1,fmax:5e8});console.log('mono',A.solve(Bm,433.92e6).Z.map(v=>v.toFixed(1)));
