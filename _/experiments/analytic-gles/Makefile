# Host-only diagnostic. ICK builds all C, the native linker resolves Mesa.
HERE := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))
APP := $(abspath $(HERE)/../../../android/app/src/main/cpp)
QUAL := $(abspath $(HERE)/../../shader)
OUT ?= $(abspath $(HERE)/../../build/analytic-gles)
EGL_LIBS ?= -lEGL -lGLESv2
ICK_FLAGS ?=
.PHONY: build run replay
build: $(OUT)/compare

# Reuse the actual native probes and scissoring logic on a surfaceless GL
# context. Capture only named whole C functions, omitting Android lifecycle.
$(OUT)/probes.inc: $(APP)/analytic_continuation_random.c $(HERE)/Makefile
	mkdir -p $(OUT)
	sed -n -e '/^static void run_large_q_probes(/,/^}/p' \
	  -e '/^static void run_numeric_probes(/,/^}/p' \
	  -e '/^static void draw_marker_region(/,/^}/p' \
	  -e '/^static void draw_checked_scene(/,/^}/p' $< > $@

$(OUT)/compare: $(OUT)/probes.inc $(wildcard $(HERE)/*.c $(HERE)/*.h $(APP)/holomorphic*.h) $(QUAL)/holo_overlay_qualification.h
	test -x "$(ICK)"
	$(ICK) $(ICK_FLAGS) -std=c11 -O2 -fPIE -Wall -Wextra -Werror -I$(APP) -I$(QUAL) -I$(OUT) -c $(HERE)/compare.c -o $(OUT)/compare.o
	$(CC) $(OUT)/compare.o $(EGL_LIBS) -lm -o $@

run: build
	test -s "$(FRAGMENT)"
	mkdir -p "$(OUT)/results"
	cp "$(FRAGMENT)" "$(OUT)/results/emitted.frag"
	cd "$(OUT)/results" && EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=4 "$(abspath $(OUT))/compare" emitted.frag > execution.log
	cat "$(OUT)/results/execution.log"
	cd "$(OUT)/results" && sha256sum *.frag *.tsv *.log > SHA256SUMS

# Exact Dec 12 comparison. This is specific to the reference Mesa version
# and its host math library. The raw observation gate is a separate check.
replay: run
	sed -E 's/ readback_cpu_ms=[^ ]+//g' "$(OUT)/results/legacy.log" > "$(OUT)/reference.log"
	cd "$(OUT)" && echo '8f2659608ced693d271b55dfed8170928fcb25e3369aab3b9958c6c8e1403b57  reference.log' | sha256sum -c -
