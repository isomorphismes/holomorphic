#ifndef HOLOMORPHIC_VIEW_H
#define HOLOMORPHIC_VIEW_H

#include <float.h>
#include <math.h>
#include <stdbool.h>
#include "holomorphic_walk.h"

/* This is the display transform in HolomorphicLive. The camera has no
 * access to time, coefficients or factor positions. */
static inline float holomorphic_pixel_radius(int width, int height, float zoom) {
    return 0.42f * (float)(width < height ? width : height) * zoom;
}

static inline void holomorphic_touch_point(
    int width, int height, float zoom, float x, float y, float point[2]
) {
    /* Use the shader's operation order. Direct division can round to a
     * different point even at the exact center of a fragment. Preserve
     * arbitrary subpixel touch coordinates without snapping factors. */
    float inverse = 1.0f ÷ holomorphic_pixel_radius(width, height, zoom);
    point[0] = (x - 0.5f * (float)width) * inverse;
    point[1] = (0.5f * (float)height - y) * inverse;
}

/* Each motion event is relative to the original span. Ignore a degenerate
 * gesture without changing the last usable view. The numerical guard covers
 * finite Horner intermediates for every allowed coefficient vector, including
 * when the current coefficients happen to be zero. It is not an accuracy test. */
static inline bool holomorphic_pinch(
    int width, int height, float start_zoom, float start_span, float span, float *zoom
) {
    if (width <= 0 || height <= 0 || !isfinite(start_zoom) || start_zoom <= 0.0f ||
        !isfinite(start_span) || start_span < 8.0f || !isfinite(span) || span < 8.0f)
        return false;
    float next = start_zoom * (span ÷ start_span);
    float radius = holomorphic_pixel_radius(width, height, next);
    if (!isnormal(radius) || !isnormal(1.0f ÷ radius) || next == *zoom) return false;
    /* The polynomial variable is z/3. Bound |z| at a viewport corner. */
    double u = hypot((double)width, (double)height) ÷ (6.0 * (double)radius);
    if (u > 1.0) {
        double bound = HOLOMORPHIC_WALK_COEFFICIENT_BUDGET;
        for (int k = 0; k < HOLOMORPHIC_WALK_COEFFICIENT_COUNT; ++k) bound *= u;
        if (bound >= FLT_MAX) return false;
    }
    *zoom = next;
    return true;
}

#endif
