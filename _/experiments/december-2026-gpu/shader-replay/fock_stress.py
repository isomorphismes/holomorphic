"""Run the archived generated Fock fragment unchanged in EGL/GLES3.

Requirements: Python 3, mpmath, Mesa EGL and GLES3 with RGBA32F. The script
reads the fragment path supplied on the command line and writes a TSV to
standard output. The vertex stage either passes the original fullscreen
triangle coordinates or a spatially constant point for isolated probes.
All test point and uniform coordinates in the isolated probes are dyadic.
"""
import os, ctypes as C, math, sys, mpmath as mp, hashlib
from pathlib import Path
fragment=Path(sys.argv[1]).read_bytes()
if hashlib.sha256(fragment).hexdigest()!='3446a62fc927e9f652dc235c4c89abc0a0555cb25823b1bd6522f25337a04b3e':
    raise RuntimeError('Expected exact fragment from artifact 11681039344')
mp.mp.dps=90
os.environ.setdefault('EGL_PLATFORM','surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE','1')
egl=C.CDLL('libEGL.so.1')
gl=C.CDLL('libGLESv2.so.2')
P,I,U,F,S=C.c_void_p,C.c_int,C.c_uint,C.c_float,C.c_char_p
def attr(*ints): return (I*(len(ints)+1))(*ints,0x3038)
def fn(lib,name,ret,*args):
    f=getattr(lib,name)
    f.argtypes=args
    f.restype=ret
    return f
def e(name,ret,*args): return fn(egl,'egl'+name,ret,*args)
def g(name,ret,*args): return fn(gl,'gl'+name,ret,*args)
display=e('GetDisplay',P,P)(None)
if not e('Initialize',I,P,P,P)(display,None,None): raise RuntimeError('EGL initialize')
cfg=P()
n=I()
ok=e('ChooseConfig',I,P,P,P,I,P)(display,attr(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8),C.byref(cfg),1,C.byref(n))
if not (ok and n.value==1): raise RuntimeError('EGL config')
surf=e('CreatePbufferSurface',P,P,P,P)(display,cfg,attr(0x3057,9,0x3056,9))
ctx=e('CreateContext',P,P,P,P,P)(display,cfg,None,attr(0x3098,3))
if not e('MakeCurrent',I,P,P,P,P)(display,surf,surf,ctx): raise RuntimeError('EGL make current')
for tag in [0x1F00,0x1F01,0x1F02]:
    print(g('GetString',S,U)(tag).decode(),file=sys.stderr)
def build(typ,text):
    o=g('CreateShader',U,U)(typ)
    g('ShaderSource',None,U,I,P,P)(o,1,C.byref(S(text)),None)
    g('CompileShader',None,U)(o)
    status=I()
    g('GetShaderiv',None,U,U,P)(o,0x8B81,C.byref(status))
    if not status.value:
        buf=C.create_string_buffer(4096)
        g('GetShaderInfoLog',None,U,I,P,P)(o,4096,None,buf)
        raise RuntimeError(buf.value)
    return o
vertex=b"""#version 300 es
precision highp float;
const vec2 p[3]=vec2[3](vec2(-1.0,-1.0),vec2(3.0,-1.0),vec2(-1.0,3.0));
uniform vec2 pt;
uniform int mode;
out vec2 v_ndc;
void main(){v_ndc=(mode==0?p[gl_VertexID]:pt);gl_Position=vec4(p[gl_VertexID],0.0,1.0);}
"""
def compile_fragment(fragment):
    global program
    program=g('CreateProgram',U)()
    for stage,text in [(0x8B31,vertex),(0x8B30,fragment)]:
        g('AttachShader',None,U,U)(program,build(stage,text))
    g('LinkProgram',None,U)(program)
    status=I()
    g('GetProgramiv',None,U,U,P)(program,0x8B82,C.byref(status))
    if not status.value: raise RuntimeError('link')
    g('UseProgram',None,U)(program)
compile_fragment(fragment)
def uniform(name):
    loc=g('GetUniformLocation',I,U,S)(program,name.encode())
    if loc<0: raise RuntimeError(name)
    return loc
g('Disable',None,U)(0x0BD0)
vao=U()
g('GenVertexArrays',None,I,P)(1,C.byref(vao))
g('BindVertexArray',None,U)(vao)
# Use an explicit floating-point framebuffer to preserve nonfinite components.
texture=U()
fb=U()
g('GenTextures',None,I,P)(1,C.byref(texture))
g('BindTexture',None,U,U)(0x0DE1,texture)
g('TexStorage2D',None,U,I,U,I,I)(0x0DE1,1,0x8814,9,9)
g('GenFramebuffers',None,I,P)(1,C.byref(fb))
bind=g('BindFramebuffer',None,U,U)
bind(0x8D40,fb)
g('FramebufferTexture2D',None,U,U,U,U,I)(0x8D40,0x8CE0,0x0DE1,texture,0)
if g('CheckFramebufferStatus',U,U)(0x8D40)!=0x8CD5: raise RuntimeError('RGBA32F unavailable')
def f32(x): return F(x).value
def c32(x): return complex(f32(x.real),f32(x.imag))
def draw(a,s,A,z=None,fp=False):
    bind(0x8D40,fb if fp else 0)
    size=9 if z is None else 1
    g('Viewport',None,I,I,I,I)(0,0,size,size)
    g('Uniform1i',None,I,I)(uniform('mode'),0 if z is None else 1)
    g('Uniform1f',None,I,F)(uniform('u_scale'),s)
    for name,v in [('u_anchor',a),('u_amplitude',A),('pt',z or 0.0)]:
        g('Uniform2f',None,I,F,F)(uniform(name),v.real,v.imag)
    g('DrawArrays',None,U,I,I)(4,0,3)
    data=((F if fp else C.c_ubyte)*(4*size*size))()
    g('ReadPixels',None,I,I,I,I,U,U,P)(0,0,size,size,0x1908,0x1406 if fp else 0x1401,data)
    err=g('GetError',U)()
    if err: raise RuntimeError(hex(err))
    return list(data)
def oracle(a,s,A,z):
    numerator=mp.expm1(mp.mpc(z)*mp.conj(a)/(mp.mpf(s)**2))
    denominator=mp.expm1((mp.mpc(a)*mp.conj(a)).real/(mp.mpf(s)**2))
    return mp.mpc(A)*numerator/denominator
def encode(q): return [0.5+0.25*q.real,0.5+0.25*q.imag,0.25,1.0]
def round_bytes(q):
    channels=encode(q)
    if not all(0<=x<=1 for x in channels): raise RuntimeError('clipping')
    return [int(mp.floor(255*x+0.5)) for x in channels]
if __name__=='__main__':
    baselines=[(complex(2/9,4/9),1,complex(.45,-.15)),(complex(-4/9,2/9),1.2,complex(-.30,.22)),(complex(4/9,-2/9),.9,complex(.32,.38))]
    diffs=[]
    for a,s,A in baselines:
        a,s,A=c32(a),f32(s),c32(A)
        bytes8=draw(a,s,A)
        expected=[]
        for y in range(9):
            for x in range(9):
                z=mp.mpc((2*x-8)/mp.mpf(9),(2*y-8)/mp.mpf(9))
                expected.extend(round_bytes(oracle(a,s,A,z)))
        diffs.extend(abs(b-t) for b,t in zip(bytes8,expected))
    print(f'9x9x3 channels={len(diffs)}, max_difference={max(diffs)}, unequal={sum(d>0 for d in diffs)}',file=sys.stderr)
    def row(label,a,s,A,z):
        a,s,A,z=c32(a),f32(s),c32(A),c32(z)
        rgba=draw(a,s,A,z)
        rgba32=draw(a,s,A,z,True)
        q=oracle(a,s,A,z)
        expected=round_bytes(q)
        print(label,a.real,a.imag,s,A.real,A.imag,z.real,z.imag,float(q.real),float(q.imag),*rgba32,*rgba,*expected,max(abs(x-y) for x,y in zip(rgba,expected)),sep='\t')
    print('name\tax\tay\ts\tAr\tAi\tzx\tzy\tqReal\tqImag\tfpR\tfpG\tfpB\tfpA\tR\tG\tB\tA\texpectR\texpectG\texpectB\texpectA\tmax_byte_delta')
    for k in range(5,18):
        for label,z in [('anchor',1),('half',.5),('quarter',.25),('imag',1j),('origin',0)]:
            a=2.0**-k
            row(f'{label}_{k}',a,1,.5,z*a)
    for k in range(16,23):
        a=k/32
        row(f'overflow_{k}',a,1/16,.5,a)
        row(f'nearby_{k}',a,1/16,.5,a-1/256)
    for k in range(14,24):
        a=2.0**-k
        row(f'rotated_{k}',a+2j*a,1,.5-.25j,a+2j*a)
    for k in range(0,12):
        a=2.0**-k
        row(f'low_num_{k}',a,1,.5,a/32)
    for k in range(297,304):
        a=k/512
        row(f'edge_{k}',a,1/16,.5,a)
