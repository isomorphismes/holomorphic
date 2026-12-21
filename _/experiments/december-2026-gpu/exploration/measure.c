#include "holomorphic_walk.c"
#include <assert.h>
#include <stdio.h>

_Static_assert(SEARCH_CANDIDATES == 128 && HOLOMORPHIC_WALK_COEFFICIENT_COUNT == 5 &&
               HOLOMORPHIC_WALK_WORKER_COUNT == 3, "Unexpected dimensions");
typedef float Direction[5][2];

static double circle_rms(Direction d, double radius) {
    const double u = radius / 3.0;
    double power = u, sum = 0;
    for (int k = 0; k < 5; ++k) {
        double re = d[k][0], im = d[k][1];
        sum += (re*re + im*im) * power*power;
        power *= u;
    }
    return sqrt(sum);
}

static double cosine(Direction a, Direction b) {
    double aa=0, bb=0, ab=0;
    for (int k=0; k<5; ++k) for (int j=0; j<2; ++j) {
        double x=a[k][j], y=b[k][j];
        aa+=x*x; bb+=y*y; ab+=x*y;
    }
    return ab/sqrt(aa*bb);
}

static void run_case(int fresh, int uniform) {
    fresh_only = fresh;
    Direction origin={{0}}, heading[3], winner, previous;
    uint32_t stream[3], selector=0xfe777777u;
    double rms[3]={0}, alignment=0, score_sum=0;
    int count=0, pairs=0;
    for (int w=0; w<3; ++w) {
        stream[w]=0x9e3779b9u^(0x85ebca6bu*(uint32_t)(w+1));
        random_direction(stream+w,heading[w]);
    }
    for (int i=0; i<1000; ++i) for (int w=0; w<3; ++w) {
        float score;
        memcpy(previous, heading[w], sizeof(previous));
        memset(batch,0,sizeof(batch));
        search_direction(origin, heading[w], winner, &score, stream+w);
        assert(isfinite(score) && memcmp(winner,heading[w],sizeof(winner))==0);
        for (int k=0; k<128; ++k) assert(fabsf(holomorphic_walk_coefficient_budget(batch[k])-1.0f)<1e-5f);
        const unsigned selected=random_u32(&selector)%128;
        if (uniform) memcpy(heading[w], batch[selected], sizeof(winner));
        if (i) { alignment+=cosine(previous,heading[w]); ++pairs; }
        rms[0]+=circle_rms(heading[w],1.5);
        rms[1]+=circle_rms(heading[w],3);
        rms[2]+=circle_rms(heading[w],6);
        score_sum+=disturbance_score(origin,heading[w]);
        ++count;
    }
    printf("%s\t%s\t%d\t%.8f\t%.8f\t%.8f\t%.8f\t%.8f\n", fresh?"fresh":"retained",
           uniform?"uniform":"minimum", count,rms[0]/count,rms[1]/count,rms[2]/count,
           alignment/pairs,score_sum/count);
}

int main(void) {
    puts("heading\tselection\tsearches\tr1.5\tr3\tr6\tcosine\tscore");
    for (int i=0;i<2;++i) for(int j=0;j<2;++j) run_case(i,j);
}
