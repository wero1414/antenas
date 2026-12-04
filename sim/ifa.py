#!/usr/bin/env python3
"""F invertida (IFA) plana de 2.4 GHz sobre plano de tierra de 40 x 25 mm, todo en el plano z=0, en aire.
Barre largo del brazo y distancia corto-alimentación; también recta contra meandro.
Escribe ../src/ifa.json"""
import necpp, numpy as np, json, math
def chk(r):
    if r!=0: raise RuntimeError(necpp.nec_error_message())
GW,GH,D=0.040,0.025,0.0025; H=0.005; XS=0.0025; RA=0.000225; RG=0.0005
F=np.arange(2.0e9,3.0001e9,25e6)
def build(c,arm,xf):
    tag=1
    xs=np.round(np.arange(0,GW+1e-9,D),6); ys=np.round(np.arange(-GH,1e-9,D),6)
    # grid lines along x for y<0
    for y in ys[:-1]:
        chk(necpp.nec_wire(c,tag,len(xs)-1,0,y,0,GW,y,0,RG,1,1));tag+=1
    for x in xs:
        chk(necpp.nec_wire(c,tag,len(ys)-1,x,-GH,0,x,0,0,RG,1,1));tag+=1
    # top edge y=0 with extra nodes at xf
    br=sorted(set(list(xs)+[round(xf,6)]))
    for a,b in zip(br[:-1],br[1:]):
        chk(necpp.nec_wire(c,tag,1,a,0,0,b,0,0,RG,1,1));tag+=1
    # short stub at XS
    chk(necpp.nec_wire(c,tag,3,XS,0,0,XS,H,0,RA,1,1));tag+=1
    feedtag=tag
    chk(necpp.nec_wire(c,tag,3,xf,0,0,xf,H,0,RA,1,1));tag+=1
    # arm pieces
    pts=arm(xf)
    for a,b in zip(pts[:-1],pts[1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1]);n=max(1,round(L/0.0015))
        chk(necpp.nec_wire(c,tag,n,a[0],a[1],0,b[0],b[1],0,RA,1,1));tag+=1
    return feedtag
def straight(L):
    return lambda xf:[(XS,H),(xf,H),(XS+L,H)]
def meander(L,amp=0.004,pitch=0.003):
    def f(xf):
        pts=[(XS,H),(xf,H)];x=xf;left=L-(xf-XS);y=H;up=True
        lead=0.004;seg=min(lead,left);x+=seg;left-=seg;pts.append((x,y))
        while left>1e-6:
            dy=amp if up else -amp;s=min(abs(dy),left);y+= s*(1 if up else -1);left-=s;pts.append((x,y))
            if left<=1e-6:break
            s=min(pitch,left);x+=s;left-=s;pts.append((x,y));up=not up
        return pts
    return f
def run(arm,xf):
    c=necpp.nec_create();ft=build(c,arm,xf);chk(necpp.nec_geometry_complete(c,0))
    chk(necpp.nec_ld_card(c,5,0,0,0,5.8e7,0,0))
    chk(necpp.nec_fr_card(c,0,len(F),float(F[0]/1e6),25.0))
    chk(necpp.nec_ex_card(c,0,ft,1,0,1.0,0,0,0,0,0))
    chk(necpp.nec_rp_card(c,0,1,1,0,5,0,0,0,0,0,0,0,0))
    Z=[[round(necpp.nec_impedance_real(c,i),2),round(necpp.nec_impedance_imag(c,i),2)] for i in range(len(F))]
    necpp.nec_delete(c);return Z
out={'f':[round(x/1e6) for x in F],'L':[],'s':[],'Z':[]}
Ls=[18,20,22,24,26,28,30,32];Ss=[1,2,3,4,5,6,7,8]
out['L']=Ls;out['s']=Ss
for L in Ls:
    row=[]
    for s in Ss:
        row.append(run(straight(L/1000),XS+s/1000))
    out['Z'].append(row)
    z=row[3];i=int(np.argmin([abs(complex(*q)-50)/abs(complex(*q)+50) for q in z]))
    print('L',L,'s4 best',out['f'][i],z[i],flush=True)
# recta contra meandro con el mismo largo de cobre, s = 4 mm: frecuencia de mejor S11
cmp=[]
for L in [28,32,36,40,44]:
    for kind,arm in (('recta',straight(L/1000)),('meandro',meander(L/1000))):
        z=run(arm,XS+0.004);g=[abs(complex(*q)-50)/abs(complex(*q)+50) for q in z];i=int(np.argmin(g))
        cmp.append([kind,L,out['f'][i],round(20*math.log10(g[i]),1),z[i]]);print(kind,L,out['f'][i],flush=True)
out['cmp']=cmp
json.dump(out,open('../src/ifa.json','w'),separators=(',',':'))
