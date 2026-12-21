"""Summarize correctness separately from the success of a replay."""
import csv,sys,math
from pathlib import Path
d=Path(sys.argv[1])
def read(name):
    with (d/(name+'.tsv')).open() as f:return list(csv.DictReader(f,delimiter='\t'))
def row(test,rows,fn):
    passed=sum(bool(fn(x)) for x in rows)
    assert len(rows)>0
    print(test,len(rows),passed,len(rows)-passed,sep='\t')
def num(row,name):return float(row[name])
print('condition\tcases\twithin_test\toutside_test',flush=True)
row('backend stored RGBA8 frame equality',read('backend'),lambda r:int(r['different_pixels'])==0)
row('original honors active count',read('guard'),lambda r:r['original_error']=='0')
row('mutant honors active count',read('guard'),lambda r:r['mutant_error']=='0')
for tag in ('before','preaxis','fixed','after'):
    selected=[r for r in read('application') if r['version']==tag]
    assert len(selected)==34
    for renderer in ('swift','mesa'):
        def match(r):
            if num(r,renderer+'_order')!=num(r,'reference_order'):return False
            if renderer=='mesa' and num(r,'mesa_usable')!=1:return False
            if num(r,'reference_order')!=0:return num(r,renderer+'_max_byte_error')==0
            return (num(r,renderer+'_phase_error')<=.0001 and
                    abs(num(r,renderer+'_log')-num(r,'reference_log'))<=.0001 and
                    num(r,renderer+'_max_byte_error')<=1)
        row(tag+' '+renderer+' field and color',selected,match)
fock=read('stress')
assert len(fock)==108
finite=lambda r:all(math.isfinite(num(r,i)) for i in ['fpR','fpG'])
row('Fock finite',fock,finite)
row('Fock finite and within 2 bytes',[r for r in fock if finite(r)],lambda r:num(r,'max_byte_delta')<=2)
for name in ['tiny','large']:
    for label in ['unmodified','modified']:
        row('Fock '+name+' '+label,[r for r in read('interventions') if r['variant']==name],lambda r:num(r,label+'_max_byte_delta')<=2 and all(math.isfinite(num(r,label+'_fp'+i)) for i in ['R','G']))
for name in ['original','centered']:
    row('log band '+name,[r for r in read('color-band') if r['fragment']==name],lambda r:num(r,'max_channel_error')<=1)
for name in ['8dd3fc9','7f3b759','after']:
    row('paired products '+name,[r for r in read('product') if r['fragment']==name],lambda r:num(r,'max_channel_error')<=1)
