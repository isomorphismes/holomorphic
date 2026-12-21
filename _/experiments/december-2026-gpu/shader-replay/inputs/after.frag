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
  float _idris_t6 = _idris_t2.y;
  float _idris_t7 = u_resolution.y;
  float _idris_t8 = (_idris_t6 * _idris_t7);
  vec2 _idris_t9 = vec2(_idris_t5, _idris_t8);
  float _idris_t12 = min(_idris_t4, _idris_t7);
  float _idris_t13 = (0.42 * _idris_t12);
  float _idris_t14 = (_idris_t13 * u_zoom);
  float _idris_t15 = (1.0 / _idris_t14);
  vec2 _idris_t16 = (0.5 * u_resolution);
  vec2 _idris_t17 = (_idris_t9 - _idris_t16);
  vec2 _idris_t18 = (_idris_t15 * _idris_t17);
  float _idris_t19 = float(u_numeric_output);
  bool _idris_t20 = (_idris_t19 > 0.0);
  bool _idris_t22 = (_idris_t19 == 1.0);
  bool _idris_t24 = (_idris_t19 == 3.0);
  vec2 _idris_t26 = (_idris_t20 ? u_numeric_point : _idris_t18);
  float _idris_t27 = float(u_divisor_count);
  vec3 _idris_t28 = vec3(0.0, 0.0, 0.0);
  vec3 _idris_t29 = _idris_t28;
  for (int _idris_t29_index = 0; _idris_t29_index < 96 && float(_idris_t29_index) < _idris_t27; ++_idris_t29_index) {
    vec3 _idris_t30 = u_divisor_factors[int(float(_idris_t29_index))];
    float _idris_t31 = _idris_t30.z;
    float _idris_t32 = _idris_t30.x;
    float _idris_t33 = _idris_t30.y;
    vec2 _idris_t34 = vec2(_idris_t32, _idris_t33);
    vec2 _idris_t35 = (_idris_t26 - _idris_t34);
    float _idris_t36 = _idris_t35.x;
    float _idris_t37 = abs(_idris_t36);
    float _idris_t42 = _idris_t35.y;
    float _idris_t43 = abs(_idris_t42);
    float _idris_t44 = max(_idris_t37, _idris_t43);
    bool _idris_t45 = (_idris_t44 > 0.0);
    vec2 _idris_t47;
    if (_idris_t45) {
      float _idris_t69;
      if (_idris_t45) {
        _idris_t69 = _idris_t44;
      } else {
        _idris_t69 = 1.0;
      }
      float _idris_t83 = (_idris_t36 / _idris_t69);
      float _idris_t104;
      if (_idris_t45) {
        _idris_t104 = _idris_t44;
      } else {
        _idris_t104 = 1.0;
      }
      float _idris_t118 = (_idris_t42 / _idris_t104);
      vec2 _idris_t119 = vec2(_idris_t83, _idris_t118);
      _idris_t47 = _idris_t119;
    } else {
      vec2 _idris_t48 = vec2(1.0, 0.0);
      _idris_t47 = _idris_t48;
    }
    float _idris_t120 = _idris_t47.x;
    bool _idris_t121 = (_idris_t120 == 0.0);
    float _idris_t123;
    if (_idris_t121) {
      float _idris_t151 = _idris_t47.y;
      bool _idris_t152 = (_idris_t151 > 0.0);
      float _idris_t154;
      if (_idris_t152) {
        _idris_t154 = 1.5707963267948966;
      } else {
        bool _idris_t156 = (_idris_t151 < 0.0);
        float _idris_t158;
        if (_idris_t156) {
          float _idris_t159 = (-1.5707963267948966);
          _idris_t158 = _idris_t159;
        } else {
          _idris_t158 = 0.0;
        }
        _idris_t154 = _idris_t158;
      }
      _idris_t123 = _idris_t154;
    } else {
      float _idris_t124 = _idris_t47.y;
      bool _idris_t125 = (_idris_t124 == 0.0);
      float _idris_t127;
      if (_idris_t125) {
        bool _idris_t148 = (_idris_t120 < 0.0);
        float _idris_t150 = (_idris_t148 ? 3.141592653589793 : 0.0);
        _idris_t127 = _idris_t150;
      } else {
        float _idris_t131;
        if (_idris_t121) {
          _idris_t131 = 0.0;
        } else {
          float _idris_t135;
          if (_idris_t125) {
            _idris_t135 = 0.0;
          } else {
            _idris_t135 = _idris_t124;
          }
          _idris_t131 = _idris_t135;
        }
        float _idris_t140;
        if (_idris_t121) {
          _idris_t140 = 1.0;
        } else {
          float _idris_t144;
          if (_idris_t125) {
            _idris_t144 = 1.0;
          } else {
            _idris_t144 = _idris_t120;
          }
          _idris_t140 = _idris_t144;
        }
        float _idris_t146 = atan(_idris_t131, _idris_t140);
        _idris_t127 = _idris_t146;
      }
      _idris_t123 = _idris_t127;
    }
    float _idris_t160 = (_idris_t31 * _idris_t123);
    float _idris_t177;
    if (_idris_t45) {
      _idris_t177 = _idris_t44;
    } else {
      _idris_t177 = 1.0;
    }
    float _idris_t191 = log(_idris_t177);
    vec2 _idris_t207;
    if (_idris_t45) {
      float _idris_t229;
      if (_idris_t45) {
        _idris_t229 = _idris_t44;
      } else {
        _idris_t229 = 1.0;
      }
      float _idris_t243 = (_idris_t36 / _idris_t229);
      float _idris_t264;
      if (_idris_t45) {
        _idris_t264 = _idris_t44;
      } else {
        _idris_t264 = 1.0;
      }
      float _idris_t278 = (_idris_t42 / _idris_t264);
      vec2 _idris_t279 = vec2(_idris_t243, _idris_t278);
      _idris_t207 = _idris_t279;
    } else {
      vec2 _idris_t208 = vec2(1.0, 0.0);
      _idris_t207 = _idris_t208;
    }
    vec2 _idris_t295;
    if (_idris_t45) {
      float _idris_t317;
      if (_idris_t45) {
        _idris_t317 = _idris_t44;
      } else {
        _idris_t317 = 1.0;
      }
      float _idris_t331 = (_idris_t36 / _idris_t317);
      float _idris_t352;
      if (_idris_t45) {
        _idris_t352 = _idris_t44;
      } else {
        _idris_t352 = 1.0;
      }
      float _idris_t366 = (_idris_t42 / _idris_t352);
      vec2 _idris_t367 = vec2(_idris_t331, _idris_t366);
      _idris_t295 = _idris_t367;
    } else {
      vec2 _idris_t296 = vec2(1.0, 0.0);
      _idris_t295 = _idris_t296;
    }
    float _idris_t368 = dot(_idris_t207, _idris_t295);
    float _idris_t369 = log(_idris_t368);
    float _idris_t370 = (0.5 * _idris_t369);
    float _idris_t371 = (_idris_t191 + _idris_t370);
    float _idris_t372 = (_idris_t31 * _idris_t371);
    float _idris_t388;
    if (_idris_t45) {
      _idris_t388 = 0.0;
    } else {
      _idris_t388 = _idris_t31;
    }
    vec3 _idris_t390 = vec3(_idris_t160, _idris_t372, _idris_t388);
    vec3 _idris_t391 = (_idris_t29 + _idris_t390);
    float _idris_t392 = (float(_idris_t29_index) + 1.0);
    _idris_t29 = _idris_t391;
  }
  float _idris_t393 = (1.0 / 3.0);
  vec2 _idris_t394 = (_idris_t393 * _idris_t26);
  vec2 _idris_t395 = u_holomorphic_coefficients[int(0.0)];
  vec2 _idris_t396 = u_holomorphic_coefficients[int(1.0)];
  vec2 _idris_t397 = u_holomorphic_coefficients[int(2.0)];
  vec2 _idris_t398 = u_holomorphic_coefficients[int(3.0)];
  vec2 _idris_t399 = u_holomorphic_coefficients[int(4.0)];
  float _idris_t400 = _idris_t394.x;
  float _idris_t401 = _idris_t399.x;
  float _idris_t402 = (_idris_t400 * _idris_t401);
  float _idris_t403 = _idris_t394.y;
  float _idris_t404 = _idris_t399.y;
  float _idris_t405 = (_idris_t403 * _idris_t404);
  float _idris_t406 = (_idris_t402 - _idris_t405);
  float _idris_t409 = (_idris_t400 * _idris_t404);
  float _idris_t412 = (_idris_t403 * _idris_t401);
  float _idris_t413 = (_idris_t409 + _idris_t412);
  vec2 _idris_t414 = vec2(_idris_t406, _idris_t413);
  vec2 _idris_t415 = (_idris_t398 + _idris_t414);
  float _idris_t417 = _idris_t415.x;
  float _idris_t418 = (_idris_t400 * _idris_t417);
  float _idris_t420 = _idris_t415.y;
  float _idris_t421 = (_idris_t403 * _idris_t420);
  float _idris_t422 = (_idris_t418 - _idris_t421);
  float _idris_t425 = (_idris_t400 * _idris_t420);
  float _idris_t428 = (_idris_t403 * _idris_t417);
  float _idris_t429 = (_idris_t425 + _idris_t428);
  vec2 _idris_t430 = vec2(_idris_t422, _idris_t429);
  vec2 _idris_t431 = (_idris_t397 + _idris_t430);
  float _idris_t433 = _idris_t431.x;
  float _idris_t434 = (_idris_t400 * _idris_t433);
  float _idris_t436 = _idris_t431.y;
  float _idris_t437 = (_idris_t403 * _idris_t436);
  float _idris_t438 = (_idris_t434 - _idris_t437);
  float _idris_t441 = (_idris_t400 * _idris_t436);
  float _idris_t444 = (_idris_t403 * _idris_t433);
  float _idris_t445 = (_idris_t441 + _idris_t444);
  vec2 _idris_t446 = vec2(_idris_t438, _idris_t445);
  vec2 _idris_t447 = (_idris_t396 + _idris_t446);
  float _idris_t449 = _idris_t447.x;
  float _idris_t450 = (_idris_t400 * _idris_t449);
  float _idris_t452 = _idris_t447.y;
  float _idris_t453 = (_idris_t403 * _idris_t452);
  float _idris_t454 = (_idris_t450 - _idris_t453);
  float _idris_t457 = (_idris_t400 * _idris_t452);
  float _idris_t460 = (_idris_t403 * _idris_t449);
  float _idris_t461 = (_idris_t457 + _idris_t460);
  vec2 _idris_t462 = vec2(_idris_t454, _idris_t461);
  vec2 _idris_t463 = (_idris_t395 + _idris_t462);
  float _idris_t465 = _idris_t463.x;
  float _idris_t466 = (_idris_t400 * _idris_t465);
  float _idris_t468 = _idris_t463.y;
  float _idris_t469 = (_idris_t403 * _idris_t468);
  float _idris_t470 = (_idris_t466 - _idris_t469);
  float _idris_t473 = (_idris_t400 * _idris_t468);
  float _idris_t476 = (_idris_t403 * _idris_t465);
  float _idris_t477 = (_idris_t473 + _idris_t476);
  vec2 _idris_t478 = vec2(_idris_t470, _idris_t477);
  float _idris_t479 = _idris_t478.y;
  float _idris_t481 = (_idris_t479 / 6.283185307179586);
  float _idris_t482 = floor(_idris_t481);
  float _idris_t483 = (6.283185307179586 * _idris_t482);
  float _idris_t484 = (_idris_t479 - _idris_t483);
  float _idris_t485 = _idris_t478.x;
  float _idris_t487 = (_idris_t485 / 2.302585092994046);
  float _idris_t488 = floor(_idris_t487);
  float _idris_t489 = (2.302585092994046 * _idris_t488);
  float _idris_t490 = (_idris_t485 - _idris_t489);
  float _idris_t491 = _idris_t29.x;
  float _idris_t492 = (_idris_t484 + _idris_t491);
  float _idris_t493 = _idris_t29.y;
  float _idris_t494 = (_idris_t490 + _idris_t493);
  vec2 _idris_t495 = vec2(_idris_t492, _idris_t494);
  float _idris_t496 = _idris_t495.x;
  float _idris_t497 = _idris_t495.y;
  float _idris_t498 = (_idris_t496 / 6.283185307179586);
  float _idris_t499 = floor(_idris_t498);
  float _idris_t500 = (_idris_t498 - _idris_t499);
  float _idris_t501 = (360.0 * _idris_t500);
  float _idris_t502 = (_idris_t497 / 2.302585092994046);
  float _idris_t503 = floor(_idris_t502);
  float _idris_t504 = (_idris_t502 - _idris_t503);
  float _idris_t505 = (4.0 * _idris_t504);
  float _idris_t506 = (66.0 + _idris_t505);
  float _idris_t507 = (_idris_t501 / 100.0);
  float _idris_t508 = floor(_idris_t507);
  float _idris_t509 = (_idris_t507 - _idris_t508);
  float _idris_t510 = (3.0 * _idris_t509);
  float _idris_t511 = (_idris_t506 + _idris_t510);
  float _idris_t512 = (_idris_t501 * 3.141592653589793);
  float _idris_t513 = (_idris_t512 / 180.0);
  float _idris_t514 = cos(_idris_t513);
  float _idris_t515 = (45.0 * _idris_t514);
  float _idris_t516 = sin(_idris_t513);
  float _idris_t517 = (45.0 * _idris_t516);
  bool _idris_t518 = (_idris_t511 > 8.0);
  float _idris_t520;
  if (_idris_t518) {
    float _idris_t522 = (_idris_t511 + 16.0);
    float _idris_t523 = (_idris_t522 / 116.0);
    float _idris_t524 = pow(_idris_t523, 3.0);
    _idris_t520 = _idris_t524;
  } else {
    float _idris_t521 = (_idris_t511 / 903.2962962962963);
    _idris_t520 = _idris_t521;
  }
  float _idris_t525 = (13.0 * _idris_t511);
  float _idris_t526 = (_idris_t515 / _idris_t525);
  float _idris_t527 = (_idris_t526 + 0.19783982482140777);
  float _idris_t529 = (_idris_t517 / _idris_t525);
  float _idris_t530 = (_idris_t529 + 0.46833630293240974);
  float _idris_t531 = (9.0 * _idris_t520);
  float _idris_t532 = (_idris_t531 * _idris_t527);
  float _idris_t533 = (4.0 * _idris_t530);
  float _idris_t534 = (_idris_t532 / _idris_t533);
  float _idris_t535 = (3.0 * _idris_t527);
  float _idris_t536 = (12.0 - _idris_t535);
  float _idris_t537 = (20.0 * _idris_t530);
  float _idris_t538 = (_idris_t536 - _idris_t537);
  float _idris_t539 = (_idris_t520 * _idris_t538);
  float _idris_t541 = (_idris_t539 / _idris_t533);
  float _idris_t542 = (3.2404542 * _idris_t534);
  float _idris_t543 = (1.5371385 * _idris_t520);
  float _idris_t544 = (_idris_t542 - _idris_t543);
  float _idris_t545 = (0.4985314 * _idris_t541);
  float _idris_t546 = (_idris_t544 - _idris_t545);
  float _idris_t547 = (-0.969266);
  float _idris_t548 = (_idris_t547 * _idris_t534);
  float _idris_t549 = (1.8760108 * _idris_t520);
  float _idris_t550 = (_idris_t548 + _idris_t549);
  float _idris_t551 = (0.041556 * _idris_t541);
  float _idris_t552 = (_idris_t550 + _idris_t551);
  float _idris_t553 = (0.0556434 * _idris_t534);
  float _idris_t554 = (0.2040259 * _idris_t520);
  float _idris_t555 = (_idris_t553 - _idris_t554);
  float _idris_t556 = (1.0572252 * _idris_t541);
  float _idris_t557 = (_idris_t555 + _idris_t556);
  float _idris_t558 = max(_idris_t546, 0.0);
  bool _idris_t559 = (_idris_t558 <= 0.0031308);
  float _idris_t561;
  if (_idris_t559) {
    float _idris_t566 = (12.92 * _idris_t558);
    _idris_t561 = _idris_t566;
  } else {
    float _idris_t562 = (1.0 / 2.4);
    float _idris_t563 = pow(_idris_t558, _idris_t562);
    float _idris_t564 = (1.055 * _idris_t563);
    float _idris_t565 = (_idris_t564 - 0.055);
    _idris_t561 = _idris_t565;
  }
  float _idris_t567 = clamp(_idris_t561, 0.0, 1.0);
  float _idris_t568 = max(_idris_t552, 0.0);
  bool _idris_t569 = (_idris_t568 <= 0.0031308);
  float _idris_t571;
  if (_idris_t569) {
    float _idris_t576 = (12.92 * _idris_t568);
    _idris_t571 = _idris_t576;
  } else {
    float _idris_t572 = (1.0 / 2.4);
    float _idris_t573 = pow(_idris_t568, _idris_t572);
    float _idris_t574 = (1.055 * _idris_t573);
    float _idris_t575 = (_idris_t574 - 0.055);
    _idris_t571 = _idris_t575;
  }
  float _idris_t577 = clamp(_idris_t571, 0.0, 1.0);
  float _idris_t578 = max(_idris_t557, 0.0);
  bool _idris_t579 = (_idris_t578 <= 0.0031308);
  float _idris_t581;
  if (_idris_t579) {
    float _idris_t586 = (12.92 * _idris_t578);
    _idris_t581 = _idris_t586;
  } else {
    float _idris_t582 = (1.0 / 2.4);
    float _idris_t583 = pow(_idris_t578, _idris_t582);
    float _idris_t584 = (1.055 * _idris_t583);
    float _idris_t585 = (_idris_t584 - 0.055);
    _idris_t581 = _idris_t585;
  }
  float _idris_t587 = clamp(_idris_t581, 0.0, 1.0);
  vec3 _idris_t588 = vec3(_idris_t567, _idris_t577, _idris_t587);
  float _idris_t589 = _idris_t29.z;
  bool _idris_t590 = (_idris_t589 > 0.0);
  vec3 _idris_t592;
  if (_idris_t590) {
    _idris_t592 = _idris_t28;
  } else {
    bool _idris_t594 = (_idris_t589 < 0.0);
    vec3 _idris_t596;
    if (_idris_t594) {
      vec3 _idris_t597 = vec3(1.0, 1.0, 1.0);
      _idris_t596 = _idris_t597;
    } else {
      _idris_t596 = _idris_t588;
    }
    _idris_t592 = _idris_t596;
  }
  float _idris_t599 = float(u_zero_count);
  vec3 _idris_t600 = _idris_t592;
  for (int _idris_t600_index = 0; _idris_t600_index < 32 && float(_idris_t600_index) < _idris_t599; ++_idris_t600_index) {
    vec2 _idris_t602 = u_zero_positions[int(float(_idris_t600_index))];
    vec2 _idris_t603 = (_idris_t14 * _idris_t602);
    vec2 _idris_t604 = (_idris_t16 + _idris_t603);
    float _idris_t605 = (9.0 - 1.25);
    float _idris_t606 = (9.0 + 1.25);
    vec2 _idris_t607 = (_idris_t9 - _idris_t604);
    float _idris_t608 = length(_idris_t607);
    float _idris_t609 = smoothstep(_idris_t605, _idris_t606, _idris_t608);
    float _idris_t610 = (1.0 - _idris_t609);
    float _idris_t611 = (5.0 - 1.25);
    float _idris_t612 = (5.0 + 1.25);
    float _idris_t615 = smoothstep(_idris_t611, _idris_t612, _idris_t608);
    float _idris_t616 = (1.0 - _idris_t615);
    float _idris_t617 = (_idris_t610 - _idris_t616);
    float _idris_t618 = max(0.0, _idris_t617);
    vec3 _idris_t619 = vec3(0.04, 0.04, 0.04);
    float _idris_t620 = (1.0 - _idris_t618);
    vec3 _idris_t621 = (_idris_t620 * _idris_t600);
    vec3 _idris_t622 = (_idris_t618 * _idris_t619);
    vec3 _idris_t623 = (_idris_t621 + _idris_t622);
    float _idris_t624 = (6.8 - 1.25);
    float _idris_t625 = (6.8 + 1.25);
    float _idris_t628 = smoothstep(_idris_t624, _idris_t625, _idris_t608);
    float _idris_t629 = (1.0 - _idris_t628);
    float _idris_t630 = (5.5 - 1.25);
    float _idris_t631 = (5.5 + 1.25);
    float _idris_t634 = smoothstep(_idris_t630, _idris_t631, _idris_t608);
    float _idris_t635 = (1.0 - _idris_t634);
    float _idris_t636 = (_idris_t629 - _idris_t635);
    float _idris_t637 = max(0.0, _idris_t636);
    vec3 _idris_t638 = vec3(0.98, 0.98, 0.98);
    float _idris_t639 = (1.0 - _idris_t637);
    vec3 _idris_t640 = (_idris_t639 * _idris_t623);
    vec3 _idris_t641 = (_idris_t637 * _idris_t638);
    vec3 _idris_t642 = (_idris_t640 + _idris_t641);
    float _idris_t643 = (float(_idris_t600_index) + 1.0);
    _idris_t600 = _idris_t642;
  }
  float _idris_t644 = float(u_pole_count);
  vec3 _idris_t645 = _idris_t600;
  for (int _idris_t645_index = 0; _idris_t645_index < 32 && float(_idris_t645_index) < _idris_t644; ++_idris_t645_index) {
    vec2 _idris_t647 = u_pole_positions[int(float(_idris_t645_index))];
    vec2 _idris_t648 = (_idris_t14 * _idris_t647);
    vec2 _idris_t649 = (_idris_t16 + _idris_t648);
    float _idris_t650 = (-7.0);
    vec2 _idris_t652 = vec2(_idris_t650, _idris_t650);
    vec2 _idris_t653 = (_idris_t649 + _idris_t652);
    vec2 _idris_t654 = vec2(7.0, 7.0);
    vec2 _idris_t655 = (_idris_t649 + _idris_t654);
    vec2 _idris_t656 = (_idris_t655 - _idris_t653);
    float _idris_t657 = dot(_idris_t656, _idris_t656);
    float _idris_t658 = max(_idris_t657, 1e-6);
    vec2 _idris_t659 = (_idris_t9 - _idris_t653);
    float _idris_t660 = dot(_idris_t659, _idris_t656);
    float _idris_t661 = (_idris_t660 / _idris_t658);
    float _idris_t662 = clamp(_idris_t661, 0.0, 1.0);
    vec2 _idris_t663 = (_idris_t662 * _idris_t656);
    vec2 _idris_t664 = (_idris_t653 + _idris_t663);
    vec2 _idris_t665 = (_idris_t9 - _idris_t664);
    float _idris_t666 = length(_idris_t665);
    float _idris_t667 = (2.4 - 1.0);
    float _idris_t668 = (2.4 + 1.0);
    float _idris_t669 = smoothstep(_idris_t667, _idris_t668, _idris_t666);
    float _idris_t670 = (1.0 - _idris_t669);
    vec2 _idris_t672 = vec2(_idris_t650, 7.0);
    vec2 _idris_t673 = (_idris_t649 + _idris_t672);
    vec2 _idris_t675 = vec2(7.0, _idris_t650);
    vec2 _idris_t676 = (_idris_t649 + _idris_t675);
    vec2 _idris_t677 = (_idris_t676 - _idris_t673);
    float _idris_t678 = dot(_idris_t677, _idris_t677);
    float _idris_t679 = max(_idris_t678, 1e-6);
    vec2 _idris_t680 = (_idris_t9 - _idris_t673);
    float _idris_t681 = dot(_idris_t680, _idris_t677);
    float _idris_t682 = (_idris_t681 / _idris_t679);
    float _idris_t683 = clamp(_idris_t682, 0.0, 1.0);
    vec2 _idris_t684 = (_idris_t683 * _idris_t677);
    vec2 _idris_t685 = (_idris_t673 + _idris_t684);
    vec2 _idris_t686 = (_idris_t9 - _idris_t685);
    float _idris_t687 = length(_idris_t686);
    float _idris_t690 = smoothstep(_idris_t667, _idris_t668, _idris_t687);
    float _idris_t691 = (1.0 - _idris_t690);
    vec3 _idris_t692 = vec3(0.04, 0.04, 0.04);
    float _idris_t693 = max(_idris_t670, _idris_t691);
    float _idris_t694 = (1.0 - _idris_t693);
    vec3 _idris_t695 = (_idris_t694 * _idris_t645);
    vec3 _idris_t696 = (_idris_t693 * _idris_t692);
    vec3 _idris_t697 = (_idris_t695 + _idris_t696);
    float _idris_t698 = (float(_idris_t645_index) + 1.0);
    _idris_t645 = _idris_t697;
  }
  vec3 _idris_t699 = _idris_t645;
  for (int _idris_t699_index = 0; _idris_t699_index < 24 && float(_idris_t699_index) < 24.0; ++_idris_t699_index) {
    vec2 _idris_t701 = u_remote_pole_positions[int(float(_idris_t699_index))];
    vec2 _idris_t702 = (_idris_t14 * _idris_t701);
    vec2 _idris_t703 = (_idris_t16 + _idris_t702);
    float _idris_t704 = (-7.0);
    vec2 _idris_t706 = vec2(_idris_t704, _idris_t704);
    vec2 _idris_t707 = (_idris_t703 + _idris_t706);
    vec2 _idris_t708 = vec2(7.0, 7.0);
    vec2 _idris_t709 = (_idris_t703 + _idris_t708);
    vec2 _idris_t710 = (_idris_t709 - _idris_t707);
    float _idris_t711 = dot(_idris_t710, _idris_t710);
    float _idris_t712 = max(_idris_t711, 1e-6);
    vec2 _idris_t713 = (_idris_t9 - _idris_t707);
    float _idris_t714 = dot(_idris_t713, _idris_t710);
    float _idris_t715 = (_idris_t714 / _idris_t712);
    float _idris_t716 = clamp(_idris_t715, 0.0, 1.0);
    vec2 _idris_t717 = (_idris_t716 * _idris_t710);
    vec2 _idris_t718 = (_idris_t707 + _idris_t717);
    vec2 _idris_t719 = (_idris_t9 - _idris_t718);
    float _idris_t720 = length(_idris_t719);
    float _idris_t721 = (2.4 - 1.0);
    float _idris_t722 = (2.4 + 1.0);
    float _idris_t723 = smoothstep(_idris_t721, _idris_t722, _idris_t720);
    float _idris_t724 = (1.0 - _idris_t723);
    vec2 _idris_t726 = vec2(_idris_t704, 7.0);
    vec2 _idris_t727 = (_idris_t703 + _idris_t726);
    vec2 _idris_t729 = vec2(7.0, _idris_t704);
    vec2 _idris_t730 = (_idris_t703 + _idris_t729);
    vec2 _idris_t731 = (_idris_t730 - _idris_t727);
    float _idris_t732 = dot(_idris_t731, _idris_t731);
    float _idris_t733 = max(_idris_t732, 1e-6);
    vec2 _idris_t734 = (_idris_t9 - _idris_t727);
    float _idris_t735 = dot(_idris_t734, _idris_t731);
    float _idris_t736 = (_idris_t735 / _idris_t733);
    float _idris_t737 = clamp(_idris_t736, 0.0, 1.0);
    vec2 _idris_t738 = (_idris_t737 * _idris_t731);
    vec2 _idris_t739 = (_idris_t727 + _idris_t738);
    vec2 _idris_t740 = (_idris_t9 - _idris_t739);
    float _idris_t741 = length(_idris_t740);
    float _idris_t744 = smoothstep(_idris_t721, _idris_t722, _idris_t741);
    float _idris_t745 = (1.0 - _idris_t744);
    vec3 _idris_t746 = vec3(0.04, 0.04, 0.04);
    float _idris_t747 = max(_idris_t724, _idris_t745);
    float _idris_t748 = (1.0 - _idris_t747);
    vec3 _idris_t749 = (_idris_t748 * _idris_t699);
    vec3 _idris_t750 = (_idris_t747 * _idris_t746);
    vec3 _idris_t751 = (_idris_t749 + _idris_t750);
    float _idris_t752 = (float(_idris_t699_index) + 1.0);
    _idris_t699 = _idris_t751;
  }
  float _idris_t756 = (0.048 * _idris_t12);
  float _idris_t757 = clamp(_idris_t756, 26.0, 38.0);
  float _idris_t758 = (_idris_t757 + 16.0);
  vec2 _idris_t760 = vec2(_idris_t758, _idris_t758);
  float _idris_t761 = _idris_t760.x;
  float _idris_t762 = (2.0 * _idris_t757);
  float _idris_t763 = (_idris_t761 + _idris_t762);
  float _idris_t764 = (_idris_t763 + 14.0);
  float _idris_t765 = _idris_t760.y;
  vec2 _idris_t766 = vec2(_idris_t764, _idris_t765);
  float _idris_t767 = float(u_placement_kind);
  bool _idris_t768 = (_idris_t767 == 0.0);
  bool _idris_t771 = (_idris_t767 == 1.0);
  float _idris_t773 = (_idris_t757 - 1.25);
  float _idris_t774 = (_idris_t757 + 1.25);
  vec2 _idris_t775 = (_idris_t9 - _idris_t760);
  float _idris_t776 = length(_idris_t775);
  float _idris_t777 = smoothstep(_idris_t773, _idris_t774, _idris_t776);
  float _idris_t778 = (1.0 - _idris_t777);
  vec3 _idris_t779;
  if (_idris_t768) {
    vec3 _idris_t781 = vec3(0.94, 0.94, 0.94);
    _idris_t779 = _idris_t781;
  } else {
    vec3 _idris_t780 = vec3(0.04, 0.04, 0.04);
    _idris_t779 = _idris_t780;
  }
  vec3 _idris_t782;
  if (_idris_t768) {
    vec3 _idris_t784 = vec3(0.05, 0.05, 0.05);
    _idris_t782 = _idris_t784;
  } else {
    vec3 _idris_t783 = vec3(0.96, 0.96, 0.96);
    _idris_t782 = _idris_t783;
  }
  float _idris_t785 = (_idris_t778 * 0.86);
  float _idris_t786 = (1.0 - _idris_t785);
  vec3 _idris_t787 = (_idris_t786 * _idris_t699);
  vec3 _idris_t788 = (_idris_t785 * _idris_t779);
  vec3 _idris_t789 = (_idris_t787 + _idris_t788);
  float _idris_t790 = (_idris_t757 * 0.4);
  float _idris_t791 = (_idris_t757 * 0.25);
  float _idris_t792 = (_idris_t790 - 1.25);
  float _idris_t793 = (_idris_t790 + 1.25);
  float _idris_t796 = smoothstep(_idris_t792, _idris_t793, _idris_t776);
  float _idris_t797 = (1.0 - _idris_t796);
  float _idris_t798 = (_idris_t791 - 1.25);
  float _idris_t799 = (_idris_t791 + 1.25);
  float _idris_t802 = smoothstep(_idris_t798, _idris_t799, _idris_t776);
  float _idris_t803 = (1.0 - _idris_t802);
  float _idris_t804 = (_idris_t797 - _idris_t803);
  float _idris_t805 = max(0.0, _idris_t804);
  float _idris_t806 = (1.0 - _idris_t805);
  vec3 _idris_t807 = (_idris_t806 * _idris_t789);
  vec3 _idris_t808 = (_idris_t805 * _idris_t782);
  vec3 _idris_t809 = (_idris_t807 + _idris_t808);
  vec2 _idris_t812 = (_idris_t9 - _idris_t766);
  float _idris_t813 = length(_idris_t812);
  float _idris_t814 = smoothstep(_idris_t773, _idris_t774, _idris_t813);
  float _idris_t815 = (1.0 - _idris_t814);
  vec3 _idris_t816;
  if (_idris_t771) {
    vec3 _idris_t818 = vec3(0.94, 0.94, 0.94);
    _idris_t816 = _idris_t818;
  } else {
    vec3 _idris_t817 = vec3(0.04, 0.04, 0.04);
    _idris_t816 = _idris_t817;
  }
  vec3 _idris_t819;
  if (_idris_t771) {
    vec3 _idris_t821 = vec3(0.05, 0.05, 0.05);
    _idris_t819 = _idris_t821;
  } else {
    vec3 _idris_t820 = vec3(0.96, 0.96, 0.96);
    _idris_t819 = _idris_t820;
  }
  float _idris_t822 = (_idris_t815 * 0.86);
  float _idris_t823 = (1.0 - _idris_t822);
  vec3 _idris_t824 = (_idris_t823 * _idris_t809);
  vec3 _idris_t825 = (_idris_t822 * _idris_t816);
  vec3 _idris_t826 = (_idris_t824 + _idris_t825);
  float _idris_t827 = (-9.0);
  vec2 _idris_t829 = vec2(_idris_t827, _idris_t827);
  vec2 _idris_t830 = (_idris_t766 + _idris_t829);
  vec2 _idris_t831 = vec2(9.0, 9.0);
  vec2 _idris_t832 = (_idris_t766 + _idris_t831);
  vec2 _idris_t833 = (_idris_t832 - _idris_t830);
  float _idris_t834 = dot(_idris_t833, _idris_t833);
  float _idris_t835 = max(_idris_t834, 1e-6);
  vec2 _idris_t836 = (_idris_t9 - _idris_t830);
  float _idris_t837 = dot(_idris_t836, _idris_t833);
  float _idris_t838 = (_idris_t837 / _idris_t835);
  float _idris_t839 = clamp(_idris_t838, 0.0, 1.0);
  vec2 _idris_t840 = (_idris_t839 * _idris_t833);
  vec2 _idris_t841 = (_idris_t830 + _idris_t840);
  vec2 _idris_t842 = (_idris_t9 - _idris_t841);
  float _idris_t843 = length(_idris_t842);
  float _idris_t844 = (2.2 - 1.0);
  float _idris_t845 = (2.2 + 1.0);
  float _idris_t846 = smoothstep(_idris_t844, _idris_t845, _idris_t843);
  float _idris_t847 = (1.0 - _idris_t846);
  vec2 _idris_t849 = vec2(_idris_t827, 9.0);
  vec2 _idris_t850 = (_idris_t766 + _idris_t849);
  vec2 _idris_t852 = vec2(9.0, _idris_t827);
  vec2 _idris_t853 = (_idris_t766 + _idris_t852);
  vec2 _idris_t854 = (_idris_t853 - _idris_t850);
  float _idris_t855 = dot(_idris_t854, _idris_t854);
  float _idris_t856 = max(_idris_t855, 1e-6);
  vec2 _idris_t857 = (_idris_t9 - _idris_t850);
  float _idris_t858 = dot(_idris_t857, _idris_t854);
  float _idris_t859 = (_idris_t858 / _idris_t856);
  float _idris_t860 = clamp(_idris_t859, 0.0, 1.0);
  vec2 _idris_t861 = (_idris_t860 * _idris_t854);
  vec2 _idris_t862 = (_idris_t850 + _idris_t861);
  vec2 _idris_t863 = (_idris_t9 - _idris_t862);
  float _idris_t864 = length(_idris_t863);
  float _idris_t867 = smoothstep(_idris_t844, _idris_t845, _idris_t864);
  float _idris_t868 = (1.0 - _idris_t867);
  float _idris_t869 = max(_idris_t847, _idris_t868);
  float _idris_t870 = (1.0 - _idris_t869);
  vec3 _idris_t871 = (_idris_t870 * _idris_t826);
  vec3 _idris_t872 = (_idris_t869 * _idris_t819);
  vec3 _idris_t873 = (_idris_t871 + _idris_t872);
  float _idris_t876 = (_idris_t491 + _idris_t479);
  float _idris_t879 = (_idris_t493 + _idris_t485);
  float _idris_t880 = abs(_idris_t876);
  bool _idris_t881 = (_idris_t880 <= 3.4028234663852886e38);
  float _idris_t883 = (_idris_t881 ? 1.0 : 0.0);
  float _idris_t884 = abs(_idris_t879);
  bool _idris_t885 = (_idris_t884 <= 3.4028234663852886e38);
  float _idris_t887 = (_idris_t885 ? 1.0 : 0.0);
  float _idris_t888 = (_idris_t883 * _idris_t887);
  float _idris_t890 = abs(_idris_t485);
  bool _idris_t891 = (_idris_t890 <= 3.4028234663852886e38);
  float _idris_t893 = (_idris_t891 ? 1.0 : 0.0);
  float _idris_t894 = (_idris_t888 * _idris_t893);
  float _idris_t896 = abs(_idris_t479);
  bool _idris_t897 = (_idris_t896 <= 3.4028234663852886e38);
  float _idris_t899 = (_idris_t897 ? 1.0 : 0.0);
  float _idris_t900 = (_idris_t894 * _idris_t899);
  float _idris_t903 = abs(_idris_t491);
  bool _idris_t904 = (_idris_t903 > 0.0);
  float _idris_t906;
  if (_idris_t904) {
    bool _idris_t907 = (_idris_t876 == _idris_t479);
    float _idris_t909 = (_idris_t907 ? 0.0 : 1.0);
    _idris_t906 = _idris_t909;
  } else {
    _idris_t906 = 1.0;
  }
  float _idris_t910 = (_idris_t900 * _idris_t906);
  float _idris_t913 = abs(_idris_t493);
  bool _idris_t914 = (_idris_t913 > 0.0);
  float _idris_t916;
  if (_idris_t914) {
    bool _idris_t917 = (_idris_t879 == _idris_t485);
    float _idris_t919 = (_idris_t917 ? 0.0 : 1.0);
    _idris_t916 = _idris_t919;
  } else {
    _idris_t916 = 1.0;
  }
  float _idris_t920 = (_idris_t910 * _idris_t916);
  vec4 _idris_t922 = vec4(_idris_t876, _idris_t879, _idris_t589, _idris_t920);
  float _idris_t927 = abs(_idris_t496);
  bool _idris_t928 = (_idris_t927 <= 3.4028234663852886e38);
  float _idris_t930 = (_idris_t928 ? 1.0 : 0.0);
  float _idris_t932 = abs(_idris_t497);
  bool _idris_t933 = (_idris_t932 <= 3.4028234663852886e38);
  float _idris_t935 = (_idris_t933 ? 1.0 : 0.0);
  float _idris_t936 = (_idris_t930 * _idris_t935);
  float _idris_t938 = abs(_idris_t589);
  bool _idris_t939 = (_idris_t938 <= 3.4028234663852886e38);
  float _idris_t941 = (_idris_t939 ? 1.0 : 0.0);
  float _idris_t942 = (_idris_t936 * _idris_t941);
  vec4 _idris_t943 = vec4(_idris_t496, _idris_t497, _idris_t589, _idris_t942);
  vec4 _idris_t944;
  if (_idris_t22) {
    _idris_t944 = _idris_t922;
  } else {
    vec4 _idris_t945;
    if (_idris_t24) {
      _idris_t945 = _idris_t943;
    } else {
      vec4 _idris_t946;
      if (_idris_t20) {
        float _idris_t951 = _idris_t592.x;
        float _idris_t952 = _idris_t592.y;
        float _idris_t953 = _idris_t592.z;
        vec4 _idris_t954 = vec4(_idris_t951, _idris_t952, _idris_t953, 1.0);
        _idris_t946 = _idris_t954;
      } else {
        float _idris_t947 = _idris_t873.x;
        float _idris_t948 = _idris_t873.y;
        float _idris_t949 = _idris_t873.z;
        vec4 _idris_t950 = vec4(_idris_t947, _idris_t948, _idris_t949, 1.0);
        _idris_t946 = _idris_t950;
      }
      _idris_t945 = _idris_t946;
    }
    _idris_t944 = _idris_t945;
  }
  _idris_fragColor = _idris_t944;
}

