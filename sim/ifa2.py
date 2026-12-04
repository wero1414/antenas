#!/usr/bin/env python3
"""F invertida recta y en meandro (tipo ESP32 / TI AN043) sobre tierra de 40 x 25 mm, en el aire (NEC2).
El FR-4 se aplica después como medio efectivo: Z(f) = Z_aire(f*sqrt(eps))/sqrt(eps).
Escribe ../src/ifa2.json"""
import necpp, numpy as np, json, math, sys
def chk(r):
    if r!=0: raise RuntimeError(necpp.nec_error_message())
GW,GH,D=0.040,0.025,0.0025; H=0.005; XS=0.0025; RG=0.0005
F=np.arange(1.6e9,3.80001e9,50e6)
def ground(c,tag,extra):
    xs=sorted(set(list(np.round(np.arange(0,GW+1e-9,D),6))+extra)); ys=np.round(np.arange(-GH,1e-9,D),6)
    g=list(np.round(np.arange(0,GW+1e-9,D),6))
    for y in ys[:-1]: chk(necpp.nec_wire(c,tag,len(g)-1,0,y,0,GW,y,0,RG,1,1)); tag+=1
    for x in g: chk(necpp.nec_wire(c,tag,len(ys)-1,x,-GH,0,x,0,0,RG,1,1)); tag+=1
    for a,b in zip(xs[:-1],xs[1:]): chk(necpp.nec_wire(c,tag,1,a,0,0,b,0,0,RG,1,1)); tag+=1
    return tag
def run(arm_pts,xf,ra):
    c=necpp.nec_create();tag=ground(c,1,[round(xf,6)])
    chk(necpp.nec_wire(c,tag,3,XS,0,0,XS,H,0,ra,1,1));tag+=1
    ft=tag;chk(necpp.nec_wire(c,tag,3,xf,0,0,xf,H,0,ra,1,1));tag+=1
    for a,b in zip(arm_pts[:-1],arm_pts[1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1]);n=max(1,round(L/0.001))
        chk(necpp.nec_wire(c,tag,n,a[0],a[1],0,b[0],b[1],0,ra,1,1));tag+=1
    chk(necpp.nec_geometry_complete(c,0));chk(necpp.nec_ld_card(c,5,0,0,0,5.8e7,0,0))
    chk(necpp.nec_fr_card(c,0,len(F),float(F[0]/1e6),float((F[1]-F[0])/1e6)));chk(necpp.nec_ex_card(c,0,ft,1,0,1.0,0,0,0,0,0))
    chk(necpp.nec_rp_card(c,0,1,1,0,5,0,0,0,0,0,0,0,0))
    Z=[[round(necpp.nec_impedance_real(c,i),2),round(necpp.nec_impedance_imag(c,i),2)] for i in range(len(F))];necpp.nec_delete(c);return Z
def straight(L,xf): return [(XS,H),(xf,H),(XS+L,H)]
def meander(L,xf,pitch=0.002,low=0.001):
    pts=[(XS,H),(xf,H)];x=xf+0.002;pts.append((x,H));left=L-(x-XS);y=H;down=True
    while left>1e-6:
        dv=min(H-low,left);y=y-dv if down else y+dv;pts.append((x,y));left-=dv
        if left<=1e-6:break
        dx=min(pitch,left);x+=dx;pts.append((x,y));left-=dx;down=not down
    return pts
out={'f':[round(x/1e6) for x in F],'shapes':{}}
cfg={'recta':(straight,list(range(16,36,2)),[1,2,3,4,6,8],0.000225),'meandro':(meander,list(range(24,50,2)),[1,2,3,4,5],0.000125)}
for name,(fn,Ls,Ss,ra) in cfg.items():
    rows=[]
    for L in Ls:
        rows.append([run(fn(L/1000,XS+s/1000),XS+s/1000,ra) for s in Ss]);print(name,L,flush=True)
    pts={str(L):[[round(p[0]*1000,3),round(p[1]*1000,3)] for p in fn(L/1000,XS+0.003)] for L in Ls} if name=='meandro' else None
    out['shapes'][name]={'L':Ls,'s':Ss,'Z':rows,'w':ra*4000}
json.dump(out,open('../src/ifa2.json','w'),separators=(',',':'))
