import necpp, numpy as np, json, math
def chk(r):
    if r!=0: raise RuntimeError(necpp.nec_error_message())
ARM=0.173; S=0.006; RAD=0.0005
def z(f, ang, lossy):
    th=math.radians(ang/2)
    c=necpp.nec_create()
    chk(necpp.nec_wire(c,1,3,-S,0,0,S,0,0,RAD,1,1))
    n=31
    chk(necpp.nec_wire(c,2,n,-S,0,0,-S-ARM*math.sin(th),0,ARM*math.cos(th),RAD,1,1))
    chk(necpp.nec_wire(c,3,n, S,0,0, S+ARM*math.sin(th),0,ARM*math.cos(th),RAD,1,1))
    chk(necpp.nec_geometry_complete(c,0))
    if lossy: chk(necpp.nec_ld_card(c,5,0,0,0,5.8e7,0,0))
    chk(necpp.nec_fr_card(c,0,1,float(f),0.0))
    chk(necpp.nec_ex_card(c,0,1,2,0,1.0,0,0,0,0,0))
    chk(necpp.nec_rp_card(c,0,19,37,0,5,0,0,0,0,10,10,0,0))
    Z=complex(necpp.nec_impedance_real(c,0),necpp.nec_impedance_imag(c,0)); g=necpp.nec_gain_max(c,0)
    necpp.nec_delete(c); return Z,g
F=[1,8,40,100,200,433.92]; A=list(range(0,181,10))
out={'f':F,'a':A,'R0':[],'R':[],'X':[],'G':[]}
for f in F:
    r0=[];r=[];x=[];g=[]
    for a in A:
        Z0,_=z(f,a,False); Z,G=z(f,a,True)
        r0.append(Z0.real); r.append(Z.real); x.append(Z.imag); g.append(G)
    out['R0'].append(r0);out['R'].append(r);out['X'].append(x);out['G'].append(g)
    print(f, ' '.join(f"{a}:{R0:.3g}/{R:.3g}{X:+.0f}j" for a,R0,R,X in zip(A[::3],r0[::3],r[::3],x[::3])))
json.dump(out,open('../src/vdip.json','w'))
