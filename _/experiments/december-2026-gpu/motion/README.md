# Holomorphic · C67 motion experiment

The separate ARM64 development APK opens in Wave at degree 6. The 24 outer
poles now keep their initial positions. Pause with the rightmost button,
pinch to see more of the plane, then drag horizontally on empty space.
The clock moves by twelve seconds per screen width. Switching between the
wave symbol and ÷ preserves the clock, the camera and your explicit factors.
Tap the selected symbol to cycle through 6, 12, 24, 32, 2 and 3.

## Two things to try

* From the starting setting, tap the wave four times for degree 2.
  The multiplier is exp(t(z/3)²). Dragging right by one twelfth of the
  screen width increases log magnitude by one at 3 and decreases it
  by one at 3i. Every zero and pole stays in place.
* Switch to ÷ at the same time. The new multiplier is (1 + P)/(1 − P).
  Its zeros occur where P = −1 and its poles where P = 1. The polynomial
  has degree d, and both sets have d simple points before cancellation
  with explicit factors. Their positions evolve with time. Only the
  explicit factors can be dragged.

See [the coefficient laws and numerical limits](https://github.com/isomorphismes/holomorphic/blob/8ba69ab5a37e974d800bcb1243b484f4e476d530/docs/analytic-motion.md).
The upper degree of 32 is an experimental limit. Wide views and long runs
of the quadratic can produce finer bands than the display resolves.

## What was measured

The exact [generated fragment](gles/emitted.frag) packaged in the APK ran
on Mesa 25.0.7 llvmpipe. All 8,612 numerical readbacks passed, including
repeated controls. The first three rows in [the measurements](gles/observations.tsv)
isolate the quadratic. At t = 1, the two axial log magnitudes were exactly
+1 and −1. At 3 exp(iπ/4), phase was 0.99999994 radians.

Both hand-written variants matched the generated output in all 2,752,512
pixels per comparison. Each comparison covered 28 fields at 384 × 256.
For each field, draw order alternated over 20 timed pairs. Here are median
paired draw time ratios with all 26 explicit factors active. A ratio of
0.72 means a draw took 72% of the time for the generated version.

| Degree 32 | Generated | Hand-written loop | Hand-unrolled |
| --- | ---: | ---: | ---: |
| Wave | 1.000 | 0.994 | 0.873 |
| Quotient | 1.000 | 0.979 | 0.717 |

The hand-written loop retained the active degree as a runtime input.
The unrolled variant specialized it in advance. The latter is worth
testing on a phone if high degrees prove slow. The APK uses the existing
compiler and one generated fragment for every degree.

* [GLES test design](https://github.com/isomorphismes/holomorphic/blob/8ba69ab5a37e974d800bcb1243b484f4e476d530/_/experiments/analytic-gles/README.md),
  [loop results](gles/dynamic-summary.tsv), [unrolled results](gles/summary.tsv)
  and [overlay and accuracy results](gles/execution.log).
* [All 48 input checks](checks/controller.tsv) passed under synthetic
  Android events. [Five deliberate faults](checks/input-negative-controls.tsv)
  were detected. The host tests also cover the divisor and the optional
  original walk. These checks exercise no physical display.
* [Two clean builds](package/rebuild.sha256) on the same host produced
  byte-identical signed APKs. [Package identity](package/producer-identity.tsv)
  and [build details](package/README.md) include the compiler, certificate
  and reused December 12 Android resources. The two negative binding logs
  record expected rejections. Installation, launch, and sustained C67 frame
  times remain untested.

## Source

The [seven commits](commits.txt) include the four December 12 fixes and
three motion commits. The original experimental tip was `ff50144b68a7f20a58b620433958d3bbadecad7a`. Its complete tree is on GitHub at [8ba69ab](https://github.com/isomorphismes/holomorphic/tree/8ba69ab5a37e974d800bcb1243b484f4e476d530). The [revision table](../source-trees.tsv) pairs all seven original revisions with their published equivalents.

The checked GLSL ES backend revision was
`8ecb501375110cb326e7fecb109f794185382112` with Idriç revision
`2bce7677f513d711875e978bd6f5ad28b9e54d58`. Intermediate output is in
`generated`. The APK SHA-256 is
`62afcafc97295c3d94cd0785ce4be8a7292a0b7d6654ca855393017753fe9d01`.
