# Analytic Continuation

Native Android explorer for a meromorphic complex function whose holomorphic freedom stays alive.

## Try the two motions

The left buttons select a zero or pole. Tap to place one, drag its marker
to move it, and pinch to zoom. The 24 outer poles stay at fixed world
positions in both new modes. They contribute even when outside the view.

* **Wave** starts with a rational function. Its zeros and poles stay put
  while a polynomial changes the log modulus and phase at every regular point.
* **÷** introduces an evolving quotient. Its extra zeros and poles move
  through the portrait. Only the explicit factors have draggable markers.
* Tap the active symbol again to change the degree. The label cycles through
  6, 12, 24, 32, 2 and 3. Changing modes or degrees leaves time untouched.
* Pause with the rightmost button. Drag horizontally on open space to scrub
  time in either direction, including while paused. A full width spans 12
  simulation seconds. Use the play button to continue.

Try pausing, zooming out and switching between wave and quotient.
Wave 2 gives a simple control. Drag right by one twelfth of the screen
width. The magnitude at 3 grows by a factor of e and at 3i it shrinks
by the same factor. Drag back to undo the change. In the other wave
settings, higher powers can be too small to see near the origin.

## Fixed-divisor motion

The wave mode displays

```text
f_t(z) = R(z) H_t(z)
```

`R` carries the visible meromorphic divisor. `H_t` moves through legitimate holomorphic states without introducing accidental zeros or poles. The current experimental family is

```text
H_t(z) = exp(q_t(z))
```

where the polynomial `q_t` vanishes at the origin. The two modes, their
limits and the exact coefficient laws are described in
[analytic motion](docs/analytic-motion.md).

The backend-independent mathematics is specified in [`docs/holomorphic-mathematical-contract.md`](docs/holomorphic-mathematical-contract.md). In particular, whole-plane perturbations in this repository must be entire; bounded-disc kernels with hidden exterior singularities are historical/local constructions rather than the live whole-plane semantics.

## Direction search

Randomness may choose local data and motion parameters, but it does not certify holomorphy. The mathematical contract defines canonical least-disturbing directions through normalized reproducing/Riesz representers once the admissible entire function space and the prescribed local value or derivative are fixed.

The optional `holo_reference_walk` launch extra preserves the earlier
five-term search, its three workers and its moving poles for comparison.
Ordinary launches generate coefficients directly from simulation time.

For the current `exp(q)` family,

```text
delta log|H(z)| = Re(delta q(z))
delta phase(H(z)) = Im(delta q(z))
```

so exact phase/log-modulus sensitivities are available without treating RGB or screen-space differences as mathematics.

## Wegert boundary

[Wegert](https://github.com/isomorphismes/wegert) owns reusable phase-portrait behavior and rendering preferences, including the canonical complex-value to Wegert-color mapping and ordinary zero/pole interaction pieces.

This repository consumes Wegert's exported coloring core and checks it byte-for-byte against Wegert in CI. Its own responsibility is the evolving holomorphic factor, mathematical evolution, GPU evaluation, and thin Android integration.

The inherited lasso/domain-warp engine has been removed from the live source. The remaining integration cleanup is to replace the app-local ordinary zero/pole interaction code with reusable Wegert components without changing the meromorphic playground itself; see issue #25 and [`docs/cleanup.md`](docs/cleanup.md).

## Lacunary boundary

[Lacunary](https://github.com/isomorphismes/lacunary) owns the experiments that change the domain/chart/continuation problem rather than simply changing the holomorphic factor on the ordinary meromorphic plane:

- lasso and deformed-domain constructions;
- overlapping convergence discs and reveal geometry;
- path-dependent germ transport;
- branches, sheets, monodromy, and broader Riemann-surface experiments.

Reusable historical mathematics from those experiments has been archived there. Git history here still records the old branches, but none of that machinery is part of the shipping explorer.

## Runtime

The Android project is under `android/`. It uses a C `NativeActivity`, EGL, and OpenGL ES 3. No Python runtime or desktop movie renderer owns the live interaction.

Current checks cover the holomorphic direction search, absence of migrated lasso/disc machinery, and the Wegert color boundary. Android emulator evidence and target-phone GPU evidence remain separate.
