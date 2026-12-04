global.MOM=require('./mom.js');const G=require('./geom.js');
const base={eps:1,tw:0.002,cu:'wire',BW:0.4,BH:0.2,gndH:null,h:null};
const cases=[['dip',{f:433.92e6}],['fold',{f:433.92e6}],['loop',{f:433.92e6,BH:0.3}],['dipmea',{f:433.92e6,BW:0.1,BH:0.05}],['yagi',{f:868e6}],
 ['ifa',{f:2.45e9,BW:0.04,BH:0.032,gndH:0.025,tw:0.0009,cu:'35'}],['mifa',{f:2.45e9,BW:0.025,BH:0.0265,gndH:0.02,tw:0.0005,cu:'35',eps:1.6}],['mono',{f:868e6,BW:0.1,BH:0.15,gndH:0.06,cu:'35'}]];
for(const [k,o] of cases){const P={...base,...o},S=G.SHAPES[k],vals={};S.params(P).forEach(p=>vals[p.k]=p.def);const t=Date.now();const r=G.tune(k,P,vals);
 console.log(k,(Date.now()-t)+'ms',r?r.res:null,r&&r.z.map(v=>v.toFixed(1)),r&&Object.fromEntries(Object.entries(r.v).map(([a,b])=>[a,(b*1000).toFixed(1)])),r&&G.fits(P,r.r))}
