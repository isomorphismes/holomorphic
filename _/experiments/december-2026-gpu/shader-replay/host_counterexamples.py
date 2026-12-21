"""Evaluate two host-side counterexamples from pinned Holomorphic sources.

Pass reference/entire_representer.py and android/app/src/main/cpp/holomorphic_walk.c
from isomorphismes/holomorphic at 71a0a4784e0320091cb492c25dcbfeee14f7c3b2.
The first test executes the hash-checked Python reference. The second independently
recalculates the C score in binary64 from its tabulated samples. No native code
is built or executed. Only evaluation at the documented normalized points is
historical. Doubling them is a hypothetical interpretation of the same world
points in z/3 instead of z/6.
"""
import hashlib
import re
import runpy
import sys
from pathlib import Path

oracle, walk = map(Path, sys.argv[1:])
def verified(path, expected):
    content = path.read_bytes()
    if hashlib.sha256(content).hexdigest() != expected:
        raise RuntimeError(f'Expected pinned source for {path}')
    return content.decode('utf-8')
verified(oracle, '8c72cabb4ea5329f7bf06d1d7df23f2c09ee702f397e6592ec3cf186d5fd56dd')
source = verified(walk, '9ff6c4b32ce420c5b5e44b50b89eeef69cf2eeac7a3b1cb0bb7622e96ba86884')
evaluate = runpy.run_path(str(oracle))['fock_value_direction']
print('case\tvalue\tcomparison')
for k in range(24,30):
    a = 2.0**(-k)
    phi = evaluate(a, a, 1.0, gauge='zero_at_origin')
    print(f'projected_value_at_anchor_2^-{k}', phi, '1+0j', sep='\t')

points = [complex(float(x),float(y)) for x,y in
          re.findall(r"\{\s*([-0-9.]+)f,\s*([-0-9.]+)f\}",source[:source.index('static uint32_t random')])]
if len(points) != 19:
    raise RuntimeError('Expected 19 samples')
def score(degree, factor):
    total = 0.0
    for point in points:
        u = factor * point
        weight = .65 + .55 * abs(u)**2
        total += weight * (abs(u**degree)**2 + .05 * abs(degree*u**(degree-1))**2)
    return total / len(points)  # The zero coefficient state incurs no outward penalty.
for d in range(1,6):
    print(f'monomial_{d}_score_tabulated_vs_doubled', score(d,1), score(d,2), sep='\t')
