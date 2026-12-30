"""Check the completed framebuffer runner on a compiled reversed-phase control."""
import cmath
import os
from pathlib import Path
import re
import subprocess


ROOT = Path(__file__).resolve().parents[2]
BACKEND = ROOT / "_/shader/backend"
OUTPUT = ROOT / "_/shader/fock-output"


def reverse_phase(source):
    module = "module Example.FockValueProbe"
    term = "(modulus * sinF (y value))"
    if source.count(module) != 1 or source.count(term) != 1:
        raise ValueError("unexpected Fock source shape")
    return source.replace(module, "module Example.FockReversedPhase").replace(
        term, "(-(modulus * sinF (y value)))")


def corner_red_bytes():
    # Lower left sample in the 9x9 pbuffer, case zero. Conjugate the
    # normalized direction, leaving the complex amplitude unchanged.
    z = complex(-8, -8) / 9
    a = complex(2, 4) / 9
    amplitude = complex(0.45, -0.15)
    value = (cmath.exp(z * a.conjugate()) - 1) / (cmath.exp(abs(a)**2) - 1)
    return tuple(round(255 * (0.5 + 0.25 * (amplitude * q).real))
                 for q in (value, value.conjugate()))


def verify_control(status, diagnostic):
    correct, reversed_phase = corner_red_bytes()
    if abs(correct - reversed_phase) <= 4:
        raise ValueError("overlapping byte tolerances")
    match = re.fullmatch(
        r"case=0 pixel=\(0,0\) channel=0 actual=([0-9]+) expected=([0-9]+)"
        r" difference=([0-9]+)\nFock framebuffer: binary64/GLES framebuffer parity failed\n",
        diagnostic)
    if status != 1 or match is None:
        raise ValueError(f"expected a completed phase mismatch, got {status}: {diagnostic}")
    actual, expected, difference = map(int, match.groups())
    if (expected != correct or abs(actual - reversed_phase) > 2 or
            difference != abs(expected - actual)):
        raise ValueError(f"mismatch is inconsistent with reversed phase: {diagnostic}")


def main():
    source = (ROOT / "gpu/Example/FockValueProbe.idr").read_text()
    mutant = BACKEND / "src/Example/FockReversedPhase.idr"
    with mutant.open("x") as output:
        output.write(reverse_phase(source))
    subprocess.run([BACKEND / "build/exec/idris2-glsles", "--cg", "glsles",
                    "--source-dir", BACKEND / "src", "--output-dir", OUTPUT,
                    mutant, "-o", "fock-reversed"], check=True)
    fragment = OUTPUT / "fock-reversed.frag"
    if fragment.read_bytes() == (OUTPUT / "fock-value.frag").read_bytes():
        raise ValueError("generated fragment did not change")
    result = subprocess.run([OUTPUT / "fock-framebuffer", fragment],
                            env=dict(os.environ, EGL_PLATFORM="surfaceless"),
                            text=True, capture_output=True)
    (OUTPUT / "reversed-phase.txt").write_text(
        f"exit={result.returncode}\n" + result.stdout + result.stderr)
    verify_control(result.returncode, result.stderr)
    print("Reversed phase compiled and drew. Its corner sample failed as expected.")


if __name__ == "__main__":
    main()
