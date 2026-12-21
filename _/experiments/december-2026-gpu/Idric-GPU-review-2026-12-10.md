# What went wrong with Holomorphic and Idriç GPU

10 December 2026 · Review and independent GLES experiments

**Bergman explains the original domain problem. It cannot explain the November C67 stutter.** The November shader evaluates a degree-five polynomial and a rational function with 24 moving poles plus user factors. The clearest performance lead is how often it converts those factors to angles and logarithms. The clearest correctness failures occur where a small numerical difference decides a discrete result.

## The same bug survived translation

On [August 22](https://github.com/isomorphismes/holomorphic/blob/52703c06d782cbfebb0b7f01d4ad0f949700233a/android/app/src/main/assets/continuation.frag#L120-L150), a handwritten fragment applied up to three normalized Bergman directions. It added their real and imaginary contributions directly to log modulus and phase. It already avoided a complex exponential per pixel. At a nonzero anchor a, the [normalized direction](https://github.com/isomorphismes/holomorphic/blob/fcba8faa96f09efcd3db1f23039cee7feb00777e/docs/holomorphic-mathematical-contract.md#L173-L198) has a pole at 1/conj(a). Exponentiating a nonzero multiple creates an essential singularity. The [workers](https://github.com/isomorphismes/holomorphic/blob/52703c06d782cbfebb0b7f01d4ad0f949700233a/android/app/src/main/cpp/perturbation_workers.c#L95-L124) tied the disc to the camera and [discarded stale descriptors](https://github.com/isomorphismes/holomorphic/blob/52703c06d782cbfebb0b7f01d4ad0f949700233a/android/app/src/main/cpp/perturbation_workers.c#L163-L176). A larger view could therefore select another function.

A later implementation removed Bergman but repeated the camera mistake. [Holomorphic main](https://github.com/isomorphismes/holomorphic/blob/fcba8faa96f09efcd3db1f23039cee7feb00777e/android/app/src/main/assets/continuation.frag.in#L69-L86) still scales the 24 pole positions by the visible radius. Freeze time, use no manual factors and evaluate at zero. The polynomial vanishes there. Doubling zoom halves all 24 denominator distances, so **|f(0)| rises by 2²⁴ = 16,777,216**. [Wegert lightness](https://github.com/isomorphismes/holomorphic/blob/fcba8faa96f09efcd3db1f23039cee7feb00777e/android/app/src/main/assets/wegert_color.glsl#L53-L63) retains only the fractional part of the base-ten logarithm, hiding nearly all of this change.

I drew each archived fragment at 351 × 701, time 0.375, with zero polynomial coefficients and no manual factors. The center pixel samples the same world point. I supplied the C67 positions using the fixed-world orbit equations, rounded to binary32. The first shader exactly matches the current main template after inserting its shared palette.

| Archived fragment | Center RGB at 1× | Center RGB at 2× |
|---|---|---|
| [September handwritten](september/handwritten.frag) | 135, 168, 213 | 137, 171, 215 |
| [September structured F32](september/structured-f32.frag) | 135, 168, 213 | 137, 171, 215 |
| [October C67](shader-replay/inputs/after.frag) | 209, 164, 128 | 209, 164, 128 |
| [November C67](wide-view/generated/november-apk.frag) | 209, 164, 128 | 209, 164, 128 |

The C67 shaders also held the center fixed at 0.5× and 4×, and an off-center world point at 1×, 2× and 4×. This test exercises the camera. The app’s [numerical probe modes](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/gpu/Example/HolomorphicLive.idr#L289-L300) substitute a supplied point, so their zoom twins alone cannot verify the camera transform. The [October integration](https://github.com/isomorphismes/holomorphic/commit/f0b184c9999f8baa10f4cc565a0d549172544773) landed on a branch after its earlier merge to main. The [C67 host](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/holomorphic_divisor.h#L23-L94) fixes pole positions in world coordinates and cancels exact opposite multiplicities before the shader takes any logarithms. Both changes should survive integration.

## Three failures in the archived C67 shaders

I extracted both generated fragments, checked their SHA-256 against the embedded provenance, then linked them separately with the app vertex shader on Mesa 25.0.7 llvmpipe, OpenGL ES 3.2. I supplied the documented inputs directly. I did not execute the Android host or rebuild the compiler. I reproduced the [34 ordinary inputs](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L743-L858), evaluated a separate binary64 reference from the factors and polynomial, and used the [palette reference](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/tests/test_wegert_color_parity.py#L30-L80) for RGB. Both shaders matched all 34 expected RGBA8 values exactly, including four singularities. The maximum regular phase and raw log errors were 1.35×10⁻⁵ and 3.94×10⁻⁵ respectively.

1. **A lost term reported as usable.** At z = 1000 + 1000i, q = z, the zero at 0 and pole at 0.04 contribute about −0.000020 radians and +0.000020 log units. The empty case and displaced pair both read back (1000, 1000). The pair’s [required marker](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L644-L665) is 0. Both shaders returned 1. Comparing the binary32 bit patterns in the two loss checks restored 0 while preserving 1 for the empty case. This isolates a sensitivity to how the comparison is expressed. It does not identify a specific optimizer pass.
2. **Phase error before coloring.** The pair’s measured phase increment was −0.0000265837. The absolute error, 6.58×10⁻⁶, exceeds the [2×10⁻⁶ budget](https://github.com/isomorphisms/ai-ci/blob/336214f6ac0e9f4acfb332fa8d60130ca8f5b885/examples/autogenerated/holomorphic-phase-log/HolomorphicAcceptance.pi#L988-L1000). The baseline and pair still produced identical RGB (197, 163, 114). The [earlier emulator run](https://github.com/isomorphisms/ai-ci/blob/cbb6fe3c974576763c8094b8f1bac031e324be12/examples/autogenerated/holomorphic-phase-log/evidence/39325931818-qualification.md) passed this check. The software implementations disagree on the October fragment. Measuring the angle relative to the diagonal and restoring the quadrant reduced the increment error to 3.28×10⁻⁸ on Mesa.
3. **A wrong color band.** Set z = 3, use no factors, and set only the real first coefficient to k·2⁻²⁵ for integer k from −20 through 20. At k = −4 through −1, [period reduction](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/gpu/Example/HolomorphicLive.idr#L151-L160) rounded the tiny negative log up to one full period. The [palette](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Shader/PhasePortrait.idr#L81-L90) then wrapped it to band zero. All four yielded (212, 141, 155) instead of (223, 152, 165). Reducing the log around zero corrected all 41 samples. This bounded change exposes a separate decision about how to compare equivalent pre-color residues. The raw field must stay unreduced.

These are controlled numerical cases. None establishes the frequency of visible errors in ordinary use or the cause of missed frames.

## A cheaper calculation to test on PowerVR

The [live source](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/gpu/Example/HolomorphicLive.idr#L78-L113) computes a direction, an angle and two logarithms for each regular factor. At the initial 26 distinct factors the generic path contains 26 two-argument arctangents and 52 logarithms per pixel. Marker localization skips the marker loops over most of the frame. The entire field is still evaluated there.

I tested multiplying scaled complex factors separately for numerator and denominator, retaining the power-of-two scale in an integer. At the end the angle comes from the numerator times the conjugate denominator. The log comes from the ratio of squared norms plus the retained scale. This uses at most **one arctangent and one logarithm** for the divisor. Phase agrees modulo 2π. The test preserves integer multiplicities and singular order. It relies on the host’s 88-factor bound, finite differences and normal nonzero largest components. The normalized magnitudes lie between 1/√2 and √2 in exact arithmetic, limiting product growth.

| November experiment | Ordinary RGBA matches | Pair rejection marker | Phase increment error | Color-band matches |
|---|---:|---:|---:|---:|
| Unmodified | 34/34 | 1, wrong | 6.58×10⁻⁶ | 37/41 |
| Center log only | 34/34 | 1, wrong | 6.58×10⁻⁶ | 41/41 |
| Bit comparison only | 34/34 | 0 | 6.58×10⁻⁶ | 37/41 |
| Scaled products only | 34/34 | 1, wrong | 2.68×10⁻⁸ | 37/41 |
| All three | 34/34 | 0 | 2.68×10⁻⁸ | 41/41 |

The combined version reduced maximum ordinary phase and raw log errors to 3.15×10⁻⁶ and 3.45×10⁻⁶. In 160 additional regular samples with 24 to 88 factors, both versions matched reference RGB. For sample j from 0 to 159 I used orbit time j/7 and cycled the number of manual zeros and poles together through 1, 8, 32, 0. Using the Python random generator seeded with 20261210, I drew independent uniform coordinates, rounded to binary32, in this order. The point had half-width 2.4 and half-height 4.8, zeros then poles used 2 and 4, and the five complex coefficients used 0.5 in both directions. A second test put the pole at i times the zero, sampled at the origin and used equal multiplicity 1, 2, 8 or 32 at radii 2ᵏ, k ∈ {−99, −60, −30, 0, 30, 60, 99}, with angles 0, 0.1, 0.25, 0.375 and 0.4999 turns. I rounded each coordinate to binary32. The exact ratio is (−i) raised to the multiplicity. The original exceeded one channel level in 14 of 140 cases. The combined version did so in zero. Exact identities matter here because a tiny negative angle can cross the hue boundary even in a binary64 reference.

### Matched draw timings

I used the [frozen coefficients and time](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L1614-L1620), one user zero and pole, 24 remote poles, zoom 1, 360 × 720 RGBA8 and field-only mode 4. Each run used 14 alternating batches of six draws per variant after warm-up. Values are median wall milliseconds per draw, including completion synchronization per batch. These software numbers exclude app scheduling, workers, markers and display presentation.

| Run | November | Combined | Reduction |
|---|---:|---:|---:|
| 1 | 4.92 | 3.33 | 32% |
| 2 | 6.20 | 4.23 | 32% |
| 3 | 6.01 | 4.38 | 27% |

Of 259,200 pixels, 259,118 matched exactly and 81 differed by one channel level. At (206, 470) from the lower left, the original gave (215, 143, 172) and the experiment gave (226, 154, 183). The ratio log₁₀|f| was about −19.00000142. The binary64 check at the pixel center and again at the shader’s sampled coordinate agreed with the experimental RGB. The images were not byte-identical.

## What belongs in Idriç GPU

Both C67 packages name [backend 8ecb501](https://github.com/fuego-ironworks/idris-shader-backend/tree/8ecb501375110cb326e7fecb109f794185382112). Its GLSL emitter and lowering files match [main 93308d2](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/README.md#L1-L39). The code generator entry point has changed. I did not regenerate the APK shader from main.

- [Structured branches and loops](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Emit.idr#L268-L347) are real. The November fragment has a runtime divisor count and three bounded marker loops. Its generated lines 68–88, 156–177 and 178–199 compute the same normalized direction three times. The emitter caches simple expressions, with a separate scope for each branch. A driver may remove duplicates. Verify generated code and timings before attributing a slowdown to this repetition.
- The backend’s [continuation example](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/docs/holomorphic-explorer-follower.md) draws a reveal overlay. Its [checker](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/tools/analytic_continuation_checks.pi#L90-L142) requires exactly two loops and counts angle and log calls. A mathematically better evaluation can fail that shape test. Keep array safety and active bounds. Use actual field readbacks to test the arithmetic.
- The [Android acceptance script](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/tools/accept_powervr_android.sh#L163-L174) still expects the old names for probes 3 and 4. I replayed its [host fixture](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/tools/test_accept_powervr_android.sh#L42-L54) with the [current runner names](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/tools/powervr_primitives.c#L286-L310). It counted four successes. Substituting two extra copies of probe 1 passed. Require each identity exactly once and derive the fixture from actual output. This is a test defect independent of the app.
- I removed the second equation in a temporary copy of the [Cauchy–Riemann helper](https://github.com/fuego-ironworks/idris-shader-backend/blob/f3ed48fce28bbee0c0eb9d588e061502f4f323ff/targets/powervr-ge8322/examples/cauchy_riemann_local_check.glsl#L52-L90). All five December inputs still passed on Mesa. The extra input i·conj(z) exposed the error, with residual squared 4 in the original and 0 in the altered version. Its partner iz is the positive control. These checks cannot decide if a function has an exterior singularity.
- The [Fock experiment](https://github.com/isomorphismes/holomorphic/blob/71a0a4784e0320091cb492c25dcbfeee14f7c3b2/gpu/Example/FockValueProbe.idr#L23-L40) uses [scalar exp on a separate branch](https://github.com/fuego-ironworks/idris-shader-backend/commit/2a9365096dc296824637a56cbf99a1cb3566f184). I ran the nine [host tests](https://github.com/isomorphismes/holomorphic/blob/fcba8faa96f09efcd3db1f23039cee7feb00777e/tests/test_entire_representer.py) successfully, then reproduced a missing case. With scale 1 and z = a = 10⁻⁸, the [projected value reference](https://github.com/isomorphismes/holomorphic/blob/fcba8faa96f09efcd3db1f23039cee7feb00777e/reference/entire_representer.py#L40-L67) returns zero instead of one. Its numerator subtracts one after rounding the exponential. For x + iy, a stable numerator near zero has real part expm1(x) cos(y) − 2 sin²(y/2) and imaginary part exp(x) sin(y).

The same distinction between the program intended and the program executed matters elsewhere. [Wegert’s Android assembler](https://github.com/isomorphismes/wegert/blob/ab10a9e163b4be1250cc369d98901c9cc48a6501/_/build/android-direct/assemble-shader.sh#L8-L18) splices GLSL. [Indra’s Pearls on main](https://github.com/isomorphismes/indras-pearls/blob/52381303eec3635d9b8bf2f064786fbe4ddb5fd9/android/app/src/main/cpp/native_app_glue_stub.c#L118-L151) uploads a CPU raster. Its [rectangular indexing defect](https://github.com/isomorphismes/indras-pearls/commit/733e76624887936e916a79fc6047ebe18ffcbd81) has a different cause.

## What I would do next

First, keep the C67 branch’s fixed-world poles, exact reduction and visible outer markers. Put the three counterexamples into the [existing comparison protocol](https://github.com/isomorphisms/ai-ci/blob/336214f6ac0e9f4acfb332fa8d60130ca8f5b885/examples/autogenerated/holomorphic-phase-log/HolomorphicAcceptance.pi#L950-L1000). Require the same generated fragment to pass on Mesa and SwiftShader before comparing on the phone. Treat bit comparisons as an explicit representation operation with signed-zero and finite-input rules. Do not change ordinary floating equality globally.

Second, express the scaled product as an explicit checked mathematical operation and retain the old measure for comparison. The present backend lacks the bit reinterpretations in this experiment and [rejects nested bounded loops](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Lower.idr#L352-L366). A typed reduction must preserve multiplicity, singularity handling and bounds. For continuous unwrapped angle histories the principal angle alone would lose winding information.

Third, measure the actual idle skip under [the existing C67 task](https://github.com/isomorphisms/flexible-pipes/issues/236). Pair frozen scenes using the same APK build settings, then capture the moving field with no touch. Compare the [1,800-frame CPU intervals](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/_/shader/performance-capture.md) and separate disjoint-checked GPU queries. The [50 ms simulation cap](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L1314-L1331) slows model time during long gaps. It does not explain why gaps occur.

Motion amplitude needs its own check. All [19 CPU samples](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/holomorphic_walk.c#L40-L61) lie within radius 0.900 in the normalized coordinate. At zero coefficients the [score](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/holomorphic_walk.c#L190-L217) prefers u⁵ (0.16464) over u (0.41424). At the visible point z = 4.5i in a 2:1 portrait view at 0.5×, [u = z/3](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/gpu/Example/HolomorphicLive.idr#L18-L36). Equal 0.01 steps changed the measured phase by 0.07594 versus 0.01500 radians. This is a 5.06× reversal. A fixed world-space norm and a prescribed local change would give “least disturbance” a precise meaning while keeping the camera out of the function.

## Reproduction details

The [companion TSV](shader-readbacks.tsv) has six variants and 79 rows each. Mode 1 records raw phase, natural log modulus, signed order and usability. Mode 3 records the pre-color values. Mode 2 supplies RGBA8 before overlays. The large-value rows repeat the same color observation beside each float observation. A dash marks an inapplicable comparison. The band cases use the integer k above. These are independent shader replays with host-supplied inputs. I did not run the full Android acceptance or performance workflow.

| File or experiment | SHA-256 |
|---|---|
| November APK | `865ea55d2d235f0678622c4125619ebabb1be9d45d76a368721a14797178e10a` |
| October fragment | `1e35d1ae21f01e0f499152511f9fac4bc0f38d854ebd2a7927a4f1e4ffce8f17` |
| November fragment | `cbe3d0ff863f9a378addc998adfc3b60d25e921e296a70fd9554c6d174f80b81` |
| Combined experiment | `f6e36c44232426b12d2020090b955c03d766678ba11c49e8c193b70d317d69e1` |

The following changes reproduce the temporary GLSL experiment. They are tied to the November generated names. No repository, APK or installed app was changed.

- `center` replaces `floor(_idris_t490)` with `floor(_idris_t490 + 0.5)`.
- `bit` compares `floatBitsToUint` of both operands of each equality on lines 713 and 724, preserving the surrounding guards.
- `group` replaces lines 54–215 of the November fragment with the block below, including a leading blank line. `combined` applies all three.

```glsl

  vec2 numerator=vec2(1.,0.), denominator=vec2(1.,0.);
  int netExponent=0;
  for(int idx=0;idx<96 && float(idx)<_idris_t30;idx++) {
    vec3 factor=u_divisor_factors[idx];
    vec2 diff=_idris_t29-factor.xy;
    float largest=max(abs(diff.x),abs(diff.y));
    if(largest==0.) {_idris_t32.z+=factor.z;continue;}
    uint field = floatBitsToUint(largest) & 0x7f800000u;
    int k = int(field >> 23u)-127;
    vec2 v = diff / uintBitsToFloat(field);
    if(dot(v,v)>=2.) {v*=0.5;k+=1;}
    netExponent += int(factor.z)*k;
    vec2 prev=factor.z>0. ? numerator:denominator;
    vec2 prod=vec2(prev.x*v.x-prev.y*v.y,prev.x*v.y+prev.y*v.x);
    if(abs(factor.z)>1.) {
      for(int j=1;j<88 && j<int(abs(factor.z));j++)
        prod=vec2(prod.x*v.x-prod.y*v.y,prod.x*v.y+prod.y*v.x);
    }
    if(factor.z>0.)numerator=prod;else denominator=prod;
  }
  float re=dot(numerator,denominator);
  float im=numerator.y*denominator.x-numerator.x*denominator.y;
  _idris_t32.x=im==0.? (re<0.?3.141592653589793:0.): (re==0.?sign(im)*1.5707963267948966:atan(im,re));
  _idris_t32.y=0.5*log(dot(numerator,numerator)/dot(denominator,denominator))+float(netExponent)*0.6931471805599453;
```

The block assumes normal finite scales. It needs explicit treatment of subnormal inputs, overflow in differences, compiler precision and device behavior before use in an app. It was compiled and measured as a disposable GLSL experiment. The Idriç backend has yet to emit it.
