"""Reconstruct the two captured app corpora from native records and draw the archived bytes."""
from lab import *
from collections import defaultdict,Counter
from PIL import Image
from io import BytesIO
def cases(tag):
    result=defaultdict(lambda:defaultdict(list))
    for line in read(tag+'.txt').decode().splitlines():
        if not line.startswith('HOLO_GPU_') or 'case=' not in line: continue
        parts=line.split()
        row=dict(x.split('=',1) for x in parts[1:] if '=' in x)
        result[row['case']][parts[0][9:]].append(row)
    return result
def point(r,*keys): return tuple(f32(r[k]) for k in keys)
def numeric():
    rows=[]
    for tag in ('before','preaxis','fixed','after'):
        p=Program(tag+'.frag')
        for name,c in cases(tag).items():
            if not c['MEASURE']:continue
            factors=[point(r,'x','y','order') for r in c['FACTOR']]
            grouped=Counter()
            for i in c['INPUT']:
                grouped[point(i,'x','y')]+=1 if i['kind']=='zero' else -1
            assert [(x,y,m) for (x,y),m in grouped.items() if m]==factors
            co=[point(r,'real','imag') for r in c['COEFFICIENT']]
            assert len(co)==5
            for m,col in zip(c['MEASURE'],c['COLOR'],strict=True):
                z=complex(*point(m,'point_x','point_y'))
                q=sum(complex(*a)*(z/3)**i for i,a in enumerate(co,1))
                order=grouped.get(xy(z),0)
                nonzero=[(z-complex(*pos),k) for pos,k in grouped.items() if k and complex(*pos)!=z]
                ph=q.imag+math.fsum(n*cmath.phase(d) for d,n in nonzero)
                lg=q.real+math.fsum(n*math.log(abs(d)) for d,n in nonzero)
                target=palette(ph,lg) if not order else [255*int(order<0)]*3+[255]
                u=dict(resolution=(1.,1.),zoom=f32(m['zoom']),numeric_point=xy(z),divisor_count=len(factors),holomorphic_coefficients=co)
                if factors:u['divisor_factors']=factors
                raw=p.draw(1,1,True,numeric_output=1,**u)[0,0]
                actual=p.draw(1,1,numeric_output=2,**u)[0,0]
                observed=[int(col[k]) for k in ('red','green','blue','alpha')]
                def circ(a):return abs(math.remainder(float(a)-ph,math.tau)) if not order else '-'
                def error(a):return max(abs(int(i)-j) for i,j in zip(a,target))
                rows.append([tag,name,m['sample'],order,ph if not order else '-',lg if not order else '-',rgb(target),m['phase'],m['log_modulus'],m['singular_order'],rgb(observed),circ(m['phase']),error(observed),*raw,rgb(actual),circ(raw[0]),abs(float(raw[1])-lg) if not order else '-',error(actual)])
        block=[r for r in rows if r[0]==tag]
        assert len(block)==34
        print(tag,'axis:',[r for r in block if r[1]=='24_displaced' and r[2]=='0'])
        print(tag,'max local ordinary phase, log, byte error',*[max(r[k] for r in block if not r[3]) for k in (-3,-2,-1)])
    table('application','version case sample reference_order reference_phase reference_log reference_color swift_phase swift_log swift_order swift_color swift_phase_error swift_max_byte_error mesa_phase mesa_log mesa_order mesa_usable mesa_color mesa_phase_error mesa_log_error mesa_max_byte_error',rows)
def scene():
    orbit=[point(r,'x','y') for r in cases('after')['moving0']['INPUT'] if r['kind']=='remote']
    assert len(orbit)==24
    return orbit
def display():
    rows=[]
    for tag in ['fcba8fa','sibling','before','after']:
        p=Program(tag+'.frag')
        for zoom in (1.,2.):
            u=dict(resolution=(351,701),zoom=zoom)
            if tag in ['before','after']:
                orbit=scene()
                u.update(divisor_count=24,divisor_factors=[(*pt,-1) for pt in orbit],remote_pole_positions=orbit,numeric_output=0)
            else:u['remote_pole_time']=0.
            frame=p.draw(351,701,**u)
            rows.append([tag,zoom,rgb(frame[350,175]),sha(frame)])
    table('zoom','fragment zoom center frame_sha256',rows)
    print('zoom',[r[:3] for r in rows])
    # Initial native scene, no synthetic freeze imposed on the Android captures.
    # Compare the captured frames against the t=0 model, and against EACH OTHER.
    orbit=scene()
    factors=[(-.34,0,1),(.34,0,-1)]+[(*pt,-1) for pt in orbit]
    u=dict(resolution=(2400,1080),zoom=1.,zero_count=1,pole_count=1,
        zero_positions=[(-.34,0)],pole_positions=[(.34,0)],divisor_count=len(factors),divisor_factors=factors,
        remote_pole_positions=orbit,numeric_output=0)
    rows=[]
    for tag in ['before','preaxis','fixed','after']:
        a,b=[np.array(Image.open(BytesIO(read(tag+'-'+suffix+'.png'))).convert('RGBA')) for suffix in ('a','b')]
        assert a.shape==b.shape==(1080,2400,4)
        pred=Program(tag+'.frag').draw(2400,1080,**u)[::-1]
        for label,left,right in [('A_B',a,b),('startup_A',pred,a),('startup_B',pred,b)]:
            delta=np.max(np.abs(left.astype('int16')-right.astype('int16')),axis=2)
            for crop,region in [('full',delta),('interior',delta[100:980,200:2200]),('center',delta[440:640,950:1450])]:
                rows.append([tag,label,crop,region.size,int((region>0).sum()),int((region>1).sum()),rgb(left[539,1200]),rgb(right[539,1200])])
    table('capture','version comparison area pixels changed beyond_one center_left center_right',rows)
    print('captures',[r for r in rows if r[2]=='interior'])
def guard():
    raw=read('after.frag')
    cond=b' && float(_idris_t29_index) < _idris_t27'
    assert raw.count(cond)==1
    ps=[Program(src,'disc.vert') for src in (raw,raw.replace(cond,b''))]
    rows=[]
    g('Enable',None,U)(0x0C11)
    g('Scissor',None,I,I,I,I)(256,256,1,1)
    for mode in (0,2):
        for j in (0,1,31,32,63,64,87,95):
            for m in (1,-1):
                for n in (j,j+1):
                    factors=np.zeros((96,3));factors[j,2]=m
                    u=dict(resolution=(513,513),zoom=1.,divisor_count=n,divisor_factors=factors,remote_pole_positions=[(4,4)]*24,numeric_output=mode)
                    pred=[212,141,155,255] if n==j else [255*int(m<0)]*3+[255]
                    a=ps[0].draw(513,513,**u)[256,256]
                    del u["divisor_count"]  # Uniform becomes inactive in the mutant.
                    b=ps[1].draw(513,513,**u)[256,256]
                    rows.append([mode,j,m,n,rgb(pred),rgb(a),rgb(b),int(rgb(a)!=rgb(pred)),int(rgb(b)!=rgb(pred))])
    g('Disable',None,U)(0x0C11)
    table('guard','mode slot order count expected original guard_deleted original_error mutant_error',rows)
    print('loop errors, original vs guard deleted',sum(r[-2] for r in rows),sum(r[-1] for r in rows))
def scales():
    # Synthetic uniform workload, not a claim that native orbits reach these distances.
    rows=[]
    pred=palette(cmath.phase(1.5+1j),math.log(abs(1.5+1j)))
    for tag in ['8dd3fc9','7f3b759','after']:
        p=Program(tag+'.frag')
        for scale in (4,8,16,32,64,128):
            rem=[(scale*(1+j/128.),-scale*(.125+j/256.)) for j in range(24)]
            zeros=[(-1.5,-1)]+rem
            u=dict(resolution=(257,257),zoom=1.,zero_count=25,zero_positions=zeros,remote_pole_positions=rem)
            if tag=='after':u.update(divisor_count=1,divisor_factors=[(-1.5,-1,1)],numeric_output=0)
            actual=p.draw(257,257,**u)[128,128]
            rows.append([tag,scale,sum(math.log2(abs(complex(*a))) for a in rem),rgb(pred),rgb(actual),max(abs(int(w)-q) for w,q in zip(actual,pred))])
    table('product','fragment scale log2_abs_pole_product target observed max_channel_error',rows)
    print('product',[(r[0],r[1],r[-1]) for r in rows])
if __name__=='__main__':
    numeric()
    display()
    guard()
    scales()
