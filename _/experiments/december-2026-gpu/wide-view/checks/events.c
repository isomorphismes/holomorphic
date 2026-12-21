#include "analytic_continuation_random.c"
#include <stdio.h>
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
static int failures;
static void check(int condition, const char *test) {
    printf("%s %s\n",condition?"PASS":"FAIL",test);
    failures += !condition;
}
static struct engine scene;
static struct android_app glue;
static void event(int action, int count, float x, float y, float spacing) {
    AInputEvent e = {action, count,{x,x+spacing},{y,y}};
    if (handle_input(&glue,&e)!=1) __builtin_trap();
}
static void reset(void) {
    memset(&scene,0,sizeof scene);
    initialize_state(&scene);
    scene.width=1800;
    scene.height=900;
    scene.dirty=false;
    scene.holomorphic_coefficients[1][1]=0.375f;
    scene.remote_pole_time=0.125f;
    glue.userData=&scene;
}
enum { DOWN=AMOTION_EVENT_ACTION_DOWN, UP=AMOTION_EVENT_ACTION_UP,
       MOVE=AMOTION_EVENT_ACTION_MOVE, CANCEL=AMOTION_EVENT_ACTION_CANCEL,
       SECOND_DOWN=AMOTION_EVENT_ACTION_POINTER_DOWN | (1 << AMOTION_EVENT_ACTION_POINTER_INDEX_SHIFT),
       SECOND_UP=AMOTION_EVENT_ACTION_POINTER_UP | (1 << AMOTION_EVENT_ACTION_POINTER_INDEX_SHIFT) };
static void start_pair(float span) { event(DOWN,1,200,450,0); event(SECOND_DOWN,2,200,450,span); }
static void finish_pair(float span) { event(SECOND_UP,2,200,450,span); event(UP,1,200,450,0); }
int main(void) {
    reset();
    start_pair(1000);
    event(MOVE,2,200,450,600);
    event(MOVE,2,200,450,120);
    printf("wide zoom %.9g\n",scene.zoom);
    check(fabsf(scene.zoom-0.12f)<1e-6f && scene.dirty,"pinch 1000 -> 600 -> 120 pixels");
    check(scene.zero_count==1 && scene.pole_count==1 && scene.zero_positions[0][0]==-0.34f && scene.pole_positions[0][0]==0.34f && scene.holomorphic_coefficients[1][1]==0.375f && scene.remote_pole_time==0.125f,"gesture preserves model");
    finish_pair(120);
    check(!scene.pinching && !scene.suppress_tap && scene.zero_count==1,"pinch release does not insert");
    event(DOWN,1,990.72f,404.64f,0); event(UP,1,990.72f,404.64f,0);
    check(scene.zero_count==2 && fabsf(scene.zero_positions[1][0]-2.0f)<1e-5f && fabsf(scene.zero_positions[1][1]-1.0f)<1e-5f,"next tap places zero at z=2+i in wide view");
    event(DOWN,1,990.72f,404.64f,0); event(MOVE,1,1036.08f,359.28f,0); event(UP,1,1036.08f,359.28f,0);
    check(scene.zero_count==2 && fabsf(scene.zero_positions[1][0]-3.0f)<1e-5f && fabsf(scene.zero_positions[1][1]-2.0f)<1e-5f,"drag uses same wide transform");
    start_pair(120); event(MOVE,2,200,450,1000); finish_pair(1000);
    check(fabsf(scene.zoom-1.0f)<1e-6f,"pinch reverses");
    reset(); start_pair(100); event(MOVE,2,200,450,800); finish_pair(800);
    check(scene.zoom==8.0f,"zoom above former ceiling");
    reset(); start_pair(3); event(MOVE,2,200,450,9);
    check(scene.zoom==1.0f && scene.pinching,"degenerate start rebases at first usable span");
    event(MOVE,2,200,450,18);
    check(scene.zoom==2.0f,"pinch recovers from degenerate start");
    event(MOVE,2,200,450,2); event(MOVE,2,200,450,NAN);
    check(scene.zoom==2.0f,"invalid movement preserves zoom");
    event(CANCEL,2,200,450,0);
    check(!scene.pinching && !scene.suppress_tap && scene.zero_count==1,"cancel preserves factors and resets gesture");
    reset(); scene.performance_frozen_pose=true; start_pair(1000); event(MOVE,2,200,450,120); finish_pair(120);
    check(scene.zoom==1.0f && scene.zero_count==1 && !scene.dirty,"frozen qualification rejects editing");
    printf("failures=%d\n",failures);
    return failures!=0;
}

