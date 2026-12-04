// worker: ajuste de forma y barrido en frecuencia sin congelar la página
const MOMw=self.MOM||MOM,GEOw=self.GEO||GEO;
onmessage=e=>{const m=e.data;try{
 if(m.cmd==='tune'){const r=GEOw.tune(m.key,m.P,m.vals,p=>postMessage({id:m.id,progress:p}));postMessage({id:m.id,vals:r?r.v:null,res:r?r.res:false,z:r?r.z:null});return}
 if(m.cmd==='sweep'){const d=GEOw.discretize(m.P,m.ws,m.fd,Math.max(m.f0*1.3,...m.freqs),false);if(d.fu==null){postMessage({id:m.id,error:'La conexión tiene que quedar sobre un trazo (no en una punta).'});return}
  const N=d.model.U.length;if(N>700){postMessage({id:m.id,error:`Demasiados segmentos (${N}). Usa menos trazo o una frecuencia más baja.`});return}
  const k=GEOw.KF(m.P),sw=[];let last=0;
  m.freqs.forEach((f,i)=>{const sol=MOMw.solve(d.model,f*k,[{u:d.fu,V:1}],m.P.h,GEOw.Rp(m.P,f));sw.push([f,GEOw.zFrom(m.P,sol,d.fu)]);const t=Date.now();if(t-last>150){last=t;postMessage({id:m.id,progress:i/m.freqs.length,N})}});
  if(m.part){postMessage({id:m.id,sw,N});return}
  const sol=MOMw.solve(d.model,m.f0*k,[{u:d.fu,V:1}],m.P.h,GEOw.Rp(m.P,m.f0));
  postMessage({id:m.id,sw,I:{re:Array.from(sol.I.re),im:Array.from(sol.I.im)},model:d.model,fu:d.fu,ntr:d.ntr});return}
}catch(err){postMessage({id:m.id,error:'Error de cálculo: '+err.message})}};
