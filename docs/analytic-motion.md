# Analytic motion

The checked fragment consumes an explicit reduced divisor and a table of up
to 33 complex coefficient pairs. The host sends descending powers including
the constant. The count is the active length. The static limit of 32 for
degree is a test budget. The algorithm accepts shorter series without
rebuilding a shader. Only a finite, deterministic family is explored here.

The world coordinate is `u = z/3`. Changing the view leaves all coefficients
and world positions unchanged. At launch the explicit part R has one zero at
−0.34, a pole at 0.34 and 24 distant poles at their time-zero positions.
Exact opposite explicit factors cancel with multiplicity before upload.

## Wave

The displayed function is R exp(q). Degree 2 isolates one coefficient.

    q(z,t) = t u²

Increasing time by one second adds one to log modulus at 3, subtracts
one at 3i, and adds one radian of phase at 3 exp(i π/4). The quadratic
grows linearly in time. Long runs and distant views can give bands too
fine to resolve. Scrubbing back reverses the deformation.

For degree d of at least 3, the coefficients vary independently in time.

    q(z,t) = sum over n = 1,...,d of c(n,t) u^n
    c(n,t) = 3.25 (1.08)^n / n! *
             (sin((0.29 + 0.11 n)t) + i sin((0.63 + 0.027 n²)t)).

The constant term vanishes. At t = 0 the field is exactly R. Every state
preserves the divisor because the exponential has no zeros. The real part
of q adds to log modulus, its imaginary part to phase. Evaluating the outer
exponential is unnecessary. The amplitude and time scales are experimental.
For example, at u of magnitude 1 the twelfth mode already has a coefficient
bounded by 3.25 sqrt(2) 1.08^12 / 12!. Zoom out to compare higher degrees.

## Quotient

The second mode displays R F/G. Both polynomials evolve with the same clock.

    F = 1 + P                     G = 1 − P
    P = (a u)^d + b u
    a = (2.42 + 0.53 sin(0.37 t)) exp(i (0.30 sin(0.31 t) + 0.08 sin(0.77 t)))
    b = 0.68 exp(i 0.43 t)

The two sets of roots are disjoint. A critical point of P has
|u| < 1 because |a| > 1 and |b| < 1. There P = (1 − 1/d) b u has
modulus less than one. Thus ±1 are regular values. Each polynomial has
exactly d simple roots before cancellation with R. Each state is rational.
This tests the paired evaluator on polynomials, a subclass of entire functions.

Both series are multiplied by the same exact power of two, 2^−48. Their
phase and log differences are unchanged. The fragment evaluates the pair
by Horner recurrence, subtracts their measures and adds the result to R.
An exact simple root meeting an opposite explicit factor leaves the
world-coordinate derivative of the vanishing polynomial. The diagnostic
marks a simultaneous zero of both polynomials unusable. Arbitrary multiple
roots of uploaded polynomials are outside this experiment.

## Limits and checks

The native input path limits the farthest corner to |z/3| ≤ 12 in these
modes so the same camera works across all degrees. This leaves room for
all 24 outer poles on a C67. At wide views phase reduction can still lose
accuracy or alias. A raw number and a displayed colour have different
accuracy requirements. The near-singularity tests do not certify every
floating point input.

Time advances by at most 50 ms per update. A slow frame therefore slows the
motion. A requested time scrub or mode change can make a larger change.
The controller test replays gestures and time under synthetic Android
events. The separate GLES experiment checks field samples and rendered
pixels. Neither measures sustained presentation on a phone.

* [Input and motion tests](../_/experiments/analytic-input/README.md)
* [Generated and handwritten GLES comparison](../_/experiments/analytic-gles/README.md)
