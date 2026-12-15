/* Mesa comparison of the actual generated fragment and two hand-written
 * laboratory controls. The host uses the application's original readbacks.
 * No Android lifecycle, hardware GPU or presentation timing is implied. */
#define _POSIX_C_SOURCE 200809L
#include <EGL/egl.h>
#include <GLES3/gl3.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include "holomorphic_divisor.h"
#include "holomorphic_view.h"
#include "holomorphic_motion.h"

enum { WIDTH = 384, HEIGHT = 256, PAIRS = 20, MAX_FACTORS = 32 };
enum placement_kind { PLACEMENT_ZERO, PLACEMENT_POLE };
#define HOLOMORPHIC_REQUIRE_GENERATED_SHADER 1

/* Host adapter for the Android functions selected by the Makefile. */
struct engine {
    GLuint program, vao;
    GLint resolution_location, zero_count_location, pole_count_location;
    GLint zero_positions_location, pole_positions_location, remote_pole_positions_location;
    GLint holomorphic_coefficients_location, divisor_count_location, divisor_factors_location;
    GLint numeric_output_location, numeric_point_location, zoom_location, placement_kind_location;
    int width, height, zero_count, pole_count;
    float zoom;
    float zero_positions[MAX_FACTORS][2], pole_positions[MAX_FACTORS][2];
    float remote_pole_positions[HOLOMORPHIC_REMOTE_POLE_COUNT][2];
    float holomorphic_coefficients[HOLOMORPHIC_WALK_COEFFICIENT_COUNT][2];
    enum placement_kind placement_kind;
};

static double monotonic_seconds(void) {
    struct timespec now;
    clock_gettime(CLOCK_MONOTONIC, &now);
    return now.tv_sec + now.tv_nsec * 1e-9;
}

static FILE *native_log;
#define LOGI(...) do { fprintf(native_log, __VA_ARGS__); fputc('\n', native_log); } while (0)
#define LOGE(...) do { fprintf(stderr, __VA_ARGS__); fputc('\n', stderr); } while (0)
#include "probes.inc"
#include "holo_overlay_qualification.h"

static void fail(const char *why) {
    fprintf(stderr, "FAIL %s\n", why);
    exit(1);
}

static void check_gl(const char *where) {
    GLenum error = glGetError();
    if (error != GL_NO_ERROR) {
        fprintf(stderr, "GL 0x%x ", error);
        fail(where);
    }
}

static FILE *output(const char *path) {
    FILE *f = fopen(path, "wb");
    if (!f) fail(path);
    return f;
}

static char *read_shader(const char *path) {
    FILE *f = fopen(path, "rb");
    if (!f || fseek(f, 0, SEEK_END)) fail(path);
    long length = ftell(f);
    if (length <= 0 || length > 4000000) fail("fragment length");
    rewind(f);
    char *data = malloc(length + 1);
    if (!data || fread(data, 1, length, f) != (size_t)length) fail("fragment read");
    fclose(f);
    data[length] = 0;
    if (strlen(data) != (size_t)length) fail("embedded NUL");
    return data;
}

static const char vertex_source[] =
    "#version 300 es\n"
    "precision highp float;\n"
    "const vec2 p[3]=vec2[3](vec2(-1.0,-1.0),vec2(3.0,-1.0),vec2(-1.0,3.0));\n"
    "out vec2 v_ndc;\n"
    "void main(){v_ndc=p[gl_VertexID];gl_Position=vec4(v_ndc,0.0,1.0);}\n";

static GLuint compile(GLenum stage, const char *text) {
    GLuint shader = glCreateShader(stage);
    GLint length = (GLint)strlen(text);
    glShaderSource(shader, 1, &text, &length);
    char *stored = malloc(length+1);
    GLsizei retrieved;
    if (!stored) fail("source storage");
    glGetShaderSource(shader, length+1, &retrieved, stored);
    if (retrieved != length || memcmp(stored,text,length)) fail("driver source changed");
    free(stored);
    glCompileShader(shader);
    GLint success;
    glGetShaderiv(shader, GL_COMPILE_STATUS, &success);
    if (!success) {
        char log[8192] = {0};
        glGetShaderInfoLog(shader, sizeof log, NULL, log);
        fail(log);
    }
    return shader;
}

static GLuint program(const char *source) {
    GLuint prog = glCreateProgram(), vert = compile(GL_VERTEX_SHADER, vertex_source);
    GLuint frag = compile(GL_FRAGMENT_SHADER, source);
    glAttachShader(prog, vert);
    glAttachShader(prog, frag);
    glLinkProgram(prog);
    GLint linked;
    glGetProgramiv(prog, GL_LINK_STATUS, &linked);
    if (!linked) {
        char log[8192] = {0};
        glGetProgramInfoLog(prog, sizeof log, NULL, log);
        fail(log);
    }
    glDeleteShader(vert);
    glDeleteShader(frag);
    return prog;
}

static GLint uniform(GLuint prog, const char *name) {
    GLint loc = glGetUniformLocation(prog, name);
    if (loc < 0) fail(name);
    return loc;
}

static GLuint setup(void) {
    EGLDisplay d = eglGetDisplay(EGL_DEFAULT_DISPLAY);
    if (d == EGL_NO_DISPLAY || !eglInitialize(d, NULL, NULL) || !eglBindAPI(EGL_OPENGL_ES_API))
        fail("EGL setup");
    const EGLint cfg[] = {
        EGL_SURFACE_TYPE,EGL_PBUFFER_BIT,EGL_RENDERABLE_TYPE,EGL_OPENGL_ES3_BIT,
        EGL_RED_SIZE,8,EGL_GREEN_SIZE,8,EGL_BLUE_SIZE,8,EGL_ALPHA_SIZE,8,EGL_NONE
    };
    EGLConfig config;
    EGLint n;
    if (!eglChooseConfig(d,cfg,&config,1,&n) || n != 1) fail("EGL config");
    const EGLint size[] = {EGL_WIDTH,WIDTH,EGL_HEIGHT,HEIGHT,EGL_NONE};
    const EGLint attrs[] = {EGL_CONTEXT_CLIENT_VERSION,3,EGL_NONE};
    EGLSurface s = eglCreatePbufferSurface(d,config,size);
    EGLContext c = eglCreateContext(d,config,EGL_NO_CONTEXT,attrs);
    if (!eglMakeCurrent(d,s,s,c)) fail("EGL context");
    const char *renderer = (const char *)glGetString(GL_RENDERER);
    printf("vendor=%s renderer=%s version=%s\n",glGetString(GL_VENDOR),renderer,glGetString(GL_VERSION));
    if (!renderer || !strstr(renderer,"llvmpipe")) fail("expected Mesa llvmpipe");
    GLuint vao;
    glGenVertexArrays(1,&vao);
    glBindVertexArray(vao);
    glDisable(GL_DITHER);
    check_gl("init");
    return vao;
}

static struct engine regression(GLuint prog, GLuint vao) {
    struct engine e = {.program = prog, .vao = vao};
#define LOCATION(x) e.x##_location = uniform(prog, "u_" #x)
    LOCATION(resolution); LOCATION(zero_count); LOCATION(pole_count);
    LOCATION(zero_positions); LOCATION(pole_positions); LOCATION(remote_pole_positions);
    LOCATION(holomorphic_coefficients); LOCATION(divisor_count); LOCATION(divisor_factors);
    LOCATION(numeric_output); LOCATION(numeric_point); LOCATION(zoom); LOCATION(placement_kind);
#undef LOCATION
    native_log = output("legacy.log");
    run_numeric_probes(&e);
    if (!qualify_overlay_pixels(&e)) fail("overlay qualification");
    fclose(native_log);
    char *raw = read_shader("legacy.log");
    if (!strstr(raw,"HOLO_GPU_NUMERIC status=OUTPUT_READY samples=34 ") ||
        !strstr(raw,"HOLO_GPU_COLOR_OUTPUT status=OUTPUT_READY samples=34 ") ||
        !strstr(raw,"HOLO_GPU_LARGE_Q_OUTPUT status=OUTPUT_READY ")) fail("incomplete legacy observations");
    free(raw);
    check_gl("regression");
    puts("legacy=34+34 observations large_q=OUTPUT_READY overlay=PASS");
    return e;
}

struct example {
    int mode, degree;
    GLfloat coeff[33][4]; /* Descending powers of z/3, [Re F, Im F, Re G, Im G] */
    struct holomorphic_divisor divisor;
};

/* The degree term is deliberately nontrivial. All occupied indices below
 * it in the dense case matter, and all unused entries are poisoned. */
static struct example example(int mode, int degree, bool with_factors) {
    struct example ex = {.mode=mode, .degree=degree};
    float zeros[1][2] = {{-0.34f, 0.0f}}, poles[1][2] = {{0.34f, 0.0f}};
    if (with_factors && !holomorphic_divisor_reduce(&ex.divisor,1,zeros,1,poles,24,0.375))
        fail("frozen divisor");
    for (int i = degree+1; i < 33; ++i)
        for (int j = 0; j < 4; ++j) ex.coeff[i][j] = 127.0f+j;
    if (mode == 1) {
        for (int i = 0; i < degree; ++i) {
            ex.coeff[i][0] = (float)(1 + i%5) * (i%3 ? 0.03125f : -0.03125f);
            ex.coeff[i][1] = (float)(1 + i%7) * (i%2 ? -0.015625f : 0.015625f);
        }
        ex.coeff[0][0] = 0.75f;
    } else {
        ex.coeff[degree][0] = ex.coeff[degree][2] = 1.0f;
        ex.coeff[0][0] = 1.0f; ex.coeff[0][1] = 0.5f;
        ex.coeff[0][2] = -1.0f; ex.coeff[0][3] = -0.5f;
    }
    return ex;
}

static void upload(GLuint p, const struct example *ex, bool specialized) {
    glUseProgram(p);
    glUniform2f(uniform(p,"u_resolution"), WIDTH, HEIGHT);
    glUniform1f(uniform(p,"u_zoom"),0.6875f);
    glUniform1i(uniform(p,"u_divisor_count"),ex->divisor.count);
    glUniform3fv(uniform(p,"u_divisor_factors"),ex->divisor.count,&ex->divisor.factors[0][0]);
    glUniform1i(uniform(p,"u_field_mode"),ex->mode);
    GLint count = glGetUniformLocation(p,"u_series_count");
    if (count < 0 && !specialized) fail("generated shader lost active count");
    glUniform1i(count,ex->degree+1);
    glUniform4fv(uniform(p,"u_series"),specialized ? ex->degree+1 : 33,&ex->coeff[0][0]);
    glUniform1i(uniform(p,"u_numeric_output"),4);
    check_gl("uniforms");
}

/* Independent power sum in increasing order, and the rational part as an
 * actual binary64 complex product. These samples keep the product in range. */
struct expected {
    double phase, log_modulus;
    int order, usable;
};
/* Keep the reference in Cartesian components. A polar representation can
 * turn the exact point (-1,0) into (-1,sin(pi)), losing an exact zero. */
struct cart { double x, y; };
static struct cart multiply(struct cart a, struct cart b) {
    return (struct cart){a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x};
}
static struct cart inverse(struct cart a) {
    double norm = a.x*a.x+a.y*a.y;
    return (struct cart){a.x ÷ norm,-a.y ÷ norm};
}
static bool vanishes(struct cart a) { return a.x == 0 && a.y == 0; }
static struct expected reference(const struct example *ex, float x, float y) {
    struct cart u = {x ÷ 3.0, y ÷ 3.0}, power = {1,0}, f = {0}, g = {0}, r = {1,0};
    int order = 0;
    for (int i = ex->degree; i >= 0; --i) {
        const float *a = ex->coeff[i];
        struct cart top = multiply((struct cart){a[0],a[1]},power);
        struct cart bottom = multiply((struct cart){a[2],a[3]},power);
        f.x += top.x; f.y += top.y;
        g.x += bottom.x; g.y += bottom.y;
        power = multiply(power,u);
    }
    for (int i = 0; i < ex->divisor.count; ++i) {
        const float *v = ex->divisor.factors[i];
        struct cart delta = {(double)x-v[0],(double)y-v[1]};
        if (vanishes(delta)) order += (int)v[2];
        else if (v[2] == 1) r = multiply(r,delta);
        else if (v[2] == -1) r = multiply(r,inverse(delta));
        else fail("test expected simple factors");
    }
    if (ex->mode == 1)
        return (struct expected){atan2(r.y,r.x)+f.y, log(hypot(r.x,r.y))+f.x,order,1};
    if (vanishes(f) && vanishes(g)) return (struct expected){0,0,0,0};
    if (ex->degree == 1 && ((vanishes(f) && order == -1) || (vanishes(g) && order == 1))) {
        /* Divide out the known factor exactly: (1-z/3)/(z-3) or its inverse. */
        return (struct expected){acos(-1.0), order*log(3.0), 0, 1};
    }
    if (vanishes(f) || vanishes(g)) return (struct expected){0,0,vanishes(f) ? 1 : -1,1};
    struct cart value = multiply(multiply(r,f),inverse(g));
    return (struct expected){atan2(value.y,value.x),log(hypot(value.x,value.y)),order,1};
}

static GLuint floats;
static FILE *records, *timings, *results;
static bool dynamic_control;
static const char *control_name;
static unsigned observations, failures;
static double peak_phase, peak_log;

static void numeric(GLuint p, const struct example *ex, bool specialized,
                    const char *case_name, float x, float y) {
    struct expected expected = reference(ex,x,y);
    GLfloat result[4] = {NAN,NAN,NAN,NAN};
    glUniform2f(uniform(p,"u_numeric_point"),x,y);
    glUniform1i(uniform(p,"u_numeric_output"),1);
    glClearBufferfv(GL_COLOR,0,result);
    glDrawArrays(GL_TRIANGLES,0,3);
    glReadPixels(0,0,1,1,GL_RGBA,GL_FLOAT,result);
    check_gl("raw readback");
    bool regular = expected.usable && expected.order == 0;
    double phase = regular ? fabs(remainder(result[0]-expected.phase,6.28318530717958647692)) : 0;
    double log_error = regular ? fabs(result[1]-expected.log_modulus) : 0;
    bool pass = isfinite(result[0]) && isfinite(result[1]) && result[3] == expected.usable &&
                (!expected.usable || result[2] == expected.order) &&
                phase <= 1e-4 && log_error <= 1e-4;
    peak_phase = fmax(phase,peak_phase);
    peak_log = fmax(log_error,peak_log);
    fprintf(records,"%s\t%s\t%d\t%d\t%d\t%.9g\t%.9g\t%.17g\t%.17g\t%d\t%d\t"
            "%.9g\t%.9g\t%.9g\t%.9g\t%.12g\t%.12g\t%s\n",
            case_name,specialized?control_name:"generated",ex->mode,ex->degree,ex->divisor.count,
            x,y,expected.phase,expected.log_modulus,expected.order,expected.usable,
            result[0],result[1],result[2],result[3],phase,log_error,pass?"PASS":"FAIL");
    ++observations;
    if (!pass) ++failures;
}

static void raw_target(void) {
    glBindFramebuffer(GL_FRAMEBUFFER,floats);
    glViewport(0,0,1,1);
}

static void sample(GLuint p, const struct example *ex, bool specialized) {
    upload(p,ex,specialized && !dynamic_control);
    raw_target();
    for (int i = -3; i <= 3; ++i)
        for (int j = -3; j <= 3; ++j)
            numeric(p,ex,specialized,"grid",0.6f*i,0.6f*j);
    for (int i = 0; i < 12; ++i) {
        double angle = 0.52359877559829887308*i;
        numeric(p,ex,specialized,"unit_circle",3.0*cos(angle),3.0*sin(angle));
    }
    glBindFramebuffer(GL_FRAMEBUFFER,0);
    glViewport(0,0,WIDTH,HEIGHT);
    glUniform1i(uniform(p,"u_numeric_output"),4);
}

static void checked_series(struct example *ex, double time) {
    const struct holomorphic_motion m = {.degree=ex->degree,.mode=ex->mode,.time=time};
    if (holomorphic_series(&m,ex->coeff) != m.degree+1) fail("motion terms");
    if (m.mode == ENTIRE_LOG && m.degree == 2 &&
        (ex->coeff[0][0] != (float)time || ex->coeff[0][1] != 0 ||
         ex->coeff[1][0] != 0 || ex->coeff[1][1] != 0 ||
         ex->coeff[2][0] != 0 || ex->coeff[2][1] != 0)) fail("expected q = t (z/3)^2");
}

static void controls(GLuint p) {
    raw_target();
    /* For q = t (z/3)^2 without any divisor the log modulus is exactly
     * +1 at z = 3 and -1 at z = 3i when t = 1. */
    struct example quadratic = {.mode=ENTIRE_LOG,.degree=2};
    checked_series(&quadratic,1.0);
    upload(p,&quadratic,false);
    numeric(p,&quadratic,false,"quadratic",3.0f,0.0f);
    numeric(p,&quadratic,false,"quadratic",0.0f,3.0f);
    float diagonal = (float)sqrt(4.5);
    numeric(p,&quadratic,false,"quadratic",diagonal,diagonal);
    /* Sixth harmonic changes sign at consecutive twelfth roots of unity. */
    struct example six = example(1,6,false);
    memset(six.coeff,0,sizeof six.coeff);
    six.coeff[0][0] = 1.0f;
    upload(p,&six,false);
    for (int i = 0; i < 12; ++i) {
        double angle = 0.52359877559829887308*i;
        numeric(p,&six,false,"sixth",3.0*cos(angle),3.0*sin(angle));
    }
    /* Distinct simple denominator and numerator zeros and an inadmissible
     * common zero. The solver must neither silently cancel nor divide by 0. */
    struct example linear = example(2,1,false);
    linear.coeff[0][1] = linear.coeff[0][3] = 0.0f;
    upload(p,&linear,false);
    numeric(p,&linear,false,"zero",-3.0f,0.0f);
    numeric(p,&linear,false,"pole", 3.0f,0.0f);
    numeric(p,&linear,false,"near_zero",-3.0f,0.0078125f);
    numeric(p,&linear,false,"near_pole", 3.0f,0.0078125f);
    linear.coeff[0][2] = 1.0f;
    upload(p,&linear,false);
    numeric(p,&linear,false,"simultaneous",-3.0f,0.0f);
    for (int i = 0; i < 2; ++i) {
        linear.coeff[0][0] = i ? 0 : -1;
        linear.coeff[0][2] = i ? -1 : 0;
        linear.divisor.count = 1;
        linear.divisor.factors[0][0] = 3;
        linear.divisor.factors[0][2] = i ? 1 : -1;
        upload(p,&linear,false);
        numeric(p,&linear,false,i ? "cancel_pole" : "cancel_zero",3.0f,0.0f);
    }
    struct example pair = example(2,6,false);
    for (int i = 1; i < 6; ++i) {
        pair.coeff[i][0] = 0.03125f*i;
        pair.coeff[i][1] = -0.0625f*i;
        pair.coeff[i][2] = -0.015625f*i;
        pair.coeff[i][3] = 0.03125f*i;
    }
    upload(p,&pair,false);
    for (int i = 1; i <= 8; ++i) numeric(p,&pair,false,"dense",0.25f*i,-1.25f);
    glBindFramebuffer(GL_FRAMEBUFFER,0);
    glViewport(0,0,WIDTH,HEIGHT);
}

/* Same uniforms and native scissor draw as the app, isolated from the
 * Android window, timekeeper and event loop. Read frames for inspection
 * in the output directory only. */
static void scene(struct engine e, int mode, double time, bool paused, bool narrow) {
    e.width = narrow ? 192 : 720; e.height = narrow ? 128 : 1600;
    e.zero_count = e.pole_count = 1;
    e.zero_positions[0][0] = -0.34f;
    e.pole_positions[0][0] = 0.34f;
    e.zoom = 1.0f;
    e.placement_kind = PLACEMENT_ZERO;
    for (int j = 0; j < 24; ++j)
        if (!holomorphic_remote_pole(j,0.0,e.remote_pole_positions[j])) fail("remote pole");
    const struct holomorphic_motion motion = {.degree=6,.time=time,.mode=mode,.paused=paused};
    float terms[33][4];
    int count = holomorphic_series(&motion,terms);
    if (count != 7) fail("series setup");
    struct holomorphic_divisor divisor;
    if (!holo_overlay_upload(&e,&divisor) || divisor.count != 26) fail("scene upload");
    glUniform1i(uniform(e.program,"u_field_mode"),mode);
    glUniform1i(uniform(e.program,"u_paused"),paused);
    glUniform1i(uniform(e.program,"u_series_count"),count);
    glUniform4fv(uniform(e.program,"u_series"),count,&terms[0][0]);
    glBindVertexArray(e.vao);
    GLuint target, tex;
    glGenTextures(1,&tex);
    glBindTexture(GL_TEXTURE_2D,tex);
    glTexStorage2D(GL_TEXTURE_2D,1,GL_RGBA8,e.width,e.height);
    glGenFramebuffers(1,&target);
    glBindFramebuffer(GL_FRAMEBUFFER,target);
    glFramebufferTexture2D(GL_FRAMEBUFFER,GL_COLOR_ATTACHMENT0,GL_TEXTURE_2D,tex,0);
    if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) fail("scene target");
    glViewport(0,0,e.width,e.height);
    size_t pixels = (size_t)e.width*e.height;
    GLubyte *full = malloc(4*pixels), *local = malloc(4*pixels);
    if (!full || !local || !holo_overlay_read(&e,false,full) ||
        !holo_overlay_read(&e,true,local)) fail("scene readback");
    struct holo_overlay_difference diff = holo_overlay_compare(full,local,pixels);
    printf("scene=%d paused=%d size=%dx%d time=%.2f localized_difference=%u max_lsb=%u\n",
           mode,paused,e.width,e.height,time,diff.pixels,diff.maximum);
    if (diff.pixels) ++failures;
    char name[64];
    snprintf(name,sizeof name,"%smode-%d-%d.rgba",narrow ? "narrow-" : "",mode,paused);
    FILE *f = output(name);
    for (int y = e.height-1; y >= 0; --y)
        if (fwrite(local+4*y*e.width,4,e.width,f) != (size_t)e.width) fail("inspection write");
    if (fclose(f)) fail("inspection close");
    free(full); free(local);
    glBindFramebuffer(GL_FRAMEBUFFER,0);
    glDeleteFramebuffers(1,&target);
    glDeleteTextures(1,&tex);
    glUniform1i(uniform(e.program,"u_paused"),0);
    check_gl("scene");
}

static void motion_samples(GLuint program_id, int degree) {
    raw_target();
    for (int mode = 1; mode <= 2; ++mode) {
        struct example ex = {.mode=mode,.degree=degree};
        float zeros[][2] = {{-0.34f,0}}, poles[][2] = {{0.34f,0}};
        if (!holomorphic_divisor_reduce(&ex.divisor,1,zeros,1,poles,24,0.0)) fail("scene reduction");
        const double times[] = {0.0, 0.125, 4.0, 4.5, 8.25};
        for (int i = 0; i < 5; ++i) {
            checked_series(&ex,times[i]);
            upload(program_id,&ex,false);
            char name[40];
            snprintf(name,sizeof name,"live_%.3f",times[i]);
            for (int j = -2; j <= 2; ++j)
                for (int k = -2; k <= 2; ++k)
                    numeric(program_id,&ex,false,name,0.5f*j,0.625f*k);
        }
    }
    glBindFramebuffer(GL_FRAMEBUFFER,0);
    glViewport(0,0,WIDTH,HEIGHT);
}

static double elapsed(GLuint p) {
    glUseProgram(p);
    double start = monotonic_seconds();
    glDrawArrays(GL_TRIANGLES,0,3);
    glFinish();
    double duration = 1000.0*(monotonic_seconds()-start);
    check_gl("paired draw");
    return duration;
}

static int compare_ms(const void *left, const void *right) {
    double a = *(const double *)left, b = *(const double *)right;
    return (a>b)-(a<b);
}

static double median(double *samples) {
    qsort(samples, PAIRS, sizeof *samples, compare_ms);
    return 0.5*(samples[PAIRS ÷ 2 - 1] + samples[PAIRS ÷ 2]);
}

static void pair(GLuint generated, GLuint manual, const struct example *ex) {
    sample(generated,ex,false);
    sample(manual,ex,true);
    static GLubyte images[2][WIDTH * HEIGHT * 4];
    for (int i = 0; i < 2; ++i) {
        glClearColor(0,0,0,0);
        glClear(GL_COLOR_BUFFER_BIT);
        elapsed(i ? manual : generated);
        glReadPixels(0,0,WIDTH,HEIGHT,GL_RGBA,GL_UNSIGNED_BYTE,images[i]);
        check_gl("field readback");
    }
    int different=0, peak=0;
    for (int i = 0; i < WIDTH*HEIGHT; ++i) {
        int worst = 0;
        for (int c = 0; c < 4; ++c) {
            int diff = abs(images[1][4*i+c]-images[0][4*i+c]);
            if (diff>worst) worst = diff;
        }
        if (images[0][4*i+3] != 255 || images[1][4*i+3] != 255) fail("incomplete field");
        if (worst) ++different;
        if (worst>peak) peak = worst;
    }
    double g[PAIRS], h[PAIRS], ratio[PAIRS];
    int manual_faster = 0;
    for (int i = -4; i < PAIRS; ++i) {
        bool first = (i & 1) == 0;
        double a = elapsed(first ? generated : manual);
        double b = elapsed(first ? manual : generated);
        if (i < 0) continue;
        g[i] = first ? a : b;
        h[i] = first ? b : a;
        ratio[i] = h[i] ÷ g[i];
        if (ratio[i] < 1.0) ++manual_faster;
        fprintf(timings,"%d\t%d\t%d\t%d\t%s\t%.9g\t%.9g\n",ex->mode,ex->degree,
                ex->divisor.count,i,first?"generated":control_name,g[i],h[i]);
    }
    fprintf(results,"%d\t%d\t%d\t%d\t%d\t%d\t%.6f\t%.6f\t%.6f\t%d\n",
            ex->mode,ex->degree,ex->divisor.count,WIDTH*HEIGHT,different,peak,
            median(g),median(h),median(ratio),manual_faster);
    fflush(results);
    if (different) ++failures;
}

/* Deliberately match only the pinned emitter's two value loops. Keep the
 * derivative loop, measurement, palette, overlays and output paths verbatim.
 * One control keeps a dynamic loop with an integer index, the other
 * knows the active degree at compile time. */
static GLuint specialize(const char *source, int degree) {
    const char *anchor = strstr(source," = float(u_series_count);");
    if (!anchor) fail("missing count binding");
    while (anchor > source && anchor[-1] != '\n') --anchor;
    int count, reciprocal, variable, scale;
    if (sscanf(anchor," float _idris_t%d = float(u_series_count); "
                      "float _idris_t%d = (1.0 / 3.0); "
                      "vec2 _idris_t%d = (_idris_t%d * ",&count,&reciprocal,&variable,&scale) != 4 ||
        reciprocal != scale) fail("changed scaled coordinate binding");
    char filename[64], condition[96];
    if (dynamic_control) snprintf(filename,sizeof filename,"dynamic.frag");
    else snprintf(filename,sizeof filename,"unrolled-%d.frag",degree);
    snprintf(condition,sizeof condition,"_index) < _idris_t%d; ++",count);
    FILE *f = output(filename);
    for (int pass = 0; pass < 2; ++pass) {
        const char *begin = strstr(source,condition);
        if (!begin) fail("missing active-count value loop");
        while (begin > source && begin[-1] != '\n') --begin;
        int accumulator;
        const char *end = strstr(begin,"\n    }\n");
        const char *load = strstr(begin," = u_series[");
        if (sscanf(begin," for (int _idris_t%d_index",&accumulator) != 1 ||
            !end || !load || load >= end) fail("changed Horner loop");
        fwrite(source,1,begin-source,f);
        fprintf(f,"    vec2 u = _idris_t%d;\n",variable);
        if (dynamic_control) {
            fprintf(f,"    vec2 f = vec2(0.0), g = vec2(0.0);\n"
                      "    for(int i=0; i<33 && i<u_series_count; ++i) {\n"
                      "      f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[i].xy;\n");
            if (!pass) fprintf(f,"      g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[i].zw;\n");
            fprintf(f,"    }\n");
        } else {
            fprintf(f,"    vec2 f = u_series[0].xy;\n");
            if (!pass) fprintf(f,"    vec2 g = u_series[0].zw;\n");
            for (int i = 1; i <= degree; ++i) {
                fprintf(f,"    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[%d].xy;\n",i);
                if (!pass)
                    fprintf(f,"    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[%d].zw;\n",i);
            }
        }
        fprintf(f,"    _idris_t%d = %s;",accumulator,pass?"f":"vec4(f,g)");
        source = end + 6;
    }
    if (strstr(source,condition)) fail("unexpected third value loop");
    fputs(source,f);
    if (fclose(f)) fail("control write");
    char *manual = read_shader(filename);
    GLuint p = program(manual);
    free(manual);
    return p;
}

int main(int argc, char **argv) {
    if (argc != 2) fail("supply generated fragment");
    GLuint vao = setup();
    char *source = read_shader(argv[1]);
    GLuint generated = program(source);
    struct engine engine = regression(generated,vao);
    for (int narrow = 0; narrow <= 1; ++narrow) {
        scene(engine,1,4.0,false,narrow);
        scene(engine,2,4.5,false,narrow);
        scene(engine,1,4.0,true,narrow);
        scene(engine,2,4.5,true,narrow);
    }
    records = output("observations.tsv");
    timings = output("pairs.tsv");
    results = output("summary.tsv");
    fputs("case\tprogram\tmode\tdegree\tfactors\tx\ty\tref_phase\tref_log\tref_order\tref_usable\tphase\tlog\torder\tusable\tphase_error\tlog_error\tresult\n",records);
    fputs("mode\tdegree\tfactors\tpair\tfirst\tgenerated_ms\tunrolled_ms\n",timings);
    fputs("mode\tdegree\tfactors\tpixels\tdifferent_pixels\tmax_lsb\tgenerated_median_ms\tunrolled_median_ms\tmedian_unrolled_over_generated\tunrolled_wins\n",results);
    GLuint texture;
    glGenTextures(1,&texture);
    glBindTexture(GL_TEXTURE_2D,texture);
    glTexStorage2D(GL_TEXTURE_2D,1,GL_RGBA32F,1,1);
    glGenFramebuffers(1,&floats);
    glBindFramebuffer(GL_FRAMEBUFFER,floats);
    glFramebufferTexture2D(GL_FRAMEBUFFER,GL_COLOR_ATTACHMENT0,GL_TEXTURE_2D,texture,0);
    if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) fail("float framebuffer");
    controls(generated);
    const int degrees[] = {2,3,5,6,12,24,32};
    control_name = "unrolled";
    for (unsigned i = 0; i < sizeof degrees ÷ sizeof *degrees; ++i) {
        motion_samples(generated,degrees[i]);
        GLuint manual = specialize(source,degrees[i]);
        for (int factors = 0; factors <= 1; ++factors) {
            for (int mode = 1; mode <= 2; ++mode) {
                struct example ex = example(mode,degrees[i],factors);
                pair(generated,manual,&ex);
            }
        }
        glDeleteProgram(manual);
    }
    if (fclose(timings) || fclose(results)) fail("output write");
    dynamic_control = true;
    control_name = "dynamic";
    timings = output("dynamic-pairs.tsv");
    results = output("dynamic-summary.tsv");
    fputs("mode\tdegree\tfactors\tpair\tfirst\tgenerated_ms\tdynamic_ms\n",timings);
    fputs("mode\tdegree\tfactors\tpixels\tdifferent_pixels\tmax_lsb\tgenerated_median_ms\tdynamic_median_ms\tmedian_dynamic_over_generated\tdynamic_wins\n",results);
    GLuint dynamic = specialize(source,0);
    for (unsigned i = 0; i < sizeof degrees ÷ sizeof *degrees; ++i)
        for (int factors = 0; factors <= 1; ++factors)
            for (int mode = 1; mode <= 2; ++mode) {
                struct example ex = example(mode,degrees[i],factors);
                pair(generated,dynamic,&ex);
            }
    glDeleteProgram(dynamic);
    if (fclose(records) || fclose(timings) || fclose(results)) fail("output write");
    printf("raw_observations=%u max_phase_error=%.9g max_log_error=%.9g combined_failures=%u\n",
           observations,peak_phase,peak_log,failures);
    if (observations != 8612) fail("incomplete numerical corpus");
    glUseProgram(0);
    glDeleteProgram(generated);
    glDeleteFramebuffers(1,&floats);
    glDeleteTextures(1,&texture);
    glDeleteVertexArrays(1,&vao);
    free(source);
    return failures ? EXIT_FAILURE : EXIT_SUCCESS;
}
