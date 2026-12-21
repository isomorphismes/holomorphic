"""Diagnostic modifications to the archived fragment, for mechanism isolation.

This script depends on fock_stress.py and takes the same fragment path. It
produces differential evidence only. The modified programs here are NOT
checked source, a compiler patch, a stable kernel, or proposed APK shaders.
"""
import fock_stress as f
import csv, math, sys
from pathlib import Path
original=f.fragment
def replace_once(fragment,old,new):
    if fragment.count(old)!=1: raise ValueError('shader text changed')
    return fragment.replace(old,new)
out=b'_idris_fragColor = _idris_t60;'
trace=replace_once(original,out,b'_idris_fragColor = vec4(_idris_t32.x,_idris_t36,_idris_t37,_idris_t53.x);')
# For tiny |w|, t only: replace expm1(w), expm1(t) by first-order w, t.
tiny=replace_once(original,b'(_idris_t30 - _idris_t31)',b'_idris_t21')
tiny=replace_once(tiny,b'(_idris_t35 - 1.0)',b'_idris_t34')
# For large positive t only: divide both numerator and denominator by exp(t).
large=replace_once(original,b'(_idris_t37 * _idris_t32)',b'''((exp(_idris_t22 - _idris_t34) * vec2(_idris_t25,_idris_t28)
      - vec2(exp(-_idris_t34),0.0)) / (1.0 - exp(-_idris_t34)))''')
points=[]
for k in range(11,18):
    a=2.0**-k
    for label,z in [('anchor',a),('half',a/2),('quarter',a/4),('imag',a*1j),('origin',0)]:
        points.append((f'{label}_{k}',a,1,.5,z,'tiny'))
for k in range(297,304):
    a=k/512
    points.append((f'edge_{k}',a,1/16,.5,a,'large'))
for k in range(16,23):
    a=k/32
    for label,z in [('overflow',a),('nearby',a-1/256)]:
        points.append((f'{label}_{k}',a,1/16,.5,z,'large'))
for k in range(14,24):
    a=(1+2j)*2.0**-k
    points.append((f'rotated_{k}',a,1,.5-.25j,a,'tiny'))
def test_shader(src,condition=None):
    f.compile_fragment(src)
    data={}
    for label,a,s,A,z,group in points:
        if condition and condition!=group: continue
        fp=f.draw(a,s,A,z,True)
        rgb=f.draw(a,s,A,z,False) if src!=trace else None
        data[label]=(fp,rgb)
    return data
raw=test_shader(original)
traced=test_shader(trace)
modified=test_shader(tiny,'tiny') | test_shader(large,'large')
print('name\tvariant\tobserved_numerator_real\tobserved_denominator\tobserved_reciprocal\tobserved_q_real\tunmodified_fpR\tunmodified_fpG\tmodified_fpR\tmodified_fpG\tref_fpR\tref_fpG\tunmodified_max_byte_delta\tmodified_max_byte_delta')
for label,a,s,A,z,group in points:
    fp,rgba=raw[label]
    fp2,rgba2=modified[label]
    real=f.oracle(a,s,A,z)
    target=f.round_bytes(real)
    difference=lambda actual:max(abs(i-j) for i,j in zip(target,actual))
    print(label,group,*traced[label][0],*fp[:2],*fp2[:2],*[float(c) for c in f.encode(real)[:2]],difference(rgba),difference(rgba2),sep='\t')
