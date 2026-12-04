#!/usr/bin/env python3
"""Genera src/necdata.json: dipolo de 433.92 MHz en NEC2 (necpp).
  sweep:   dipolo de 325.7 mm en espacio libre, 250-700 MHz -> [MHz, R, X]
  heights: dipolo resonante a altura h sobre plano infinito -> [h mm, L mm, R, ganancia dBi]
Uso: python3 dipolo.py [radio_m]"""
import necpp, json, sys
RAD=float(sys.argv[1]) if len(sys.argv)>1 else 0.001
F0=433.92; N=31
def chk(r):
    if r!=0: raise RuntimeError(necpp.nec_error_message())
def z(L,f,h=None):
    c=necpp.nec_create(); zz=h if h else 0
    chk(necpp.nec_wire(c,1,N,-L/2,0,zz,L/2,0,zz,RAD,1,1))
    chk(necpp.nec_geometry_complete(c,1 if h else 0))
    if h: chk(necpp.nec_gn_card(c,1,0,0,0,0,0,0,0))
    chk(necpp.nec_fr_card(c,0,1,float(f),0.0))
    chk(necpp.nec_ex_card(c,0,1,(N+1)//2,0,1.0,0,0,0,0,0))
    chk(necpp.nec_rp_card(c,0,1,1,0,5,0,0,0,0,0,0,0,0))
    Z=complex(necpp.nec_impedance_real(c,0),necpp.nec_impedance_imag(c,0)); g=necpp.nec_gain_max(c,0)
    necpp.nec_delete(c); return Z,g
def resonant(h):
    a,b=0.30,0.35; za,zb=z(a,F0,h)[0].imag,z(b,F0,h)[0].imag
    for _ in range(30):
        m=b-zb*(b-a)/(zb-za); a,za=b,zb; b=m; zb=z(b,F0,h)[0].imag
        if abs(zb)<0.01: break
    return b
sweep=[]
for f in range(250,701,5):
    Z,_=z(0.3257,f); sweep.append([f,round(Z.real,1),round(Z.imag,1)])
heights=[]
for hmm in [10,15,20,25,30,40,50,60,70,80,90,100,120,140,160,180]:
    h=hmm/1000; L=resonant(h); Z,g=z(L,F0,h); heights.append([hmm,round(L*1000),round(Z.real,2),round(g,2)])
json.dump({'sweep':sweep,'heights':heights},open('../src/necdata.json','w'))
print(sweep[36], heights[:3])
