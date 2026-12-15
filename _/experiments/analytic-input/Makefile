# The app and the event adapter share one translation unit. ICK compiles all
# C against the real NDK declarations. Only retained, host-safe functions run.
HERE := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))
ROOT := $(abspath $(HERE)/../../..)
BUILD ?= $(ROOT)/_/build/analytic-input
AICI ?= $(ROOT)/_/ai-ci-ick
ICK ?= $(ROOT)/_/build/ick/x86_64/bin/x86_64-linux-gnu-gcc
BINDING ?= $(ROOT)/_/build/shader-binding
APP := $(ROOT)/android/app/src/main/cpp
LLVM := $(NDK)/toolchains/llvm/prebuilt/linux-x86_64
SYSROOT := $(LLVM)/sysroot
BUILTINS = $(shell "$(ICK)" -print-file-name=include)

.PHONY: check
check:
	test "$$("$(ICK)" -dumpmachine)" = x86_64-linux-gnu
	test -s "$(BINDING)/holomorphic_shader_binding.h"
	mkdir -p "$(BUILD)"
	"$(ICK)" -std=c11 -O2 -fPIE -fstack-protector-strong -ffunction-sections -fdata-sections \
		-march=x86-64-v2 -mno-avx -mno-movbe -Wall -Wextra \
		--sysroot="$(SYSROOT)" -nostdinc -isystem "$(BUILTINS)" \
		-isystem "$(SYSROOT)/usr/include" -isystem "$(SYSROOT)/usr/include/x86_64-linux-android" \
		-D__ANDROID__ -D__ANDROID_API__=26 -D__ANDROID_MIN_SDK_VERSION__=26 \
		-DBIONIC_IOCTL_NO_SIGNEDNESS_OVERLOAD -D_FORTIFY_SOURCE=2 \
		-I"$(AICI)/ick-android/fortify/include" -I"$(NDK)/sources/android/native_app_glue" \
		-I"$(APP)" -I"$(ROOT)/_/shader" -I"$(BINDING)" \
		-S "$(HERE)events.c" -o "$(BUILD)/events.s"
	"$(LLVM)/bin/x86_64-linux-android26-clang" -c "$(BUILD)/events.s" -o "$(BUILD)/events.o"
	$(CC) -Wl,--gc-sections "$(BUILD)/events.o" -lm -o "$(BUILD)/events"
	"$(BUILD)/events"
