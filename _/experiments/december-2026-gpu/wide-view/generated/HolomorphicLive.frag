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
  float _idris_t182 = (1.0 / 3.0);
  vec2 _idris_t183 = (_idris_t182 * _idris_t33);
  vec2 _idris_t184 = u_holomorphic_coefficients[int(0.0)];
  vec2 _idris_t185 = u_holomorphic_coefficients[int(1.0)];
  vec2 _idris_t186 = u_holomorphic_coefficients[int(2.0)];
  vec2 _idris_t187 = u_holomorphic_coefficients[int(3.0)];
  vec2 _idris_t188 = u_holomorphic_coefficients[int(4.0)];
  float _idris_t189 = _idris_t183.x;
  float _idris_t190 = _idris_t188.x;
  float _idris_t191 = (_idris_t189 * _idris_t190);
  float _idris_t192 = _idris_t183.y;
  float _idris_t193 = _idris_t188.y;
  float _idris_t194 = (_idris_t192 * _idris_t193);
  float _idris_t195 = (_idris_t191 - _idris_t194);
  float _idris_t198 = (_idris_t189 * _idris_t193);
  float _idris_t201 = (_idris_t192 * _idris_t190);
  float _idris_t202 = (_idris_t198 + _idris_t201);
  vec2 _idris_t203 = vec2(_idris_t195, _idris_t202);
  vec2 _idris_t204 = (_idris_t187 + _idris_t203);
  float _idris_t206 = _idris_t204.x;
  float _idris_t207 = (_idris_t189 * _idris_t206);
  float _idris_t209 = _idris_t204.y;
  float _idris_t210 = (_idris_t192 * _idris_t209);
  float _idris_t211 = (_idris_t207 - _idris_t210);
  float _idris_t214 = (_idris_t189 * _idris_t209);
  float _idris_t217 = (_idris_t192 * _idris_t206);
  float _idris_t218 = (_idris_t214 + _idris_t217);
  vec2 _idris_t219 = vec2(_idris_t211, _idris_t218);
  vec2 _idris_t220 = (_idris_t186 + _idris_t219);
  float _idris_t222 = _idris_t220.x;
  float _idris_t223 = (_idris_t189 * _idris_t222);
  float _idris_t225 = _idris_t220.y;
  float _idris_t226 = (_idris_t192 * _idris_t225);
  float _idris_t227 = (_idris_t223 - _idris_t226);
  float _idris_t230 = (_idris_t189 * _idris_t225);
  float _idris_t233 = (_idris_t192 * _idris_t222);
  float _idris_t234 = (_idris_t230 + _idris_t233);
  vec2 _idris_t235 = vec2(_idris_t227, _idris_t234);
  vec2 _idris_t236 = (_idris_t185 + _idris_t235);
  float _idris_t238 = _idris_t236.x;
  float _idris_t239 = (_idris_t189 * _idris_t238);
  float _idris_t241 = _idris_t236.y;
  float _idris_t242 = (_idris_t192 * _idris_t241);
  float _idris_t243 = (_idris_t239 - _idris_t242);
  float _idris_t246 = (_idris_t189 * _idris_t241);
  float _idris_t249 = (_idris_t192 * _idris_t238);
  float _idris_t250 = (_idris_t246 + _idris_t249);
  vec2 _idris_t251 = vec2(_idris_t243, _idris_t250);
  vec2 _idris_t252 = (_idris_t184 + _idris_t251);
  float _idris_t254 = _idris_t252.x;
  float _idris_t255 = (_idris_t189 * _idris_t254);
  float _idris_t257 = _idris_t252.y;
  float _idris_t258 = (_idris_t192 * _idris_t257);
  float _idris_t259 = (_idris_t255 - _idris_t258);
  float _idris_t262 = (_idris_t189 * _idris_t257);
  float _idris_t265 = (_idris_t192 * _idris_t254);
  float _idris_t266 = (_idris_t262 + _idris_t265);
  vec2 _idris_t267 = vec2(_idris_t259, _idris_t266);
  float _idris_t268 = _idris_t267.y;
  float _idris_t270 = (_idris_t268 / 6.283185307179586);
  float _idris_t271 = floor(_idris_t270);
  float _idris_t272 = (6.283185307179586 * _idris_t271);
  float _idris_t273 = (_idris_t268 - _idris_t272);
  float _idris_t274 = _idris_t267.x;
  float _idris_t276 = (_idris_t274 / 2.302585092994046);
  float _idris_t277 = floor(_idris_t276);
  float _idris_t278 = (2.302585092994046 * _idris_t277);
  float _idris_t279 = (_idris_t274 - _idris_t278);
  float _idris_t280 = _idris_t36.x;
  float _idris_t281 = (_idris_t273 + _idris_t280);
  float _idris_t282 = _idris_t36.y;
  float _idris_t283 = (_idris_t279 + _idris_t282);
  vec2 _idris_t284 = vec2(_idris_t281, _idris_t283);
  float _idris_t285 = _idris_t284.x;
  float _idris_t286 = _idris_t284.y;
  float _idris_t287 = (_idris_t285 / 6.283185307179586);
  float _idris_t288 = floor(_idris_t287);
  float _idris_t289 = (_idris_t287 - _idris_t288);
  float _idris_t290 = (360.0 * _idris_t289);
  float _idris_t291 = (_idris_t286 / 2.302585092994046);
  float _idris_t292 = floor(_idris_t291);
  float _idris_t293 = (_idris_t291 - _idris_t292);
  float _idris_t294 = (4.0 * _idris_t293);
  float _idris_t295 = (66.0 + _idris_t294);
  float _idris_t296 = (_idris_t290 / 100.0);
  float _idris_t297 = floor(_idris_t296);
  float _idris_t298 = (_idris_t296 - _idris_t297);
  float _idris_t299 = (3.0 * _idris_t298);
  float _idris_t300 = (_idris_t295 + _idris_t299);
  float _idris_t301 = (_idris_t290 * 3.141592653589793);
  float _idris_t302 = (_idris_t301 / 180.0);
  float _idris_t303 = cos(_idris_t302);
  float _idris_t304 = (45.0 * _idris_t303);
  float _idris_t305 = sin(_idris_t302);
  float _idris_t306 = (45.0 * _idris_t305);
  bool _idris_t307 = (_idris_t300 > 8.0);
  float _idris_t309;
  if (_idris_t307) {
    float _idris_t311 = (_idris_t300 + 16.0);
    float _idris_t312 = (_idris_t311 / 116.0);
    float _idris_t313 = pow(_idris_t312, 3.0);
    _idris_t309 = _idris_t313;
  } else {
    float _idris_t310 = (_idris_t300 / 903.2962962962963);
    _idris_t309 = _idris_t310;
  }
  float _idris_t314 = (13.0 * _idris_t300);
  float _idris_t315 = (_idris_t304 / _idris_t314);
  float _idris_t316 = (_idris_t315 + 0.19783982482140777);
  float _idris_t318 = (_idris_t306 / _idris_t314);
  float _idris_t319 = (_idris_t318 + 0.46833630293240974);
  float _idris_t320 = (9.0 * _idris_t309);
  float _idris_t321 = (_idris_t320 * _idris_t316);
  float _idris_t322 = (4.0 * _idris_t319);
  float _idris_t323 = (_idris_t321 / _idris_t322);
  float _idris_t324 = (3.0 * _idris_t316);
  float _idris_t325 = (12.0 - _idris_t324);
  float _idris_t326 = (20.0 * _idris_t319);
  float _idris_t327 = (_idris_t325 - _idris_t326);
  float _idris_t328 = (_idris_t309 * _idris_t327);
  float _idris_t330 = (_idris_t328 / _idris_t322);
  float _idris_t331 = (3.2404542 * _idris_t323);
  float _idris_t332 = (1.5371385 * _idris_t309);
  float _idris_t333 = (_idris_t331 - _idris_t332);
  float _idris_t334 = (0.4985314 * _idris_t330);
  float _idris_t335 = (_idris_t333 - _idris_t334);
  float _idris_t336 = (-0.969266);
  float _idris_t337 = (_idris_t336 * _idris_t323);
  float _idris_t338 = (1.8760108 * _idris_t309);
  float _idris_t339 = (_idris_t337 + _idris_t338);
  float _idris_t340 = (0.041556 * _idris_t330);
  float _idris_t341 = (_idris_t339 + _idris_t340);
  float _idris_t342 = (0.0556434 * _idris_t323);
  float _idris_t343 = (0.2040259 * _idris_t309);
  float _idris_t344 = (_idris_t342 - _idris_t343);
  float _idris_t345 = (1.0572252 * _idris_t330);
  float _idris_t346 = (_idris_t344 + _idris_t345);
  float _idris_t347 = max(_idris_t335, 0.0);
  bool _idris_t348 = (_idris_t347 <= 0.0031308);
  float _idris_t350;
  if (_idris_t348) {
    float _idris_t355 = (12.92 * _idris_t347);
    _idris_t350 = _idris_t355;
  } else {
    float _idris_t351 = (1.0 / 2.4);
    float _idris_t352 = pow(_idris_t347, _idris_t351);
    float _idris_t353 = (1.055 * _idris_t352);
    float _idris_t354 = (_idris_t353 - 0.055);
    _idris_t350 = _idris_t354;
  }
  float _idris_t356 = clamp(_idris_t350, 0.0, 1.0);
  float _idris_t357 = max(_idris_t341, 0.0);
  bool _idris_t358 = (_idris_t357 <= 0.0031308);
  float _idris_t360;
  if (_idris_t358) {
    float _idris_t365 = (12.92 * _idris_t357);
    _idris_t360 = _idris_t365;
  } else {
    float _idris_t361 = (1.0 / 2.4);
    float _idris_t362 = pow(_idris_t357, _idris_t361);
    float _idris_t363 = (1.055 * _idris_t362);
    float _idris_t364 = (_idris_t363 - 0.055);
    _idris_t360 = _idris_t364;
  }
  float _idris_t366 = clamp(_idris_t360, 0.0, 1.0);
  float _idris_t367 = max(_idris_t346, 0.0);
  bool _idris_t368 = (_idris_t367 <= 0.0031308);
  float _idris_t370;
  if (_idris_t368) {
    float _idris_t375 = (12.92 * _idris_t367);
    _idris_t370 = _idris_t375;
  } else {
    float _idris_t371 = (1.0 / 2.4);
    float _idris_t372 = pow(_idris_t367, _idris_t371);
    float _idris_t373 = (1.055 * _idris_t372);
    float _idris_t374 = (_idris_t373 - 0.055);
    _idris_t370 = _idris_t374;
  }
  float _idris_t376 = clamp(_idris_t370, 0.0, 1.0);
  vec3 _idris_t377 = vec3(_idris_t356, _idris_t366, _idris_t376);
  float _idris_t378 = _idris_t36.z;
  bool _idris_t379 = (_idris_t378 > 0.0);
  vec3 _idris_t381;
  if (_idris_t379) {
    _idris_t381 = _idris_t35;
  } else {
    bool _idris_t383 = (_idris_t378 < 0.0);
    vec3 _idris_t385;
    if (_idris_t383) {
      vec3 _idris_t386 = vec3(1.0, 1.0, 1.0);
      _idris_t385 = _idris_t386;
    } else {
      _idris_t385 = _idris_t377;
    }
    _idris_t381 = _idris_t385;
  }
  float _idris_t388;
  if (_idris_t24) {
    _idris_t388 = 0.0;
  } else {
    float _idris_t389 = float(u_zero_count);
    _idris_t388 = _idris_t389;
  }
  vec3 _idris_t390 = _idris_t381;
  for (int _idris_t390_index = 0; _idris_t390_index < 32 && float(_idris_t390_index) < _idris_t388; ++_idris_t390_index) {
    vec2 _idris_t392 = u_zero_positions[int(float(_idris_t390_index))];
    vec2 _idris_t393 = (_idris_t18 * _idris_t392);
    vec2 _idris_t394 = (_idris_t20 + _idris_t393);
    float _idris_t395 = (9.0 - 1.25);
    float _idris_t396 = (9.0 + 1.25);
    vec2 _idris_t397 = (_idris_t13 - _idris_t394);
    float _idris_t398 = length(_idris_t397);
    float _idris_t399 = smoothstep(_idris_t395, _idris_t396, _idris_t398);
    float _idris_t400 = (1.0 - _idris_t399);
    float _idris_t401 = (5.0 - 1.25);
    float _idris_t402 = (5.0 + 1.25);
    float _idris_t405 = smoothstep(_idris_t401, _idris_t402, _idris_t398);
    float _idris_t406 = (1.0 - _idris_t405);
    float _idris_t407 = (_idris_t400 - _idris_t406);
    float _idris_t408 = max(0.0, _idris_t407);
    vec3 _idris_t409 = vec3(0.04, 0.04, 0.04);
    float _idris_t410 = (1.0 - _idris_t408);
    vec3 _idris_t411 = (_idris_t410 * _idris_t390);
    vec3 _idris_t412 = (_idris_t408 * _idris_t409);
    vec3 _idris_t413 = (_idris_t411 + _idris_t412);
    float _idris_t414 = (6.8 - 1.25);
    float _idris_t415 = (6.8 + 1.25);
    float _idris_t418 = smoothstep(_idris_t414, _idris_t415, _idris_t398);
    float _idris_t419 = (1.0 - _idris_t418);
    float _idris_t420 = (5.5 - 1.25);
    float _idris_t421 = (5.5 + 1.25);
    float _idris_t424 = smoothstep(_idris_t420, _idris_t421, _idris_t398);
    float _idris_t425 = (1.0 - _idris_t424);
    float _idris_t426 = (_idris_t419 - _idris_t425);
    float _idris_t427 = max(0.0, _idris_t426);
    vec3 _idris_t428 = vec3(0.98, 0.98, 0.98);
    float _idris_t429 = (1.0 - _idris_t427);
    vec3 _idris_t430 = (_idris_t429 * _idris_t413);
    vec3 _idris_t431 = (_idris_t427 * _idris_t428);
    vec3 _idris_t432 = (_idris_t430 + _idris_t431);
    float _idris_t433 = (float(_idris_t390_index) + 1.0);
    _idris_t390 = _idris_t432;
  }
  float _idris_t434;
  if (_idris_t24) {
    _idris_t434 = 0.0;
  } else {
    float _idris_t435 = float(u_pole_count);
    _idris_t434 = _idris_t435;
  }
  vec3 _idris_t436 = _idris_t390;
  for (int _idris_t436_index = 0; _idris_t436_index < 32 && float(_idris_t436_index) < _idris_t434; ++_idris_t436_index) {
    vec2 _idris_t438 = u_pole_positions[int(float(_idris_t436_index))];
    vec2 _idris_t439 = (_idris_t18 * _idris_t438);
    vec2 _idris_t440 = (_idris_t20 + _idris_t439);
    float _idris_t441 = (-7.0);
    vec2 _idris_t443 = vec2(_idris_t441, _idris_t441);
    vec2 _idris_t444 = (_idris_t440 + _idris_t443);
    vec2 _idris_t445 = vec2(7.0, 7.0);
    vec2 _idris_t446 = (_idris_t440 + _idris_t445);
    vec2 _idris_t447 = (_idris_t446 - _idris_t444);
    float _idris_t448 = dot(_idris_t447, _idris_t447);
    float _idris_t449 = max(_idris_t448, 1e-6);
    vec2 _idris_t450 = (_idris_t13 - _idris_t444);
    float _idris_t451 = dot(_idris_t450, _idris_t447);
    float _idris_t452 = (_idris_t451 / _idris_t449);
    float _idris_t453 = clamp(_idris_t452, 0.0, 1.0);
    vec2 _idris_t454 = (_idris_t453 * _idris_t447);
    vec2 _idris_t455 = (_idris_t444 + _idris_t454);
    vec2 _idris_t456 = (_idris_t13 - _idris_t455);
    float _idris_t457 = length(_idris_t456);
    float _idris_t458 = (2.4 - 1.0);
    float _idris_t459 = (2.4 + 1.0);
    float _idris_t460 = smoothstep(_idris_t458, _idris_t459, _idris_t457);
    float _idris_t461 = (1.0 - _idris_t460);
    vec2 _idris_t463 = vec2(_idris_t441, 7.0);
    vec2 _idris_t464 = (_idris_t440 + _idris_t463);
    vec2 _idris_t466 = vec2(7.0, _idris_t441);
    vec2 _idris_t467 = (_idris_t440 + _idris_t466);
    vec2 _idris_t468 = (_idris_t467 - _idris_t464);
    float _idris_t469 = dot(_idris_t468, _idris_t468);
    float _idris_t470 = max(_idris_t469, 1e-6);
    vec2 _idris_t471 = (_idris_t13 - _idris_t464);
    float _idris_t472 = dot(_idris_t471, _idris_t468);
    float _idris_t473 = (_idris_t472 / _idris_t470);
    float _idris_t474 = clamp(_idris_t473, 0.0, 1.0);
    vec2 _idris_t475 = (_idris_t474 * _idris_t468);
    vec2 _idris_t476 = (_idris_t464 + _idris_t475);
    vec2 _idris_t477 = (_idris_t13 - _idris_t476);
    float _idris_t478 = length(_idris_t477);
    float _idris_t481 = smoothstep(_idris_t458, _idris_t459, _idris_t478);
    float _idris_t482 = (1.0 - _idris_t481);
    vec3 _idris_t483 = vec3(0.04, 0.04, 0.04);
    float _idris_t484 = max(_idris_t461, _idris_t482);
    float _idris_t485 = (1.0 - _idris_t484);
    vec3 _idris_t486 = (_idris_t485 * _idris_t436);
    vec3 _idris_t487 = (_idris_t484 * _idris_t483);
    vec3 _idris_t488 = (_idris_t486 + _idris_t487);
    float _idris_t489 = (float(_idris_t436_index) + 1.0);
    _idris_t436 = _idris_t488;
  }
  float _idris_t490 = (_idris_t24 ? 0.0 : 24.0);
  vec3 _idris_t491 = _idris_t436;
  for (int _idris_t491_index = 0; _idris_t491_index < 24 && float(_idris_t491_index) < _idris_t490; ++_idris_t491_index) {
    vec2 _idris_t493 = u_remote_pole_positions[int(float(_idris_t491_index))];
    vec2 _idris_t494 = (_idris_t18 * _idris_t493);
    vec2 _idris_t495 = (_idris_t20 + _idris_t494);
    float _idris_t496 = (-7.0);
    vec2 _idris_t498 = vec2(_idris_t496, _idris_t496);
    vec2 _idris_t499 = (_idris_t495 + _idris_t498);
    vec2 _idris_t500 = vec2(7.0, 7.0);
    vec2 _idris_t501 = (_idris_t495 + _idris_t500);
    vec2 _idris_t502 = (_idris_t501 - _idris_t499);
    float _idris_t503 = dot(_idris_t502, _idris_t502);
    float _idris_t504 = max(_idris_t503, 1e-6);
    vec2 _idris_t505 = (_idris_t13 - _idris_t499);
    float _idris_t506 = dot(_idris_t505, _idris_t502);
    float _idris_t507 = (_idris_t506 / _idris_t504);
    float _idris_t508 = clamp(_idris_t507, 0.0, 1.0);
    vec2 _idris_t509 = (_idris_t508 * _idris_t502);
    vec2 _idris_t510 = (_idris_t499 + _idris_t509);
    vec2 _idris_t511 = (_idris_t13 - _idris_t510);
    float _idris_t512 = length(_idris_t511);
    float _idris_t513 = (2.4 - 1.0);
    float _idris_t514 = (2.4 + 1.0);
    float _idris_t515 = smoothstep(_idris_t513, _idris_t514, _idris_t512);
    float _idris_t516 = (1.0 - _idris_t515);
    vec2 _idris_t518 = vec2(_idris_t496, 7.0);
    vec2 _idris_t519 = (_idris_t495 + _idris_t518);
    vec2 _idris_t521 = vec2(7.0, _idris_t496);
    vec2 _idris_t522 = (_idris_t495 + _idris_t521);
    vec2 _idris_t523 = (_idris_t522 - _idris_t519);
    float _idris_t524 = dot(_idris_t523, _idris_t523);
    float _idris_t525 = max(_idris_t524, 1e-6);
    vec2 _idris_t526 = (_idris_t13 - _idris_t519);
    float _idris_t527 = dot(_idris_t526, _idris_t523);
    float _idris_t528 = (_idris_t527 / _idris_t525);
    float _idris_t529 = clamp(_idris_t528, 0.0, 1.0);
    vec2 _idris_t530 = (_idris_t529 * _idris_t523);
    vec2 _idris_t531 = (_idris_t519 + _idris_t530);
    vec2 _idris_t532 = (_idris_t13 - _idris_t531);
    float _idris_t533 = length(_idris_t532);
    float _idris_t536 = smoothstep(_idris_t513, _idris_t514, _idris_t533);
    float _idris_t537 = (1.0 - _idris_t536);
    vec3 _idris_t538 = vec3(0.04, 0.04, 0.04);
    float _idris_t539 = max(_idris_t516, _idris_t537);
    float _idris_t540 = (1.0 - _idris_t539);
    vec3 _idris_t541 = (_idris_t540 * _idris_t491);
    vec3 _idris_t542 = (_idris_t539 * _idris_t538);
    vec3 _idris_t543 = (_idris_t541 + _idris_t542);
    float _idris_t544 = (float(_idris_t491_index) + 1.0);
    _idris_t491 = _idris_t543;
  }
  float _idris_t548 = (0.048 * _idris_t16);
  float _idris_t549 = clamp(_idris_t548, 26.0, 38.0);
  float _idris_t550 = (_idris_t549 + 16.0);
  vec2 _idris_t552 = vec2(_idris_t550, _idris_t550);
  float _idris_t553 = _idris_t552.x;
  float _idris_t554 = (2.0 * _idris_t549);
  float _idris_t555 = (_idris_t553 + _idris_t554);
  float _idris_t556 = (_idris_t555 + 14.0);
  float _idris_t557 = _idris_t552.y;
  vec2 _idris_t558 = vec2(_idris_t556, _idris_t557);
  float _idris_t559 = float(u_placement_kind);
  bool _idris_t560 = (_idris_t559 == 0.0);
  bool _idris_t563 = (_idris_t559 == 1.0);
  float _idris_t565 = (_idris_t549 - 1.25);
  float _idris_t566 = (_idris_t549 + 1.25);
  vec2 _idris_t567 = (_idris_t13 - _idris_t552);
  float _idris_t568 = length(_idris_t567);
  float _idris_t569 = smoothstep(_idris_t565, _idris_t566, _idris_t568);
  float _idris_t570 = (1.0 - _idris_t569);
  vec3 _idris_t571;
  if (_idris_t560) {
    vec3 _idris_t573 = vec3(0.94, 0.94, 0.94);
    _idris_t571 = _idris_t573;
  } else {
    vec3 _idris_t572 = vec3(0.04, 0.04, 0.04);
    _idris_t571 = _idris_t572;
  }
  vec3 _idris_t574;
  if (_idris_t560) {
    vec3 _idris_t576 = vec3(0.05, 0.05, 0.05);
    _idris_t574 = _idris_t576;
  } else {
    vec3 _idris_t575 = vec3(0.96, 0.96, 0.96);
    _idris_t574 = _idris_t575;
  }
  float _idris_t577 = (_idris_t570 * 0.86);
  float _idris_t578 = (1.0 - _idris_t577);
  vec3 _idris_t579 = (_idris_t578 * _idris_t491);
  vec3 _idris_t580 = (_idris_t577 * _idris_t571);
  vec3 _idris_t581 = (_idris_t579 + _idris_t580);
  float _idris_t582 = (_idris_t549 * 0.4);
  float _idris_t583 = (_idris_t549 * 0.25);
  float _idris_t584 = (_idris_t582 - 1.25);
  float _idris_t585 = (_idris_t582 + 1.25);
  float _idris_t588 = smoothstep(_idris_t584, _idris_t585, _idris_t568);
  float _idris_t589 = (1.0 - _idris_t588);
  float _idris_t590 = (_idris_t583 - 1.25);
  float _idris_t591 = (_idris_t583 + 1.25);
  float _idris_t594 = smoothstep(_idris_t590, _idris_t591, _idris_t568);
  float _idris_t595 = (1.0 - _idris_t594);
  float _idris_t596 = (_idris_t589 - _idris_t595);
  float _idris_t597 = max(0.0, _idris_t596);
  float _idris_t598 = (1.0 - _idris_t597);
  vec3 _idris_t599 = (_idris_t598 * _idris_t581);
  vec3 _idris_t600 = (_idris_t597 * _idris_t574);
  vec3 _idris_t601 = (_idris_t599 + _idris_t600);
  vec2 _idris_t604 = (_idris_t13 - _idris_t558);
  float _idris_t605 = length(_idris_t604);
  float _idris_t606 = smoothstep(_idris_t565, _idris_t566, _idris_t605);
  float _idris_t607 = (1.0 - _idris_t606);
  vec3 _idris_t608;
  if (_idris_t563) {
    vec3 _idris_t610 = vec3(0.94, 0.94, 0.94);
    _idris_t608 = _idris_t610;
  } else {
    vec3 _idris_t609 = vec3(0.04, 0.04, 0.04);
    _idris_t608 = _idris_t609;
  }
  vec3 _idris_t611;
  if (_idris_t563) {
    vec3 _idris_t613 = vec3(0.05, 0.05, 0.05);
    _idris_t611 = _idris_t613;
  } else {
    vec3 _idris_t612 = vec3(0.96, 0.96, 0.96);
    _idris_t611 = _idris_t612;
  }
  float _idris_t614 = (_idris_t607 * 0.86);
  float _idris_t615 = (1.0 - _idris_t614);
  vec3 _idris_t616 = (_idris_t615 * _idris_t601);
  vec3 _idris_t617 = (_idris_t614 * _idris_t608);
  vec3 _idris_t618 = (_idris_t616 + _idris_t617);
  float _idris_t619 = (-9.0);
  vec2 _idris_t621 = vec2(_idris_t619, _idris_t619);
  vec2 _idris_t622 = (_idris_t558 + _idris_t621);
  vec2 _idris_t623 = vec2(9.0, 9.0);
  vec2 _idris_t624 = (_idris_t558 + _idris_t623);
  vec2 _idris_t625 = (_idris_t624 - _idris_t622);
  float _idris_t626 = dot(_idris_t625, _idris_t625);
  float _idris_t627 = max(_idris_t626, 1e-6);
  vec2 _idris_t628 = (_idris_t13 - _idris_t622);
  float _idris_t629 = dot(_idris_t628, _idris_t625);
  float _idris_t630 = (_idris_t629 / _idris_t627);
  float _idris_t631 = clamp(_idris_t630, 0.0, 1.0);
  vec2 _idris_t632 = (_idris_t631 * _idris_t625);
  vec2 _idris_t633 = (_idris_t622 + _idris_t632);
  vec2 _idris_t634 = (_idris_t13 - _idris_t633);
  float _idris_t635 = length(_idris_t634);
  float _idris_t636 = (2.2 - 1.0);
  float _idris_t637 = (2.2 + 1.0);
  float _idris_t638 = smoothstep(_idris_t636, _idris_t637, _idris_t635);
  float _idris_t639 = (1.0 - _idris_t638);
  vec2 _idris_t641 = vec2(_idris_t619, 9.0);
  vec2 _idris_t642 = (_idris_t558 + _idris_t641);
  vec2 _idris_t644 = vec2(9.0, _idris_t619);
  vec2 _idris_t645 = (_idris_t558 + _idris_t644);
  vec2 _idris_t646 = (_idris_t645 - _idris_t642);
  float _idris_t647 = dot(_idris_t646, _idris_t646);
  float _idris_t648 = max(_idris_t647, 1e-6);
  vec2 _idris_t649 = (_idris_t13 - _idris_t642);
  float _idris_t650 = dot(_idris_t649, _idris_t646);
  float _idris_t651 = (_idris_t650 / _idris_t648);
  float _idris_t652 = clamp(_idris_t651, 0.0, 1.0);
  vec2 _idris_t653 = (_idris_t652 * _idris_t646);
  vec2 _idris_t654 = (_idris_t642 + _idris_t653);
  vec2 _idris_t655 = (_idris_t13 - _idris_t654);
  float _idris_t656 = length(_idris_t655);
  float _idris_t659 = smoothstep(_idris_t636, _idris_t637, _idris_t656);
  float _idris_t660 = (1.0 - _idris_t659);
  float _idris_t661 = max(_idris_t639, _idris_t660);
  float _idris_t662 = (1.0 - _idris_t661);
  vec3 _idris_t663 = (_idris_t662 * _idris_t618);
  vec3 _idris_t664 = (_idris_t661 * _idris_t611);
  vec3 _idris_t665 = (_idris_t663 + _idris_t664);
  float _idris_t668 = (_idris_t280 + _idris_t268);
  float _idris_t671 = (_idris_t282 + _idris_t274);
  float _idris_t672 = abs(_idris_t668);
  bool _idris_t673 = (_idris_t672 <= 3.4028234663852886e38);
  float _idris_t675 = (_idris_t673 ? 1.0 : 0.0);
  float _idris_t676 = abs(_idris_t671);
  bool _idris_t677 = (_idris_t676 <= 3.4028234663852886e38);
  float _idris_t679 = (_idris_t677 ? 1.0 : 0.0);
  float _idris_t680 = (_idris_t675 * _idris_t679);
  float _idris_t682 = abs(_idris_t274);
  bool _idris_t683 = (_idris_t682 <= 3.4028234663852886e38);
  float _idris_t685 = (_idris_t683 ? 1.0 : 0.0);
  float _idris_t686 = (_idris_t680 * _idris_t685);
  float _idris_t688 = abs(_idris_t268);
  bool _idris_t689 = (_idris_t688 <= 3.4028234663852886e38);
  float _idris_t691 = (_idris_t689 ? 1.0 : 0.0);
  float _idris_t692 = (_idris_t686 * _idris_t691);
  float _idris_t695 = abs(_idris_t280);
  bool _idris_t696 = (_idris_t695 > 0.0);
  float _idris_t698;
  if (_idris_t696) {
    float _idris_t701 = (_idris_t688 * 2.9802322387695313e-8);
    bool _idris_t702 = (_idris_t695 < _idris_t701);
    float _idris_t704;
    if (_idris_t702) {
      _idris_t704 = 0.0;
    } else {
      bool _idris_t705 = (_idris_t668 == _idris_t268);
      float _idris_t707 = (_idris_t705 ? 0.0 : 1.0);
      _idris_t704 = _idris_t707;
    }
    _idris_t698 = _idris_t704;
  } else {
    _idris_t698 = 1.0;
  }
  float _idris_t708 = (_idris_t692 * _idris_t698);
  float _idris_t711 = abs(_idris_t282);
  bool _idris_t712 = (_idris_t711 > 0.0);
  float _idris_t714;
  if (_idris_t712) {
    float _idris_t717 = (_idris_t682 * 2.9802322387695313e-8);
    bool _idris_t718 = (_idris_t711 < _idris_t717);
    float _idris_t720;
    if (_idris_t718) {
      _idris_t720 = 0.0;
    } else {
      bool _idris_t721 = (_idris_t671 == _idris_t274);
      float _idris_t723 = (_idris_t721 ? 0.0 : 1.0);
      _idris_t720 = _idris_t723;
    }
    _idris_t714 = _idris_t720;
  } else {
    _idris_t714 = 1.0;
  }
  float _idris_t724 = (_idris_t708 * _idris_t714);
  vec4 _idris_t726 = vec4(_idris_t668, _idris_t671, _idris_t378, _idris_t724);
  float _idris_t731 = abs(_idris_t285);
  bool _idris_t732 = (_idris_t731 <= 3.4028234663852886e38);
  float _idris_t734 = (_idris_t732 ? 1.0 : 0.0);
  float _idris_t736 = abs(_idris_t286);
  bool _idris_t737 = (_idris_t736 <= 3.4028234663852886e38);
  float _idris_t739 = (_idris_t737 ? 1.0 : 0.0);
  float _idris_t740 = (_idris_t734 * _idris_t739);
  float _idris_t742 = abs(_idris_t378);
  bool _idris_t743 = (_idris_t742 <= 3.4028234663852886e38);
  float _idris_t745 = (_idris_t743 ? 1.0 : 0.0);
  float _idris_t746 = (_idris_t740 * _idris_t745);
  vec4 _idris_t747 = vec4(_idris_t285, _idris_t286, _idris_t378, _idris_t746);
  vec4 _idris_t748;
  if (_idris_t29) {
    _idris_t748 = _idris_t726;
  } else {
    vec4 _idris_t749;
    if (_idris_t31) {
      _idris_t749 = _idris_t747;
    } else {
      bool _idris_t750 = (_idris_t23 > 0.0);
      vec4 _idris_t752;
      if (_idris_t750) {
        float _idris_t757 = _idris_t381.x;
        float _idris_t758 = _idris_t381.y;
        float _idris_t759 = _idris_t381.z;
        vec4 _idris_t760 = vec4(_idris_t757, _idris_t758, _idris_t759, 1.0);
        _idris_t752 = _idris_t760;
      } else {
        float _idris_t753 = _idris_t665.x;
        float _idris_t754 = _idris_t665.y;
        float _idris_t755 = _idris_t665.z;
        vec4 _idris_t756 = vec4(_idris_t753, _idris_t754, _idris_t755, 1.0);
        _idris_t752 = _idris_t756;
      }
      _idris_t749 = _idris_t752;
    }
    _idris_t748 = _idris_t749;
  }
  _idris_fragColor = _idris_t748;
}

