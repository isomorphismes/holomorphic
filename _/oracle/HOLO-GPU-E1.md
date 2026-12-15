# HOLO-GPU-E1 mathematical boundary

The maintained checked source is `gpu/Example/HolomorphicLive.idr`. The host
preprocessor in `android/app/src/main/cpp/holomorphic_divisor.h` constructs its
reduced divisor; it is not an alternate renderer. The retained binary64 oracle
comes from `fix/issue-54-deterministic-divisor-oracle`, not a shader execution.

The host receives at most 32 zeros and 32 manually placed poles, plus exactly
24 wandering poles in live mode. It groups positions by exact equality of the
binary32 coordinates actually uploaded, sums their integer orders, then removes
zero-order groups before evaluating any numerical function. Multiplicity is
retained. Displaced positions are never epsilon-cancelled. A zero can cancel a
wandering pole as well as a manually placed pole. Invalid counts, nonfinite
positions, and capacity overflow reject the frame; no input is truncated.

The shader interface adds `u_divisor_count` and `u_divisor_factors[96]`, whose
three components are world x, world y, and signed integer order. There can be at
most 88 distinct unreduced factors. Marker arrays each contain 32 vec2 values,
matching the runtime limit, and `u_remote_pole_positions[24]` receives the same
authoritative array used for reduction. Remote marks retain pole identity even
at a removable mathematical point. The complete live shader uses 197 uniform
vectors rather than exceeding the GLES 3 minimum by duplicating 64-entry arrays.
Actual hardware limits must still be queried during GPU qualification.

The orbit family retains the previous handedness, angular speeds, radial bend,
and ellipticity. Its world radius scale is explicitly 2.0 world units. Resolution,
zoom, and pan do not enter the trajectory. Orbits need not remain offscreen when
the viewer changes the viewport. The host evaluates the deterministic hash in
binary64 and uploads binary32 positions once per frame, so different GPU sin
implementations no longer choose different pole locations.

Pinch scales the original view by the ratio of finger spans. Only the
camera changes. The same transform maps taps and dragging back to world
coordinates. The host test projects all 24 orbits at 0.12× in portrait,
landscape and square views. The overlay qualification obtains that view
through the production pinch operation. A degenerate gesture or a scale
outside the finite range of the radius, reciprocal, or degree-five
coefficient budget leaves the previous camera intact. Finiteness does
not establish adequate sampling or phase accuracy at extreme scales.

The display evaluates a pixel at its half-integer center. Reconstruct that
center after interpolating the screen coordinate, then multiply the offset
by the reciprocal radius in both the fragment and the touch handler. A
one-ulp disagreement can turn an exact zero or pole into a regular sample.
Touch positions remain continuous. The extra field-only qualification at
191 × 127 tests a touched zero and pole before overlays cover them.

Let M and m be the larger and smaller absolute components of the displacement.
The shader uses the same slope t = m/M for the phase and the log radius
`log(M) + 0.5 log(1 + t²)`. This avoids squaring unscaled coordinates.
At an actual singularity it records signed order and substitutes M = 1,
t = 0 before division and logarithms. Removable points have no retained factor,
so no undefined phase is evaluated. Numerical output is phase, logarithmic
modulus, signed singularity order, and a usable-sample marker. Marker zero rejects
nonfinite output and detects a nonzero divisor component completely erased by
the final addition to q. The marker is independent of singularity order and
does not certify an error bound. Partial accumulation error still needs the
independent reference comparison.

Actual SwiftShader execution of checked application `9873396` exposed a phase
counterexample at `24_displaced:0`: the phase differed from the independent
binary64 reference by approximately pi while logarithmic modulus passed. Both
an upward vertical factor and a leftward horizontal factor occur in that sample;
the combined observation does not identify which intrinsic endpoint lost its
quadrant. The maintained phase function recovers each axis by reflection
from a zero slope. The original 34 probes, separate large-q protocol and all
independent tolerances remain unchanged. Qualification requires readbacks.

The large-q displaced pair also exposes a diagonal problem. At (1000,1000)
the zero at the origin and pole at (0.04,0) have arguments on and just
above the diagonal. Subtracting the old Mesa angles gave a phase increment
of about -0.00002658 instead of -0.00002000. Evaluate the first octant as
`t (π/4 + (1 − t²) P(t²))`, then reflect into the original octant.
At t = 0 and t = 1 the correction vanishes. This preserves the axis and
diagonal endpoints independently of the fitted coefficients.

To reconstruct P, interpolate `(atan(√u)/√u − π/4)/(1 − u)` at
`u_j = (1 + cos((2j+1)π/18))/2` for j = 0,…,8, using high precision.
This function is the integral from 0 to 1 of
`x² / ((1+x²)(1+u x²))`. For fixed x > 0 the interpolation residual
of `1/(1+u x²)` is `T₉(2u−1) / (T₉(−1−2/x²) (1+u x²))`.
Multiplying by the linear denominator gives a degree-nine polynomial
vanishing at the nodes and equal to one at u = −1/x². Since the absolute
denominator is at least T₉(3) on the unit square, the angle error in
exact arithmetic is at most `2(1−π/4)/(3√3 T₉(3)) < 2.13e−8` radians.
Binary32 evaluation, quadrant recovery and summation add rounding error,
which the independent readback tests measure separately.

For a normal binary32 value q, half the distance to the closer neighbor
is at least |q| times 2^-25. A smaller nonzero correction rounds away
under round-to-nearest. Reject it directly as well as testing equality of
the computed sum to q. The raw output may still be unrepresentable when
the separate periodic display coordinates retain the correction.

The raw numerical output still uses binary32 on this backend. A large entire
term can exceed its ability to retain a small divisor contribution. The colour
path reduces the entire term by the canonical phase/log periods before adding
the divisor. That preserves the established Wegert colour coordinates; it is
not a promise of arbitrarily accurate raw binary32 logarithmic modulus. The
independent numerical acceptance must reject samples exceeding its unchanged
tolerances. No compiler, APK, emulator, GPU, or performance pass follows from
the retained oracle's host tests. A portable binary32 qualification interval
requires finite inputs and finite polynomial intermediates, representable
coordinate differences, and nonzero radii at least 1.1754943508222875e-38;
physical GPUs may flush smaller subnormal values. The scaled-radius method
handles tested radii 1e-30 through 1e30 without unscaled squaring. It does not
make a universal accuracy claim for arbitrary points throughout that interval.

The live polynomial remains the five coefficients evaluated at z/3. The CPU
search worker's `disturbance_samples` are already normalized u-coordinates. Its
comment says z/6, but no z-to-u division actually occurs in `direction_at` or
`disturbance_score`. Changing that comment alone would not reconcile a world
sampling policy. This repair leaves the search objective and live coefficients
unchanged; the separate search-policy decision needs an explicitly defined
world-space sample set and derivative weighting, followed by PR #65's semantic
direction tests. It must not silently change the live field to z/6.

The ICK driver `_/tests/holo-divisor-sampler.c` accepts the independent AICI TSV
corpus path as its only argument. It exercises host reduction and computes a
binary64 host reference. Its output is explicitly not generated-shader output.
Required input columns are case_id, world_x, world_y, time, pan_x, pan_y, zoom,
coefficients, zeros, poles, remote_count. Coordinate lists use x,y;x,y; empty
lists use `-`; coefficients contain exactly five positions. Output columns are
case_id, phase, log_modulus, singularity_order, reduced_zero_count, and
reduced_pole_count. Actual ICK compilation and execution remain separate gates.
