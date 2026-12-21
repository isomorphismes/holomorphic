"""Discriminating controls for the mock, for color bands, and for on-axis contributions."""
from lab import *
import runpy
def mock():
    vm=runpy.run_path(str(inp/'fragment_mock_vm.py'))
    rows=[]
    for op,k in [('flog','1.0'),('fexp','0.0')]:
        shader=vm['Program']((),(('r',op,(k,)),('out','pack4',('%r','%r','%r','1.0'))),'%out')
        try: result=vm['execute'](shader,{})
        except ValueError as exc:result=str(exc)
        rows.append([op,k,result])
    table('mock','op operand result',rows)
    print(rows)
def axes():
    rows=[]
    for tag in ['before','after']:
        p=Program(tag+'.frag')
        for x,y in [(0.,.25),(-.5,0.),(0.,-.25),(.5,0.),(2**-22,.25),(-.5,-2**-22),(-.5,2**-22)]:
            u=dict(resolution=(1.,1.),zoom=1.,numeric_point=(.125,.1875),divisor_count=1,divisor_factors=[(.125-x,.1875-y,1)])
            a=p.draw(1,1,True,numeric_output=1,**u)[0,0]
            b=p.draw(1,1,numeric_output=2,**u)[0,0]
            angle=math.atan2(y,x)
            rows.append([tag,x,y,angle,float(a[0]),abs(math.remainder(float(a[0])-angle,math.tau)),rgb(b),rgb(palette(angle,math.log(math.hypot(x,y))))])
    table('axes','fragment dx dy reference observed circular_error observed_rgba reference_rgba',rows)
def bands():
    src=read('after.frag')
    old=b'floor(_idris_t487)'
    assert src.count(old)==1
    rows=[]
    for name,blob in [('original',src),('centered',src.replace(old,b'floor(_idris_t487 + 0.5)'))]:
        p=Program(blob)
        for k in range(-20,21):
            c=k*2.**-25
            u=dict(resolution=(1.,1.),zoom=1.,numeric_point=(3.,0.),divisor_count=0,holomorphic_coefficients=[(c,0)])
            raw=p.draw(1,1,True,numeric_output=1,**u)[0,0]
            pre=p.draw(1,1,True,numeric_output=3,**u)[0,0]
            color=p.draw(1,1,numeric_output=2,**u)[0,0]
            ref=palette(0,c)
            rows.append([name,k,c,raw[1],pre[1],rgb(color),rgb(ref),max(abs(int(i)-j) for i,j in zip(color,ref))])
    table('color-band','fragment k input_log raw_log precolor_log observed_rgba target_rgba max_channel_error',rows)
    print('band outliers',[(r[0],r[1]) for r in rows if r[-1]>1])
def large():
    rows=[]
    p=Program('after.frag')
    for case in ('baseline','pair'):
        u=dict(resolution=(1.,1.),zoom=1.,numeric_point=(1000.,1000.),divisor_count=0 if case=='baseline' else 2,holomorphic_coefficients=[(3.,0)],divisor_factors=[(0,0,1),(.04,0,-1)])
        for mode in (1,3,2):
            data=p.draw(1,1,mode!=2,numeric_output=mode,**u)[0,0]
            rows.append([case,mode,*[float(x) for x in data]])
    table('large-q','case mode phase_or_r log_or_g order_or_b usable_or_a',rows)
    print('large-q',rows)
if __name__=='__main__':
    mock()
    axes()
    bands()
    large()
