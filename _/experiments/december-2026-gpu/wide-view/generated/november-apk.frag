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
  bool _idris_t20 = (_idris_t19 == 4.0);
  bool _idris_t22;
  if (_idris_t20) {
    _idris_t22 = false;
  } else {
    bool _idris_t23 = (_idris_t19 > 0.0);
    _idris_t22 = _idris_t23;
  }
  bool _idris_t25 = (_idris_t19 == 1.0);
  bool _idris_t27 = (_idris_t19 == 3.0);
  vec2 _idris_t29 = (_idris_t22 ? u_numeric_point : _idris_t18);
  float _idris_t30 = float(u_divisor_count);
  vec3 _idris_t31 = vec3(0.0, 0.0, 0.0);
  vec3 _idris_t32 = _idris_t31;
  for (int _idris_t32_index = 0; _idris_t32_index < 96 && float(_idris_t32_index) < _idris_t30; ++_idris_t32_index) {
    vec3 _idris_t33 = u_divisor_factors[int(float(_idris_t32_index))];
    float _idris_t34 = _idris_t33.z;
    float _idris_t35 = _idris_t33.x;
    float _idris_t36 = _idris_t33.y;
    vec2 _idris_t37 = vec2(_idris_t35, _idris_t36);
    vec2 _idris_t38 = (_idris_t29 - _idris_t37);
    float _idris_t39 = _idris_t38.x;
    float _idris_t40 = abs(_idris_t39);
    float _idris_t45 = _idris_t38.y;
    float _idris_t46 = abs(_idris_t45);
    float _idris_t47 = max(_idris_t40, _idris_t46);
    bool _idris_t48 = (_idris_t47 > 0.0);
    vec2 _idris_t50;
    if (_idris_t48) {
      float _idris_t72;
      if (_idris_t48) {
        _idris_t72 = _idris_t47;
      } else {
        _idris_t72 = 1.0;
      }
      float _idris_t86 = (_idris_t39 / _idris_t72);
      float _idris_t107;
      if (_idris_t48) {
        _idris_t107 = _idris_t47;
      } else {
        _idris_t107 = 1.0;
      }
      float _idris_t121 = (_idris_t45 / _idris_t107);
      vec2 _idris_t122 = vec2(_idris_t86, _idris_t121);
      _idris_t50 = _idris_t122;
    } else {
      vec2 _idris_t51 = vec2(1.0, 0.0);
      _idris_t50 = _idris_t51;
    }
    float _idris_t123 = _idris_t50.x;
    bool _idris_t124 = (_idris_t123 == 0.0);
    float _idris_t126;
    if (_idris_t124) {
      float _idris_t154 = _idris_t50.y;
      bool _idris_t155 = (_idris_t154 > 0.0);
      float _idris_t157;
      if (_idris_t155) {
        _idris_t157 = 1.5707963267948966;
      } else {
        bool _idris_t159 = (_idris_t154 < 0.0);
        float _idris_t161;
        if (_idris_t159) {
          float _idris_t162 = (-1.5707963267948966);
          _idris_t161 = _idris_t162;
        } else {
          _idris_t161 = 0.0;
        }
        _idris_t157 = _idris_t161;
      }
      _idris_t126 = _idris_t157;
    } else {
      float _idris_t127 = _idris_t50.y;
      bool _idris_t128 = (_idris_t127 == 0.0);
      float _idris_t130;
      if (_idris_t128) {
        bool _idris_t151 = (_idris_t123 < 0.0);
        float _idris_t153 = (_idris_t151 ? 3.141592653589793 : 0.0);
        _idris_t130 = _idris_t153;
      } else {
        float _idris_t134;
        if (_idris_t124) {
          _idris_t134 = 0.0;
        } else {
          float _idris_t138;
          if (_idris_t128) {
            _idris_t138 = 0.0;
          } else {
            _idris_t138 = _idris_t127;
          }
          _idris_t134 = _idris_t138;
        }
        float _idris_t143;
        if (_idris_t124) {
          _idris_t143 = 1.0;
        } else {
          float _idris_t147;
          if (_idris_t128) {
            _idris_t147 = 1.0;
          } else {
            _idris_t147 = _idris_t123;
          }
          _idris_t143 = _idris_t147;
        }
        float _idris_t149 = atan(_idris_t134, _idris_t143);
        _idris_t130 = _idris_t149;
      }
      _idris_t126 = _idris_t130;
    }
    float _idris_t163 = (_idris_t34 * _idris_t126);
    float _idris_t180;
    if (_idris_t48) {
      _idris_t180 = _idris_t47;
    } else {
      _idris_t180 = 1.0;
    }
    float _idris_t194 = log(_idris_t180);
    vec2 _idris_t210;
    if (_idris_t48) {
      float _idris_t232;
      if (_idris_t48) {
        _idris_t232 = _idris_t47;
      } else {
        _idris_t232 = 1.0;
      }
      float _idris_t246 = (_idris_t39 / _idris_t232);
      float _idris_t267;
      if (_idris_t48) {
        _idris_t267 = _idris_t47;
      } else {
        _idris_t267 = 1.0;
      }
      float _idris_t281 = (_idris_t45 / _idris_t267);
      vec2 _idris_t282 = vec2(_idris_t246, _idris_t281);
      _idris_t210 = _idris_t282;
    } else {
      vec2 _idris_t211 = vec2(1.0, 0.0);
      _idris_t210 = _idris_t211;
    }
    vec2 _idris_t298;
    if (_idris_t48) {
      float _idris_t320;
      if (_idris_t48) {
        _idris_t320 = _idris_t47;
      } else {
        _idris_t320 = 1.0;
      }
      float _idris_t334 = (_idris_t39 / _idris_t320);
      float _idris_t355;
      if (_idris_t48) {
        _idris_t355 = _idris_t47;
      } else {
        _idris_t355 = 1.0;
      }
      float _idris_t369 = (_idris_t45 / _idris_t355);
      vec2 _idris_t370 = vec2(_idris_t334, _idris_t369);
      _idris_t298 = _idris_t370;
    } else {
      vec2 _idris_t299 = vec2(1.0, 0.0);
      _idris_t298 = _idris_t299;
    }
    float _idris_t371 = dot(_idris_t210, _idris_t298);
    float _idris_t372 = log(_idris_t371);
    float _idris_t373 = (0.5 * _idris_t372);
    float _idris_t374 = (_idris_t194 + _idris_t373);
    float _idris_t375 = (_idris_t34 * _idris_t374);
    float _idris_t391;
    if (_idris_t48) {
      _idris_t391 = 0.0;
    } else {
      _idris_t391 = _idris_t34;
    }
    vec3 _idris_t393 = vec3(_idris_t163, _idris_t375, _idris_t391);
    vec3 _idris_t394 = (_idris_t32 + _idris_t393);
    float _idris_t395 = (float(_idris_t32_index) + 1.0);
    _idris_t32 = _idris_t394;
  }
  float _idris_t396 = (1.0 / 3.0);
  vec2 _idris_t397 = (_idris_t396 * _idris_t29);
  vec2 _idris_t398 = u_holomorphic_coefficients[int(0.0)];
  vec2 _idris_t399 = u_holomorphic_coefficients[int(1.0)];
  vec2 _idris_t400 = u_holomorphic_coefficients[int(2.0)];
  vec2 _idris_t401 = u_holomorphic_coefficients[int(3.0)];
  vec2 _idris_t402 = u_holomorphic_coefficients[int(4.0)];
  float _idris_t403 = _idris_t397.x;
  float _idris_t404 = _idris_t402.x;
  float _idris_t405 = (_idris_t403 * _idris_t404);
  float _idris_t406 = _idris_t397.y;
  float _idris_t407 = _idris_t402.y;
  float _idris_t408 = (_idris_t406 * _idris_t407);
  float _idris_t409 = (_idris_t405 - _idris_t408);
  float _idris_t412 = (_idris_t403 * _idris_t407);
  float _idris_t415 = (_idris_t406 * _idris_t404);
  float _idris_t416 = (_idris_t412 + _idris_t415);
  vec2 _idris_t417 = vec2(_idris_t409, _idris_t416);
  vec2 _idris_t418 = (_idris_t401 + _idris_t417);
  float _idris_t420 = _idris_t418.x;
  float _idris_t421 = (_idris_t403 * _idris_t420);
  float _idris_t423 = _idris_t418.y;
  float _idris_t424 = (_idris_t406 * _idris_t423);
  float _idris_t425 = (_idris_t421 - _idris_t424);
  float _idris_t428 = (_idris_t403 * _idris_t423);
  float _idris_t431 = (_idris_t406 * _idris_t420);
  float _idris_t432 = (_idris_t428 + _idris_t431);
  vec2 _idris_t433 = vec2(_idris_t425, _idris_t432);
  vec2 _idris_t434 = (_idris_t400 + _idris_t433);
  float _idris_t436 = _idris_t434.x;
  float _idris_t437 = (_idris_t403 * _idris_t436);
  float _idris_t439 = _idris_t434.y;
  float _idris_t440 = (_idris_t406 * _idris_t439);
  float _idris_t441 = (_idris_t437 - _idris_t440);
  float _idris_t444 = (_idris_t403 * _idris_t439);
  float _idris_t447 = (_idris_t406 * _idris_t436);
  float _idris_t448 = (_idris_t444 + _idris_t447);
  vec2 _idris_t449 = vec2(_idris_t441, _idris_t448);
  vec2 _idris_t450 = (_idris_t399 + _idris_t449);
  float _idris_t452 = _idris_t450.x;
  float _idris_t453 = (_idris_t403 * _idris_t452);
  float _idris_t455 = _idris_t450.y;
  float _idris_t456 = (_idris_t406 * _idris_t455);
  float _idris_t457 = (_idris_t453 - _idris_t456);
  float _idris_t460 = (_idris_t403 * _idris_t455);
  float _idris_t463 = (_idris_t406 * _idris_t452);
  float _idris_t464 = (_idris_t460 + _idris_t463);
  vec2 _idris_t465 = vec2(_idris_t457, _idris_t464);
  vec2 _idris_t466 = (_idris_t398 + _idris_t465);
  float _idris_t468 = _idris_t466.x;
  float _idris_t469 = (_idris_t403 * _idris_t468);
  float _idris_t471 = _idris_t466.y;
  float _idris_t472 = (_idris_t406 * _idris_t471);
  float _idris_t473 = (_idris_t469 - _idris_t472);
  float _idris_t476 = (_idris_t403 * _idris_t471);
  float _idris_t479 = (_idris_t406 * _idris_t468);
  float _idris_t480 = (_idris_t476 + _idris_t479);
  vec2 _idris_t481 = vec2(_idris_t473, _idris_t480);
  float _idris_t482 = _idris_t481.y;
  float _idris_t484 = (_idris_t482 / 6.283185307179586);
  float _idris_t485 = floor(_idris_t484);
  float _idris_t486 = (6.283185307179586 * _idris_t485);
  float _idris_t487 = (_idris_t482 - _idris_t486);
  float _idris_t488 = _idris_t481.x;
  float _idris_t490 = (_idris_t488 / 2.302585092994046);
  float _idris_t491 = floor(_idris_t490);
  float _idris_t492 = (2.302585092994046 * _idris_t491);
  float _idris_t493 = (_idris_t488 - _idris_t492);
  float _idris_t494 = _idris_t32.x;
  float _idris_t495 = (_idris_t487 + _idris_t494);
  float _idris_t496 = _idris_t32.y;
  float _idris_t497 = (_idris_t493 + _idris_t496);
  vec2 _idris_t498 = vec2(_idris_t495, _idris_t497);
  float _idris_t499 = _idris_t498.x;
  float _idris_t500 = _idris_t498.y;
  float _idris_t501 = (_idris_t499 / 6.283185307179586);
  float _idris_t502 = floor(_idris_t501);
  float _idris_t503 = (_idris_t501 - _idris_t502);
  float _idris_t504 = (360.0 * _idris_t503);
  float _idris_t505 = (_idris_t500 / 2.302585092994046);
  float _idris_t506 = floor(_idris_t505);
  float _idris_t507 = (_idris_t505 - _idris_t506);
  float _idris_t508 = (4.0 * _idris_t507);
  float _idris_t509 = (66.0 + _idris_t508);
  float _idris_t510 = (_idris_t504 / 100.0);
  float _idris_t511 = floor(_idris_t510);
  float _idris_t512 = (_idris_t510 - _idris_t511);
  float _idris_t513 = (3.0 * _idris_t512);
  float _idris_t514 = (_idris_t509 + _idris_t513);
  float _idris_t515 = (_idris_t504 * 3.141592653589793);
  float _idris_t516 = (_idris_t515 / 180.0);
  float _idris_t517 = cos(_idris_t516);
  float _idris_t518 = (45.0 * _idris_t517);
  float _idris_t519 = sin(_idris_t516);
  float _idris_t520 = (45.0 * _idris_t519);
  bool _idris_t521 = (_idris_t514 > 8.0);
  float _idris_t523;
  if (_idris_t521) {
    float _idris_t525 = (_idris_t514 + 16.0);
    float _idris_t526 = (_idris_t525 / 116.0);
    float _idris_t527 = pow(_idris_t526, 3.0);
    _idris_t523 = _idris_t527;
  } else {
    float _idris_t524 = (_idris_t514 / 903.2962962962963);
    _idris_t523 = _idris_t524;
  }
  float _idris_t528 = (13.0 * _idris_t514);
  float _idris_t529 = (_idris_t518 / _idris_t528);
  float _idris_t530 = (_idris_t529 + 0.19783982482140777);
  float _idris_t532 = (_idris_t520 / _idris_t528);
  float _idris_t533 = (_idris_t532 + 0.46833630293240974);
  float _idris_t534 = (9.0 * _idris_t523);
  float _idris_t535 = (_idris_t534 * _idris_t530);
  float _idris_t536 = (4.0 * _idris_t533);
  float _idris_t537 = (_idris_t535 / _idris_t536);
  float _idris_t538 = (3.0 * _idris_t530);
  float _idris_t539 = (12.0 - _idris_t538);
  float _idris_t540 = (20.0 * _idris_t533);
  float _idris_t541 = (_idris_t539 - _idris_t540);
  float _idris_t542 = (_idris_t523 * _idris_t541);
  float _idris_t544 = (_idris_t542 / _idris_t536);
  float _idris_t545 = (3.2404542 * _idris_t537);
  float _idris_t546 = (1.5371385 * _idris_t523);
  float _idris_t547 = (_idris_t545 - _idris_t546);
  float _idris_t548 = (0.4985314 * _idris_t544);
  float _idris_t549 = (_idris_t547 - _idris_t548);
  float _idris_t550 = (-0.969266);
  float _idris_t551 = (_idris_t550 * _idris_t537);
  float _idris_t552 = (1.8760108 * _idris_t523);
  float _idris_t553 = (_idris_t551 + _idris_t552);
  float _idris_t554 = (0.041556 * _idris_t544);
  float _idris_t555 = (_idris_t553 + _idris_t554);
  float _idris_t556 = (0.0556434 * _idris_t537);
  float _idris_t557 = (0.2040259 * _idris_t523);
  float _idris_t558 = (_idris_t556 - _idris_t557);
  float _idris_t559 = (1.0572252 * _idris_t544);
  float _idris_t560 = (_idris_t558 + _idris_t559);
  float _idris_t561 = max(_idris_t549, 0.0);
  bool _idris_t562 = (_idris_t561 <= 0.0031308);
  float _idris_t564;
  if (_idris_t562) {
    float _idris_t569 = (12.92 * _idris_t561);
    _idris_t564 = _idris_t569;
  } else {
    float _idris_t565 = (1.0 / 2.4);
    float _idris_t566 = pow(_idris_t561, _idris_t565);
    float _idris_t567 = (1.055 * _idris_t566);
    float _idris_t568 = (_idris_t567 - 0.055);
    _idris_t564 = _idris_t568;
  }
  float _idris_t570 = clamp(_idris_t564, 0.0, 1.0);
  float _idris_t571 = max(_idris_t555, 0.0);
  bool _idris_t572 = (_idris_t571 <= 0.0031308);
  float _idris_t574;
  if (_idris_t572) {
    float _idris_t579 = (12.92 * _idris_t571);
    _idris_t574 = _idris_t579;
  } else {
    float _idris_t575 = (1.0 / 2.4);
    float _idris_t576 = pow(_idris_t571, _idris_t575);
    float _idris_t577 = (1.055 * _idris_t576);
    float _idris_t578 = (_idris_t577 - 0.055);
    _idris_t574 = _idris_t578;
  }
  float _idris_t580 = clamp(_idris_t574, 0.0, 1.0);
  float _idris_t581 = max(_idris_t560, 0.0);
  bool _idris_t582 = (_idris_t581 <= 0.0031308);
  float _idris_t584;
  if (_idris_t582) {
    float _idris_t589 = (12.92 * _idris_t581);
    _idris_t584 = _idris_t589;
  } else {
    float _idris_t585 = (1.0 / 2.4);
    float _idris_t586 = pow(_idris_t581, _idris_t585);
    float _idris_t587 = (1.055 * _idris_t586);
    float _idris_t588 = (_idris_t587 - 0.055);
    _idris_t584 = _idris_t588;
  }
  float _idris_t590 = clamp(_idris_t584, 0.0, 1.0);
  vec3 _idris_t591 = vec3(_idris_t570, _idris_t580, _idris_t590);
  float _idris_t592 = _idris_t32.z;
  bool _idris_t593 = (_idris_t592 > 0.0);
  vec3 _idris_t595;
  if (_idris_t593) {
    _idris_t595 = _idris_t31;
  } else {
    bool _idris_t597 = (_idris_t592 < 0.0);
    vec3 _idris_t599;
    if (_idris_t597) {
      vec3 _idris_t600 = vec3(1.0, 1.0, 1.0);
      _idris_t599 = _idris_t600;
    } else {
      _idris_t599 = _idris_t591;
    }
    _idris_t595 = _idris_t599;
  }
  float _idris_t602;
  if (_idris_t20) {
    _idris_t602 = 0.0;
  } else {
    float _idris_t603 = float(u_zero_count);
    _idris_t602 = _idris_t603;
  }
  vec3 _idris_t604 = _idris_t595;
  for (int _idris_t604_index = 0; _idris_t604_index < 32 && float(_idris_t604_index) < _idris_t602; ++_idris_t604_index) {
    vec2 _idris_t606 = u_zero_positions[int(float(_idris_t604_index))];
    vec2 _idris_t607 = (_idris_t14 * _idris_t606);
    vec2 _idris_t608 = (_idris_t16 + _idris_t607);
    float _idris_t609 = (9.0 - 1.25);
    float _idris_t610 = (9.0 + 1.25);
    vec2 _idris_t611 = (_idris_t9 - _idris_t608);
    float _idris_t612 = length(_idris_t611);
    float _idris_t613 = smoothstep(_idris_t609, _idris_t610, _idris_t612);
    float _idris_t614 = (1.0 - _idris_t613);
    float _idris_t615 = (5.0 - 1.25);
    float _idris_t616 = (5.0 + 1.25);
    float _idris_t619 = smoothstep(_idris_t615, _idris_t616, _idris_t612);
    float _idris_t620 = (1.0 - _idris_t619);
    float _idris_t621 = (_idris_t614 - _idris_t620);
    float _idris_t622 = max(0.0, _idris_t621);
    vec3 _idris_t623 = vec3(0.04, 0.04, 0.04);
    float _idris_t624 = (1.0 - _idris_t622);
    vec3 _idris_t625 = (_idris_t624 * _idris_t604);
    vec3 _idris_t626 = (_idris_t622 * _idris_t623);
    vec3 _idris_t627 = (_idris_t625 + _idris_t626);
    float _idris_t628 = (6.8 - 1.25);
    float _idris_t629 = (6.8 + 1.25);
    float _idris_t632 = smoothstep(_idris_t628, _idris_t629, _idris_t612);
    float _idris_t633 = (1.0 - _idris_t632);
    float _idris_t634 = (5.5 - 1.25);
    float _idris_t635 = (5.5 + 1.25);
    float _idris_t638 = smoothstep(_idris_t634, _idris_t635, _idris_t612);
    float _idris_t639 = (1.0 - _idris_t638);
    float _idris_t640 = (_idris_t633 - _idris_t639);
    float _idris_t641 = max(0.0, _idris_t640);
    vec3 _idris_t642 = vec3(0.98, 0.98, 0.98);
    float _idris_t643 = (1.0 - _idris_t641);
    vec3 _idris_t644 = (_idris_t643 * _idris_t627);
    vec3 _idris_t645 = (_idris_t641 * _idris_t642);
    vec3 _idris_t646 = (_idris_t644 + _idris_t645);
    float _idris_t647 = (float(_idris_t604_index) + 1.0);
    _idris_t604 = _idris_t646;
  }
  float _idris_t648;
  if (_idris_t20) {
    _idris_t648 = 0.0;
  } else {
    float _idris_t649 = float(u_pole_count);
    _idris_t648 = _idris_t649;
  }
  vec3 _idris_t650 = _idris_t604;
  for (int _idris_t650_index = 0; _idris_t650_index < 32 && float(_idris_t650_index) < _idris_t648; ++_idris_t650_index) {
    vec2 _idris_t652 = u_pole_positions[int(float(_idris_t650_index))];
    vec2 _idris_t653 = (_idris_t14 * _idris_t652);
    vec2 _idris_t654 = (_idris_t16 + _idris_t653);
    float _idris_t655 = (-7.0);
    vec2 _idris_t657 = vec2(_idris_t655, _idris_t655);
    vec2 _idris_t658 = (_idris_t654 + _idris_t657);
    vec2 _idris_t659 = vec2(7.0, 7.0);
    vec2 _idris_t660 = (_idris_t654 + _idris_t659);
    vec2 _idris_t661 = (_idris_t660 - _idris_t658);
    float _idris_t662 = dot(_idris_t661, _idris_t661);
    float _idris_t663 = max(_idris_t662, 1e-6);
    vec2 _idris_t664 = (_idris_t9 - _idris_t658);
    float _idris_t665 = dot(_idris_t664, _idris_t661);
    float _idris_t666 = (_idris_t665 / _idris_t663);
    float _idris_t667 = clamp(_idris_t666, 0.0, 1.0);
    vec2 _idris_t668 = (_idris_t667 * _idris_t661);
    vec2 _idris_t669 = (_idris_t658 + _idris_t668);
    vec2 _idris_t670 = (_idris_t9 - _idris_t669);
    float _idris_t671 = length(_idris_t670);
    float _idris_t672 = (2.4 - 1.0);
    float _idris_t673 = (2.4 + 1.0);
    float _idris_t674 = smoothstep(_idris_t672, _idris_t673, _idris_t671);
    float _idris_t675 = (1.0 - _idris_t674);
    vec2 _idris_t677 = vec2(_idris_t655, 7.0);
    vec2 _idris_t678 = (_idris_t654 + _idris_t677);
    vec2 _idris_t680 = vec2(7.0, _idris_t655);
    vec2 _idris_t681 = (_idris_t654 + _idris_t680);
    vec2 _idris_t682 = (_idris_t681 - _idris_t678);
    float _idris_t683 = dot(_idris_t682, _idris_t682);
    float _idris_t684 = max(_idris_t683, 1e-6);
    vec2 _idris_t685 = (_idris_t9 - _idris_t678);
    float _idris_t686 = dot(_idris_t685, _idris_t682);
    float _idris_t687 = (_idris_t686 / _idris_t684);
    float _idris_t688 = clamp(_idris_t687, 0.0, 1.0);
    vec2 _idris_t689 = (_idris_t688 * _idris_t682);
    vec2 _idris_t690 = (_idris_t678 + _idris_t689);
    vec2 _idris_t691 = (_idris_t9 - _idris_t690);
    float _idris_t692 = length(_idris_t691);
    float _idris_t695 = smoothstep(_idris_t672, _idris_t673, _idris_t692);
    float _idris_t696 = (1.0 - _idris_t695);
    vec3 _idris_t697 = vec3(0.04, 0.04, 0.04);
    float _idris_t698 = max(_idris_t675, _idris_t696);
    float _idris_t699 = (1.0 - _idris_t698);
    vec3 _idris_t700 = (_idris_t699 * _idris_t650);
    vec3 _idris_t701 = (_idris_t698 * _idris_t697);
    vec3 _idris_t702 = (_idris_t700 + _idris_t701);
    float _idris_t703 = (float(_idris_t650_index) + 1.0);
    _idris_t650 = _idris_t702;
  }
  float _idris_t704 = (_idris_t20 ? 0.0 : 24.0);
  vec3 _idris_t705 = _idris_t650;
  for (int _idris_t705_index = 0; _idris_t705_index < 24 && float(_idris_t705_index) < _idris_t704; ++_idris_t705_index) {
    vec2 _idris_t707 = u_remote_pole_positions[int(float(_idris_t705_index))];
    vec2 _idris_t708 = (_idris_t14 * _idris_t707);
    vec2 _idris_t709 = (_idris_t16 + _idris_t708);
    float _idris_t710 = (-7.0);
    vec2 _idris_t712 = vec2(_idris_t710, _idris_t710);
    vec2 _idris_t713 = (_idris_t709 + _idris_t712);
    vec2 _idris_t714 = vec2(7.0, 7.0);
    vec2 _idris_t715 = (_idris_t709 + _idris_t714);
    vec2 _idris_t716 = (_idris_t715 - _idris_t713);
    float _idris_t717 = dot(_idris_t716, _idris_t716);
    float _idris_t718 = max(_idris_t717, 1e-6);
    vec2 _idris_t719 = (_idris_t9 - _idris_t713);
    float _idris_t720 = dot(_idris_t719, _idris_t716);
    float _idris_t721 = (_idris_t720 / _idris_t718);
    float _idris_t722 = clamp(_idris_t721, 0.0, 1.0);
    vec2 _idris_t723 = (_idris_t722 * _idris_t716);
    vec2 _idris_t724 = (_idris_t713 + _idris_t723);
    vec2 _idris_t725 = (_idris_t9 - _idris_t724);
    float _idris_t726 = length(_idris_t725);
    float _idris_t727 = (2.4 - 1.0);
    float _idris_t728 = (2.4 + 1.0);
    float _idris_t729 = smoothstep(_idris_t727, _idris_t728, _idris_t726);
    float _idris_t730 = (1.0 - _idris_t729);
    vec2 _idris_t732 = vec2(_idris_t710, 7.0);
    vec2 _idris_t733 = (_idris_t709 + _idris_t732);
    vec2 _idris_t735 = vec2(7.0, _idris_t710);
    vec2 _idris_t736 = (_idris_t709 + _idris_t735);
    vec2 _idris_t737 = (_idris_t736 - _idris_t733);
    float _idris_t738 = dot(_idris_t737, _idris_t737);
    float _idris_t739 = max(_idris_t738, 1e-6);
    vec2 _idris_t740 = (_idris_t9 - _idris_t733);
    float _idris_t741 = dot(_idris_t740, _idris_t737);
    float _idris_t742 = (_idris_t741 / _idris_t739);
    float _idris_t743 = clamp(_idris_t742, 0.0, 1.0);
    vec2 _idris_t744 = (_idris_t743 * _idris_t737);
    vec2 _idris_t745 = (_idris_t733 + _idris_t744);
    vec2 _idris_t746 = (_idris_t9 - _idris_t745);
    float _idris_t747 = length(_idris_t746);
    float _idris_t750 = smoothstep(_idris_t727, _idris_t728, _idris_t747);
    float _idris_t751 = (1.0 - _idris_t750);
    vec3 _idris_t752 = vec3(0.04, 0.04, 0.04);
    float _idris_t753 = max(_idris_t730, _idris_t751);
    float _idris_t754 = (1.0 - _idris_t753);
    vec3 _idris_t755 = (_idris_t754 * _idris_t705);
    vec3 _idris_t756 = (_idris_t753 * _idris_t752);
    vec3 _idris_t757 = (_idris_t755 + _idris_t756);
    float _idris_t758 = (float(_idris_t705_index) + 1.0);
    _idris_t705 = _idris_t757;
  }
  float _idris_t762 = (0.048 * _idris_t12);
  float _idris_t763 = clamp(_idris_t762, 26.0, 38.0);
  float _idris_t764 = (_idris_t763 + 16.0);
  vec2 _idris_t766 = vec2(_idris_t764, _idris_t764);
  float _idris_t767 = _idris_t766.x;
  float _idris_t768 = (2.0 * _idris_t763);
  float _idris_t769 = (_idris_t767 + _idris_t768);
  float _idris_t770 = (_idris_t769 + 14.0);
  float _idris_t771 = _idris_t766.y;
  vec2 _idris_t772 = vec2(_idris_t770, _idris_t771);
  float _idris_t773 = float(u_placement_kind);
  bool _idris_t774 = (_idris_t773 == 0.0);
  bool _idris_t777 = (_idris_t773 == 1.0);
  float _idris_t779 = (_idris_t763 - 1.25);
  float _idris_t780 = (_idris_t763 + 1.25);
  vec2 _idris_t781 = (_idris_t9 - _idris_t766);
  float _idris_t782 = length(_idris_t781);
  float _idris_t783 = smoothstep(_idris_t779, _idris_t780, _idris_t782);
  float _idris_t784 = (1.0 - _idris_t783);
  vec3 _idris_t785;
  if (_idris_t774) {
    vec3 _idris_t787 = vec3(0.94, 0.94, 0.94);
    _idris_t785 = _idris_t787;
  } else {
    vec3 _idris_t786 = vec3(0.04, 0.04, 0.04);
    _idris_t785 = _idris_t786;
  }
  vec3 _idris_t788;
  if (_idris_t774) {
    vec3 _idris_t790 = vec3(0.05, 0.05, 0.05);
    _idris_t788 = _idris_t790;
  } else {
    vec3 _idris_t789 = vec3(0.96, 0.96, 0.96);
    _idris_t788 = _idris_t789;
  }
  float _idris_t791 = (_idris_t784 * 0.86);
  float _idris_t792 = (1.0 - _idris_t791);
  vec3 _idris_t793 = (_idris_t792 * _idris_t705);
  vec3 _idris_t794 = (_idris_t791 * _idris_t785);
  vec3 _idris_t795 = (_idris_t793 + _idris_t794);
  float _idris_t796 = (_idris_t763 * 0.4);
  float _idris_t797 = (_idris_t763 * 0.25);
  float _idris_t798 = (_idris_t796 - 1.25);
  float _idris_t799 = (_idris_t796 + 1.25);
  float _idris_t802 = smoothstep(_idris_t798, _idris_t799, _idris_t782);
  float _idris_t803 = (1.0 - _idris_t802);
  float _idris_t804 = (_idris_t797 - 1.25);
  float _idris_t805 = (_idris_t797 + 1.25);
  float _idris_t808 = smoothstep(_idris_t804, _idris_t805, _idris_t782);
  float _idris_t809 = (1.0 - _idris_t808);
  float _idris_t810 = (_idris_t803 - _idris_t809);
  float _idris_t811 = max(0.0, _idris_t810);
  float _idris_t812 = (1.0 - _idris_t811);
  vec3 _idris_t813 = (_idris_t812 * _idris_t795);
  vec3 _idris_t814 = (_idris_t811 * _idris_t788);
  vec3 _idris_t815 = (_idris_t813 + _idris_t814);
  vec2 _idris_t818 = (_idris_t9 - _idris_t772);
  float _idris_t819 = length(_idris_t818);
  float _idris_t820 = smoothstep(_idris_t779, _idris_t780, _idris_t819);
  float _idris_t821 = (1.0 - _idris_t820);
  vec3 _idris_t822;
  if (_idris_t777) {
    vec3 _idris_t824 = vec3(0.94, 0.94, 0.94);
    _idris_t822 = _idris_t824;
  } else {
    vec3 _idris_t823 = vec3(0.04, 0.04, 0.04);
    _idris_t822 = _idris_t823;
  }
  vec3 _idris_t825;
  if (_idris_t777) {
    vec3 _idris_t827 = vec3(0.05, 0.05, 0.05);
    _idris_t825 = _idris_t827;
  } else {
    vec3 _idris_t826 = vec3(0.96, 0.96, 0.96);
    _idris_t825 = _idris_t826;
  }
  float _idris_t828 = (_idris_t821 * 0.86);
  float _idris_t829 = (1.0 - _idris_t828);
  vec3 _idris_t830 = (_idris_t829 * _idris_t815);
  vec3 _idris_t831 = (_idris_t828 * _idris_t822);
  vec3 _idris_t832 = (_idris_t830 + _idris_t831);
  float _idris_t833 = (-9.0);
  vec2 _idris_t835 = vec2(_idris_t833, _idris_t833);
  vec2 _idris_t836 = (_idris_t772 + _idris_t835);
  vec2 _idris_t837 = vec2(9.0, 9.0);
  vec2 _idris_t838 = (_idris_t772 + _idris_t837);
  vec2 _idris_t839 = (_idris_t838 - _idris_t836);
  float _idris_t840 = dot(_idris_t839, _idris_t839);
  float _idris_t841 = max(_idris_t840, 1e-6);
  vec2 _idris_t842 = (_idris_t9 - _idris_t836);
  float _idris_t843 = dot(_idris_t842, _idris_t839);
  float _idris_t844 = (_idris_t843 / _idris_t841);
  float _idris_t845 = clamp(_idris_t844, 0.0, 1.0);
  vec2 _idris_t846 = (_idris_t845 * _idris_t839);
  vec2 _idris_t847 = (_idris_t836 + _idris_t846);
  vec2 _idris_t848 = (_idris_t9 - _idris_t847);
  float _idris_t849 = length(_idris_t848);
  float _idris_t850 = (2.2 - 1.0);
  float _idris_t851 = (2.2 + 1.0);
  float _idris_t852 = smoothstep(_idris_t850, _idris_t851, _idris_t849);
  float _idris_t853 = (1.0 - _idris_t852);
  vec2 _idris_t855 = vec2(_idris_t833, 9.0);
  vec2 _idris_t856 = (_idris_t772 + _idris_t855);
  vec2 _idris_t858 = vec2(9.0, _idris_t833);
  vec2 _idris_t859 = (_idris_t772 + _idris_t858);
  vec2 _idris_t860 = (_idris_t859 - _idris_t856);
  float _idris_t861 = dot(_idris_t860, _idris_t860);
  float _idris_t862 = max(_idris_t861, 1e-6);
  vec2 _idris_t863 = (_idris_t9 - _idris_t856);
  float _idris_t864 = dot(_idris_t863, _idris_t860);
  float _idris_t865 = (_idris_t864 / _idris_t862);
  float _idris_t866 = clamp(_idris_t865, 0.0, 1.0);
  vec2 _idris_t867 = (_idris_t866 * _idris_t860);
  vec2 _idris_t868 = (_idris_t856 + _idris_t867);
  vec2 _idris_t869 = (_idris_t9 - _idris_t868);
  float _idris_t870 = length(_idris_t869);
  float _idris_t873 = smoothstep(_idris_t850, _idris_t851, _idris_t870);
  float _idris_t874 = (1.0 - _idris_t873);
  float _idris_t875 = max(_idris_t853, _idris_t874);
  float _idris_t876 = (1.0 - _idris_t875);
  vec3 _idris_t877 = (_idris_t876 * _idris_t832);
  vec3 _idris_t878 = (_idris_t875 * _idris_t825);
  vec3 _idris_t879 = (_idris_t877 + _idris_t878);
  float _idris_t882 = (_idris_t494 + _idris_t482);
  float _idris_t885 = (_idris_t496 + _idris_t488);
  float _idris_t886 = abs(_idris_t882);
  bool _idris_t887 = (_idris_t886 <= 3.4028234663852886e38);
  float _idris_t889 = (_idris_t887 ? 1.0 : 0.0);
  float _idris_t890 = abs(_idris_t885);
  bool _idris_t891 = (_idris_t890 <= 3.4028234663852886e38);
  float _idris_t893 = (_idris_t891 ? 1.0 : 0.0);
  float _idris_t894 = (_idris_t889 * _idris_t893);
  float _idris_t896 = abs(_idris_t488);
  bool _idris_t897 = (_idris_t896 <= 3.4028234663852886e38);
  float _idris_t899 = (_idris_t897 ? 1.0 : 0.0);
  float _idris_t900 = (_idris_t894 * _idris_t899);
  float _idris_t902 = abs(_idris_t482);
  bool _idris_t903 = (_idris_t902 <= 3.4028234663852886e38);
  float _idris_t905 = (_idris_t903 ? 1.0 : 0.0);
  float _idris_t906 = (_idris_t900 * _idris_t905);
  float _idris_t909 = abs(_idris_t494);
  bool _idris_t910 = (_idris_t909 > 0.0);
  float _idris_t912;
  if (_idris_t910) {
    bool _idris_t913 = (_idris_t882 == _idris_t482);
    float _idris_t915 = (_idris_t913 ? 0.0 : 1.0);
    _idris_t912 = _idris_t915;
  } else {
    _idris_t912 = 1.0;
  }
  float _idris_t916 = (_idris_t906 * _idris_t912);
  float _idris_t919 = abs(_idris_t496);
  bool _idris_t920 = (_idris_t919 > 0.0);
  float _idris_t922;
  if (_idris_t920) {
    bool _idris_t923 = (_idris_t885 == _idris_t488);
    float _idris_t925 = (_idris_t923 ? 0.0 : 1.0);
    _idris_t922 = _idris_t925;
  } else {
    _idris_t922 = 1.0;
  }
  float _idris_t926 = (_idris_t916 * _idris_t922);
  vec4 _idris_t928 = vec4(_idris_t882, _idris_t885, _idris_t592, _idris_t926);
  float _idris_t933 = abs(_idris_t499);
  bool _idris_t934 = (_idris_t933 <= 3.4028234663852886e38);
  float _idris_t936 = (_idris_t934 ? 1.0 : 0.0);
  float _idris_t938 = abs(_idris_t500);
  bool _idris_t939 = (_idris_t938 <= 3.4028234663852886e38);
  float _idris_t941 = (_idris_t939 ? 1.0 : 0.0);
  float _idris_t942 = (_idris_t936 * _idris_t941);
  float _idris_t944 = abs(_idris_t592);
  bool _idris_t945 = (_idris_t944 <= 3.4028234663852886e38);
  float _idris_t947 = (_idris_t945 ? 1.0 : 0.0);
  float _idris_t948 = (_idris_t942 * _idris_t947);
  vec4 _idris_t949 = vec4(_idris_t499, _idris_t500, _idris_t592, _idris_t948);
  vec4 _idris_t950;
  if (_idris_t25) {
    _idris_t950 = _idris_t928;
  } else {
    vec4 _idris_t951;
    if (_idris_t27) {
      _idris_t951 = _idris_t949;
    } else {
      bool _idris_t952 = (_idris_t19 > 0.0);
      vec4 _idris_t954;
      if (_idris_t952) {
        float _idris_t959 = _idris_t595.x;
        float _idris_t960 = _idris_t595.y;
        float _idris_t961 = _idris_t595.z;
        vec4 _idris_t962 = vec4(_idris_t959, _idris_t960, _idris_t961, 1.0);
        _idris_t954 = _idris_t962;
      } else {
        float _idris_t955 = _idris_t879.x;
        float _idris_t956 = _idris_t879.y;
        float _idris_t957 = _idris_t879.z;
        vec4 _idris_t958 = vec4(_idris_t955, _idris_t956, _idris_t957, 1.0);
        _idris_t954 = _idris_t958;
      }
      _idris_t951 = _idris_t954;
    }
    _idris_t950 = _idris_t951;
  }
  _idris_fragColor = _idris_t950;
}

