#!/usr/bin/env python3
"""Dual-band 4-element match: 50 ohm SMA -> shunt C1 -> series L1 -> shunt L2 -> series C2 -> balun/antenna.
Uso: python3 match_dual.py  R1 X1  R2 X2   (impedancias medidas a 315 y 433.92 MHz; edita F para otras bandas)
  (Z measured at the SMA with balun fitted, series pads shorted, shunt pads open, port extension to the pads)
No args = NEC starting point (6.4-j2.7 / 8.2-j4.0 ohm)."""
import sys, numpy as np, itertools
from scipy.optimize import minimize
F=np.array([315.0e6,433.92e6]); Z0=50; QL,QC=40.0,200.0
a=list(map(float,sys.argv[1:5])) if len(sys.argv)==5 else [6.4,-2.7,8.2,-4.0]
ZA=np.array([a[0]+1j*a[1],a[2]+1j*a[3]])
E24=[1.0,1.1,1.2,1.3,1.5,1.6,1.8,2.0,2.2,2.4,2.7,3.0,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1]
def snap(v): d=10**np.floor(np.log10(v)); return min((e*d for e in E24+[10]), key=lambda e:abs(np.log(e/v)))
def ze(k,v,f):
    w=2*np.pi*f
    if k=='L': X=w*v*1e-9; return X/QL+1j*X
    X=1/(w*v*1e-12); return X/QC-1j*X
def perf(el,f,za):
    M=np.eye(2,dtype=complex)
    for p,k,v in el:
        z=ze(k,v,f); M=M@(np.array([[1,z],[0,1]]) if p=='ser' else np.array([[1,0],[1/z,1]]))
    A,B,C,D=M.ravel(); zin=(A*za+B)/(C*za+D); g=(zin-Z0)/(zin+Z0)
    I2=1/(A*za+B); V2=za*I2; I1=C*V2+D*I2
    return g, np.real(V2*np.conj(I2))/np.real(np.conj(I1))
TOPS=[[('sh','C'),('ser','L'),('sh','L'),('ser','C')],[('sh','L'),('ser','C'),('sh','C'),('ser','L')],
      [('sh','L'),('ser','C'),('sh','L'),('ser','C')],[('sh','C'),('ser','L'),('sh','C'),('ser','L')]]
def cost(x,top):
    el=[(p,k,np.exp(np.clip(v,-3,6))) for (p,k),v in zip(top,x)]
    return sum(abs(g)**2+0.3*(1-e) for g,e in (perf(el,f,z) for f,z in zip(F,ZA)))
np.random.seed(1); out=[]
for top in TOPS:
    best=min((minimize(cost,np.log(np.random.uniform(2,50,4)),args=(top,),method='Nelder-Mead',
              options=dict(maxiter=6000,xatol=1e-7,fatol=1e-10)) for _ in range(30)),key=lambda r:r.fun)
    el=[(p,k,snap(np.exp(v))) for (p,k),v in zip(top,best.x)]
    r=[perf(el,f,z) for f,z in zip(F,ZA)]
    out.append((sum(abs(g)**2 for g,_ in r),el,r))
out.sort(key=lambda o:o[0])
print(f"Za315={ZA[0]:.2f}  Za434={ZA[1]:.2f}  (E24-snapped, L Q={QL:.0f}, C Q={QC:.0f})")
for _,el,r in out:
    print("  SMA -> "+" -> ".join(f"{'shunt' if p=='sh' else 'series'} {v:g}{'nH' if k=='L' else 'pF'}" for p,k,v in el)+" -> balun")
    print("     "+"   ".join(f"{f/1e6:.2f} MHz: RL {-20*np.log10(abs(g)):.1f} dB, network eff {e*100:.0f}%" for f,(g,e) in zip(F,r)))
