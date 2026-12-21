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
    float _idris_t120 = _idris_t47.y;
    vec2 _idris_t136;
    if (_idris_t45) {
      float _idris_t158;
      if (_idris_t45) {
        _idris_t158 = _idris_t44;
      } else {
        _idris_t158 = 1.0;
      }
      float _idris_t172 = (_idris_t36 / _idris_t158);
      float _idris_t193;
      if (_idris_t45) {
        _idris_t193 = _idris_t44;
      } else {
        _idris_t193 = 1.0;
      }
      float _idris_t207 = (_idris_t42 / _idris_t193);
      vec2 _idris_t208 = vec2(_idris_t172, _idris_t207);
      _idris_t136 = _idris_t208;
    } else {
      vec2 _idris_t137 = vec2(1.0, 0.0);
      _idris_t136 = _idris_t137;
    }
    float _idris_t209 = _idris_t136.x;
    float _idris_t210 = atan(_idris_t120, _idris_t209);
    float _idris_t211 = (_idris_t31 * _idris_t210);
    float _idris_t228;
    if (_idris_t45) {
      _idris_t228 = _idris_t44;
    } else {
      _idris_t228 = 1.0;
    }
    float _idris_t242 = log(_idris_t228);
    vec2 _idris_t258;
    if (_idris_t45) {
      float _idris_t280;
      if (_idris_t45) {
        _idris_t280 = _idris_t44;
      } else {
        _idris_t280 = 1.0;
      }
      float _idris_t294 = (_idris_t36 / _idris_t280);
      float _idris_t315;
      if (_idris_t45) {
        _idris_t315 = _idris_t44;
      } else {
        _idris_t315 = 1.0;
      }
      float _idris_t329 = (_idris_t42 / _idris_t315);
      vec2 _idris_t330 = vec2(_idris_t294, _idris_t329);
      _idris_t258 = _idris_t330;
    } else {
      vec2 _idris_t259 = vec2(1.0, 0.0);
      _idris_t258 = _idris_t259;
    }
    vec2 _idris_t346;
    if (_idris_t45) {
      float _idris_t368;
      if (_idris_t45) {
        _idris_t368 = _idris_t44;
      } else {
        _idris_t368 = 1.0;
      }
      float _idris_t382 = (_idris_t36 / _idris_t368);
      float _idris_t403;
      if (_idris_t45) {
        _idris_t403 = _idris_t44;
      } else {
        _idris_t403 = 1.0;
      }
      float _idris_t417 = (_idris_t42 / _idris_t403);
      vec2 _idris_t418 = vec2(_idris_t382, _idris_t417);
      _idris_t346 = _idris_t418;
    } else {
      vec2 _idris_t347 = vec2(1.0, 0.0);
      _idris_t346 = _idris_t347;
    }
    float _idris_t419 = dot(_idris_t258, _idris_t346);
    float _idris_t420 = log(_idris_t419);
    float _idris_t421 = (0.5 * _idris_t420);
    float _idris_t422 = (_idris_t242 + _idris_t421);
    float _idris_t423 = (_idris_t31 * _idris_t422);
    float _idris_t439;
    if (_idris_t45) {
      _idris_t439 = 0.0;
    } else {
      _idris_t439 = _idris_t31;
    }
    vec3 _idris_t441 = vec3(_idris_t211, _idris_t423, _idris_t439);
    vec3 _idris_t442 = (_idris_t29 + _idris_t441);
    float _idris_t443 = (float(_idris_t29_index) + 1.0);
    _idris_t29 = _idris_t442;
  }
  float _idris_t444 = (1.0 / 3.0);
  vec2 _idris_t445 = (_idris_t444 * _idris_t26);
  vec2 _idris_t446 = u_holomorphic_coefficients[int(0.0)];
  vec2 _idris_t447 = u_holomorphic_coefficients[int(1.0)];
  vec2 _idris_t448 = u_holomorphic_coefficients[int(2.0)];
  vec2 _idris_t449 = u_holomorphic_coefficients[int(3.0)];
  vec2 _idris_t450 = u_holomorphic_coefficients[int(4.0)];
  float _idris_t451 = _idris_t445.x;
  float _idris_t452 = _idris_t450.x;
  float _idris_t453 = (_idris_t451 * _idris_t452);
  float _idris_t454 = _idris_t445.y;
  float _idris_t455 = _idris_t450.y;
  float _idris_t456 = (_idris_t454 * _idris_t455);
  float _idris_t457 = (_idris_t453 - _idris_t456);
  float _idris_t460 = (_idris_t451 * _idris_t455);
  float _idris_t463 = (_idris_t454 * _idris_t452);
  float _idris_t464 = (_idris_t460 + _idris_t463);
  vec2 _idris_t465 = vec2(_idris_t457, _idris_t464);
  vec2 _idris_t466 = (_idris_t449 + _idris_t465);
  float _idris_t468 = _idris_t466.x;
  float _idris_t469 = (_idris_t451 * _idris_t468);
  float _idris_t471 = _idris_t466.y;
  float _idris_t472 = (_idris_t454 * _idris_t471);
  float _idris_t473 = (_idris_t469 - _idris_t472);
  float _idris_t476 = (_idris_t451 * _idris_t471);
  float _idris_t479 = (_idris_t454 * _idris_t468);
  float _idris_t480 = (_idris_t476 + _idris_t479);
  vec2 _idris_t481 = vec2(_idris_t473, _idris_t480);
  vec2 _idris_t482 = (_idris_t448 + _idris_t481);
  float _idris_t484 = _idris_t482.x;
  float _idris_t485 = (_idris_t451 * _idris_t484);
  float _idris_t487 = _idris_t482.y;
  float _idris_t488 = (_idris_t454 * _idris_t487);
  float _idris_t489 = (_idris_t485 - _idris_t488);
  float _idris_t492 = (_idris_t451 * _idris_t487);
  float _idris_t495 = (_idris_t454 * _idris_t484);
  float _idris_t496 = (_idris_t492 + _idris_t495);
  vec2 _idris_t497 = vec2(_idris_t489, _idris_t496);
  vec2 _idris_t498 = (_idris_t447 + _idris_t497);
  float _idris_t500 = _idris_t498.x;
  float _idris_t501 = (_idris_t451 * _idris_t500);
  float _idris_t503 = _idris_t498.y;
  float _idris_t504 = (_idris_t454 * _idris_t503);
  float _idris_t505 = (_idris_t501 - _idris_t504);
  float _idris_t508 = (_idris_t451 * _idris_t503);
  float _idris_t511 = (_idris_t454 * _idris_t500);
  float _idris_t512 = (_idris_t508 + _idris_t511);
  vec2 _idris_t513 = vec2(_idris_t505, _idris_t512);
  vec2 _idris_t514 = (_idris_t446 + _idris_t513);
  float _idris_t516 = _idris_t514.x;
  float _idris_t517 = (_idris_t451 * _idris_t516);
  float _idris_t519 = _idris_t514.y;
  float _idris_t520 = (_idris_t454 * _idris_t519);
  float _idris_t521 = (_idris_t517 - _idris_t520);
  float _idris_t524 = (_idris_t451 * _idris_t519);
  float _idris_t527 = (_idris_t454 * _idris_t516);
  float _idris_t528 = (_idris_t524 + _idris_t527);
  vec2 _idris_t529 = vec2(_idris_t521, _idris_t528);
  float _idris_t530 = _idris_t529.y;
  float _idris_t532 = (_idris_t530 / 6.283185307179586);
  float _idris_t533 = floor(_idris_t532);
  float _idris_t534 = (6.283185307179586 * _idris_t533);
  float _idris_t535 = (_idris_t530 - _idris_t534);
  float _idris_t536 = _idris_t529.x;
  float _idris_t538 = (_idris_t536 / 2.302585092994046);
  float _idris_t539 = floor(_idris_t538);
  float _idris_t540 = (2.302585092994046 * _idris_t539);
  float _idris_t541 = (_idris_t536 - _idris_t540);
  float _idris_t542 = _idris_t29.x;
  float _idris_t543 = (_idris_t535 + _idris_t542);
  float _idris_t544 = _idris_t29.y;
  float _idris_t545 = (_idris_t541 + _idris_t544);
  vec2 _idris_t546 = vec2(_idris_t543, _idris_t545);
  float _idris_t547 = _idris_t546.x;
  float _idris_t548 = _idris_t546.y;
  float _idris_t549 = (_idris_t547 / 6.283185307179586);
  float _idris_t550 = floor(_idris_t549);
  float _idris_t551 = (_idris_t549 - _idris_t550);
  float _idris_t552 = (360.0 * _idris_t551);
  float _idris_t553 = (_idris_t548 / 2.302585092994046);
  float _idris_t554 = floor(_idris_t553);
  float _idris_t555 = (_idris_t553 - _idris_t554);
  float _idris_t556 = (4.0 * _idris_t555);
  float _idris_t557 = (66.0 + _idris_t556);
  float _idris_t558 = (_idris_t552 / 100.0);
  float _idris_t559 = floor(_idris_t558);
  float _idris_t560 = (_idris_t558 - _idris_t559);
  float _idris_t561 = (3.0 * _idris_t560);
  float _idris_t562 = (_idris_t557 + _idris_t561);
  float _idris_t563 = (_idris_t552 * 3.141592653589793);
  float _idris_t564 = (_idris_t563 / 180.0);
  float _idris_t565 = cos(_idris_t564);
  float _idris_t566 = (45.0 * _idris_t565);
  float _idris_t567 = sin(_idris_t564);
  float _idris_t568 = (45.0 * _idris_t567);
  bool _idris_t569 = (_idris_t562 > 8.0);
  float _idris_t571;
  if (_idris_t569) {
    float _idris_t573 = (_idris_t562 + 16.0);
    float _idris_t574 = (_idris_t573 / 116.0);
    float _idris_t575 = pow(_idris_t574, 3.0);
    _idris_t571 = _idris_t575;
  } else {
    float _idris_t572 = (_idris_t562 / 903.2962962962963);
    _idris_t571 = _idris_t572;
  }
  float _idris_t576 = (13.0 * _idris_t562);
  float _idris_t577 = (_idris_t566 / _idris_t576);
  float _idris_t578 = (_idris_t577 + 0.19783982482140777);
  float _idris_t580 = (_idris_t568 / _idris_t576);
  float _idris_t581 = (_idris_t580 + 0.46833630293240974);
  float _idris_t582 = (9.0 * _idris_t571);
  float _idris_t583 = (_idris_t582 * _idris_t578);
  float _idris_t584 = (4.0 * _idris_t581);
  float _idris_t585 = (_idris_t583 / _idris_t584);
  float _idris_t586 = (3.0 * _idris_t578);
  float _idris_t587 = (12.0 - _idris_t586);
  float _idris_t588 = (20.0 * _idris_t581);
  float _idris_t589 = (_idris_t587 - _idris_t588);
  float _idris_t590 = (_idris_t571 * _idris_t589);
  float _idris_t592 = (_idris_t590 / _idris_t584);
  float _idris_t593 = (3.2404542 * _idris_t585);
  float _idris_t594 = (1.5371385 * _idris_t571);
  float _idris_t595 = (_idris_t593 - _idris_t594);
  float _idris_t596 = (0.4985314 * _idris_t592);
  float _idris_t597 = (_idris_t595 - _idris_t596);
  float _idris_t598 = (-0.969266);
  float _idris_t599 = (_idris_t598 * _idris_t585);
  float _idris_t600 = (1.8760108 * _idris_t571);
  float _idris_t601 = (_idris_t599 + _idris_t600);
  float _idris_t602 = (0.041556 * _idris_t592);
  float _idris_t603 = (_idris_t601 + _idris_t602);
  float _idris_t604 = (0.0556434 * _idris_t585);
  float _idris_t605 = (0.2040259 * _idris_t571);
  float _idris_t606 = (_idris_t604 - _idris_t605);
  float _idris_t607 = (1.0572252 * _idris_t592);
  float _idris_t608 = (_idris_t606 + _idris_t607);
  float _idris_t609 = max(_idris_t597, 0.0);
  bool _idris_t610 = (_idris_t609 <= 0.0031308);
  float _idris_t612;
  if (_idris_t610) {
    float _idris_t617 = (12.92 * _idris_t609);
    _idris_t612 = _idris_t617;
  } else {
    float _idris_t613 = (1.0 / 2.4);
    float _idris_t614 = pow(_idris_t609, _idris_t613);
    float _idris_t615 = (1.055 * _idris_t614);
    float _idris_t616 = (_idris_t615 - 0.055);
    _idris_t612 = _idris_t616;
  }
  float _idris_t618 = clamp(_idris_t612, 0.0, 1.0);
  float _idris_t619 = max(_idris_t603, 0.0);
  bool _idris_t620 = (_idris_t619 <= 0.0031308);
  float _idris_t622;
  if (_idris_t620) {
    float _idris_t627 = (12.92 * _idris_t619);
    _idris_t622 = _idris_t627;
  } else {
    float _idris_t623 = (1.0 / 2.4);
    float _idris_t624 = pow(_idris_t619, _idris_t623);
    float _idris_t625 = (1.055 * _idris_t624);
    float _idris_t626 = (_idris_t625 - 0.055);
    _idris_t622 = _idris_t626;
  }
  float _idris_t628 = clamp(_idris_t622, 0.0, 1.0);
  float _idris_t629 = max(_idris_t608, 0.0);
  bool _idris_t630 = (_idris_t629 <= 0.0031308);
  float _idris_t632;
  if (_idris_t630) {
    float _idris_t637 = (12.92 * _idris_t629);
    _idris_t632 = _idris_t637;
  } else {
    float _idris_t633 = (1.0 / 2.4);
    float _idris_t634 = pow(_idris_t629, _idris_t633);
    float _idris_t635 = (1.055 * _idris_t634);
    float _idris_t636 = (_idris_t635 - 0.055);
    _idris_t632 = _idris_t636;
  }
  float _idris_t638 = clamp(_idris_t632, 0.0, 1.0);
  vec3 _idris_t639 = vec3(_idris_t618, _idris_t628, _idris_t638);
  float _idris_t640 = _idris_t29.z;
  bool _idris_t641 = (_idris_t640 > 0.0);
  vec3 _idris_t643;
  if (_idris_t641) {
    _idris_t643 = _idris_t28;
  } else {
    bool _idris_t645 = (_idris_t640 < 0.0);
    vec3 _idris_t647;
    if (_idris_t645) {
      vec3 _idris_t648 = vec3(1.0, 1.0, 1.0);
      _idris_t647 = _idris_t648;
    } else {
      _idris_t647 = _idris_t639;
    }
    _idris_t643 = _idris_t647;
  }
  float _idris_t650 = float(u_zero_count);
  vec3 _idris_t651 = _idris_t643;
  for (int _idris_t651_index = 0; _idris_t651_index < 32 && float(_idris_t651_index) < _idris_t650; ++_idris_t651_index) {
    vec2 _idris_t653 = u_zero_positions[int(float(_idris_t651_index))];
    vec2 _idris_t654 = (_idris_t14 * _idris_t653);
    vec2 _idris_t655 = (_idris_t16 + _idris_t654);
    float _idris_t656 = (9.0 - 1.25);
    float _idris_t657 = (9.0 + 1.25);
    vec2 _idris_t658 = (_idris_t9 - _idris_t655);
    float _idris_t659 = length(_idris_t658);
    float _idris_t660 = smoothstep(_idris_t656, _idris_t657, _idris_t659);
    float _idris_t661 = (1.0 - _idris_t660);
    float _idris_t662 = (5.0 - 1.25);
    float _idris_t663 = (5.0 + 1.25);
    float _idris_t666 = smoothstep(_idris_t662, _idris_t663, _idris_t659);
    float _idris_t667 = (1.0 - _idris_t666);
    float _idris_t668 = (_idris_t661 - _idris_t667);
    float _idris_t669 = max(0.0, _idris_t668);
    vec3 _idris_t670 = vec3(0.04, 0.04, 0.04);
    float _idris_t671 = (1.0 - _idris_t669);
    vec3 _idris_t672 = (_idris_t671 * _idris_t651);
    vec3 _idris_t673 = (_idris_t669 * _idris_t670);
    vec3 _idris_t674 = (_idris_t672 + _idris_t673);
    float _idris_t675 = (6.8 - 1.25);
    float _idris_t676 = (6.8 + 1.25);
    float _idris_t679 = smoothstep(_idris_t675, _idris_t676, _idris_t659);
    float _idris_t680 = (1.0 - _idris_t679);
    float _idris_t681 = (5.5 - 1.25);
    float _idris_t682 = (5.5 + 1.25);
    float _idris_t685 = smoothstep(_idris_t681, _idris_t682, _idris_t659);
    float _idris_t686 = (1.0 - _idris_t685);
    float _idris_t687 = (_idris_t680 - _idris_t686);
    float _idris_t688 = max(0.0, _idris_t687);
    vec3 _idris_t689 = vec3(0.98, 0.98, 0.98);
    float _idris_t690 = (1.0 - _idris_t688);
    vec3 _idris_t691 = (_idris_t690 * _idris_t674);
    vec3 _idris_t692 = (_idris_t688 * _idris_t689);
    vec3 _idris_t693 = (_idris_t691 + _idris_t692);
    float _idris_t694 = (float(_idris_t651_index) + 1.0);
    _idris_t651 = _idris_t693;
  }
  float _idris_t695 = float(u_pole_count);
  vec3 _idris_t696 = _idris_t651;
  for (int _idris_t696_index = 0; _idris_t696_index < 32 && float(_idris_t696_index) < _idris_t695; ++_idris_t696_index) {
    vec2 _idris_t698 = u_pole_positions[int(float(_idris_t696_index))];
    vec2 _idris_t699 = (_idris_t14 * _idris_t698);
    vec2 _idris_t700 = (_idris_t16 + _idris_t699);
    float _idris_t701 = (-7.0);
    vec2 _idris_t703 = vec2(_idris_t701, _idris_t701);
    vec2 _idris_t704 = (_idris_t700 + _idris_t703);
    vec2 _idris_t705 = vec2(7.0, 7.0);
    vec2 _idris_t706 = (_idris_t700 + _idris_t705);
    vec2 _idris_t707 = (_idris_t706 - _idris_t704);
    float _idris_t708 = dot(_idris_t707, _idris_t707);
    float _idris_t709 = max(_idris_t708, 1e-6);
    vec2 _idris_t710 = (_idris_t9 - _idris_t704);
    float _idris_t711 = dot(_idris_t710, _idris_t707);
    float _idris_t712 = (_idris_t711 / _idris_t709);
    float _idris_t713 = clamp(_idris_t712, 0.0, 1.0);
    vec2 _idris_t714 = (_idris_t713 * _idris_t707);
    vec2 _idris_t715 = (_idris_t704 + _idris_t714);
    vec2 _idris_t716 = (_idris_t9 - _idris_t715);
    float _idris_t717 = length(_idris_t716);
    float _idris_t718 = (2.4 - 1.0);
    float _idris_t719 = (2.4 + 1.0);
    float _idris_t720 = smoothstep(_idris_t718, _idris_t719, _idris_t717);
    float _idris_t721 = (1.0 - _idris_t720);
    vec2 _idris_t723 = vec2(_idris_t701, 7.0);
    vec2 _idris_t724 = (_idris_t700 + _idris_t723);
    vec2 _idris_t726 = vec2(7.0, _idris_t701);
    vec2 _idris_t727 = (_idris_t700 + _idris_t726);
    vec2 _idris_t728 = (_idris_t727 - _idris_t724);
    float _idris_t729 = dot(_idris_t728, _idris_t728);
    float _idris_t730 = max(_idris_t729, 1e-6);
    vec2 _idris_t731 = (_idris_t9 - _idris_t724);
    float _idris_t732 = dot(_idris_t731, _idris_t728);
    float _idris_t733 = (_idris_t732 / _idris_t730);
    float _idris_t734 = clamp(_idris_t733, 0.0, 1.0);
    vec2 _idris_t735 = (_idris_t734 * _idris_t728);
    vec2 _idris_t736 = (_idris_t724 + _idris_t735);
    vec2 _idris_t737 = (_idris_t9 - _idris_t736);
    float _idris_t738 = length(_idris_t737);
    float _idris_t741 = smoothstep(_idris_t718, _idris_t719, _idris_t738);
    float _idris_t742 = (1.0 - _idris_t741);
    vec3 _idris_t743 = vec3(0.04, 0.04, 0.04);
    float _idris_t744 = max(_idris_t721, _idris_t742);
    float _idris_t745 = (1.0 - _idris_t744);
    vec3 _idris_t746 = (_idris_t745 * _idris_t696);
    vec3 _idris_t747 = (_idris_t744 * _idris_t743);
    vec3 _idris_t748 = (_idris_t746 + _idris_t747);
    float _idris_t749 = (float(_idris_t696_index) + 1.0);
    _idris_t696 = _idris_t748;
  }
  vec3 _idris_t750 = _idris_t696;
  for (int _idris_t750_index = 0; _idris_t750_index < 24 && float(_idris_t750_index) < 24.0; ++_idris_t750_index) {
    vec2 _idris_t752 = u_remote_pole_positions[int(float(_idris_t750_index))];
    vec2 _idris_t753 = (_idris_t14 * _idris_t752);
    vec2 _idris_t754 = (_idris_t16 + _idris_t753);
    float _idris_t755 = (-7.0);
    vec2 _idris_t757 = vec2(_idris_t755, _idris_t755);
    vec2 _idris_t758 = (_idris_t754 + _idris_t757);
    vec2 _idris_t759 = vec2(7.0, 7.0);
    vec2 _idris_t760 = (_idris_t754 + _idris_t759);
    vec2 _idris_t761 = (_idris_t760 - _idris_t758);
    float _idris_t762 = dot(_idris_t761, _idris_t761);
    float _idris_t763 = max(_idris_t762, 1e-6);
    vec2 _idris_t764 = (_idris_t9 - _idris_t758);
    float _idris_t765 = dot(_idris_t764, _idris_t761);
    float _idris_t766 = (_idris_t765 / _idris_t763);
    float _idris_t767 = clamp(_idris_t766, 0.0, 1.0);
    vec2 _idris_t768 = (_idris_t767 * _idris_t761);
    vec2 _idris_t769 = (_idris_t758 + _idris_t768);
    vec2 _idris_t770 = (_idris_t9 - _idris_t769);
    float _idris_t771 = length(_idris_t770);
    float _idris_t772 = (2.4 - 1.0);
    float _idris_t773 = (2.4 + 1.0);
    float _idris_t774 = smoothstep(_idris_t772, _idris_t773, _idris_t771);
    float _idris_t775 = (1.0 - _idris_t774);
    vec2 _idris_t777 = vec2(_idris_t755, 7.0);
    vec2 _idris_t778 = (_idris_t754 + _idris_t777);
    vec2 _idris_t780 = vec2(7.0, _idris_t755);
    vec2 _idris_t781 = (_idris_t754 + _idris_t780);
    vec2 _idris_t782 = (_idris_t781 - _idris_t778);
    float _idris_t783 = dot(_idris_t782, _idris_t782);
    float _idris_t784 = max(_idris_t783, 1e-6);
    vec2 _idris_t785 = (_idris_t9 - _idris_t778);
    float _idris_t786 = dot(_idris_t785, _idris_t782);
    float _idris_t787 = (_idris_t786 / _idris_t784);
    float _idris_t788 = clamp(_idris_t787, 0.0, 1.0);
    vec2 _idris_t789 = (_idris_t788 * _idris_t782);
    vec2 _idris_t790 = (_idris_t778 + _idris_t789);
    vec2 _idris_t791 = (_idris_t9 - _idris_t790);
    float _idris_t792 = length(_idris_t791);
    float _idris_t795 = smoothstep(_idris_t772, _idris_t773, _idris_t792);
    float _idris_t796 = (1.0 - _idris_t795);
    vec3 _idris_t797 = vec3(0.04, 0.04, 0.04);
    float _idris_t798 = max(_idris_t775, _idris_t796);
    float _idris_t799 = (1.0 - _idris_t798);
    vec3 _idris_t800 = (_idris_t799 * _idris_t750);
    vec3 _idris_t801 = (_idris_t798 * _idris_t797);
    vec3 _idris_t802 = (_idris_t800 + _idris_t801);
    float _idris_t803 = (float(_idris_t750_index) + 1.0);
    _idris_t750 = _idris_t802;
  }
  float _idris_t807 = (0.048 * _idris_t12);
  float _idris_t808 = clamp(_idris_t807, 26.0, 38.0);
  float _idris_t809 = (_idris_t808 + 16.0);
  vec2 _idris_t811 = vec2(_idris_t809, _idris_t809);
  float _idris_t812 = _idris_t811.x;
  float _idris_t813 = (2.0 * _idris_t808);
  float _idris_t814 = (_idris_t812 + _idris_t813);
  float _idris_t815 = (_idris_t814 + 14.0);
  float _idris_t816 = _idris_t811.y;
  vec2 _idris_t817 = vec2(_idris_t815, _idris_t816);
  float _idris_t818 = float(u_placement_kind);
  bool _idris_t819 = (_idris_t818 == 0.0);
  bool _idris_t822 = (_idris_t818 == 1.0);
  float _idris_t824 = (_idris_t808 - 1.25);
  float _idris_t825 = (_idris_t808 + 1.25);
  vec2 _idris_t826 = (_idris_t9 - _idris_t811);
  float _idris_t827 = length(_idris_t826);
  float _idris_t828 = smoothstep(_idris_t824, _idris_t825, _idris_t827);
  float _idris_t829 = (1.0 - _idris_t828);
  vec3 _idris_t830;
  if (_idris_t819) {
    vec3 _idris_t832 = vec3(0.94, 0.94, 0.94);
    _idris_t830 = _idris_t832;
  } else {
    vec3 _idris_t831 = vec3(0.04, 0.04, 0.04);
    _idris_t830 = _idris_t831;
  }
  vec3 _idris_t833;
  if (_idris_t819) {
    vec3 _idris_t835 = vec3(0.05, 0.05, 0.05);
    _idris_t833 = _idris_t835;
  } else {
    vec3 _idris_t834 = vec3(0.96, 0.96, 0.96);
    _idris_t833 = _idris_t834;
  }
  float _idris_t836 = (_idris_t829 * 0.86);
  float _idris_t837 = (1.0 - _idris_t836);
  vec3 _idris_t838 = (_idris_t837 * _idris_t750);
  vec3 _idris_t839 = (_idris_t836 * _idris_t830);
  vec3 _idris_t840 = (_idris_t838 + _idris_t839);
  float _idris_t841 = (_idris_t808 * 0.4);
  float _idris_t842 = (_idris_t808 * 0.25);
  float _idris_t843 = (_idris_t841 - 1.25);
  float _idris_t844 = (_idris_t841 + 1.25);
  float _idris_t847 = smoothstep(_idris_t843, _idris_t844, _idris_t827);
  float _idris_t848 = (1.0 - _idris_t847);
  float _idris_t849 = (_idris_t842 - 1.25);
  float _idris_t850 = (_idris_t842 + 1.25);
  float _idris_t853 = smoothstep(_idris_t849, _idris_t850, _idris_t827);
  float _idris_t854 = (1.0 - _idris_t853);
  float _idris_t855 = (_idris_t848 - _idris_t854);
  float _idris_t856 = max(0.0, _idris_t855);
  float _idris_t857 = (1.0 - _idris_t856);
  vec3 _idris_t858 = (_idris_t857 * _idris_t840);
  vec3 _idris_t859 = (_idris_t856 * _idris_t833);
  vec3 _idris_t860 = (_idris_t858 + _idris_t859);
  vec2 _idris_t863 = (_idris_t9 - _idris_t817);
  float _idris_t864 = length(_idris_t863);
  float _idris_t865 = smoothstep(_idris_t824, _idris_t825, _idris_t864);
  float _idris_t866 = (1.0 - _idris_t865);
  vec3 _idris_t867;
  if (_idris_t822) {
    vec3 _idris_t869 = vec3(0.94, 0.94, 0.94);
    _idris_t867 = _idris_t869;
  } else {
    vec3 _idris_t868 = vec3(0.04, 0.04, 0.04);
    _idris_t867 = _idris_t868;
  }
  vec3 _idris_t870;
  if (_idris_t822) {
    vec3 _idris_t872 = vec3(0.05, 0.05, 0.05);
    _idris_t870 = _idris_t872;
  } else {
    vec3 _idris_t871 = vec3(0.96, 0.96, 0.96);
    _idris_t870 = _idris_t871;
  }
  float _idris_t873 = (_idris_t866 * 0.86);
  float _idris_t874 = (1.0 - _idris_t873);
  vec3 _idris_t875 = (_idris_t874 * _idris_t860);
  vec3 _idris_t876 = (_idris_t873 * _idris_t867);
  vec3 _idris_t877 = (_idris_t875 + _idris_t876);
  float _idris_t878 = (-9.0);
  vec2 _idris_t880 = vec2(_idris_t878, _idris_t878);
  vec2 _idris_t881 = (_idris_t817 + _idris_t880);
  vec2 _idris_t882 = vec2(9.0, 9.0);
  vec2 _idris_t883 = (_idris_t817 + _idris_t882);
  vec2 _idris_t884 = (_idris_t883 - _idris_t881);
  float _idris_t885 = dot(_idris_t884, _idris_t884);
  float _idris_t886 = max(_idris_t885, 1e-6);
  vec2 _idris_t887 = (_idris_t9 - _idris_t881);
  float _idris_t888 = dot(_idris_t887, _idris_t884);
  float _idris_t889 = (_idris_t888 / _idris_t886);
  float _idris_t890 = clamp(_idris_t889, 0.0, 1.0);
  vec2 _idris_t891 = (_idris_t890 * _idris_t884);
  vec2 _idris_t892 = (_idris_t881 + _idris_t891);
  vec2 _idris_t893 = (_idris_t9 - _idris_t892);
  float _idris_t894 = length(_idris_t893);
  float _idris_t895 = (2.2 - 1.0);
  float _idris_t896 = (2.2 + 1.0);
  float _idris_t897 = smoothstep(_idris_t895, _idris_t896, _idris_t894);
  float _idris_t898 = (1.0 - _idris_t897);
  vec2 _idris_t900 = vec2(_idris_t878, 9.0);
  vec2 _idris_t901 = (_idris_t817 + _idris_t900);
  vec2 _idris_t903 = vec2(9.0, _idris_t878);
  vec2 _idris_t904 = (_idris_t817 + _idris_t903);
  vec2 _idris_t905 = (_idris_t904 - _idris_t901);
  float _idris_t906 = dot(_idris_t905, _idris_t905);
  float _idris_t907 = max(_idris_t906, 1e-6);
  vec2 _idris_t908 = (_idris_t9 - _idris_t901);
  float _idris_t909 = dot(_idris_t908, _idris_t905);
  float _idris_t910 = (_idris_t909 / _idris_t907);
  float _idris_t911 = clamp(_idris_t910, 0.0, 1.0);
  vec2 _idris_t912 = (_idris_t911 * _idris_t905);
  vec2 _idris_t913 = (_idris_t901 + _idris_t912);
  vec2 _idris_t914 = (_idris_t9 - _idris_t913);
  float _idris_t915 = length(_idris_t914);
  float _idris_t918 = smoothstep(_idris_t895, _idris_t896, _idris_t915);
  float _idris_t919 = (1.0 - _idris_t918);
  float _idris_t920 = max(_idris_t898, _idris_t919);
  float _idris_t921 = (1.0 - _idris_t920);
  vec3 _idris_t922 = (_idris_t921 * _idris_t877);
  vec3 _idris_t923 = (_idris_t920 * _idris_t870);
  vec3 _idris_t924 = (_idris_t922 + _idris_t923);
  float _idris_t927 = (_idris_t542 + _idris_t530);
  float _idris_t930 = (_idris_t544 + _idris_t536);
  float _idris_t931 = abs(_idris_t927);
  bool _idris_t932 = (_idris_t931 <= 3.4028234663852886e38);
  float _idris_t934 = (_idris_t932 ? 1.0 : 0.0);
  float _idris_t935 = abs(_idris_t930);
  bool _idris_t936 = (_idris_t935 <= 3.4028234663852886e38);
  float _idris_t938 = (_idris_t936 ? 1.0 : 0.0);
  float _idris_t939 = (_idris_t934 * _idris_t938);
  float _idris_t941 = abs(_idris_t536);
  bool _idris_t942 = (_idris_t941 <= 3.4028234663852886e38);
  float _idris_t944 = (_idris_t942 ? 1.0 : 0.0);
  float _idris_t945 = (_idris_t939 * _idris_t944);
  float _idris_t947 = abs(_idris_t530);
  bool _idris_t948 = (_idris_t947 <= 3.4028234663852886e38);
  float _idris_t950 = (_idris_t948 ? 1.0 : 0.0);
  float _idris_t951 = (_idris_t945 * _idris_t950);
  float _idris_t954 = abs(_idris_t542);
  bool _idris_t955 = (_idris_t954 > 0.0);
  float _idris_t957;
  if (_idris_t955) {
    bool _idris_t958 = (_idris_t927 == _idris_t530);
    float _idris_t960 = (_idris_t958 ? 0.0 : 1.0);
    _idris_t957 = _idris_t960;
  } else {
    _idris_t957 = 1.0;
  }
  float _idris_t961 = (_idris_t951 * _idris_t957);
  float _idris_t964 = abs(_idris_t544);
  bool _idris_t965 = (_idris_t964 > 0.0);
  float _idris_t967;
  if (_idris_t965) {
    bool _idris_t968 = (_idris_t930 == _idris_t536);
    float _idris_t970 = (_idris_t968 ? 0.0 : 1.0);
    _idris_t967 = _idris_t970;
  } else {
    _idris_t967 = 1.0;
  }
  float _idris_t971 = (_idris_t961 * _idris_t967);
  vec4 _idris_t973 = vec4(_idris_t927, _idris_t930, _idris_t640, _idris_t971);
  float _idris_t978 = abs(_idris_t547);
  bool _idris_t979 = (_idris_t978 <= 3.4028234663852886e38);
  float _idris_t981 = (_idris_t979 ? 1.0 : 0.0);
  float _idris_t983 = abs(_idris_t548);
  bool _idris_t984 = (_idris_t983 <= 3.4028234663852886e38);
  float _idris_t986 = (_idris_t984 ? 1.0 : 0.0);
  float _idris_t987 = (_idris_t981 * _idris_t986);
  float _idris_t989 = abs(_idris_t640);
  bool _idris_t990 = (_idris_t989 <= 3.4028234663852886e38);
  float _idris_t992 = (_idris_t990 ? 1.0 : 0.0);
  float _idris_t993 = (_idris_t987 * _idris_t992);
  vec4 _idris_t994 = vec4(_idris_t547, _idris_t548, _idris_t640, _idris_t993);
  vec4 _idris_t995;
  if (_idris_t22) {
    _idris_t995 = _idris_t973;
  } else {
    vec4 _idris_t996;
    if (_idris_t24) {
      _idris_t996 = _idris_t994;
    } else {
      vec4 _idris_t997;
      if (_idris_t20) {
        float _idris_t1002 = _idris_t643.x;
        float _idris_t1003 = _idris_t643.y;
        float _idris_t1004 = _idris_t643.z;
        vec4 _idris_t1005 = vec4(_idris_t1002, _idris_t1003, _idris_t1004, 1.0);
        _idris_t997 = _idris_t1005;
      } else {
        float _idris_t998 = _idris_t924.x;
        float _idris_t999 = _idris_t924.y;
        float _idris_t1000 = _idris_t924.z;
        vec4 _idris_t1001 = vec4(_idris_t998, _idris_t999, _idris_t1000, 1.0);
        _idris_t997 = _idris_t1001;
      }
      _idris_t996 = _idris_t997;
    }
    _idris_t995 = _idris_t996;
  }
  _idris_fragColor = _idris_t995;
}

