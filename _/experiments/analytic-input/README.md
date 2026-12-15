# Replay Android input and simulation ticks

The harness includes the application C directly. It calls `initialize_state`,
`handle_input`, `advance_holomorphic_function`, and the focus arms of
`handle_command`. Synthetic motion accessors deliver one or two pointers in
screen pixels. A deterministic monotonic clock varies frame spacing, including
long gaps. Logging does nothing. The harness traps on an out-of-bounds pointer
read or a request to the old direction search.

The test selects every available degree by touch. For each mode it evaluates
the same coefficient array sent to the shader using an independent binary64
sum of powers. It checks the fixed origin and follows the change at
`z = 0.6 + 0.3i` for 100 steps of 16 ms each. It requires a positive phase
change and a log magnitude increase in wave mode or decrease in quotient
mode, each greater than 0.03 in absolute value. A constant gain would
change the origin too. An unchanged clock or field would fail at the
second point. Pinching to 0.12× must preserve the coefficient bytes.

For the quadratic, pause at zero and drag right by one twelfth of the
screen, back to the starting point and then the same distance left.
At times 1, 0 and −1 the expected log increments at 3 and 3i are t and
−t, and the phase increment at 1.5 + 1.5i is t/2.

The limit of 0.032 for successive complex log differences allows a rate of
two units per second at this point. Here `|z/3| < 0.224`. For the wave,
summing the coefficient frequency bounds against powers of that radius
gives a rate below 1.1. The quadratic has rate 0.05 at this point.
For the quotient, `|P| < 0.59` and the magnitude
of its time derivative stays below 0.30, so the logarithmic rate stays
below `2 × 0.30 / (1 − 0.59²)`. These are local checks of the named
coefficient families and sample point.

Run the `check` target of this directory's Makefile on an x86-64 Linux host
with x86-64-v2 support. Give `NDK` the absolute NDK r29 root. The other
inputs default to the project's build locations. Override them with absolute
paths when using a separate staging area.

| Input | Expected value |
| --- | --- |
| `ICK` | Android x86_64 ICK executable from fbe86e23d55cfec2000c08e61deea2a407fd7175 |
| `AICI` | ai-ci 66eba2c0e02276386ed9d736614348fd3416d48a, including the Fortify adapter |
| `BINDING` | Directory containing the checked build's `holomorphic_shader_binding.h` |
| `BUILD` | Directory for the host test's assembly, object and binary |

ICK consumes the original division glyphs and NDK declarations. The NDK
assembles the result. The host C driver links the object with section garbage
collection so the Android display and activity entry points stay out of the
executable. Only the simulation and input paths run on this host. The test
does not exercise APK installation, Android event dispatch, the shader,
the display scheduler or physical motion.
