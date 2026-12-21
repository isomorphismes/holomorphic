"""Controlled connection by CPU. This is two existing shader programs, not an APK."""
from lab import *
import math
# The Fock probe accepts a constant interpolated test point.
# Draw its unmodified bytes and decode q from its float target at this point.
source=b'''#version 300 es
precision highp float;
layout(location = 0) in vec2 a_position;
out vec2 v_ndc;
uniform vec2 u_supplied;
void main(){ v_ndc=u_supplied; gl_Position=vec4(a_position,0.,1.); }
'''
# Use the same VAO as the app. Never alter the fragment under test.
f=Program('fock-value.frag',source)
app=Program('after.frag')
def color(q):
    # At z=3 the first polynomial basis vector is 1, so selecting just c1=q
    # passes the desired complex value into the real display palette at this sample.
    u=dict(resolution=(1.,1.),zoom=1.,numeric_point=(3.,0.),divisor_count=0,holomorphic_coefficients=[xy(q)])
    raw=app.draw(1,1,True,numeric_output=1,**u)[0,0]
    if (float(raw[0]),float(raw[1]))!=(f32(q.imag),f32(q.real)):raise RuntimeError('coefficient identity')
    return rgb(app.draw(1,1,numeric_output=2,**u)[0,0])
rows=[]
for anchor,scale in [(2**-12,1.),(299/512,1/16),(300/512,1/16),(302/512,1/16)]:
    for fraction in ([0.,.5,1.] if scale==1 else [1.]):
        z=anchor*fraction
        t=(anchor/scale)**2
        exact=.5j*math.expm1(fraction*t)/math.expm1(t)
        val=f.draw(1,1,True,anchor=(anchor,0),supplied=(z,0),scale=scale,amplitude=(0.,.5))[0,0]
        q=complex(4*float(val[0])-2,4*float(val[1])-2)
        rows.append([anchor,scale,z,exact.imag,q.imag,color(exact),color(q) if cmath.isfinite(q) else 'rejected'])
table('transfer','anchor scale point reference_phase observed_phase reference_palette observed_palette',rows)
