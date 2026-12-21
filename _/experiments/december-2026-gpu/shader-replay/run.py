"""Run all offline replays in a new output directory."""
import sys, subprocess, hashlib
from pathlib import Path
base=Path(__file__).resolve().parent
out=Path(sys.argv[1]).resolve() if len(sys.argv)==2 else base/'new-results'
out.mkdir(exist_ok=False,parents=True)
inputs=base/'inputs'
for line in (base/'inputs.sha256').read_text().splitlines():
    digest,name=line.split('  ',1)
    if hashlib.sha256((inputs/name).read_bytes()).hexdigest()!=digest:
        raise ValueError('Unexpected input '+name)
with open(out/'run.log','w') as log:
    def run(file,params=(),save=None):
        print(file,flush=True)
        cmd=[sys.executable,'-B',str(base/file),*map(str,params)]
        if save:
            with open(out/save,'w') as dest:subprocess.run(cmd,stdout=dest,stderr=log,check=True)
        else:subprocess.run(cmd,stdout=log,stderr=log,check=True)
    run('lab.py',[out])
    run('application.py',[out])
    run('probes.py',[out])
    run('transfer.py',[out])
    run('fock_stress.py',[inputs/'fock-value.frag'],'stress.tsv')
    run('fock_interventions.py',[inputs/'fock-value.frag'],'interventions.tsv')
    run('host_counterexamples.py',[inputs/'entire_representer.py',inputs/'walk.c'],'host.tsv')
    run('checks.py',[out],'checks.tsv')
print('Readbacks complete. See run.log and the TSVs. Completion includes deliberately failing cases.')
