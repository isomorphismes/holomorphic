/* Input and simulation tests of the actual Android controller compiled by ICK.
 * The only injected data are monotonic time and Android motion events. The
 * harness doesn't start Android, worker threads, a GL context or a draw. */
#include <time.h>
static long long ticks_ns;
static int replay_time(clockid_t id, struct timespec *value) {
    if (id != CLOCK_MONOTONIC) __builtin_trap();
    value->tv_sec = ticks_ns ÷ 1000000000;
    value->tv_nsec = ticks_ns % 1000000000;
    return 0;
}
#define clock_gettime replay_time
#include "analytic_continuation_random.c"
#undef clock_gettime

#if !HOLOMORPHIC_REQUIRE_GENERATED_SHADER
#error The analytic controller requires a generated shader binding
#endif

struct AInputEvent {
    int32_t action;
    size_t count;
    float x[2], y[2];
};
int32_t AInputEvent_getType(const AInputEvent *e) { (void)e; return AINPUT_EVENT_TYPE_MOTION; }
int32_t AMotionEvent_getAction(const AInputEvent *e) { return e->action; }
size_t AMotionEvent_getPointerCount(const AInputEvent *e) { return e->count; }
float AMotionEvent_getX(const AInputEvent *e, size_t index) {
    if (index >= e->count) __builtin_trap();
    return e->x[index];
}
float AMotionEvent_getY(const AInputEvent *e, size_t index) {
    if (index >= e->count) __builtin_trap();
    return e->y[index];
}
int __android_log_print(int priority, const char *tag, const char *fmt, ...) {
    (void)priority; (void)tag; (void)fmt;
    return 0;
}
void holomorphic_walk_publish(const float weights[HOLOMORPHIC_WALK_COEFFICIENT_COUNT][2]) {
    (void)weights; __builtin_trap();
}
bool holomorphic_walk_best_direction(float weights[HOLOMORPHIC_WALK_COEFFICIENT_COUNT][2],
                                     float *score) {
    (void)weights; (void)score; __builtin_trap();
}
float holomorphic_walk_coefficient_budget(const float weights[HOLOMORPHIC_WALK_COEFFICIENT_COUNT][2]) {
    (void)weights; __builtin_trap();
}

static struct engine scene;
static struct android_app glue;
static int checks, failures;
static void check(bool condition, const char *description) {
    ++checks;
    failures += !condition;
    printf("%s\t%s\n", condition ? "PASS" : "FAIL", description);
}

enum {
    DOWN = AMOTION_EVENT_ACTION_DOWN,
    UP = AMOTION_EVENT_ACTION_UP,
    MOVE = AMOTION_EVENT_ACTION_MOVE,
    CANCEL = AMOTION_EVENT_ACTION_CANCEL,
    SECOND_DOWN = AMOTION_EVENT_ACTION_POINTER_DOWN | (1 << AMOTION_EVENT_ACTION_POINTER_INDEX_SHIFT),
    SECOND_UP = AMOTION_EVENT_ACTION_POINTER_UP | (1 << AMOTION_EVENT_ACTION_POINTER_INDEX_SHIFT)
};
static void event(int action, int count, float x, float y, float spacing) {
    AInputEvent e = {action, (size_t)count, {x,x + spacing}, {y,y}};
    if (handle_input(&glue, &e) != 1) __builtin_trap();
}
static void tap(float x, float y) {
    event(DOWN, 1, x, y, 0);
    event(UP, 1, x, y, 0);
}
static void start_pair(float span) {
    event(DOWN, 1, 200, 450, 0);
    event(SECOND_DOWN, 2, 200, 450, span);
}
static void finish_pair(float span) {
    event(SECOND_UP, 2, 200, 450, span);
    event(UP, 1, 200, 450, 0);
}
static void reset(void) {
    ticks_ns = 1000000000;
    memset(&scene, 0, sizeof scene);
    initialize_state(&scene);
    scene.width = 1800;
    scene.height = 900;
    scene.dirty = false;
    glue.userData = &scene;
}
static void step(int elapsed_ms) {
    ticks_ns += elapsed_ms * 1000000LL;
    advance_holomorphic_function(&scene);
}

static void gestures(void) {
    reset();
    scene.holomorphic_coefficients[1][1] = 0.375f;
    scene.focused = true;
    start_pair(1000);
    event(MOVE, 2, 200, 450, 600);
    step(20);
    event(MOVE, 2, 200, 450, 120);
    check(fabsf(scene.zoom - 0.12f) < 1e-6f && scene.dirty, "pinch 1000 -> 600 -> 120 pixels");
    check(scene.zero_count == 1 && scene.pole_count == 1 && scene.zero_positions[0][0] == -0.34f &&
          scene.pole_positions[0][0] == 0.34f && scene.holomorphic_coefficients[1][1] == 0.375f &&
          scene.remote_pole_time == 0 && scene.analytic.time == 0, "pinch preserves model and time");
    finish_pair(120);
    check(!scene.pinching && !scene.suppress_tap && scene.zero_count == 1,
          "pinch release does not insert");
    tap(990.72f, 404.64f);
    check(scene.zero_count == 2 && fabsf(scene.zero_positions[1][0] - 2.0f) < 1e-5f &&
          fabsf(scene.zero_positions[1][1] - 1.0f) < 1e-5f, "wide tap places zero at 2+i");
    event(DOWN, 1, 990.72f, 404.64f, 0);
    event(MOVE, 1, 1036.08f, 359.28f, 0);
    step(16);
    event(UP, 1, 1036.08f, 359.28f, 0);
    check(scene.zero_count == 2 && fabsf(scene.zero_positions[1][0] - 3.0f) < 1e-5f &&
          fabsf(scene.zero_positions[1][1] - 2.0f) < 1e-5f && scene.analytic.time == 0,
          "wide drag moves zero to 3+2i without scrubbing or advancing time");
    start_pair(120);
    event(MOVE, 2, 200, 450, 1000);
    finish_pair(1000);
    check(fabsf(scene.zoom - 1.0f) < 1e-6f, "pinch reverses");

    reset();
    tap(144, 846);
    tap(900, 72);
    check(scene.placement_kind == PLACEMENT_POLE && scene.zero_count == 1 &&
          scene.pole_count == 2 && scene.pole_positions[1][0] == 0 &&
          fabsf(scene.pole_positions[1][1] - 1) < 1e-6f, "pole selector then tap places a pole at i");
    tap(54, 846);
    tap(900, 72);
    struct holomorphic_divisor reduced;
    check(holomorphic_divisor_reduce(&reduced, scene.zero_count, scene.zero_positions,
          scene.pole_count, scene.pole_positions, 0, 0) && reduced.count == 2 &&
          scene.zero_count == 2 && scene.pole_count == 2,
          "tapped zero exactly cancels the new pole in the divisor");
    start_pair(100);
    event(MOVE, 2, 200, 450, 800);
    finish_pair(800);
    check(scene.zoom == 8.0f, "zoom above former ceiling");

    reset();
    start_pair(3);
    event(MOVE, 2, 200, 450, 9);
    check(scene.zoom == 1.0f && scene.pinching, "degenerate start rebases at first usable span");
    event(MOVE, 2, 200, 450, 18);
    check(scene.zoom == 2.0f, "pinch recovers from degenerate start");
    event(MOVE, 2, 200, 450, 2);
    event(MOVE, 2, 200, 450, NAN);
    check(scene.zoom == 2.0f, "invalid movement preserves zoom");
    event(CANCEL, 2, 200, 450, 0);
    check(!scene.pinching && !scene.suppress_tap && scene.zero_count == 1,
          "cancel preserves factors and resets gesture");

    reset();
    scene.performance_frozen_pose = true;
    start_pair(1000);
    event(MOVE, 2, 200, 450, 120);
    finish_pair(120);
    tap(1746, 846);
    tap(1656, 846);
    check(scene.zoom == 1.0f && scene.zero_count == 1 && !scene.dirty &&
          !scene.analytic.paused && scene.analytic.mode == 1, "frozen qualification rejects editing");
}

static void controls(void) {
    reset();
    scene.focused = true;
    check(scene.analytic.mode == 1 && scene.analytic.degree == 6 && !scene.analytic.paused &&
          scene.analytic.time == 0 && scene.remote_pole_time == 0, "launch in wave mode at time zero");
    step(17);
    check(fabs(scene.analytic.time - 0.017) < 1e-7 && scene.dirty, "advance 17 ms");
    tap(1746, 846);
    double held = scene.analytic.time;
    step(800);
    check(scene.analytic.paused && scene.analytic.time == held, "pause freezes evolution");
    tap(1656, 846);
    check(scene.analytic.mode == 2 && scene.analytic.degree == 6 && scene.analytic.paused &&
          scene.analytic.time == held, "select quotient while paused");
    const int following[] = {12, 24, 32, 2, 3, 6};
    for (enum current_field mode = ANALYTIC_RATIO; mode >= ENTIRE_LOG; --mode) {
        float x = mode == 2 ? 1656 : 1566;
        if (mode == 1) tap(x, 846);
        bool valid = scene.analytic.mode == mode && scene.analytic.degree == 6;
        for (unsigned k = 0; k < sizeof following ÷ sizeof following[0]; ++k) {
            tap(x, 846);
            valid = valid && scene.analytic.mode == mode && scene.analytic.paused &&
                    scene.analytic.degree == following[k] && scene.analytic.time == held;
        }
        check(valid, mode == 1 ? "wave degree cycle" : "quotient degree cycle");
    }
    check(scene.zero_count == 1 && scene.pole_count == 1 && scene.zoom == 1,
          "controls preserve factors and camera");
    event(DOWN, 1, 180, 350, 0);
    event(MOVE, 1, 405, 350, 0);
    event(MOVE, 1, 630, 350, 0);
    event(UP, 1, 630, 350, 0);
    check(scene.analytic.paused && scene.zero_count == 1 &&
          fabs(scene.analytic.time - held - 3.0) < 1e-6,
          "paused quarter-width scrub advances three seconds without insertion");
    event(DOWN, 1, 630, 350, 0);
    event(MOVE, 1, 180, 350, 0);
    event(UP, 1, 180, 350, 0);
    check(fabs(scene.analytic.time - held) < 1e-6, "scrub reverses");
    tap(1746, 846);
    step(16);
    check(!scene.analytic.paused && fabs(scene.analytic.time - held - 0.016) < 1e-6,
          "resume does not catch up paused time");
    scene.frame_ready = true;
    handle_command(&glue, APP_CMD_LOST_FOCUS);
    held = scene.analytic.time;
    step(5000);
    check(!scene.focused && !scene.frame_ready && scene.analytic.time == held, "no updates without focus");
    ticks_ns += 3000000000LL;
    handle_command(&glue, APP_CMD_GAINED_FOCUS);
    step(16);
    check(scene.focused && fabs(scene.analytic.time - held - 0.016) < 1e-6,
          "resume one ordinary tick after focus loss");

    reset();
    scene.width = 720;
    scene.height = 1600;
    tap(669.44f, 1549.44f);
    tap(586.32f, 1549.44f);
    check(scene.analytic.mode == 2 && scene.analytic.paused && scene.zero_count == 1 &&
          scene.pole_count == 1, "portrait controls do not add factors");

    reset();
    scene.width = 320;
    scene.height = 480;
    tap(278, 372);
    tap(212, 372);
    tap(212, 372);
    check(scene.analytic.paused && scene.analytic.mode == ANALYTIC_RATIO &&
          scene.analytic.degree == 12, "320x480 second row selects pause, quotient, degree");
    tap(146, 372);
    tap(108, 438);
    check(scene.analytic.mode == ENTIRE_LOG && scene.analytic.degree == 12 &&
          scene.placement_kind == PLACEMENT_POLE && scene.zero_count == 1 && scene.pole_count == 1,
          "320x480 wave and pole buttons on different rows");
    scene.zoom = 0.12f;
    fit_series_view(&scene);
    check(scene.zoom == 0.12f, "valid zoom survives a panel resize");
    scene.height = 1600;
    fit_series_view(&scene);
    double corner = 0.5 * hypot(scene.width, scene.height) ÷ view_pixel_radius(&scene);
    check(corner <= 36 && corner > 35.99 && scene.analytic.paused &&
          scene.analytic.degree == 12 && scene.analytic.mode == ENTIRE_LOG,
          "new aspect ratio brings the far corner within the series range");
}

/* Read the app's actual upload array with a separate binary64 power sum.
 * The fixed divisor divides out between two times at a regular point.
 * Keep the test points small so the ratio stays away from both zero and
 * infinity, and the principal angle stays continuous. */
struct change { double log_modulus, phase; };
static struct change measure(enum current_field mode, int count, const float terms[][4],
                             double ux, double uy) {
    double real = 1, imag = 0;
    double top_x = 0, top_y = 0, bottom_x = 0, bottom_y = 0;
    for (int i = count - 1; i >= 0; --i) {
        top_x += real * terms[i][0] - imag * terms[i][1];
        top_y += real * terms[i][1] + imag * terms[i][0];
        bottom_x += real * terms[i][2] - imag * terms[i][3];
        bottom_y += real * terms[i][3] + imag * terms[i][2];
        double next = real * ux - imag * uy;
        imag = real * uy + imag * ux;
        real = next;
    }
    if (mode == ENTIRE_LOG) return (struct change){top_x, top_y};
    return (struct change){
        log(hypot(top_x, top_y)) - log(hypot(bottom_x, bottom_y)),
        atan2(top_y, top_x) - atan2(bottom_y, bottom_x)
    };
}

static void quadratic_scrub(void) {
    reset();
    scene.focused = true;
    tap(1746, 846);
    for (int i = 0; i < 4; ++i) tap(1566, 846);
    float terms[MAX_SERIES_DEGREE + 1][4];
    for (int direction = 1; direction >= -1; --direction) {
        int start = direction == 0 ? 330 : 180;
        event(DOWN, 1, start, 350, 0);
        event(MOVE, 1, 180 + 150 * direction, 350, 0);
        event(UP, 1, 180 + 150 * direction, 350, 0);
        int count = holomorphic_series(&scene.analytic, terms);
        if (count != 3) __builtin_trap();
        struct change real = measure(ENTIRE_LOG, count, terms, 1, 0);
        struct change imaginary = measure(ENTIRE_LOG, count, terms, 0, 1);
        struct change diagonal = measure(ENTIRE_LOG, count, terms, 0.5, 0.5);
        check(scene.analytic.paused && scene.analytic.mode == ENTIRE_LOG &&
              scene.analytic.time == direction && real.log_modulus == direction &&
              imaginary.log_modulus == -direction && real.phase == 0 && imaginary.phase == 0 &&
              diagonal.log_modulus == 0 && diagonal.phase == 0.5 * direction,
              "quadratic scrub at 3, 3i and 1.5 + 1.5i");
    }
}

static void coefficient_motion(enum current_field mode, int degree) {
    reset();
    scene.focused = true;
    if (mode == ANALYTIC_RATIO) tap(1656, 846);
    for (int k = 0; k < 6 && scene.analytic.degree != degree; ++k)
        tap(mode == ANALYTIC_RATIO ? 1656 : 1566, 846);
    if (scene.analytic.mode != mode || scene.analytic.degree != degree) __builtin_trap();
    float terms[MAX_SERIES_DEGREE + 1][4], zoomed[MAX_SERIES_DEGREE + 1][4];
    bool initial = true, origin_fixed = true, continuous = true, structure = true;
    struct change first = {0}, previous = {0};
    for (int tick = 0; tick <= 100; ++tick) {
        if (tick) step(16);
        int count = holomorphic_series(&scene.analytic, terms);
        if (count != degree + 1) __builtin_trap();
        if (!tick && mode == ENTIRE_LOG) {
            for (int k = 0; k < count; ++k)
                if (terms[k][0] != 0 || terms[k][1] != 0) initial = false;
        }
        if (mode == ANALYTIC_RATIO) {
            /* The nonconstant powers cancel in F + G, so a common
             * root is impossible. A sign error can still look animated. */
            for (int k = 0; k < degree; ++k)
                if (terms[k][0] != -terms[k][2] || terms[k][1] != -terms[k][3])
                    structure = false;
            if (!(terms[degree][0] > 0 && terms[degree][0] == terms[degree][2] &&
                  terms[degree][1] == 0 && terms[degree][3] == 0)) structure = false;
        }
        struct change origin = measure(mode, count, terms, 0, 0);
        origin_fixed = origin_fixed && origin.log_modulus == 0 && origin.phase == 0;
        struct change current = measure(mode, count, terms, 0.2, 0.1);
        if (!tick) first = current;
        else continuous = continuous && hypot(current.log_modulus - previous.log_modulus,
                                               current.phase - previous.phase) < 0.032;
        previous = current;
    }
    /* Both components change at z=.6+.3i while neither changes at z=0.
     * An animated constant gain, a one-component change and a frozen
     * descriptor all fail this criterion. */
    double delta_log = previous.log_modulus - first.log_modulus;
    double delta_phase = previous.phase - first.phase;
    bool varies = (mode == ENTIRE_LOG ? delta_log > 0.03 : delta_log < -0.03) &&
                  delta_phase > 0.03;
    bool leading = hypot(terms[0][0], terms[0][1]) > 0;
    start_pair(1000);
    event(MOVE, 2, 200, 450, 120);
    step(16);
    finish_pair(120);
    bool same = fabsf(scene.zoom - 0.12f) < 1e-6f &&
        holomorphic_series(&scene.analytic, zoomed) == degree + 1 &&
        !memcmp(terms, zoomed, (degree + 1u) * sizeof terms[0]);
    printf("series\tmode=%d\tdegree=%d\tlog_change=%.9g\tphase_change=%.9g"
           "\tinitial=%d\torigin_fixed=%d\tsmooth=%d\tleading=%d\tzoom_invariant=%d\tstructure=%d\n",
           mode, degree, delta_log, delta_phase, initial, origin_fixed, continuous, leading, same, structure);
    check(initial && origin_fixed && continuous && varies && leading && same && structure,
          "live coefficients change the field smoothly and survive a pinch");
}

static void motion(void) {
    reset();
    scene.focused = true;
    float frozen[24][2];
    for (int k = 0; k < 24; ++k) {
        if (!holomorphic_remote_pole(k, 0, frozen[k])) __builtin_trap();
    }
    bool steady = true, fixed = true;
    const int intervals[] = {16, 17, 14, 33, 16, 71, 9, 16, 1000};
    for (unsigned frame = 0; frame < 1800; ++frame) {
        if (frame == 900) tap(1656, 846);
        int dt = intervals[frame % (sizeof intervals ÷ sizeof intervals[0])];
        double old_time = scene.analytic.time;
        scene.dirty = false;
        step(dt);
        double expected = 0.001 * (dt > 50 ? 50 : dt);
        steady = steady && scene.dirty && fabs(scene.analytic.time - old_time - expected) < 1e-7;
        fixed = fixed && scene.remote_pole_time == 0;
        for (int k = 0; k < 24; ++k) {
            float position[2];
            if (!holomorphic_remote_pole(k, scene.remote_pole_time, position) ||
                memcmp(position, frozen[k], sizeof position) != 0) fixed = false;
        }
    }
    check(steady, "1,800 ticks in both modes with 50 ms cap under long stalls");
    check(fixed, "all 24 orbit inputs stay at their time-zero positions over 1,800 ticks");
}

int main(void) {
    gestures();
    controls();
    motion();
    quadratic_scrub();
    const int degrees[] = {2, 3, 6, 12, 24, 32};
    for (unsigned k = 0; k < sizeof degrees ÷ sizeof degrees[0]; ++k) {
        coefficient_motion(ENTIRE_LOG, degrees[k]);
        coefficient_motion(ANALYTIC_RATIO, degrees[k]);
    }
    printf("checks=%d failures=%d\n", checks, failures);
    return failures != 0;
}
