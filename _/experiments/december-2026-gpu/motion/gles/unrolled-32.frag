#version 300 es
precision highp float;
precision highp int;

in vec2 v_ndc;
uniform vec2 u_resolution;
uniform int u_zero_count;
uniform int u_pole_count;
uniform vec2 u_zero_positions[32];
uniform vec2 u_pole_positions[32];
uniform vec2 u_remote_pole_positions[24];
uniform vec2 u_holomorphic_coefficients[5];
uniform int u_divisor_count;
uniform vec3 u_divisor_factors[96];
uniform float u_zoom;
uniform int u_placement_kind;
uniform int u_numeric_output;
uniform vec2 u_numeric_point;
uniform int u_field_mode;
uniform int u_series_count;
uniform vec4 u_series[33];
uniform int u_paused;
layout(location = 0) out vec4 _idris_fragColor;

void main() {
  vec2 _idris_t0 = vec2(1.0, 1.0);
  vec2 _idris_t1 = (_idris_t0 + v_ndc);
  vec2 _idris_t2 = (0.5 * _idris_t1);
  float _idris_t3 = _idris_t2.x;
  float _idris_t4 = u_resolution.x;
  float _idris_t5 = (_idris_t3 * _idris_t4);
  float _idris_t6 = floor(_idris_t5);
  float _idris_t7 = (_idris_t6 + 0.5);
  float _idris_t8 = _idris_t2.y;
  float _idris_t9 = u_resolution.y;
  float _idris_t10 = (_idris_t8 * _idris_t9);
  float _idris_t11 = floor(_idris_t10);
  float _idris_t12 = (_idris_t11 + 0.5);
  vec2 _idris_t13 = vec2(_idris_t7, _idris_t12);
  float _idris_t16 = min(_idris_t4, _idris_t9);
  float _idris_t17 = (0.42 * _idris_t16);
  float _idris_t18 = (_idris_t17 * u_zoom);
  float _idris_t19 = (1.0 / _idris_t18);
  vec2 _idris_t20 = (0.5 * u_resolution);
  vec2 _idris_t21 = (_idris_t13 - _idris_t20);
  vec2 _idris_t22 = (_idris_t19 * _idris_t21);
  float _idris_t23 = float(u_numeric_output);
  bool _idris_t24 = (_idris_t23 == 4.0);
  bool _idris_t26;
  if (_idris_t24) {
    _idris_t26 = false;
  } else {
    bool _idris_t27 = (_idris_t23 > 0.0);
    _idris_t26 = _idris_t27;
  }
  bool _idris_t29 = (_idris_t23 == 1.0);
  bool _idris_t31 = (_idris_t23 == 3.0);
  vec2 _idris_t33 = (_idris_t26 ? u_numeric_point : _idris_t22);
  float _idris_t34 = float(u_divisor_count);
  vec3 _idris_t35 = vec3(0.0, 0.0, 0.0);
  vec3 _idris_t36 = _idris_t35;
  for (int _idris_t36_index = 0; _idris_t36_index < 96 && float(_idris_t36_index) < _idris_t34; ++_idris_t36_index) {
    vec3 _idris_t37 = u_divisor_factors[int(float(_idris_t36_index))];
    float _idris_t38 = _idris_t37.x;
    float _idris_t39 = _idris_t37.y;
    vec2 _idris_t40 = vec2(_idris_t38, _idris_t39);
    vec2 _idris_t41 = (_idris_t33 - _idris_t40);
    float _idris_t46 = _idris_t41.x;
    float _idris_t47 = abs(_idris_t46);
    float _idris_t52 = _idris_t41.y;
    float _idris_t53 = abs(_idris_t52);
    float _idris_t54 = min(_idris_t47, _idris_t53);
    float _idris_t67 = max(_idris_t47, _idris_t53);
    bool _idris_t68 = (_idris_t67 > 0.0);
    float _idris_t83 = (_idris_t68 ? _idris_t67 : 1.0);
    float _idris_t84 = (_idris_t54 / _idris_t83);
    float _idris_t114 = _idris_t37.z;
    float _idris_t131 = (_idris_t68 ? 0.0 : _idris_t114);
    float _idris_t132 = (_idris_t84 * _idris_t84);
    float _idris_t133 = (1.0 - _idris_t132);
    float _idris_t134 = (0.0012749174970199104 * _idris_t132);
    float _idris_t135 = (_idris_t134 - 0.007228494741331712);
    float _idris_t136 = (_idris_t135 * _idris_t132);
    float _idris_t137 = (_idris_t136 + 0.019259870761957436);
    float _idris_t138 = (_idris_t137 * _idris_t132);
    float _idris_t139 = (_idris_t138 - 0.033754392723686716);
    float _idris_t140 = (_idris_t139 * _idris_t132);
    float _idris_t141 = (_idris_t140 + 0.047223604046767446);
    float _idris_t142 = (_idris_t141 * _idris_t132);
    float _idris_t143 = (_idris_t142 - 0.06117875757637405);
    float _idris_t144 = (_idris_t143 * _idris_t132);
    float _idris_t145 = (_idris_t144 + 0.08123062555267777);
    float _idris_t146 = (_idris_t145 * _idris_t132);
    float _idris_t147 = (_idris_t146 - 0.11873011472427665);
    float _idris_t148 = (_idris_t147 * _idris_t132);
    float _idris_t149 = (_idris_t148 + 0.214601828118056);
    float _idris_t150 = (_idris_t133 * _idris_t149);
    float _idris_t151 = (0.7853981633974483 + _idris_t150);
    float _idris_t152 = (_idris_t84 * _idris_t151);
    bool _idris_t157 = (_idris_t47 < _idris_t53);
    float _idris_t159 = (1.5707963267948966 - _idris_t152);
    float _idris_t160 = (_idris_t157 ? _idris_t159 : _idris_t152);
    bool _idris_t162 = (_idris_t46 < 0.0);
    float _idris_t164 = (3.141592653589793 - _idris_t160);
    float _idris_t165 = (_idris_t162 ? _idris_t164 : _idris_t160);
    bool _idris_t167 = (_idris_t52 < 0.0);
    float _idris_t169 = (-_idris_t165);
    float _idris_t170 = (_idris_t167 ? _idris_t169 : _idris_t165);
    float _idris_t171 = log(_idris_t83);
    float _idris_t173 = (1.0 + _idris_t132);
    float _idris_t174 = log(_idris_t173);
    float _idris_t175 = (0.5 * _idris_t174);
    float _idris_t176 = (_idris_t171 + _idris_t175);
    float _idris_t177 = (_idris_t114 * _idris_t170);
    float _idris_t178 = (_idris_t114 * _idris_t176);
    vec3 _idris_t179 = vec3(_idris_t177, _idris_t178, _idris_t131);
    vec3 _idris_t180 = (_idris_t36 + _idris_t179);
    float _idris_t181 = (float(_idris_t36_index) + 1.0);
    _idris_t36 = _idris_t180;
  }
  float _idris_t182 = float(u_field_mode);
  float _idris_t183 = float(u_series_count);
  float _idris_t184 = (1.0 / 3.0);
  vec2 _idris_t185 = (_idris_t184 * _idris_t33);
  bool _idris_t186 = (_idris_t182 == 2.0);
  vec4 _idris_t188;
  if (_idris_t186) {
    vec4 _idris_t193 = vec4(0.0, 0.0, 0.0, 0.0);
    vec4 _idris_t194 = _idris_t193;
    vec2 u = _idris_t185;
    vec2 f = u_series[0].xy;
    vec2 g = u_series[0].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[1].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[1].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[2].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[2].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[3].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[3].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[4].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[4].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[5].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[5].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[6].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[6].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[7].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[7].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[8].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[8].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[9].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[9].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[10].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[10].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[11].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[11].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[12].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[12].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[13].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[13].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[14].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[14].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[15].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[15].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[16].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[16].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[17].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[17].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[18].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[18].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[19].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[19].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[20].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[20].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[21].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[21].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[22].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[22].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[23].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[23].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[24].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[24].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[25].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[25].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[26].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[26].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[27].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[27].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[28].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[28].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[29].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[29].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[30].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[30].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[31].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[31].zw;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[32].xy;
    g = vec2(g.x*u.x-g.y*u.y,g.x*u.y+g.y*u.x) + u_series[32].zw;
    _idris_t194 = vec4(f,g);
    float _idris_t239 = _idris_t194.x;
    float _idris_t240 = _idris_t194.y;
    vec2 _idris_t241 = vec2(_idris_t239, _idris_t240);
    vec3 _idris_t242 = vec3(0.0, 0.0, 1.0);
    float _idris_t243 = _idris_t242.x;
    float _idris_t244 = _idris_t242.y;
    vec2 _idris_t245 = vec2(_idris_t243, _idris_t244);
    vec2 _idris_t246 = (_idris_t241 - _idris_t245);
    float _idris_t251 = _idris_t246.x;
    float _idris_t252 = abs(_idris_t251);
    float _idris_t257 = _idris_t246.y;
    float _idris_t258 = abs(_idris_t257);
    float _idris_t259 = min(_idris_t252, _idris_t258);
    float _idris_t272 = max(_idris_t252, _idris_t258);
    bool _idris_t273 = (_idris_t272 > 0.0);
    float _idris_t288 = (_idris_t273 ? _idris_t272 : 1.0);
    float _idris_t289 = (_idris_t259 / _idris_t288);
    float _idris_t319 = _idris_t242.z;
    float _idris_t336 = (_idris_t273 ? 0.0 : _idris_t319);
    float _idris_t337 = (_idris_t289 * _idris_t289);
    float _idris_t338 = (1.0 - _idris_t337);
    float _idris_t339 = (0.0012749174970199104 * _idris_t337);
    float _idris_t340 = (_idris_t339 - 0.007228494741331712);
    float _idris_t341 = (_idris_t340 * _idris_t337);
    float _idris_t342 = (_idris_t341 + 0.019259870761957436);
    float _idris_t343 = (_idris_t342 * _idris_t337);
    float _idris_t344 = (_idris_t343 - 0.033754392723686716);
    float _idris_t345 = (_idris_t344 * _idris_t337);
    float _idris_t346 = (_idris_t345 + 0.047223604046767446);
    float _idris_t347 = (_idris_t346 * _idris_t337);
    float _idris_t348 = (_idris_t347 - 0.06117875757637405);
    float _idris_t349 = (_idris_t348 * _idris_t337);
    float _idris_t350 = (_idris_t349 + 0.08123062555267777);
    float _idris_t351 = (_idris_t350 * _idris_t337);
    float _idris_t352 = (_idris_t351 - 0.11873011472427665);
    float _idris_t353 = (_idris_t352 * _idris_t337);
    float _idris_t354 = (_idris_t353 + 0.214601828118056);
    float _idris_t355 = (_idris_t338 * _idris_t354);
    float _idris_t356 = (0.7853981633974483 + _idris_t355);
    float _idris_t357 = (_idris_t289 * _idris_t356);
    bool _idris_t362 = (_idris_t252 < _idris_t258);
    float _idris_t364 = (1.5707963267948966 - _idris_t357);
    float _idris_t365 = (_idris_t362 ? _idris_t364 : _idris_t357);
    bool _idris_t367 = (_idris_t251 < 0.0);
    float _idris_t369 = (3.141592653589793 - _idris_t365);
    float _idris_t370 = (_idris_t367 ? _idris_t369 : _idris_t365);
    bool _idris_t372 = (_idris_t257 < 0.0);
    float _idris_t374 = (-_idris_t370);
    float _idris_t375 = (_idris_t372 ? _idris_t374 : _idris_t370);
    float _idris_t376 = log(_idris_t288);
    float _idris_t378 = (1.0 + _idris_t337);
    float _idris_t379 = log(_idris_t378);
    float _idris_t380 = (0.5 * _idris_t379);
    float _idris_t381 = (_idris_t376 + _idris_t380);
    float _idris_t382 = (_idris_t319 * _idris_t375);
    float _idris_t383 = (_idris_t319 * _idris_t381);
    vec3 _idris_t384 = vec3(_idris_t382, _idris_t383, _idris_t336);
    float _idris_t385 = _idris_t194.z;
    float _idris_t386 = _idris_t194.w;
    vec2 _idris_t387 = vec2(_idris_t385, _idris_t386);
    float _idris_t388 = (-1.0);
    vec3 _idris_t389 = vec3(0.0, 0.0, _idris_t388);
    float _idris_t390 = _idris_t389.x;
    float _idris_t391 = _idris_t389.y;
    vec2 _idris_t392 = vec2(_idris_t390, _idris_t391);
    vec2 _idris_t393 = (_idris_t387 - _idris_t392);
    float _idris_t398 = _idris_t393.x;
    float _idris_t399 = abs(_idris_t398);
    float _idris_t404 = _idris_t393.y;
    float _idris_t405 = abs(_idris_t404);
    float _idris_t406 = min(_idris_t399, _idris_t405);
    float _idris_t419 = max(_idris_t399, _idris_t405);
    bool _idris_t420 = (_idris_t419 > 0.0);
    float _idris_t435 = (_idris_t420 ? _idris_t419 : 1.0);
    float _idris_t436 = (_idris_t406 / _idris_t435);
    float _idris_t466 = _idris_t389.z;
    float _idris_t483 = (_idris_t420 ? 0.0 : _idris_t466);
    float _idris_t484 = (_idris_t436 * _idris_t436);
    float _idris_t485 = (1.0 - _idris_t484);
    float _idris_t486 = (0.0012749174970199104 * _idris_t484);
    float _idris_t487 = (_idris_t486 - 0.007228494741331712);
    float _idris_t488 = (_idris_t487 * _idris_t484);
    float _idris_t489 = (_idris_t488 + 0.019259870761957436);
    float _idris_t490 = (_idris_t489 * _idris_t484);
    float _idris_t491 = (_idris_t490 - 0.033754392723686716);
    float _idris_t492 = (_idris_t491 * _idris_t484);
    float _idris_t493 = (_idris_t492 + 0.047223604046767446);
    float _idris_t494 = (_idris_t493 * _idris_t484);
    float _idris_t495 = (_idris_t494 - 0.06117875757637405);
    float _idris_t496 = (_idris_t495 * _idris_t484);
    float _idris_t497 = (_idris_t496 + 0.08123062555267777);
    float _idris_t498 = (_idris_t497 * _idris_t484);
    float _idris_t499 = (_idris_t498 - 0.11873011472427665);
    float _idris_t500 = (_idris_t499 * _idris_t484);
    float _idris_t501 = (_idris_t500 + 0.214601828118056);
    float _idris_t502 = (_idris_t485 * _idris_t501);
    float _idris_t503 = (0.7853981633974483 + _idris_t502);
    float _idris_t504 = (_idris_t436 * _idris_t503);
    bool _idris_t509 = (_idris_t399 < _idris_t405);
    float _idris_t511 = (1.5707963267948966 - _idris_t504);
    float _idris_t512 = (_idris_t509 ? _idris_t511 : _idris_t504);
    bool _idris_t514 = (_idris_t398 < 0.0);
    float _idris_t516 = (3.141592653589793 - _idris_t512);
    float _idris_t517 = (_idris_t514 ? _idris_t516 : _idris_t512);
    bool _idris_t519 = (_idris_t404 < 0.0);
    float _idris_t521 = (-_idris_t517);
    float _idris_t522 = (_idris_t519 ? _idris_t521 : _idris_t517);
    float _idris_t523 = log(_idris_t435);
    float _idris_t525 = (1.0 + _idris_t484);
    float _idris_t526 = log(_idris_t525);
    float _idris_t527 = (0.5 * _idris_t526);
    float _idris_t528 = (_idris_t523 + _idris_t527);
    float _idris_t529 = (_idris_t466 * _idris_t522);
    float _idris_t530 = (_idris_t466 * _idris_t528);
    vec3 _idris_t531 = vec3(_idris_t529, _idris_t530, _idris_t483);
    float _idris_t532 = _idris_t384.z;
    float _idris_t533 = _idris_t531.z;
    float _idris_t534 = (_idris_t532 + _idris_t533);
    vec3 _idris_t535 = (_idris_t384 + _idris_t531);
    vec3 _idris_t536 = (_idris_t36 + _idris_t535);
    float _idris_t539 = (_idris_t532 * _idris_t533);
    bool _idris_t540 = (_idris_t539 < 0.0);
    float _idris_t542 = (_idris_t540 ? 0.0 : 1.0);
    float _idris_t543 = _idris_t36.z;
    float _idris_t544 = (_idris_t543 * _idris_t534);
    bool _idris_t545 = (_idris_t544 < 0.0);
    vec4 _idris_t547;
    if (_idris_t545) {
      float _idris_t552 = (_idris_t183 - 1.0);
      vec4 _idris_t554 = _idris_t193;
      for (int _idris_t554_index = 0; _idris_t554_index < 33 && float(_idris_t554_index) < _idris_t552; ++_idris_t554_index) {
        float _idris_t555 = (_idris_t552 - float(_idris_t554_index));
        float _idris_t556 = (_idris_t555 / 3.0);
        vec4 _idris_t557 = u_series[int(float(_idris_t554_index))];
        vec4 _idris_t558 = (_idris_t556 * _idris_t557);
        float _idris_t559 = _idris_t554.x;
        float _idris_t560 = _idris_t554.y;
        vec2 _idris_t561 = vec2(_idris_t559, _idris_t560);
        float _idris_t562 = _idris_t561.x;
        float _idris_t563 = _idris_t185.x;
        float _idris_t564 = (_idris_t562 * _idris_t563);
        float _idris_t565 = _idris_t561.y;
        float _idris_t566 = _idris_t185.y;
        float _idris_t567 = (_idris_t565 * _idris_t566);
        float _idris_t568 = (_idris_t564 - _idris_t567);
        float _idris_t571 = (_idris_t562 * _idris_t566);
        float _idris_t574 = (_idris_t565 * _idris_t563);
        float _idris_t575 = (_idris_t571 + _idris_t574);
        vec2 _idris_t576 = vec2(_idris_t568, _idris_t575);
        float _idris_t577 = _idris_t554.z;
        float _idris_t578 = _idris_t554.w;
        vec2 _idris_t579 = vec2(_idris_t577, _idris_t578);
        float _idris_t580 = _idris_t579.x;
        float _idris_t582 = (_idris_t580 * _idris_t563);
        float _idris_t583 = _idris_t579.y;
        float _idris_t585 = (_idris_t583 * _idris_t566);
        float _idris_t586 = (_idris_t582 - _idris_t585);
        float _idris_t589 = (_idris_t580 * _idris_t566);
        float _idris_t592 = (_idris_t583 * _idris_t563);
        float _idris_t593 = (_idris_t589 + _idris_t592);
        vec2 _idris_t594 = vec2(_idris_t586, _idris_t593);
        float _idris_t595 = _idris_t576.x;
        float _idris_t596 = _idris_t576.y;
        float _idris_t597 = _idris_t594.x;
        float _idris_t598 = _idris_t594.y;
        vec4 _idris_t599 = vec4(_idris_t595, _idris_t596, _idris_t597, _idris_t598);
        vec4 _idris_t600 = (_idris_t599 + _idris_t558);
        float _idris_t601 = (float(_idris_t554_index) + 1.0);
        _idris_t554 = _idris_t600;
      }
      bool _idris_t602 = (_idris_t534 > 0.0);
      vec2 _idris_t604;
      if (_idris_t602) {
        float _idris_t608 = _idris_t554.x;
        float _idris_t609 = _idris_t554.y;
        vec2 _idris_t610 = vec2(_idris_t608, _idris_t609);
        _idris_t604 = _idris_t610;
      } else {
        float _idris_t605 = _idris_t554.z;
        float _idris_t606 = _idris_t554.w;
        vec2 _idris_t607 = vec2(_idris_t605, _idris_t606);
        _idris_t604 = _idris_t607;
      }
      vec3 _idris_t611 = vec3(0.0, 0.0, _idris_t534);
      float _idris_t612 = _idris_t611.x;
      float _idris_t613 = _idris_t611.y;
      vec2 _idris_t614 = vec2(_idris_t612, _idris_t613);
      vec2 _idris_t615 = (_idris_t604 - _idris_t614);
      float _idris_t620 = _idris_t615.x;
      float _idris_t621 = abs(_idris_t620);
      float _idris_t626 = _idris_t615.y;
      float _idris_t627 = abs(_idris_t626);
      float _idris_t628 = min(_idris_t621, _idris_t627);
      float _idris_t641 = max(_idris_t621, _idris_t627);
      bool _idris_t642 = (_idris_t641 > 0.0);
      float _idris_t657 = (_idris_t642 ? _idris_t641 : 1.0);
      float _idris_t658 = (_idris_t628 / _idris_t657);
      float _idris_t688 = _idris_t611.z;
      float _idris_t705 = (_idris_t642 ? 0.0 : _idris_t688);
      float _idris_t706 = (_idris_t658 * _idris_t658);
      float _idris_t707 = (1.0 - _idris_t706);
      float _idris_t708 = (0.0012749174970199104 * _idris_t706);
      float _idris_t709 = (_idris_t708 - 0.007228494741331712);
      float _idris_t710 = (_idris_t709 * _idris_t706);
      float _idris_t711 = (_idris_t710 + 0.019259870761957436);
      float _idris_t712 = (_idris_t711 * _idris_t706);
      float _idris_t713 = (_idris_t712 - 0.033754392723686716);
      float _idris_t714 = (_idris_t713 * _idris_t706);
      float _idris_t715 = (_idris_t714 + 0.047223604046767446);
      float _idris_t716 = (_idris_t715 * _idris_t706);
      float _idris_t717 = (_idris_t716 - 0.06117875757637405);
      float _idris_t718 = (_idris_t717 * _idris_t706);
      float _idris_t719 = (_idris_t718 + 0.08123062555267777);
      float _idris_t720 = (_idris_t719 * _idris_t706);
      float _idris_t721 = (_idris_t720 - 0.11873011472427665);
      float _idris_t722 = (_idris_t721 * _idris_t706);
      float _idris_t723 = (_idris_t722 + 0.214601828118056);
      float _idris_t724 = (_idris_t707 * _idris_t723);
      float _idris_t725 = (0.7853981633974483 + _idris_t724);
      float _idris_t726 = (_idris_t658 * _idris_t725);
      bool _idris_t731 = (_idris_t621 < _idris_t627);
      float _idris_t733 = (1.5707963267948966 - _idris_t726);
      float _idris_t734 = (_idris_t731 ? _idris_t733 : _idris_t726);
      bool _idris_t736 = (_idris_t620 < 0.0);
      float _idris_t738 = (3.141592653589793 - _idris_t734);
      float _idris_t739 = (_idris_t736 ? _idris_t738 : _idris_t734);
      bool _idris_t741 = (_idris_t626 < 0.0);
      float _idris_t743 = (-_idris_t739);
      float _idris_t744 = (_idris_t741 ? _idris_t743 : _idris_t739);
      float _idris_t745 = log(_idris_t657);
      float _idris_t747 = (1.0 + _idris_t706);
      float _idris_t748 = log(_idris_t747);
      float _idris_t749 = (0.5 * _idris_t748);
      float _idris_t750 = (_idris_t745 + _idris_t749);
      float _idris_t751 = (_idris_t688 * _idris_t744);
      float _idris_t752 = (_idris_t688 * _idris_t750);
      vec3 _idris_t753 = vec3(_idris_t751, _idris_t752, _idris_t705);
      float _idris_t754 = _idris_t536.x;
      float _idris_t755 = _idris_t753.x;
      float _idris_t756 = (_idris_t754 + _idris_t755);
      float _idris_t757 = _idris_t536.y;
      float _idris_t758 = _idris_t753.y;
      float _idris_t759 = (_idris_t757 + _idris_t758);
      float _idris_t760 = _idris_t536.z;
      float _idris_t761 = _idris_t753.z;
      bool _idris_t762 = (_idris_t761 == 0.0);
      float _idris_t764 = (_idris_t762 ? _idris_t542 : 0.0);
      vec4 _idris_t765 = vec4(_idris_t756, _idris_t759, _idris_t760, _idris_t764);
      _idris_t547 = _idris_t765;
    } else {
      float _idris_t548 = _idris_t536.x;
      float _idris_t549 = _idris_t536.y;
      float _idris_t550 = _idris_t536.z;
      vec4 _idris_t551 = vec4(_idris_t548, _idris_t549, _idris_t550, _idris_t542);
      _idris_t547 = _idris_t551;
    }
    _idris_t188 = _idris_t547;
  } else {
    float _idris_t189 = _idris_t36.x;
    float _idris_t190 = _idris_t36.y;
    float _idris_t191 = _idris_t36.z;
    vec4 _idris_t192 = vec4(_idris_t189, _idris_t190, _idris_t191, 1.0);
    _idris_t188 = _idris_t192;
  }
  float _idris_t766 = _idris_t188.x;
  float _idris_t767 = _idris_t188.y;
  float _idris_t768 = _idris_t188.z;
  vec3 _idris_t769 = vec3(_idris_t766, _idris_t767, _idris_t768);
  bool _idris_t770 = (_idris_t182 == 1.0);
  vec2 _idris_t772;
  if (_idris_t770) {
    vec2 _idris_t863 = vec2(0.0, 0.0);
    vec2 _idris_t864 = _idris_t863;
    vec2 u = _idris_t185;
    vec2 f = u_series[0].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[1].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[2].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[3].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[4].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[5].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[6].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[7].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[8].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[9].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[10].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[11].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[12].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[13].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[14].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[15].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[16].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[17].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[18].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[19].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[20].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[21].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[22].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[23].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[24].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[25].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[26].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[27].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[28].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[29].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[30].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[31].xy;
    f = vec2(f.x*u.x-f.y*u.y,f.x*u.y+f.y*u.x) + u_series[32].xy;
    _idris_t864 = f;
    _idris_t772 = _idris_t864;
  } else {
    vec2 _idris_t775;
    if (_idris_t186) {
      vec2 _idris_t862 = vec2(0.0, 0.0);
      _idris_t775 = _idris_t862;
    } else {
      vec2 _idris_t778 = u_holomorphic_coefficients[int(0.0)];
      vec2 _idris_t779 = u_holomorphic_coefficients[int(1.0)];
      vec2 _idris_t780 = u_holomorphic_coefficients[int(2.0)];
      vec2 _idris_t781 = u_holomorphic_coefficients[int(3.0)];
      vec2 _idris_t782 = u_holomorphic_coefficients[int(4.0)];
      float _idris_t783 = _idris_t185.x;
      float _idris_t784 = _idris_t782.x;
      float _idris_t785 = (_idris_t783 * _idris_t784);
      float _idris_t786 = _idris_t185.y;
      float _idris_t787 = _idris_t782.y;
      float _idris_t788 = (_idris_t786 * _idris_t787);
      float _idris_t789 = (_idris_t785 - _idris_t788);
      float _idris_t792 = (_idris_t783 * _idris_t787);
      float _idris_t795 = (_idris_t786 * _idris_t784);
      float _idris_t796 = (_idris_t792 + _idris_t795);
      vec2 _idris_t797 = vec2(_idris_t789, _idris_t796);
      vec2 _idris_t798 = (_idris_t781 + _idris_t797);
      float _idris_t800 = _idris_t798.x;
      float _idris_t801 = (_idris_t783 * _idris_t800);
      float _idris_t803 = _idris_t798.y;
      float _idris_t804 = (_idris_t786 * _idris_t803);
      float _idris_t805 = (_idris_t801 - _idris_t804);
      float _idris_t808 = (_idris_t783 * _idris_t803);
      float _idris_t811 = (_idris_t786 * _idris_t800);
      float _idris_t812 = (_idris_t808 + _idris_t811);
      vec2 _idris_t813 = vec2(_idris_t805, _idris_t812);
      vec2 _idris_t814 = (_idris_t780 + _idris_t813);
      float _idris_t816 = _idris_t814.x;
      float _idris_t817 = (_idris_t783 * _idris_t816);
      float _idris_t819 = _idris_t814.y;
      float _idris_t820 = (_idris_t786 * _idris_t819);
      float _idris_t821 = (_idris_t817 - _idris_t820);
      float _idris_t824 = (_idris_t783 * _idris_t819);
      float _idris_t827 = (_idris_t786 * _idris_t816);
      float _idris_t828 = (_idris_t824 + _idris_t827);
      vec2 _idris_t829 = vec2(_idris_t821, _idris_t828);
      vec2 _idris_t830 = (_idris_t779 + _idris_t829);
      float _idris_t832 = _idris_t830.x;
      float _idris_t833 = (_idris_t783 * _idris_t832);
      float _idris_t835 = _idris_t830.y;
      float _idris_t836 = (_idris_t786 * _idris_t835);
      float _idris_t837 = (_idris_t833 - _idris_t836);
      float _idris_t840 = (_idris_t783 * _idris_t835);
      float _idris_t843 = (_idris_t786 * _idris_t832);
      float _idris_t844 = (_idris_t840 + _idris_t843);
      vec2 _idris_t845 = vec2(_idris_t837, _idris_t844);
      vec2 _idris_t846 = (_idris_t778 + _idris_t845);
      float _idris_t848 = _idris_t846.x;
      float _idris_t849 = (_idris_t783 * _idris_t848);
      float _idris_t851 = _idris_t846.y;
      float _idris_t852 = (_idris_t786 * _idris_t851);
      float _idris_t853 = (_idris_t849 - _idris_t852);
      float _idris_t856 = (_idris_t783 * _idris_t851);
      float _idris_t859 = (_idris_t786 * _idris_t848);
      float _idris_t860 = (_idris_t856 + _idris_t859);
      vec2 _idris_t861 = vec2(_idris_t853, _idris_t860);
      _idris_t775 = _idris_t861;
    }
    _idris_t772 = _idris_t775;
  }
  float _idris_t886 = _idris_t772.y;
  float _idris_t888 = (_idris_t886 / 6.283185307179586);
  float _idris_t889 = floor(_idris_t888);
  float _idris_t890 = (6.283185307179586 * _idris_t889);
  float _idris_t891 = (_idris_t886 - _idris_t890);
  float _idris_t892 = _idris_t772.x;
  float _idris_t894 = (_idris_t892 / 2.302585092994046);
  float _idris_t895 = floor(_idris_t894);
  float _idris_t896 = (2.302585092994046 * _idris_t895);
  float _idris_t897 = (_idris_t892 - _idris_t896);
  float _idris_t898 = _idris_t769.x;
  float _idris_t899 = (_idris_t891 + _idris_t898);
  float _idris_t900 = _idris_t769.y;
  float _idris_t901 = (_idris_t897 + _idris_t900);
  vec2 _idris_t902 = vec2(_idris_t899, _idris_t901);
  float _idris_t903 = _idris_t902.x;
  float _idris_t904 = _idris_t902.y;
  float _idris_t905 = (_idris_t903 / 6.283185307179586);
  float _idris_t906 = floor(_idris_t905);
  float _idris_t907 = (_idris_t905 - _idris_t906);
  float _idris_t908 = (360.0 * _idris_t907);
  float _idris_t909 = (_idris_t904 / 2.302585092994046);
  float _idris_t910 = floor(_idris_t909);
  float _idris_t911 = (_idris_t909 - _idris_t910);
  float _idris_t912 = (4.0 * _idris_t911);
  float _idris_t913 = (66.0 + _idris_t912);
  float _idris_t914 = (_idris_t908 / 100.0);
  float _idris_t915 = floor(_idris_t914);
  float _idris_t916 = (_idris_t914 - _idris_t915);
  float _idris_t917 = (3.0 * _idris_t916);
  float _idris_t918 = (_idris_t913 + _idris_t917);
  float _idris_t919 = (_idris_t908 * 3.141592653589793);
  float _idris_t920 = (_idris_t919 / 180.0);
  float _idris_t921 = cos(_idris_t920);
  float _idris_t922 = (45.0 * _idris_t921);
  float _idris_t923 = sin(_idris_t920);
  float _idris_t924 = (45.0 * _idris_t923);
  bool _idris_t925 = (_idris_t918 > 8.0);
  float _idris_t927;
  if (_idris_t925) {
    float _idris_t929 = (_idris_t918 + 16.0);
    float _idris_t930 = (_idris_t929 / 116.0);
    float _idris_t931 = pow(_idris_t930, 3.0);
    _idris_t927 = _idris_t931;
  } else {
    float _idris_t928 = (_idris_t918 / 903.2962962962963);
    _idris_t927 = _idris_t928;
  }
  float _idris_t932 = (13.0 * _idris_t918);
  float _idris_t933 = (_idris_t922 / _idris_t932);
  float _idris_t934 = (_idris_t933 + 0.19783982482140777);
  float _idris_t936 = (_idris_t924 / _idris_t932);
  float _idris_t937 = (_idris_t936 + 0.46833630293240974);
  float _idris_t938 = (9.0 * _idris_t927);
  float _idris_t939 = (_idris_t938 * _idris_t934);
  float _idris_t940 = (4.0 * _idris_t937);
  float _idris_t941 = (_idris_t939 / _idris_t940);
  float _idris_t942 = (3.0 * _idris_t934);
  float _idris_t943 = (12.0 - _idris_t942);
  float _idris_t944 = (20.0 * _idris_t937);
  float _idris_t945 = (_idris_t943 - _idris_t944);
  float _idris_t946 = (_idris_t927 * _idris_t945);
  float _idris_t948 = (_idris_t946 / _idris_t940);
  float _idris_t949 = (3.2404542 * _idris_t941);
  float _idris_t950 = (1.5371385 * _idris_t927);
  float _idris_t951 = (_idris_t949 - _idris_t950);
  float _idris_t952 = (0.4985314 * _idris_t948);
  float _idris_t953 = (_idris_t951 - _idris_t952);
  float _idris_t954 = (-0.969266);
  float _idris_t955 = (_idris_t954 * _idris_t941);
  float _idris_t956 = (1.8760108 * _idris_t927);
  float _idris_t957 = (_idris_t955 + _idris_t956);
  float _idris_t958 = (0.041556 * _idris_t948);
  float _idris_t959 = (_idris_t957 + _idris_t958);
  float _idris_t960 = (0.0556434 * _idris_t941);
  float _idris_t961 = (0.2040259 * _idris_t927);
  float _idris_t962 = (_idris_t960 - _idris_t961);
  float _idris_t963 = (1.0572252 * _idris_t948);
  float _idris_t964 = (_idris_t962 + _idris_t963);
  float _idris_t965 = max(_idris_t953, 0.0);
  bool _idris_t966 = (_idris_t965 <= 0.0031308);
  float _idris_t968;
  if (_idris_t966) {
    float _idris_t973 = (12.92 * _idris_t965);
    _idris_t968 = _idris_t973;
  } else {
    float _idris_t969 = (1.0 / 2.4);
    float _idris_t970 = pow(_idris_t965, _idris_t969);
    float _idris_t971 = (1.055 * _idris_t970);
    float _idris_t972 = (_idris_t971 - 0.055);
    _idris_t968 = _idris_t972;
  }
  float _idris_t974 = clamp(_idris_t968, 0.0, 1.0);
  float _idris_t975 = max(_idris_t959, 0.0);
  bool _idris_t976 = (_idris_t975 <= 0.0031308);
  float _idris_t978;
  if (_idris_t976) {
    float _idris_t983 = (12.92 * _idris_t975);
    _idris_t978 = _idris_t983;
  } else {
    float _idris_t979 = (1.0 / 2.4);
    float _idris_t980 = pow(_idris_t975, _idris_t979);
    float _idris_t981 = (1.055 * _idris_t980);
    float _idris_t982 = (_idris_t981 - 0.055);
    _idris_t978 = _idris_t982;
  }
  float _idris_t984 = clamp(_idris_t978, 0.0, 1.0);
  float _idris_t985 = max(_idris_t964, 0.0);
  bool _idris_t986 = (_idris_t985 <= 0.0031308);
  float _idris_t988;
  if (_idris_t986) {
    float _idris_t993 = (12.92 * _idris_t985);
    _idris_t988 = _idris_t993;
  } else {
    float _idris_t989 = (1.0 / 2.4);
    float _idris_t990 = pow(_idris_t985, _idris_t989);
    float _idris_t991 = (1.055 * _idris_t990);
    float _idris_t992 = (_idris_t991 - 0.055);
    _idris_t988 = _idris_t992;
  }
  float _idris_t994 = clamp(_idris_t988, 0.0, 1.0);
  vec3 _idris_t995 = vec3(_idris_t974, _idris_t984, _idris_t994);
  float _idris_t996 = _idris_t769.z;
  bool _idris_t997 = (_idris_t996 > 0.0);
  vec3 _idris_t999;
  if (_idris_t997) {
    _idris_t999 = _idris_t35;
  } else {
    bool _idris_t1001 = (_idris_t996 < 0.0);
    vec3 _idris_t1003;
    if (_idris_t1001) {
      vec3 _idris_t1004 = vec3(1.0, 1.0, 1.0);
      _idris_t1003 = _idris_t1004;
    } else {
      _idris_t1003 = _idris_t995;
    }
    _idris_t999 = _idris_t1003;
  }
  vec4 _idris_t1006;
  if (_idris_t29) {
    float _idris_t1498 = (_idris_t898 + _idris_t886);
    float _idris_t1501 = (_idris_t900 + _idris_t892);
    float _idris_t1502 = abs(_idris_t1498);
    bool _idris_t1503 = (_idris_t1502 <= 3.4028234663852886e38);
    float _idris_t1505 = (_idris_t1503 ? 1.0 : 0.0);
    float _idris_t1506 = abs(_idris_t1501);
    bool _idris_t1507 = (_idris_t1506 <= 3.4028234663852886e38);
    float _idris_t1509 = (_idris_t1507 ? 1.0 : 0.0);
    float _idris_t1510 = (_idris_t1505 * _idris_t1509);
    float _idris_t1512 = abs(_idris_t892);
    bool _idris_t1513 = (_idris_t1512 <= 3.4028234663852886e38);
    float _idris_t1515 = (_idris_t1513 ? 1.0 : 0.0);
    float _idris_t1516 = (_idris_t1510 * _idris_t1515);
    float _idris_t1518 = abs(_idris_t886);
    bool _idris_t1519 = (_idris_t1518 <= 3.4028234663852886e38);
    float _idris_t1521 = (_idris_t1519 ? 1.0 : 0.0);
    float _idris_t1522 = (_idris_t1516 * _idris_t1521);
    float _idris_t1525 = abs(_idris_t898);
    bool _idris_t1526 = (_idris_t1525 > 0.0);
    float _idris_t1528;
    if (_idris_t1526) {
      float _idris_t1531 = (_idris_t1518 * 2.9802322387695313e-8);
      bool _idris_t1532 = (_idris_t1525 < _idris_t1531);
      float _idris_t1534;
      if (_idris_t1532) {
        _idris_t1534 = 0.0;
      } else {
        bool _idris_t1535 = (_idris_t1498 == _idris_t886);
        float _idris_t1537 = (_idris_t1535 ? 0.0 : 1.0);
        _idris_t1534 = _idris_t1537;
      }
      _idris_t1528 = _idris_t1534;
    } else {
      _idris_t1528 = 1.0;
    }
    float _idris_t1538 = (_idris_t1522 * _idris_t1528);
    float _idris_t1541 = abs(_idris_t900);
    bool _idris_t1542 = (_idris_t1541 > 0.0);
    float _idris_t1544;
    if (_idris_t1542) {
      float _idris_t1547 = (_idris_t1512 * 2.9802322387695313e-8);
      bool _idris_t1548 = (_idris_t1541 < _idris_t1547);
      float _idris_t1550;
      if (_idris_t1548) {
        _idris_t1550 = 0.0;
      } else {
        bool _idris_t1551 = (_idris_t1501 == _idris_t892);
        float _idris_t1553 = (_idris_t1551 ? 0.0 : 1.0);
        _idris_t1550 = _idris_t1553;
      }
      _idris_t1544 = _idris_t1550;
    } else {
      _idris_t1544 = 1.0;
    }
    float _idris_t1554 = (_idris_t1538 * _idris_t1544);
    vec4 _idris_t1556 = vec4(_idris_t1498, _idris_t1501, _idris_t996, _idris_t1554);
    float _idris_t1557 = _idris_t1556.x;
    float _idris_t1558 = _idris_t1556.y;
    float _idris_t1559 = _idris_t1556.z;
    float _idris_t1560 = _idris_t188.w;
    float _idris_t1561 = _idris_t1556.w;
    float _idris_t1562 = (_idris_t1560 * _idris_t1561);
    vec4 _idris_t1563 = vec4(_idris_t1557, _idris_t1558, _idris_t1559, _idris_t1562);
    _idris_t1006 = _idris_t1563;
  } else {
    vec4 _idris_t1007;
    if (_idris_t31) {
      float _idris_t1477 = abs(_idris_t903);
      bool _idris_t1478 = (_idris_t1477 <= 3.4028234663852886e38);
      float _idris_t1480 = (_idris_t1478 ? 1.0 : 0.0);
      float _idris_t1482 = abs(_idris_t904);
      bool _idris_t1483 = (_idris_t1482 <= 3.4028234663852886e38);
      float _idris_t1485 = (_idris_t1483 ? 1.0 : 0.0);
      float _idris_t1486 = (_idris_t1480 * _idris_t1485);
      float _idris_t1488 = abs(_idris_t996);
      bool _idris_t1489 = (_idris_t1488 <= 3.4028234663852886e38);
      float _idris_t1491 = (_idris_t1489 ? 1.0 : 0.0);
      float _idris_t1492 = (_idris_t1486 * _idris_t1491);
      float _idris_t1493 = _idris_t188.w;
      float _idris_t1494 = (_idris_t1492 * _idris_t1493);
      vec4 _idris_t1495 = vec4(_idris_t903, _idris_t904, _idris_t996, _idris_t1494);
      _idris_t1007 = _idris_t1495;
    } else {
      bool _idris_t1008 = (_idris_t23 > 0.0);
      vec4 _idris_t1010;
      if (_idris_t1008) {
        float _idris_t1469 = _idris_t999.x;
        float _idris_t1470 = _idris_t999.y;
        float _idris_t1471 = _idris_t999.z;
        vec4 _idris_t1472 = vec4(_idris_t1469, _idris_t1470, _idris_t1471, 1.0);
        _idris_t1010 = _idris_t1472;
      } else {
        float _idris_t1011 = float(u_zero_count);
        vec3 _idris_t1012 = _idris_t999;
        for (int _idris_t1012_index = 0; _idris_t1012_index < 32 && float(_idris_t1012_index) < _idris_t1011; ++_idris_t1012_index) {
          vec2 _idris_t1014 = u_zero_positions[int(float(_idris_t1012_index))];
          vec2 _idris_t1015 = (_idris_t18 * _idris_t1014);
          vec2 _idris_t1016 = (_idris_t20 + _idris_t1015);
          float _idris_t1017 = (9.0 - 1.25);
          float _idris_t1018 = (9.0 + 1.25);
          vec2 _idris_t1019 = (_idris_t13 - _idris_t1016);
          float _idris_t1020 = length(_idris_t1019);
          float _idris_t1021 = smoothstep(_idris_t1017, _idris_t1018, _idris_t1020);
          float _idris_t1022 = (1.0 - _idris_t1021);
          float _idris_t1023 = (5.0 - 1.25);
          float _idris_t1024 = (5.0 + 1.25);
          float _idris_t1027 = smoothstep(_idris_t1023, _idris_t1024, _idris_t1020);
          float _idris_t1028 = (1.0 - _idris_t1027);
          float _idris_t1029 = (_idris_t1022 - _idris_t1028);
          float _idris_t1030 = max(0.0, _idris_t1029);
          vec3 _idris_t1031 = vec3(0.04, 0.04, 0.04);
          float _idris_t1032 = (1.0 - _idris_t1030);
          vec3 _idris_t1033 = (_idris_t1032 * _idris_t1012);
          vec3 _idris_t1034 = (_idris_t1030 * _idris_t1031);
          vec3 _idris_t1035 = (_idris_t1033 + _idris_t1034);
          float _idris_t1036 = (6.8 - 1.25);
          float _idris_t1037 = (6.8 + 1.25);
          float _idris_t1040 = smoothstep(_idris_t1036, _idris_t1037, _idris_t1020);
          float _idris_t1041 = (1.0 - _idris_t1040);
          float _idris_t1042 = (5.5 - 1.25);
          float _idris_t1043 = (5.5 + 1.25);
          float _idris_t1046 = smoothstep(_idris_t1042, _idris_t1043, _idris_t1020);
          float _idris_t1047 = (1.0 - _idris_t1046);
          float _idris_t1048 = (_idris_t1041 - _idris_t1047);
          float _idris_t1049 = max(0.0, _idris_t1048);
          vec3 _idris_t1050 = vec3(0.98, 0.98, 0.98);
          float _idris_t1051 = (1.0 - _idris_t1049);
          vec3 _idris_t1052 = (_idris_t1051 * _idris_t1035);
          vec3 _idris_t1053 = (_idris_t1049 * _idris_t1050);
          vec3 _idris_t1054 = (_idris_t1052 + _idris_t1053);
          float _idris_t1055 = (float(_idris_t1012_index) + 1.0);
          _idris_t1012 = _idris_t1054;
        }
        float _idris_t1056 = float(u_pole_count);
        vec3 _idris_t1057 = _idris_t1012;
        for (int _idris_t1057_index = 0; _idris_t1057_index < 32 && float(_idris_t1057_index) < _idris_t1056; ++_idris_t1057_index) {
          vec2 _idris_t1059 = u_pole_positions[int(float(_idris_t1057_index))];
          vec2 _idris_t1060 = (_idris_t18 * _idris_t1059);
          vec2 _idris_t1061 = (_idris_t20 + _idris_t1060);
          float _idris_t1062 = (-7.0);
          vec2 _idris_t1064 = vec2(_idris_t1062, _idris_t1062);
          vec2 _idris_t1065 = (_idris_t1061 + _idris_t1064);
          vec2 _idris_t1066 = vec2(7.0, 7.0);
          vec2 _idris_t1067 = (_idris_t1061 + _idris_t1066);
          vec2 _idris_t1068 = (_idris_t1067 - _idris_t1065);
          float _idris_t1069 = dot(_idris_t1068, _idris_t1068);
          float _idris_t1070 = max(_idris_t1069, 1e-6);
          vec2 _idris_t1071 = (_idris_t13 - _idris_t1065);
          float _idris_t1072 = dot(_idris_t1071, _idris_t1068);
          float _idris_t1073 = (_idris_t1072 / _idris_t1070);
          float _idris_t1074 = clamp(_idris_t1073, 0.0, 1.0);
          vec2 _idris_t1075 = (_idris_t1074 * _idris_t1068);
          vec2 _idris_t1076 = (_idris_t1065 + _idris_t1075);
          vec2 _idris_t1077 = (_idris_t13 - _idris_t1076);
          float _idris_t1078 = length(_idris_t1077);
          float _idris_t1079 = (2.4 - 1.0);
          float _idris_t1080 = (2.4 + 1.0);
          float _idris_t1081 = smoothstep(_idris_t1079, _idris_t1080, _idris_t1078);
          float _idris_t1082 = (1.0 - _idris_t1081);
          vec2 _idris_t1084 = vec2(_idris_t1062, 7.0);
          vec2 _idris_t1085 = (_idris_t1061 + _idris_t1084);
          vec2 _idris_t1087 = vec2(7.0, _idris_t1062);
          vec2 _idris_t1088 = (_idris_t1061 + _idris_t1087);
          vec2 _idris_t1089 = (_idris_t1088 - _idris_t1085);
          float _idris_t1090 = dot(_idris_t1089, _idris_t1089);
          float _idris_t1091 = max(_idris_t1090, 1e-6);
          vec2 _idris_t1092 = (_idris_t13 - _idris_t1085);
          float _idris_t1093 = dot(_idris_t1092, _idris_t1089);
          float _idris_t1094 = (_idris_t1093 / _idris_t1091);
          float _idris_t1095 = clamp(_idris_t1094, 0.0, 1.0);
          vec2 _idris_t1096 = (_idris_t1095 * _idris_t1089);
          vec2 _idris_t1097 = (_idris_t1085 + _idris_t1096);
          vec2 _idris_t1098 = (_idris_t13 - _idris_t1097);
          float _idris_t1099 = length(_idris_t1098);
          float _idris_t1102 = smoothstep(_idris_t1079, _idris_t1080, _idris_t1099);
          float _idris_t1103 = (1.0 - _idris_t1102);
          vec3 _idris_t1104 = vec3(0.04, 0.04, 0.04);
          float _idris_t1105 = max(_idris_t1082, _idris_t1103);
          float _idris_t1106 = (1.0 - _idris_t1105);
          vec3 _idris_t1107 = (_idris_t1106 * _idris_t1057);
          vec3 _idris_t1108 = (_idris_t1105 * _idris_t1104);
          vec3 _idris_t1109 = (_idris_t1107 + _idris_t1108);
          float _idris_t1110 = (float(_idris_t1057_index) + 1.0);
          _idris_t1057 = _idris_t1109;
        }
        vec3 _idris_t1111 = _idris_t1057;
        for (int _idris_t1111_index = 0; _idris_t1111_index < 24 && float(_idris_t1111_index) < 24.0; ++_idris_t1111_index) {
          vec2 _idris_t1113 = u_remote_pole_positions[int(float(_idris_t1111_index))];
          vec2 _idris_t1114 = (_idris_t18 * _idris_t1113);
          vec2 _idris_t1115 = (_idris_t20 + _idris_t1114);
          float _idris_t1116 = (-7.0);
          vec2 _idris_t1118 = vec2(_idris_t1116, _idris_t1116);
          vec2 _idris_t1119 = (_idris_t1115 + _idris_t1118);
          vec2 _idris_t1120 = vec2(7.0, 7.0);
          vec2 _idris_t1121 = (_idris_t1115 + _idris_t1120);
          vec2 _idris_t1122 = (_idris_t1121 - _idris_t1119);
          float _idris_t1123 = dot(_idris_t1122, _idris_t1122);
          float _idris_t1124 = max(_idris_t1123, 1e-6);
          vec2 _idris_t1125 = (_idris_t13 - _idris_t1119);
          float _idris_t1126 = dot(_idris_t1125, _idris_t1122);
          float _idris_t1127 = (_idris_t1126 / _idris_t1124);
          float _idris_t1128 = clamp(_idris_t1127, 0.0, 1.0);
          vec2 _idris_t1129 = (_idris_t1128 * _idris_t1122);
          vec2 _idris_t1130 = (_idris_t1119 + _idris_t1129);
          vec2 _idris_t1131 = (_idris_t13 - _idris_t1130);
          float _idris_t1132 = length(_idris_t1131);
          float _idris_t1133 = (2.4 - 1.0);
          float _idris_t1134 = (2.4 + 1.0);
          float _idris_t1135 = smoothstep(_idris_t1133, _idris_t1134, _idris_t1132);
          float _idris_t1136 = (1.0 - _idris_t1135);
          vec2 _idris_t1138 = vec2(_idris_t1116, 7.0);
          vec2 _idris_t1139 = (_idris_t1115 + _idris_t1138);
          vec2 _idris_t1141 = vec2(7.0, _idris_t1116);
          vec2 _idris_t1142 = (_idris_t1115 + _idris_t1141);
          vec2 _idris_t1143 = (_idris_t1142 - _idris_t1139);
          float _idris_t1144 = dot(_idris_t1143, _idris_t1143);
          float _idris_t1145 = max(_idris_t1144, 1e-6);
          vec2 _idris_t1146 = (_idris_t13 - _idris_t1139);
          float _idris_t1147 = dot(_idris_t1146, _idris_t1143);
          float _idris_t1148 = (_idris_t1147 / _idris_t1145);
          float _idris_t1149 = clamp(_idris_t1148, 0.0, 1.0);
          vec2 _idris_t1150 = (_idris_t1149 * _idris_t1143);
          vec2 _idris_t1151 = (_idris_t1139 + _idris_t1150);
          vec2 _idris_t1152 = (_idris_t13 - _idris_t1151);
          float _idris_t1153 = length(_idris_t1152);
          float _idris_t1156 = smoothstep(_idris_t1133, _idris_t1134, _idris_t1153);
          float _idris_t1157 = (1.0 - _idris_t1156);
          vec3 _idris_t1158 = vec3(0.04, 0.04, 0.04);
          float _idris_t1159 = max(_idris_t1136, _idris_t1157);
          float _idris_t1160 = (1.0 - _idris_t1159);
          vec3 _idris_t1161 = (_idris_t1160 * _idris_t1111);
          vec3 _idris_t1162 = (_idris_t1159 * _idris_t1158);
          vec3 _idris_t1163 = (_idris_t1161 + _idris_t1162);
          float _idris_t1164 = (float(_idris_t1111_index) + 1.0);
          _idris_t1111 = _idris_t1163;
        }
        float _idris_t1168 = (0.048 * _idris_t16);
        float _idris_t1169 = clamp(_idris_t1168, 26.0, 38.0);
        float _idris_t1170 = (_idris_t1169 + 16.0);
        vec2 _idris_t1172 = vec2(_idris_t1170, _idris_t1170);
        float _idris_t1173 = _idris_t1172.x;
        float _idris_t1174 = (2.0 * _idris_t1169);
        float _idris_t1175 = (_idris_t1173 + _idris_t1174);
        float _idris_t1176 = (_idris_t1175 + 14.0);
        float _idris_t1177 = _idris_t1172.y;
        vec2 _idris_t1178 = vec2(_idris_t1176, _idris_t1177);
        float _idris_t1179 = float(u_placement_kind);
        bool _idris_t1180 = (_idris_t1179 == 0.0);
        bool _idris_t1183 = (_idris_t1179 == 1.0);
        float _idris_t1185 = (_idris_t1169 - 1.25);
        float _idris_t1186 = (_idris_t1169 + 1.25);
        vec2 _idris_t1187 = (_idris_t13 - _idris_t1172);
        float _idris_t1188 = length(_idris_t1187);
        float _idris_t1189 = smoothstep(_idris_t1185, _idris_t1186, _idris_t1188);
        float _idris_t1190 = (1.0 - _idris_t1189);
        vec3 _idris_t1191;
        if (_idris_t1180) {
          vec3 _idris_t1193 = vec3(0.94, 0.94, 0.94);
          _idris_t1191 = _idris_t1193;
        } else {
          vec3 _idris_t1192 = vec3(0.04, 0.04, 0.04);
          _idris_t1191 = _idris_t1192;
        }
        vec3 _idris_t1194;
        if (_idris_t1180) {
          vec3 _idris_t1196 = vec3(0.05, 0.05, 0.05);
          _idris_t1194 = _idris_t1196;
        } else {
          vec3 _idris_t1195 = vec3(0.96, 0.96, 0.96);
          _idris_t1194 = _idris_t1195;
        }
        float _idris_t1197 = (_idris_t1190 * 0.86);
        float _idris_t1198 = (1.0 - _idris_t1197);
        vec3 _idris_t1199 = (_idris_t1198 * _idris_t1111);
        vec3 _idris_t1200 = (_idris_t1197 * _idris_t1191);
        vec3 _idris_t1201 = (_idris_t1199 + _idris_t1200);
        float _idris_t1202 = (_idris_t1169 * 0.4);
        float _idris_t1203 = (_idris_t1169 * 0.25);
        float _idris_t1204 = (_idris_t1202 - 1.25);
        float _idris_t1205 = (_idris_t1202 + 1.25);
        float _idris_t1208 = smoothstep(_idris_t1204, _idris_t1205, _idris_t1188);
        float _idris_t1209 = (1.0 - _idris_t1208);
        float _idris_t1210 = (_idris_t1203 - 1.25);
        float _idris_t1211 = (_idris_t1203 + 1.25);
        float _idris_t1214 = smoothstep(_idris_t1210, _idris_t1211, _idris_t1188);
        float _idris_t1215 = (1.0 - _idris_t1214);
        float _idris_t1216 = (_idris_t1209 - _idris_t1215);
        float _idris_t1217 = max(0.0, _idris_t1216);
        float _idris_t1218 = (1.0 - _idris_t1217);
        vec3 _idris_t1219 = (_idris_t1218 * _idris_t1201);
        vec3 _idris_t1220 = (_idris_t1217 * _idris_t1194);
        vec3 _idris_t1221 = (_idris_t1219 + _idris_t1220);
        vec2 _idris_t1224 = (_idris_t13 - _idris_t1178);
        float _idris_t1225 = length(_idris_t1224);
        float _idris_t1226 = smoothstep(_idris_t1185, _idris_t1186, _idris_t1225);
        float _idris_t1227 = (1.0 - _idris_t1226);
        vec3 _idris_t1228;
        if (_idris_t1183) {
          vec3 _idris_t1230 = vec3(0.94, 0.94, 0.94);
          _idris_t1228 = _idris_t1230;
        } else {
          vec3 _idris_t1229 = vec3(0.04, 0.04, 0.04);
          _idris_t1228 = _idris_t1229;
        }
        vec3 _idris_t1231;
        if (_idris_t1183) {
          vec3 _idris_t1233 = vec3(0.05, 0.05, 0.05);
          _idris_t1231 = _idris_t1233;
        } else {
          vec3 _idris_t1232 = vec3(0.96, 0.96, 0.96);
          _idris_t1231 = _idris_t1232;
        }
        float _idris_t1234 = (_idris_t1227 * 0.86);
        float _idris_t1235 = (1.0 - _idris_t1234);
        vec3 _idris_t1236 = (_idris_t1235 * _idris_t1221);
        vec3 _idris_t1237 = (_idris_t1234 * _idris_t1228);
        vec3 _idris_t1238 = (_idris_t1236 + _idris_t1237);
        float _idris_t1239 = (-9.0);
        vec2 _idris_t1241 = vec2(_idris_t1239, _idris_t1239);
        vec2 _idris_t1242 = (_idris_t1178 + _idris_t1241);
        vec2 _idris_t1243 = vec2(9.0, 9.0);
        vec2 _idris_t1244 = (_idris_t1178 + _idris_t1243);
        vec2 _idris_t1245 = (_idris_t1244 - _idris_t1242);
        float _idris_t1246 = dot(_idris_t1245, _idris_t1245);
        float _idris_t1247 = max(_idris_t1246, 1e-6);
        vec2 _idris_t1248 = (_idris_t13 - _idris_t1242);
        float _idris_t1249 = dot(_idris_t1248, _idris_t1245);
        float _idris_t1250 = (_idris_t1249 / _idris_t1247);
        float _idris_t1251 = clamp(_idris_t1250, 0.0, 1.0);
        vec2 _idris_t1252 = (_idris_t1251 * _idris_t1245);
        vec2 _idris_t1253 = (_idris_t1242 + _idris_t1252);
        vec2 _idris_t1254 = (_idris_t13 - _idris_t1253);
        float _idris_t1255 = length(_idris_t1254);
        float _idris_t1256 = (2.2 - 1.0);
        float _idris_t1257 = (2.2 + 1.0);
        float _idris_t1258 = smoothstep(_idris_t1256, _idris_t1257, _idris_t1255);
        float _idris_t1259 = (1.0 - _idris_t1258);
        vec2 _idris_t1261 = vec2(_idris_t1239, 9.0);
        vec2 _idris_t1262 = (_idris_t1178 + _idris_t1261);
        vec2 _idris_t1264 = vec2(9.0, _idris_t1239);
        vec2 _idris_t1265 = (_idris_t1178 + _idris_t1264);
        vec2 _idris_t1266 = (_idris_t1265 - _idris_t1262);
        float _idris_t1267 = dot(_idris_t1266, _idris_t1266);
        float _idris_t1268 = max(_idris_t1267, 1e-6);
        vec2 _idris_t1269 = (_idris_t13 - _idris_t1262);
        float _idris_t1270 = dot(_idris_t1269, _idris_t1266);
        float _idris_t1271 = (_idris_t1270 / _idris_t1268);
        float _idris_t1272 = clamp(_idris_t1271, 0.0, 1.0);
        vec2 _idris_t1273 = (_idris_t1272 * _idris_t1266);
        vec2 _idris_t1274 = (_idris_t1262 + _idris_t1273);
        vec2 _idris_t1275 = (_idris_t13 - _idris_t1274);
        float _idris_t1276 = length(_idris_t1275);
        float _idris_t1279 = smoothstep(_idris_t1256, _idris_t1257, _idris_t1276);
        float _idris_t1280 = (1.0 - _idris_t1279);
        float _idris_t1281 = max(_idris_t1259, _idris_t1280);
        float _idris_t1282 = (1.0 - _idris_t1281);
        vec3 _idris_t1283 = (_idris_t1282 * _idris_t1238);
        vec3 _idris_t1284 = (_idris_t1281 * _idris_t1231);
        vec3 _idris_t1285 = (_idris_t1283 + _idris_t1284);
        bool _idris_t1286 = (_idris_t182 > 0.0);
        vec3 _idris_t1288;
        if (_idris_t1286) {
          float _idris_t1289 = (_idris_t183 - 1.0);
          float _idris_t1290 = float(u_paused);
          float _idris_t1298 = (_idris_t1174 + 14.0);
          float _idris_t1300 = (_idris_t4 - _idris_t1170);
          float _idris_t1301 = _idris_t13.x;
          float _idris_t1302 = (_idris_t1300 - _idris_t1301);
          float _idris_t1303 = (_idris_t1302 / _idris_t1298);
          float _idris_t1304 = (_idris_t1303 + 0.5);
          float _idris_t1305 = floor(_idris_t1304);
          float _idris_t1306 = clamp(_idris_t1305, 0.0, 2.0);
          float _idris_t1307 = (_idris_t1298 * _idris_t1306);
          float _idris_t1308 = (_idris_t1307 - _idris_t1302);
          float _idris_t1309 = (_idris_t1308 / _idris_t1169);
          float _idris_t1311 = (10.0 * _idris_t1169);
          float _idris_t1312 = (_idris_t1311 + 88.0);
          bool _idris_t1313 = (_idris_t4 < _idris_t1312);
          float _idris_t1315;
          if (_idris_t1313) {
            float _idris_t1316 = (_idris_t1170 + _idris_t1298);
            _idris_t1315 = _idris_t1316;
          } else {
            _idris_t1315 = _idris_t1170;
          }
          float _idris_t1317 = _idris_t13.y;
          float _idris_t1318 = (_idris_t1317 - _idris_t1315);
          float _idris_t1319 = (_idris_t1318 / _idris_t1169);
          float _idris_t1320 = (3.0 - _idris_t1306);
          bool _idris_t1321 = (_idris_t1320 == _idris_t182);
          float _idris_t1323 = (_idris_t1169 - 1.0);
          float _idris_t1324 = (_idris_t1169 + 1.0);
          float _idris_t1325 = (_idris_t1309 * _idris_t1309);
          float _idris_t1326 = (_idris_t1319 * _idris_t1319);
          float _idris_t1327 = (_idris_t1325 + _idris_t1326);
          float _idris_t1328 = sqrt(_idris_t1327);
          float _idris_t1329 = (_idris_t1169 * _idris_t1328);
          float _idris_t1330 = smoothstep(_idris_t1323, _idris_t1324, _idris_t1329);
          float _idris_t1331 = (1.0 - _idris_t1330);
          vec3 _idris_t1332;
          if (_idris_t1321) {
            vec3 _idris_t1334 = vec3(0.04, 0.08, 0.09);
            _idris_t1332 = _idris_t1334;
          } else {
            vec3 _idris_t1333 = vec3(0.96, 0.97, 0.98);
            _idris_t1332 = _idris_t1333;
          }
          vec3 _idris_t1335;
          if (_idris_t1321) {
            vec3 _idris_t1337 = vec3(0.78, 0.98, 0.91);
            _idris_t1335 = _idris_t1337;
          } else {
            vec3 _idris_t1336 = vec3(0.045, 0.055, 0.075);
            _idris_t1335 = _idris_t1336;
          }
          float _idris_t1338 = (_idris_t1331 * 0.92);
          float _idris_t1339 = (1.0 - _idris_t1338);
          vec3 _idris_t1340 = (_idris_t1339 * _idris_t1285);
          vec3 _idris_t1341 = (_idris_t1338 * _idris_t1335);
          vec3 _idris_t1342 = (_idris_t1340 + _idris_t1341);
          float _idris_t1343 = abs(_idris_t1309);
          float _idris_t1344;
          if (_idris_t1321) {
            float _idris_t1345 = (_idris_t1319 - 0.29);
            _idris_t1344 = _idris_t1345;
          } else {
            _idris_t1344 = _idris_t1319;
          }
          float _idris_t1346 = (_idris_t1343 - 0.43);
          float _idris_t1347 = abs(_idris_t1344);
          float _idris_t1348 = (_idris_t1347 - 0.055);
          float _idris_t1349 = max(_idris_t1346, _idris_t1348);
          float _idris_t1350 = (_idris_t1343 * _idris_t1343);
          float _idris_t1352 = (_idris_t1347 - 0.232);
          float _idris_t1355 = (_idris_t1352 * _idris_t1352);
          float _idris_t1356 = (_idris_t1350 + _idris_t1355);
          float _idris_t1357 = sqrt(_idris_t1356);
          float _idris_t1358 = (_idris_t1357 - 0.085);
          float _idris_t1359 = (_idris_t1343 - 0.51);
          float _idris_t1360 = (6.28318530718 * _idris_t1309);
          float _idris_t1361 = sin(_idris_t1360);
          float _idris_t1362 = (0.18 * _idris_t1361);
          float _idris_t1363 = (_idris_t1344 - _idris_t1362);
          float _idris_t1364 = abs(_idris_t1363);
          float _idris_t1365 = (_idris_t1364 - 0.075);
          float _idris_t1366 = max(_idris_t1359, _idris_t1365);
          float _idris_t1367 = (_idris_t1343 - 0.177);
          float _idris_t1368 = abs(_idris_t1367);
          float _idris_t1369 = (_idris_t1368 - 0.075);
          float _idris_t1370 = abs(_idris_t1319);
          float _idris_t1371 = (_idris_t1370 - 0.37);
          float _idris_t1372 = max(_idris_t1369, _idris_t1371);
          float _idris_t1373 = (-0.23);
          float _idris_t1374 = (_idris_t1373 - _idris_t1309);
          float _idris_t1376 = (1.6 * _idris_t1370);
          float _idris_t1377 = (_idris_t1309 + _idris_t1376);
          float _idris_t1378 = (_idris_t1377 - 0.44);
          float _idris_t1379 = max(_idris_t1374, _idris_t1378);
          bool _idris_t1380 = (_idris_t1306 == 2.0);
          float _idris_t1382;
          if (_idris_t1380) {
            _idris_t1382 = _idris_t1366;
          } else {
            bool _idris_t1383 = (_idris_t1306 == 1.0);
            float _idris_t1385;
            if (_idris_t1383) {
              float _idris_t1389 = min(_idris_t1349, _idris_t1358);
              _idris_t1385 = _idris_t1389;
            } else {
              bool _idris_t1386 = (_idris_t1290 > 0.0);
              float _idris_t1388 = (_idris_t1386 ? _idris_t1379 : _idris_t1372);
              _idris_t1385 = _idris_t1388;
            }
            _idris_t1382 = _idris_t1385;
          }
          float _idris_t1390 = (-0.9);
          float _idris_t1391 = (_idris_t1382 * _idris_t1169);
          float _idris_t1392 = smoothstep(_idris_t1390, 0.9, _idris_t1391);
          float _idris_t1393 = (1.0 - _idris_t1392);
          float _idris_t1394 = (_idris_t1169 * 0.095);
          float _idris_t1395 = (_idris_t1394 + 0.5);
          float _idris_t1396 = floor(_idris_t1395);
          float _idris_t1397 = max(2.0, _idris_t1396);
          float _idris_t1398;
          if (_idris_t1321) {
            float _idris_t1399 = (_idris_t1309 * _idris_t1169);
            float _idris_t1400 = (_idris_t1399 / _idris_t1397);
            float _idris_t1401 = (_idris_t1319 + 0.34);
            float _idris_t1402 = (_idris_t1401 * _idris_t1169);
            float _idris_t1403 = (_idris_t1402 / _idris_t1397);
            float _idris_t1404 = (_idris_t1289 / 10.0);
            float _idris_t1405 = floor(_idris_t1404);
            bool _idris_t1406 = (_idris_t1405 > 0.0);
            float _idris_t1408 = (_idris_t1406 ? 3.5 : 5.5);
            float _idris_t1409 = (_idris_t1400 + _idris_t1408);
            float _idris_t1410 = floor(_idris_t1409);
            float _idris_t1411 = (2.5 - _idris_t1403);
            float _idris_t1412 = floor(_idris_t1411);
            bool _idris_t1413 = (_idris_t1410 < 3.5);
            float _idris_t1415;
            if (_idris_t1413) {
              _idris_t1415 = _idris_t1405;
            } else {
              float _idris_t1416 = (10.0 * _idris_t1405);
              float _idris_t1417 = (_idris_t1289 - _idris_t1416);
              _idris_t1415 = _idris_t1417;
            }
            float _idris_t1420;
            if (_idris_t1413) {
              _idris_t1420 = _idris_t1410;
            } else {
              float _idris_t1421 = (_idris_t1410 - 4.0);
              _idris_t1420 = _idris_t1421;
            }
            float _idris_t1422 = (3.0 * _idris_t1412);
            float _idris_t1423 = (14.0 - _idris_t1422);
            float _idris_t1424 = (_idris_t1423 - _idris_t1420);
            bool _idris_t1425 = (_idris_t1415 == 1.0);
            float _idris_t1427;
            if (_idris_t1425) {
              _idris_t1427 = 11415.0;
            } else {
              bool _idris_t1428 = (_idris_t1415 == 2.0);
              float _idris_t1430;
              if (_idris_t1428) {
                _idris_t1430 = 29671.0;
              } else {
                bool _idris_t1431 = (_idris_t1415 == 3.0);
                float _idris_t1433;
                if (_idris_t1431) {
                  _idris_t1433 = 29647.0;
                } else {
                  bool _idris_t1434 = (_idris_t1415 == 4.0);
                  float _idris_t1436;
                  if (_idris_t1434) {
                    _idris_t1436 = 23497.0;
                  } else {
                    bool _idris_t1437 = (_idris_t1415 == 6.0);
                    float _idris_t1439 = (_idris_t1437 ? 31215.0 : 0.0);
                    _idris_t1436 = _idris_t1439;
                  }
                  _idris_t1433 = _idris_t1436;
                }
                _idris_t1430 = _idris_t1433;
              }
              _idris_t1427 = _idris_t1430;
            }
            float _idris_t1440 = (_idris_t1427 + 0.5);
            float _idris_t1441 = clamp(_idris_t1424, 0.0, 14.0);
            float _idris_t1442 = pow(2.0, _idris_t1441);
            float _idris_t1443 = (_idris_t1440 / _idris_t1442);
            float _idris_t1444 = floor(_idris_t1443);
            float _idris_t1445 = (0.5 * _idris_t1444);
            float _idris_t1446 = floor(_idris_t1445);
            float _idris_t1447 = (2.0 * _idris_t1446);
            float _idris_t1448 = (_idris_t1444 - _idris_t1447);
            float _idris_t1449 = (_idris_t1420 - 1.0);
            float _idris_t1450 = abs(_idris_t1449);
            bool _idris_t1451 = (_idris_t1450 > 1.0);
            float _idris_t1453;
            if (_idris_t1451) {
              _idris_t1453 = 0.0;
            } else {
              float _idris_t1454 = (_idris_t1412 - 2.0);
              float _idris_t1455 = abs(_idris_t1454);
              bool _idris_t1456 = (_idris_t1455 > 2.0);
              float _idris_t1458 = (_idris_t1456 ? 0.0 : _idris_t1448);
              _idris_t1453 = _idris_t1458;
            }
            _idris_t1398 = _idris_t1453;
          } else {
            _idris_t1398 = 0.0;
          }
          float _idris_t1459 = max(_idris_t1393, _idris_t1398);
          float _idris_t1460 = (_idris_t1331 * _idris_t1459);
          float _idris_t1461 = (1.0 - _idris_t1460);
          vec3 _idris_t1462 = (_idris_t1461 * _idris_t1342);
          vec3 _idris_t1463 = (_idris_t1460 * _idris_t1332);
          vec3 _idris_t1464 = (_idris_t1462 + _idris_t1463);
          _idris_t1288 = _idris_t1464;
        } else {
          _idris_t1288 = _idris_t1285;
        }
        float _idris_t1465 = _idris_t1288.x;
        float _idris_t1466 = _idris_t1288.y;
        float _idris_t1467 = _idris_t1288.z;
        vec4 _idris_t1468 = vec4(_idris_t1465, _idris_t1466, _idris_t1467, 1.0);
        _idris_t1010 = _idris_t1468;
      }
      _idris_t1007 = _idris_t1010;
    }
    _idris_t1006 = _idris_t1007;
  }
  _idris_fragColor = _idris_t1006;
}

