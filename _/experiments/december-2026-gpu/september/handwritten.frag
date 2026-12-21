#version 300 es
precision highp float;
precision highp int;

// Renderer-independent Wegert domain-coloring core.
//
// Consumers provide either a complex function value as vec2(real, imag), or
// an accumulated phase and logarithmic modulus.  This file deliberately has
// no #version, precision declaration, uniforms, camera assumptions, or
// zero/pole representation so it can be inserted into another GLSL shader.

const float WEGERT_TAU = 6.28318530717958647692;
const float WEGERT_LOG_10 = 2.30258509299404568402;

float wegert_positive_fract(float value) {
    return value - floor(value);
}

float wegert_srgb_component(float linear_value) {
    float value = max(linear_value, 0.0);
    if (value <= 0.0031308) {
        return 12.92 * value;
    }
    return 1.055 * pow(value, 1.0 / 2.4) - 0.055;
}

// R's hcl() convention is polar CIE L*u*v*.  These constants use D65.
vec3 wegert_hcl_to_srgb(float hue_degrees, float chroma, float lightness) {
    float hue = radians(hue_degrees);
    float u_star = chroma * cos(hue);
    float v_star = chroma * sin(hue);

    const float white_u_prime = 0.19783982482140777;
    const float white_v_prime = 0.46833630293240974;

    float y = lightness > 8.0
        ? pow((lightness + 16.0) / 116.0, 3.0)
        : lightness / 903.2962962962963;

    float u_prime = u_star / (13.0 * lightness) + white_u_prime;
    float v_prime = v_star / (13.0 * lightness) + white_v_prime;

    float x = (9.0 * y * u_prime) / (4.0 * v_prime);
    float z = y * (12.0 - 3.0 * u_prime - 20.0 * v_prime) / (4.0 * v_prime);

    float linear_r =  3.2404542 * x - 1.5371385 * y - 0.4985314 * z;
    float linear_g = -0.9692660 * x + 1.8760108 * y + 0.0415560 * z;
    float linear_b =  0.0556434 * x - 0.2040259 * y + 1.0572252 * z;

    return clamp(vec3(
        wegert_srgb_component(linear_r),
        wegert_srgb_component(linear_g),
        wegert_srgb_component(linear_b)
    ), 0.0, 1.0);
}

vec3 wegert_color_from_phase_log_modulus(float phase, float log_modulus) {
    float hue_degrees = 360.0 * wegert_positive_fract(phase / WEGERT_TAU);
    float log_modulus_band = wegert_positive_fract(log_modulus / WEGERT_LOG_10);

    // Established Wegert constants: chroma 45; L = 66 + 4*band + 3*hue-band.
    float lightness = 66.0
        + 4.0 * log_modulus_band
        + 3.0 * wegert_positive_fract(hue_degrees / 100.0);

    return wegert_hcl_to_srgb(hue_degrees, 45.0, lightness);
}

vec3 wegert_color_complex(vec2 value) {
    float phase = atan(value.y, value.x);
    float log_modulus = log(max(length(value), 1.0e-12));
    return wegert_color_from_phase_log_modulus(phase, log_modulus);
}


#define MAX_FACTORS 32
#define HOLOMORPHIC_COEFFICIENT_COUNT 5
#define REMOTE_POLE_COUNT 24

in vec2 v_ndc;
out vec4 frag_color;

uniform vec2 u_resolution;
uniform int u_zero_count;
uniform int u_pole_count;
uniform vec2 u_zero_positions[MAX_FACTORS];
uniform vec2 u_pole_positions[MAX_FACTORS];
uniform vec2 u_holomorphic_coefficients[HOLOMORPHIC_COEFFICIENT_COUNT];
uniform float u_remote_pole_time;
uniform float u_zoom;
uniform int u_placement_kind;

vec2 complex_multiply(vec2 left, vec2 right) {
    return vec2(
        left.x * right.x - left.y * right.y,
        left.x * right.y + left.y * right.x
    );
}

vec2 holomorphic_q(vec2 z) {
    // Keep the normalization fixed in the mathematical plane rather than tied
    // to zoom, but make the live entire factor large enough to read on a phone.
    vec2 u = z / 3.0;
    vec2 power = u;
    vec2 q = vec2(0.0);
    for (int index = 0; index < HOLOMORPHIC_COEFFICIENT_COUNT; ++index) {
        q += complex_multiply(u_holomorphic_coefficients[index], power);
        power = complex_multiply(power, u);
    }
    return q;
}

float hash1(float x) {
    return fract(sin(x * 127.1 + 31.7) * 43758.5453123);
}

vec2 remote_pole_direction(int index) {
    float k = float(index);
    float angle = 6.2831853 * hash1(k + 0.11);
    return vec2(cos(angle), sin(angle));
}

float remote_pole_radius_scale(int index) {
    float k = float(index);
    return mix(2.75, 4.00, hash1(k + 1.73));
}

float remote_pole_orbit_speed(int index) {
    float k = float(index);
    return mix(0.11, 0.19, hash1(k + 4.37));
}

float remote_pole_handedness(int index) {
    float k = float(index);
    return hash1(k + 7.91) < 0.5 ? -1.0 : 1.0;
}

vec2 remote_pole_position(int index, float view_outer_radius) {
    float k = float(index);
    vec2 initial_direction = remote_pole_direction(index);
    float initial_angle = atan(initial_direction.y, initial_direction.x);
    float angle = initial_angle
        + remote_pole_handedness(index) * remote_pole_orbit_speed(index) * u_remote_pole_time;

    float bend_phase = 6.2831853 * hash1(k + 11.23);
    float radial_bend = 0.22 * sin(2.0 * angle + bend_phase);
    float radius = remote_pole_radius_scale(index) + radial_bend;

    float ellipticity = mix(-0.08, 0.08, hash1(k + 14.67));
    vec2 orbit = vec2(
        (1.0 + ellipticity) * cos(angle),
        (1.0 - ellipticity) * sin(angle)
    );

    return view_outer_radius * radius * orbit;
}

float circle_mask(vec2 point, vec2 center, float radius) {
    return 1.0 - smoothstep(radius - 1.25, radius + 1.25, length(point - center));
}

float ring_mask(vec2 point, vec2 center, float outer_radius, float inner_radius) {
    return max(
        0.0,
        circle_mask(point, center, outer_radius) -
        circle_mask(point, center, inner_radius)
    );
}

float line_mask(vec2 point, vec2 start, vec2 finish, float half_width) {
    vec2 segment = finish - start;
    float denominator = max(dot(segment, segment), 1.0e-6);
    float along = clamp(dot(point - start, segment) / denominator, 0.0, 1.0);
    float distance_to_line = length(point - (start + along * segment));
    return 1.0 - smoothstep(half_width - 1.0, half_width + 1.0, distance_to_line);
}

void main() {
    float pixel_radius = 0.42 * min(u_resolution.x, u_resolution.y) * u_zoom;
    vec2 pixel = gl_FragCoord.xy - 0.5 * u_resolution;
    vec2 z = pixel / pixel_radius;
    float view_outer_radius = length(0.5 * u_resolution) / pixel_radius;

    float phase = 0.0;
    float log_modulus = 0.0;

    // R(z): the explicit meromorphic divisor on the ordinary complex plane.
    for (int index = 0; index < MAX_FACTORS; ++index) {
        if (index >= u_zero_count) break;
        vec2 delta = z - u_zero_positions[index];
        float radius_squared = max(dot(delta, delta), 1.0e-16);
        phase += atan(delta.y, delta.x);
        log_modulus += 0.5 * log(radius_squared);
    }

    for (int index = 0; index < MAX_FACTORS; ++index) {
        if (index >= u_pole_count) break;
        vec2 delta = z - u_pole_positions[index];
        float radius_squared = max(dot(delta, delta), 1.0e-16);
        phase -= atan(delta.y, delta.x);
        log_modulus -= 0.5 * log(radius_squared);
    }

    // Twenty-four additional X singularities stay well outside the circumscribed
    // visible region. They move continuously as the existing live state moves,
    // and every fragment evaluates their meromorphic influence directly.
    for (int index = 0; index < REMOTE_POLE_COUNT; ++index) {
        vec2 pole = remote_pole_position(index, view_outer_radius);
        vec2 delta = z - pole;
        float radius_squared = max(dot(delta, delta), 1.0e-16);
        phase -= atan(delta.y, delta.x);
        log_modulus -= 0.5 * log(radius_squared);
    }

    // H(z) = exp(q(z)) is entire and nonzero, so it changes neither zeros nor
    // poles. Re(q) adds to log modulus and Im(q) adds to phase exactly.
    vec2 q = holomorphic_q(z);
    log_modulus += q.x;
    phase += q.y;

    vec3 color = wegert_color_from_phase_log_modulus(phase, log_modulus);

    // Everything below is interaction overlay, not the value -> Wegert color oracle.
    for (int index = 0; index < MAX_FACTORS; ++index) {
        if (index >= u_zero_count) break;
        vec2 center = 0.5 * u_resolution + u_zero_positions[index] * pixel_radius;
        float mark = ring_mask(gl_FragCoord.xy, center, 9.0, 5.0);
        color = mix(color, vec3(0.04), mark);
        float highlight = ring_mask(gl_FragCoord.xy, center, 6.8, 5.5);
        color = mix(color, vec3(0.98), highlight);
    }

    for (int index = 0; index < MAX_FACTORS; ++index) {
        if (index >= u_pole_count) break;
        vec2 center = 0.5 * u_resolution + u_pole_positions[index] * pixel_radius;
        float pole_mark = max(
            line_mask(
                gl_FragCoord.xy,
                center + vec2(-7.0, -7.0),
                center + vec2(7.0, 7.0),
                2.4
            ),
            line_mask(
                gl_FragCoord.xy,
                center + vec2(-7.0, 7.0),
                center + vec2(7.0, -7.0),
                2.4
            )
        );
        color = mix(color, vec3(0.04), pole_mark);
    }

    float placement_radius = clamp(0.048 * min(u_resolution.x, u_resolution.y), 26.0, 38.0);
    vec2 zero_center = vec2(placement_radius + 16.0, placement_radius + 16.0);
    vec2 pole_center = vec2(
        zero_center.x + 2.0 * placement_radius + 14.0,
        zero_center.y
    );

    bool zero_selected = u_placement_kind == 0;
    bool pole_selected = u_placement_kind == 1;

    float zero_disk = circle_mask(gl_FragCoord.xy, zero_center, placement_radius);
    color = mix(color, zero_selected ? vec3(0.94) : vec3(0.04), zero_disk * 0.86);
    vec3 zero_mark_color = zero_selected ? vec3(0.05) : vec3(0.96);
    float zero_mark = ring_mask(
        gl_FragCoord.xy,
        zero_center,
        placement_radius * 0.40,
        placement_radius * 0.25
    );
    color = mix(color, zero_mark_color, zero_mark);

    float pole_disk = circle_mask(gl_FragCoord.xy, pole_center, placement_radius);
    color = mix(color, pole_selected ? vec3(0.94) : vec3(0.04), pole_disk * 0.86);
    vec3 pole_mark_color = pole_selected ? vec3(0.05) : vec3(0.96);
    float pole_mark = max(
        line_mask(
            gl_FragCoord.xy,
            pole_center + vec2(-9.0, -9.0),
            pole_center + vec2(9.0, 9.0),
            2.2
        ),
        line_mask(
            gl_FragCoord.xy,
            pole_center + vec2(-9.0, 9.0),
            pole_center + vec2(9.0, -9.0),
            2.2
        )
    );
    color = mix(color, pole_mark_color, pole_mark);

    frag_color = vec4(color, 1.0);
}
