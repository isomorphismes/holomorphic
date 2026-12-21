"""Run the pinned Holomorphic direction selector with two independent controls."""
import csv
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

PIN = "ddff5af67b4a3f1c288eaaef9ed434641dc3b80c"
BASE = "android/app/src/main/cpp/holomorphic_walk."
HERE = Path(__file__).resolve().parent

def read_pin(repo, ext):
    return subprocess.check_output(["git", "-C", repo, "show", PIN + ":" + BASE + ext]).decode("utf-8").replace("÷", "/")

def instrument(src):
    # The pinned best/retained case only adds observations.
    start = "static void search_direction("
    score = "float score = disturbance_score(coefficients, candidate);"
    assert src.count(start) == src.count(score) == 1
    assert src.count("candidate_index % 11 == 0") == 2
    src = src.replace(start, "static float batch[128][5][2];\nstatic int fresh_only;\n" + start)
    src = src.replace(score, "memcpy(batch[candidate_index], candidate, sizeof(candidate));\n        " + score)
    return src.replace("candidate_index % 11 == 0", "(fresh_only || candidate_index % 11 == 0)")

def main(repo):
    with TemporaryDirectory() as tmp:
        d = Path(tmp)
        (d/"holomorphic_walk.h").write_text(read_pin(repo, "h"))
        (d/"holomorphic_walk.c").write_text(instrument(read_pin(repo, "c")))
        exe = d/"measure"
        subprocess.run([os.environ.get("CC","cc"), "-O2", "-std=c11", "-ffp-contract=off", "-I", tmp,
                        str(HERE/"measure.c"), "-pthread", "-lm", "-o", str(exe)], check=True)
        results = subprocess.check_output([str(exe)], text=True)
        rows = list(csv.DictReader(results.splitlines(),delimiter="\t"))
        assert len(rows) == 4
        for r in rows:
            assert int(r["searches"]) == 3000
            assert float(r["r1.5"]) < float(r["r3"]) < float(r["r6"])
        sys.stdout.write(results)

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Pass a local isomorphismes/holomorphic Git checkout containing " + PIN)
    main(sys.argv[1])
