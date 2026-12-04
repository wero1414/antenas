import necpp, numpy as np, json, math, time
def chk(r):
    if r!=0: raise RuntimeError(necpp.nec_error_message())
F=433.92; ARM=0.173; S=0.006; RAD=0.0005
def plate(c,tag,Lx,Ly,d):
    nx=round(Lx/d); ny=round(Ly/d); xs=np.linspace(-Lx/2,Lx/2,nx+1); ys=np.linspace(-Ly/2,Ly/2,ny+1)
    for y in ys: chk(necpp.nec_wire(c,tag,nx,-Lx/2,y,0,Lx/2,y,0,0.001,1,1))
    for x in xs: chk(necpp.nec_wire(c,tag,ny,x,-Ly/2,0,x,Ly/2,0,0.001,1,1))
def run(h,pl):
    c=necpp.nec_create()
    chk(necpp.nec_wire(c,1,3,-S,0,h,S,0,h,RAD,1,1))
    chk(necpp.nec_wire(c,2,31,-S,0,h,-S-ARM,0,h,RAD,1,1))
    chk(necpp.nec_wire(c,3,31,S,0,h,S+ARM,0,h,RAD,1,1))
    if pl: plate(c,9,*pl)
    chk(necpp.nec_geometry_complete(c,0))
    for tg in (1,2,3): chk(necpp.nec_ld_card(c,5,tg,0,0,5.8e7,0,0))
    if pl: chk(necpp.nec_ld_card(c,5,9,0,0,3.77e7,0,0))
    chk(necpp.nec_fr_card(c,0,1,F,0.0))
    chk(necpp.nec_ex_card(c,0,1,2,0,1.0,0,0,0,0,0))
    # y-z plane: phi=90, theta 0..180 ; phi=270
    chk(necpp.nec_rp_card(c,0,37,2,0,0,0,0,0,90,5,180,0,0))
    Z=complex(necpp.nec_impedance_real(c,0),necpp.nec_impedance_imag(c,0))
    pat=[[necpp.nec_gain(c,0,ti,pi) for ti in range(37)] for pi in range(2)]
    necpp.nec_delete(c); return Z,pat
out={'f':F,'h':[],'plates':{}}
H=[0.02,0.03,0.04,0.05,0.06,0.08,0.10,0.12,0.14,0.17,0.20,0.25,0.30]
out['h']=H
for name,pl in [('none',None),('box',(0.32,0.18,0.02)),('big',(0.60,0.60,0.03))]:
    rows=[]
    for h in (H if pl else [0.1]):
        t=time.time(); Z,pat=run(h,pl)
        # full circle: phi=90 theta 0..180 then phi=270 theta 180..0  -> angle psi from +z
        circ=pat[0]+pat[1][::-1][1:]
        rows.append({'R':round(Z.real,2),'X':round(Z.imag,2),'p':[round(g,2) for g in circ]})
        print(name,h,f"Z={Z.real:.1f}{Z.imag:+.1f}j front={pat[0][0]:.2f} back={pat[0][36]:.2f} {time.time()-t:.1f}s",flush=True)
    out['plates'][name]=rows
json.dump(out,open('../src/refl.json','w'))
