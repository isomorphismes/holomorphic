# Analytic field comparison

This experiment runs the actual generated GLES fragment in a surfaceless
Mesa context. It compares the two value loops against compact handwritten
GLSL under the same uniforms, camera, divisor, derivative at a removable
singularity, colour conversion and output modes. No comparator is packaged.

## Reproduction

Use the registered Idriç GLSL ES backend to emit the app's
`gpu/Example/HolomorphicLive.idr` first. Pass that fragment to the Makefile
in this directory with `FRAGMENT` and an absolute ICK compiler path with
`ICK`. The `run` target needs Linux x86-64, C11, EGL and GLES 3 development
files, and Mesa llvmpipe with float render targets. Override `ICK_FLAGS` for
include directories and `EGL_LIBS` for the host runtime libraries. ICK
compiles the diagnostic C and native probe functions. The system linker
links the object against host libraries. The default output directory is
`_/build/analytic-gles/results`. Set `OUT` to a fresh absolute build directory
if comparing revisions.

The `replay` target adds a strict regression check for Mesa 25.0.7 with LLVM
19.1.7. Its digest comes from `verification/after.txt` in the Dec 12 repair
archive, stripping only CPU readback durations. The native numerical and
overlay functions run on a small host adapter with the same uniform names,
GL state and projection. This checks the 34 original measurements and 34
colours, large-q rejection, 12 overlay comparisons, two damaged cases and
odd-viewport tap centres. This replay checks identity with a previously
audited run. No Android window, lifecycle or hardware timing is exercised.

## What to compare

* `emitted.frag` is copied unchanged. The driver must return exactly the
  bytes supplied for each shader. `dynamic.frag` replaces the two Horner
  value loops with integer-index loops. `unrolled-*.frag` specializes them
  to one known active degree, using the leading coefficient directly.
  Replacements target the current emitter layout and refuse changed
  bindings. Keep these comparisons separate. Specialization assumes more
  information than the generic runtime loop has.
* `observations.tsv` compares RGBA32F readbacks against ascending binary64
  power sums and a direct Cartesian product of the rational factors.
  Angular differences wrap by a full turn. The log modulus stays unreduced.
  Both absolute error limits are 0.0001. At a true singularity check signed
  order before interpreting phase or log. A simultaneous F and G zero must
  return an unusable result. The two explicit cancellations at 3 have
  removable values −1/3 and −3. With no explicit divisor, q = t (z/3)²
  at t = 1 gives log modulus +1 at 3 and −1 at 3i, and one radian of
  phase at 3 exp(iπ/4). The sixth harmonic should alternate between
  +1 and −1 in log modulus on the 12-point ring.
* The 1,750 `live_*` rows use the app's exact coefficient generator at five
  times, on 25 points, in both modes at degrees 2, 3, 5, 6, 12, 24 and 32.
  Degree 5 is a comparison case. The UI cycles over the other six.
  The custom corpus adds 30 controls and 1,708 rows per program per
  comparison. Generated rows repeat for the two controls. There are 8,612
  readbacks altogether, including repeats. Inactive coefficients in the
  custom sweeps carry deliberately large values.
* Four `mode-*.rgba` files and their `narrow-` counterparts are temporary
  inspection readbacks at 720 by 1600 and 192 by 128, RGBA8 top row first.
  Mode 1 evolves q at time 4. Mode 2 evolves F/G at
  time 4.5. The suffix distinguishes running and paused. Each localized
  render must match the corresponding full render exactly, including the
  right-hand controls. The fixed pole pose has time zero.
* `summary.tsv` and `dynamic-summary.tsv` compare the two implementations
  separately against generated output on 28 frozen fields at 384 by 256
  with zero or 26 explicit factors. All RGBA8 pixels must match exactly.
  The timing loop measures a field-only draw through glFinish, with four
  llvmpipe threads, four warmup pairs and 20 measured pairs, alternating
  order. `pairs.tsv` and `dynamic-pairs.tsv` retain all timed observations.
  Ratios below one favour the control. Median paired ratios need not equal
  the ratio of the two medians. Software draw time cannot predict physical
  C67 frame delivery.
