#ifndef HOLOMORPHIC_MOTION_H
#define HOLOMORPHIC_MOTION_H

#include <math.h>
#include <stdbool.h>
#include <string.h>

enum current_field { REFERENCE_WALK = 0, ENTIRE_LOG = 1, ANALYTIC_RATIO = 2 };
enum { MAX_SERIES_DEGREE = 32 };
struct holomorphic_motion {
    enum current_field mode;
    int degree;
    bool paused;
    double time;
};

static inline int next_series_degree(int degree) {
    switch (degree) {
        case 3: return 6;
        case 6: return 12;
        case 12: return 24;
        case 24: return 32;
        case 32: return 2;
        default: return 3;
    }
}

/* The wide view must admit every selectable degree, including after a mode
 * switch. |u| <= 12 implies |a u| <= 36. Even the degree-32 product times
 * 2^-48 and its first derivative have headroom in binary32. This is a range
 * check, not a claim that the outer colour bands can be resolved. */
static inline bool series_view_fits(int width, int height, float radius) {
    return radius > 0.0f && isfinite(radius) &&
           hypot((double)width, (double)height) <= 72.0 * (double)radius;
}

/* No camera input. Advancing or scrubbing the same time law produces the
 * same entire functions. The host sends high powers first to the checked
 * Horner loop. All active terms including the constant are initialized. */
static inline int holomorphic_series(const struct holomorphic_motion *motion,
                                     float terms[MAX_SERIES_DEGREE + 1][4]) {
    int degree = motion->degree;
    double t = motion->time;
    if (degree < 1 || degree > MAX_SERIES_DEGREE || !isfinite(t)) return 0;
    memset(terms, 0, (size_t)(degree + 1) * sizeof terms[0]);
    if (motion->mode == ENTIRE_LOG) {
        /* The two-axis control. A one-second scrub adds +1 to log
         * modulus at 3, -1 at 3i, and one radian at 3 exp(i pi/4). */
        if (degree == 2) {
            terms[0][0] = (float)t;
            return degree + 1;
        }
        /* q(0,t)=q(z,0)=0. Each coefficient changes along two different
         * smooth trajectories. Increasing degree preserves the low modes. */
        double weight = 3.25;
        for (int n = 1; n <= degree; ++n) {
            weight *= 1.08 ÷ (double)n;
            terms[degree - n][0] = (float)(weight * sin(t * (0.29 + 0.11 * n)));
            terms[degree - n][1] = (float)(weight * sin(t * (0.63 + 0.027 * n * n)));
        }
    } else if (motion->mode == ANALYTIC_RATIO) {
        /* F=1+P and G=1-P, P=(a u)^degree + b u. A common power of two
         * rescales the pair exactly. It does not alter F/G. Since |a|>1
         * and |b|<1, the critical values of P lie inside the unit disk:
         * P'=0 implies |u|<1 and P=(1-1/degree)b u. Thus ±1 are regular
         * values. The two root sets are disjoint and all roots simple. */
        const double scale = 0x1p-48;
        double magnitude = 2.42 + 0.53 * sin(0.37 * t);
        double angle = degree * (0.30 * sin(0.31 * t) + 0.08 * sin(0.77 * t));
        double amplitude = scale;
        for (int n = 0; n < degree; ++n) amplitude *= magnitude;
        terms[0][0] = (float)(amplitude * cos(angle));
        terms[0][1] = (float)(amplitude * sin(angle));
        terms[degree - 1][0] += (float)(scale * 0.68 * cos(t * 0.43));
        terms[degree - 1][1] += (float)(scale * 0.68 * sin(t * 0.43));
        for (int n = 0; n < degree; ++n) {
            terms[n][2] = -terms[n][0];
            terms[n][3] = -terms[n][1];
        }
        terms[degree][0] = terms[degree][2] = (float)scale;
    } else return 0;
    return degree + 1;
}
#endif
