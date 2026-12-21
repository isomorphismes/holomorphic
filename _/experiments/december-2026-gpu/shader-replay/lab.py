"""Independent replay of Holomorphic shaders and backend fixtures. No Android runtime."""
import ctypes as C, math, cmath, hashlib, sys, csv, os
from pathlib import Path
import numpy as np
base=Path(__file__).resolve().parent
inp=base/'inputs'
out=Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=True,parents=True)
def read(name):return (inp/name).read_bytes()
def sha(data):return hashlib.sha256(data).hexdigest()
def table(name,columns,rows):
    with (out/(name+'.tsv')).open('w',newline='') as f:
        w=csv.writer(f,delimiter='\t',lineterminator='\n')
        w.writerow(columns.split())
        w.writerows(rows)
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
surf=e('CreatePbufferSurface',P,P,P,P)(display,cfg,attr(0x3057,2400,0x3056,1080))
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
def check():
    err=g('GetError',U)()
    if err: raise RuntimeError(hex(err))
def obj(name):
    o=U()
    g('Gen'+name,None,I,P)(1,C.byref(o))
    return o.value
g('Disable',None,U)(0x0BD0)
g('BindVertexArray',None,U)(obj('VertexArrays'))
g('BindBuffer',None,U,U)(0x8892,obj('Buffers'))
g('BufferData',None,U,C.c_ssize_t,P,U)(0x8892,24,(F*6)(-1,-1,3,-1,-1,3),0x88E4)
g('VertexAttribPointer',None,U,I,U,U,I,P)(0,2,0x1406,0,8,None)
g('EnableVertexAttribArray',None,U)(0)
texture=obj('Textures')
fb=obj('Framebuffers')
g('BindTexture',None,U,U)(0x0DE1,texture)
g('TexStorage2D',None,U,I,U,I,I)(0x0DE1,1,0x8814,256,256)
bind=g('BindFramebuffer',None,U,U)
bind(0x8D40,fb)
g('FramebufferTexture2D',None,U,U,U,U,I)(0x8D40,0x8CE0,0x0DE1,texture,0)
if g('CheckFramebufferStatus',U,U)(0x8D40)!=0x8CD5:raise RuntimeError('RGBA32F unavailable')
check()
texture8=obj('Textures')
fb8=obj('Framebuffers')
g('BindTexture',None,U,U)(0x0DE1,texture8)
g('TexStorage2D',None,U,I,U,I,I)(0x0DE1,1,0x8058,2400,1080)
bind(0x8D40,fb8)
g('FramebufferTexture2D',None,U,U,U,U,I)(0x8D40,0x8CE0,0x0DE1,texture8,0)
if g('CheckFramebufferStatus',U,U)(0x8D40)!=0x8CD5:raise RuntimeError('RGBA8 unavailable')
check()
class Program:
    def __init__(self,frag,vs='app.vert'):
        self.p=p=g('CreateProgram',U)()
        for stage,data in [(0x8B31,read(vs) if isinstance(vs,str) else vs),(0x8B30,read(frag) if isinstance(frag,str) else frag)]:
            shader=build(stage,data)
            g('AttachShader',None,U,U)(p,shader)
            g('DeleteShader',None,U)(shader)
        g('LinkProgram',None,U)(p)
        status=I()
        g('GetProgramiv',None,U,U,P)(p,0x8B82,C.byref(status))
        if not status.value:
            buf=C.create_string_buffer(4096)
            g('GetProgramInfoLog',None,U,I,P,P)(p,4096,None,buf)
            raise RuntimeError(buf.value)
        check()
    def draw(self,w,h,fp=False,**values):
        if fp and max(w,h)>256:raise ValueError('float target size')
        bind(0x8D40,fb if fp else fb8)
        g('UseProgram',None,U)(self.p)
        for name,v in values.items():
            loc=g('GetUniformLocation',I,U,S)(self.p,('u_'+name).encode())
            if loc<0:raise ValueError('missing '+name)
            if isinstance(v,int):g('Uniform1i',None,I,I)(loc,v)
            else:
                a=np.ascontiguousarray(v,dtype=np.float32)
                width=a.shape[-1]
                if a.size:g('Uniform%dfv'%width,None,I,I,P)(loc,a.size//width,a.ctypes.data)
        g('Viewport',None,I,I,I,I)(0,0,w,h)
        g('DrawArrays',None,U,I,I)(4,0,3)
        data=np.empty((h,w,4),dtype=np.float32 if fp else np.uint8)
        g('ReadPixels',None,I,I,I,I,U,U,P)(0,0,w,h,0x1908,0x1406 if fp else 0x1401,data.ctypes.data)
        check()
        return data
def rgb(x):return ','.join(str(i) for i in x)
def f32(x):return F(float(x)).value
def xy(z):return (z.real,z.imag)
def palette(phase,log):
    # Independent binary64 evaluation of the repository's polar L*u*v* transfer.
    angle=phase%math.tau
    L=66+4*((log/math.log(10))%1)+3*((math.degrees(angle)/100)%1)
    U=.19783982482140777+45*math.cos(angle)/(13*L)
    V=.46833630293240974+45*math.sin(angle)/(13*L)
    Y=((L+16)/116)**3
    X,Z=9*Y*U/(4*V),Y*(12-3*U-20*V)/(4*V)
    lin=[3.2404542*X-1.5371385*Y-.4985314*Z,-.969266*X+1.8760108*Y+.041556*Z,.0556434*X-.2040259*Y+1.0572252*Z]
    def channel(x):
        return round(255*max(0,min(1,12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055)))
    return [channel(x) for x in lin]+[255]
def fixtures():
    rows=[]
    for name,vertex,params in [('compiler-sphere','sphere.vert',[0.,.5,1.2,-.75]),('disc-reveal','disc.vert',[-1.,0.,.25,1.3])]:
        programs=[Program(prefix+'-'+name+'.frag',vertex) for prefix in ('pre','post')]
        for v in params:
            u=dict(time=v) if name=='compiler-sphere' else dict(center=(0,0),disc_center=(0,0),disc_radius=v,half_height=1.,aspect=129/95,resolution=(129,95))
            a,b=[p.draw(129,95,**u) for p in programs]
            rows.append([name,v,129*95,sha(a),sha(b),np.any(a!=b,axis=2).sum()])
    table('backend','fixture parameter pixels before_sha256 after_sha256 different_pixels',rows)
    print('backend fixtures',sum(i[2] for i in rows),'pixels, differences',sum(i[-1] for i in rows))
def bergman():
    p=Program('bergman.frag')
    # Observability at the first-frame center in the default view.
    n=257
    u=dict(resolution=(n,n),aspect=1.,half_height=3.5,center=(0,0),zero_count=1,pole_count=1,zeros=[(-1,0)],poles=[(1,0)],continuation_count=1,continuation_centers=[(0,0)],continuation_radii=[1.],
      perturbation_disk_centers=[(0,0)],perturbation_anchors=[(.5,.25)],perturbation_inverse_radii=[1/(1.05*3.5*math.sqrt(2))],perturbation_phase_amplitudes=[.125],perturbation_kernel_scales=[(1-.3125)**2])
    rows=[]
    for mode in (1,0):
        a,b=[p.draw(n,n,**u,view_kind=mode,perturbation_count=i) for i in (0,1)]
        for x,y in [(128,128),(138,128),(128,140)]:
            rows.append([mode,x,y,rgb(a[y,x]),rgb(b[y,x]),np.any(a!=b,axis=2).sum(),n*n])
    table('marker','continuation x y no_perturbation one_perturbation frame_changed_pixels total',rows)
    print('marker',rows[:4])
    # Isolate q with no explicit factors. The extra diagnostic changes only the final output.
    source=read('bergman.frag')
    old=b'frag_color = vec4(color, 1.0);'
    assert source.count(old)==1
    trace=Program(source.replace(old,b'frag_color = vec4(phase, log_modulus, z);'))
    rows=[]
    # Use the coordinate from the second, separately compiled output-only diagnostic.
    band=[]
    for n in (64,65):
        for count in (0,1,2,3):
            anchors=[.5+.25j,-.375+.25j,.125-.5j]
            amps=[.125,-.0625,.09375]
            v=dict(center=(0,0),half_height=1/(1.05*math.sqrt(2)),aspect=1.,perturbation_count=count,
                   perturbation_disk_centers=[(0,0)]*3,perturbation_anchors=list(map(xy,anchors)),
                   perturbation_inverse_radii=[[1.]]*3,perturbation_phase_amplitudes=[[x] for x in amps],
                   perturbation_kernel_scales=[[(1-abs(a)**2)**2] for a in anchors])
            obs=trace.draw(n,n,True,**v)
            actual=p.draw(n,n,**v,resolution=(n,n),view_kind=0,zero_count=0,pole_count=0)
            errs=[]
            for y in range(n):
                for x in range(n):
                    ph,lg,re,im=map(float,obs[y,x])
                    q=sum((1j*b*((1-abs(a)**2)/(1-a.conjugate()*complex(re,im)))**2 for a,b in zip(anchors[:count],amps)),0j)
                    expected=palette(q.imag,q.real)
                    if max(abs(int(i)-j) for i,j in zip(actual[y,x],expected))>1:band.append([n,count,x,y,re,im,q.real,lg,q.imag,ph,rgb(actual[y,x]),rgb(expected)])
                    errs.append([abs(ph-q.imag),abs(lg-q.real),max(abs(int(i)-j) for i,j in zip(actual[y,x],expected))])
            e=np.array(errs)
            rows.append([n,count,len(e),*e.max(axis=0),sum(e[:,2]>1)])
    table('band','width active x y world_x world_y expected_log observed_log expected_phase observed_phase actual_rgba expected_rgba',band)
    table('bergman','width active samples max_phase_error max_log_error max_channel_error pixels_outside_1',rows)
    print('Bergman',rows)
    # A fixed physical anchor at (0.5,0.25). Evaluate the world origin as radius doubles.
    rows=[]
    for name,R,fixed in [('original',1,True),('held',2,True),('cleared',2,False),('rebuilt',2,False)]:
        scale=1 if fixed else R
        a=(.5+.25j)/scale
        v=dict(center=(0,0),half_height=R/(1.05*math.sqrt(2)),aspect=1.,perturbation_count=int(name!='cleared'),
            perturbation_disk_centers=[(0,0)],perturbation_anchors=[xy(a)],perturbation_inverse_radii=[1/scale],perturbation_phase_amplitudes=[.125],perturbation_kernel_scales=[(1-abs(a)**2)**2])
        raw=trace.draw(1,1,True,**v)[0,0]
        color=p.draw(1,1,**v,resolution=(1,1),view_kind=0,zero_count=0,pole_count=0)[0,0]
        rows.append([name,R,scale,*raw,rgb(color)])
    table('disc-camera','scene camera_radius descriptor_radius phase log world_x world_y rgba',rows)
    print('disc-camera',rows)
if __name__=='__main__':
    fixtures()
    bergman()
