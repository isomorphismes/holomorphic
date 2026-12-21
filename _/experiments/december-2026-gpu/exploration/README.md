# What can Holomorphic actually explore?

11 December 2026 · Mathematical analysis and a controlled CPU replay

A function can be admissible, have a finite description, and still be practically unreachable because the search avoids it. These tests separate the questions. The checked C67 branch and the original disk prototype are different programs.

## The August proposal changed the question

[The design](https://github.com/isomorphismes/holomorphic/blob/aa28a06116e9da70564de0c3801d515fc8d1faef/docs/local-holomorphic-perturbations.md#L117-L147) starts with visible random changes. It then prescribes a change in phase at one point and minimizes the integral of the squared absolute value of the change in the complex logarithm on a disk. In that space the normalized reproducing kernel gives the minimum. Subtract that solution from a competitor. The difference vanishes at the anchor, hence is orthogonal to the kernel. Nothing in that argument selects the norm, makes it perceptual, or establishes that a sequence of such steps explores a space well.

The [prototype](https://github.com/isomorphismes/holomorphic/blob/52703c06d782cbfebb0b7f01d4ad0f949700233a/docs/local-holomorphic-perturbations.md#L110-L142) kept three active profiles. [The workers](https://github.com/isomorphismes/holomorphic/blob/52703c06d782cbfebb0b7f01d4ad0f949700233a/android/app/src/main/cpp/perturbation_workers.c#L93-L124) chose their disk from the camera. [The handwritten fragment](https://github.com/isomorphismes/holomorphic/blob/52703c06d782cbfebb0b7f01d4ad0f949700233a/android/app/src/main/assets/continuation.frag#L120-L149) multiplies each profile by a pure imaginary amplitude. At disk center the profiles are real. These changes can never change the modulus at the center for fixed base function and camera. Every noncentral profile has an exterior pole. Exponentiating it creates an essential singularity there, barring cancellation.

### A stronger test, entirely inside the disk

Give the three profiles arbitrary complex amplitudes and arbitrary centers on a common disk. In normalized coordinates the perturbation is
\(g(z)=\sum_{j=1}^3 b_j/(1-\bar a_j z)^2\).
If \(c_n\) is its nth Taylor coefficient, let \(m_n=c_n/(n+1)=\sum_j b_j\bar a_j^n\).
The matrix with entries \(m_{i+j+1}\) for \(0\le i,j\le3\) has rank at most three. Each center contributes an outer product. Its determinant must vanish.

For \(g(z)=z^4\) that matrix has 1/5 down the reverse diagonal and zero elsewhere. Its determinant is 1/625. Cauchy's coefficient formula makes these entries continuous under uniform convergence on any circle about zero inside the disk. No sequence of such three-profile snapshots can converge to this perturbation on that disk. This test concerns the underlying logarithmic change before color wrapping. Arbitrarily many kernel sections are a different matter.

## Two meanings of freedom

**Preserve the entire finite list of zeros and poles, with multiplicities, and forbid new ones.** For fixed nonzero rational R, all meromorphic functions on the plane sharing its divisor have the form \(R\exp(q)\), q entire. The quotient extends without zeros and has a logarithm obtained by integrating its logarithmic derivative. Removing q's constant term requires a separate complex gain to keep all such functions available. [The repository makes this distinction](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/docs/holomorphic-mathematical-contract.md#L18-L82).

The [checked shader](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/gpu/Example/HolomorphicLive.idr#L18-L36) stops at degree five in \(u=z/3\). Hold R fixed and test \(q=u^6\). On the 12th roots of unity in u, the residual log modulus alternates +1 and −1. For every polynomial of degree at most five the alternating sum of its real parts is zero by the geometric sum formula. The target's alternating sum is 12. At least one absolute error must be at least one natural log unit. This holds with perfect arithmetic and no coefficient bound. Set R to 1 for this isolated test.

**Allow new zeros.** For entire functions use uniform convergence on each compact set. The sequence \(e^z,ze^z,z^2e^z,\ldots\) is a Schauder basis. Expand \(e^{-z}f\) at zero, then multiply back. The expansion is unique and converges uniformly on each bounded closed disk. All nonzero finite sums are transcendental. A fixed nonzero complex scale in the exponential also works. This is a baseline, with no claim of optimal conditioning.

With finitely many locked values at distinct points, take an interpolating polynomial A and let V be the product of the corresponding linear factors. Then \((f-A)/V\) extends to an entire function. The same argument gives \(A+V e^z P(z)\) as dense finite approximants respecting every lock. This recovers the freedom in the [earlier interpolation design](https://github.com/isomorphismes/holomorphic/blob/d1372d686c9a71a4a913b70f4b0fa0a28178402f/docs/underdetermined-completion.md#L6-L44). An exactly known open patch on a connected domain leaves no such freedom by the identity theorem.

For meromorphic functions on the plane, approximate \(e^{-z}f\) on expanding disks whose boundaries avoid poles. Subtract the finitely many principal parts inside each disk, approximate the holomorphic remainder by a Taylor polynomial, then add the principal parts back. This gives rational \(R_n\) with \(e^z R_n\) approximating f locally uniformly away from poles. On a disk of radius r the Taylor error need only be below the desired absolute tolerance times \(e^{-r}\). At included poles the principal parts of f are preserved. This argument allows the rational factor and its complexity to change.

The product case fits existing phase and log arithmetic. For \(z=x+iy\), add x to log modulus and y to phase. The sum with A needs complex addition. Large disks can demand high degrees and severe cancellation. Mathematical density does not imply a useful fixed phone budget. To test exploration separately, draw finite degrees with positive probability at every degree and give each coefficient an independent distribution with full support in the complex plane. This puts positive probability in every compact-open neighborhood of each entire target in the unrestricted construction. It gives no useful bound on waiting time. Interpolate coefficient vectors after padding with zeros for continuous motion. Enforce exact divisor or interpolation constraints in the representation itself.

## Which part of the controller favors similar moves?

The [CPU code](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/holomorphic_walk.c#L190-L265) selects the smallest value-and-derivative disturbance over 19 points. With the coefficient state held at zero, the budget penalty is inactive. All 19 sample radii in the normalized variable are below one. Higher powers tend to be cheap there and grow fast outside. Every eleventh candidate is fresh. The others mix the previous heading with fresh noise in the proportions 82% and 18% before normalization.

I repeated 1,000 searches per worker for each setting, taking all three worker streams independently. Each search has 128 candidates. I changed two decisions independently, keeping the initial states and source of fresh noise fixed. With retained headings, later candidate sets diverge between selection rules because each worker remembers its own choice. With fresh proposals the two rules see identical sets.

| Proposals | Selection | Radius 1.5 | Radius 3 | Radius 6 | Successive cosine |
|---|---|---:|---:|---:|---:|
| Retain heading, as coded | Minimum score | 0.07373 | 0.47090 | 9.86153 | 0.98287 |
| Retain heading | Uniform draw | 0.12223 | 0.48303 | 7.65383 | 0.88187 |
| All fresh | Minimum score | 0.08985 | 0.46824 | 8.80349 | −0.00621 |
| All fresh | Uniform draw | 0.11898 | 0.47500 | 7.68611 | 0.00645 |

The radii use the shader's world coordinates. Each number averages the per-direction root mean square of the complex log change over the circle. For coefficients \(d_k\) this is \(\sqrt{\sum_{k=1}^5 |d_k|^2 (r/3)^{2k}}\) by orthogonality. The cosine is the ordinary signed cosine in ten real coefficient coordinates between consecutive choices of the same worker. It uses 2,997 successive pairs per setting.

With fresh proposals, minimization alone shrinks central changes and increases outer changes. Reusing the heading produces most of the directional persistence. The replay excludes thread timing, selection across workers, evolving state, [velocity smoothing and rejected steps](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L1333-L1386), the rational factor, coloring and the GPU. The three streams are deterministic and autocorrelated. These are descriptive results.

### Reproduction

Run **python3 replay.py /path/to/holomorphic** with a local Git checkout containing the pinned commit, Python 3, a C11 compiler and POSIX threads. The script reads both source blobs directly from Git, translates the project's division glyph into C division in a temporary copy, records candidate batches and adds a switch for fresh proposals, then compiles and runs the experiment. It leaves the checkout untouched. Compare stdout with results.tsv. The reference used Debian cc 14.2.0 with floating point contraction disabled. Near ties can differ across platforms.

## What the translator should receive

[The application](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/gpu/Example/HolomorphicLive.idr#L78-L113) already calls an angle routine and two logarithms per factor. The [lowerer](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Lower.idr#L281-L320) receives scalar primitives and tuples. A sum of angles may differ from a product's principal angle by several full turns. A naive product can overflow where the sum of logarithms is finite.

Keep the factored meromorphic expression intact until code generation. Declare whether phase is needed modulo a full turn or as an accumulated value, whether log modulus is raw, the signed order at singularities, and error limits. Compare alternative evaluators on the same frozen inputs. First compare high-precision values with an evaluation of the source algorithm at target precision. Next compare that with the emitted shader, then run identical shader bytes on different drivers. Compare the mathematical values before the palette. Keep time and camera tests separate. A compiler can faithfully lower an unstable formula, and the same color can result from different mathematical values.
