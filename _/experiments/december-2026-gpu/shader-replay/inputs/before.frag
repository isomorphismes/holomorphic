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
  vec2 _idris_t24 = (_idris_t20 ? u_numeric_point : _idris_t18);
  float _idris_t25 = float(u_divisor_count);
  vec3 _idris_t26 = vec3(0.0, 0.0, 0.0);
  vec3 _idris_t27 = _idris_t26;
  for (int _idris_t27_index = 0; _idris_t27_index < 96 && float(_idris_t27_index) < _idris_t25; ++_idris_t27_index) {
    vec3 _idris_t28 = u_divisor_factors[int(float(_idris_t27_index))];
    float _idris_t29 = _idris_t28.z;
    float _idris_t30 = _idris_t28.x;
    float _idris_t31 = _idris_t28.y;
    vec2 _idris_t32 = vec2(_idris_t30, _idris_t31);
    vec2 _idris_t33 = (_idris_t24 - _idris_t32);
    float _idris_t34 = _idris_t33.x;
    float _idris_t35 = abs(_idris_t34);
    float _idris_t40 = _idris_t33.y;
    float _idris_t41 = abs(_idris_t40);
    float _idris_t42 = max(_idris_t35, _idris_t41);
    bool _idris_t43 = (_idris_t42 > 0.0);
    vec2 _idris_t45;
    if (_idris_t43) {
      float _idris_t67;
      if (_idris_t43) {
        _idris_t67 = _idris_t42;
      } else {
        _idris_t67 = 1.0;
      }
      float _idris_t81 = (_idris_t34 / _idris_t67);
      float _idris_t102;
      if (_idris_t43) {
        _idris_t102 = _idris_t42;
      } else {
        _idris_t102 = 1.0;
      }
      float _idris_t116 = (_idris_t40 / _idris_t102);
      vec2 _idris_t117 = vec2(_idris_t81, _idris_t116);
      _idris_t45 = _idris_t117;
    } else {
      vec2 _idris_t46 = vec2(1.0, 0.0);
      _idris_t45 = _idris_t46;
    }
    float _idris_t118 = _idris_t45.y;
    vec2 _idris_t134;
    if (_idris_t43) {
      float _idris_t156;
      if (_idris_t43) {
        _idris_t156 = _idris_t42;
      } else {
        _idris_t156 = 1.0;
      }
      float _idris_t170 = (_idris_t34 / _idris_t156);
      float _idris_t191;
      if (_idris_t43) {
        _idris_t191 = _idris_t42;
      } else {
        _idris_t191 = 1.0;
      }
      float _idris_t205 = (_idris_t40 / _idris_t191);
      vec2 _idris_t206 = vec2(_idris_t170, _idris_t205);
      _idris_t134 = _idris_t206;
    } else {
      vec2 _idris_t135 = vec2(1.0, 0.0);
      _idris_t134 = _idris_t135;
    }
    float _idris_t207 = _idris_t134.x;
    float _idris_t208 = atan(_idris_t118, _idris_t207);
    float _idris_t209 = (_idris_t29 * _idris_t208);
    float _idris_t226;
    if (_idris_t43) {
      _idris_t226 = _idris_t42;
    } else {
      _idris_t226 = 1.0;
    }
    float _idris_t240 = log(_idris_t226);
    vec2 _idris_t256;
    if (_idris_t43) {
      float _idris_t278;
      if (_idris_t43) {
        _idris_t278 = _idris_t42;
      } else {
        _idris_t278 = 1.0;
      }
      float _idris_t292 = (_idris_t34 / _idris_t278);
      float _idris_t313;
      if (_idris_t43) {
        _idris_t313 = _idris_t42;
      } else {
        _idris_t313 = 1.0;
      }
      float _idris_t327 = (_idris_t40 / _idris_t313);
      vec2 _idris_t328 = vec2(_idris_t292, _idris_t327);
      _idris_t256 = _idris_t328;
    } else {
      vec2 _idris_t257 = vec2(1.0, 0.0);
      _idris_t256 = _idris_t257;
    }
    vec2 _idris_t344;
    if (_idris_t43) {
      float _idris_t366;
      if (_idris_t43) {
        _idris_t366 = _idris_t42;
      } else {
        _idris_t366 = 1.0;
      }
      float _idris_t380 = (_idris_t34 / _idris_t366);
      float _idris_t401;
      if (_idris_t43) {
        _idris_t401 = _idris_t42;
      } else {
        _idris_t401 = 1.0;
      }
      float _idris_t415 = (_idris_t40 / _idris_t401);
      vec2 _idris_t416 = vec2(_idris_t380, _idris_t415);
      _idris_t344 = _idris_t416;
    } else {
      vec2 _idris_t345 = vec2(1.0, 0.0);
      _idris_t344 = _idris_t345;
    }
    float _idris_t417 = dot(_idris_t256, _idris_t344);
    float _idris_t418 = log(_idris_t417);
    float _idris_t419 = (0.5 * _idris_t418);
    float _idris_t420 = (_idris_t240 + _idris_t419);
    float _idris_t421 = (_idris_t29 * _idris_t420);
    float _idris_t437;
    if (_idris_t43) {
      _idris_t437 = 0.0;
    } else {
      _idris_t437 = _idris_t29;
    }
    vec3 _idris_t439 = vec3(_idris_t209, _idris_t421, _idris_t437);
    vec3 _idris_t440 = (_idris_t27 + _idris_t439);
    float _idris_t441 = (float(_idris_t27_index) + 1.0);
    _idris_t27 = _idris_t440;
  }
  float _idris_t442 = (1.0 / 3.0);
  vec2 _idris_t443 = (_idris_t442 * _idris_t24);
  vec2 _idris_t444 = u_holomorphic_coefficients[int(0.0)];
  vec2 _idris_t445 = u_holomorphic_coefficients[int(1.0)];
  vec2 _idris_t446 = u_holomorphic_coefficients[int(2.0)];
  vec2 _idris_t447 = u_holomorphic_coefficients[int(3.0)];
  vec2 _idris_t448 = u_holomorphic_coefficients[int(4.0)];
  float _idris_t449 = _idris_t443.x;
  float _idris_t450 = _idris_t448.x;
  float _idris_t451 = (_idris_t449 * _idris_t450);
  float _idris_t452 = _idris_t443.y;
  float _idris_t453 = _idris_t448.y;
  float _idris_t454 = (_idris_t452 * _idris_t453);
  float _idris_t455 = (_idris_t451 - _idris_t454);
  float _idris_t458 = (_idris_t449 * _idris_t453);
  float _idris_t461 = (_idris_t452 * _idris_t450);
  float _idris_t462 = (_idris_t458 + _idris_t461);
  vec2 _idris_t463 = vec2(_idris_t455, _idris_t462);
  vec2 _idris_t464 = (_idris_t447 + _idris_t463);
  float _idris_t466 = _idris_t464.x;
  float _idris_t467 = (_idris_t449 * _idris_t466);
  float _idris_t469 = _idris_t464.y;
  float _idris_t470 = (_idris_t452 * _idris_t469);
  float _idris_t471 = (_idris_t467 - _idris_t470);
  float _idris_t474 = (_idris_t449 * _idris_t469);
  float _idris_t477 = (_idris_t452 * _idris_t466);
  float _idris_t478 = (_idris_t474 + _idris_t477);
  vec2 _idris_t479 = vec2(_idris_t471, _idris_t478);
  vec2 _idris_t480 = (_idris_t446 + _idris_t479);
  float _idris_t482 = _idris_t480.x;
  float _idris_t483 = (_idris_t449 * _idris_t482);
  float _idris_t485 = _idris_t480.y;
  float _idris_t486 = (_idris_t452 * _idris_t485);
  float _idris_t487 = (_idris_t483 - _idris_t486);
  float _idris_t490 = (_idris_t449 * _idris_t485);
  float _idris_t493 = (_idris_t452 * _idris_t482);
  float _idris_t494 = (_idris_t490 + _idris_t493);
  vec2 _idris_t495 = vec2(_idris_t487, _idris_t494);
  vec2 _idris_t496 = (_idris_t445 + _idris_t495);
  float _idris_t498 = _idris_t496.x;
  float _idris_t499 = (_idris_t449 * _idris_t498);
  float _idris_t501 = _idris_t496.y;
  float _idris_t502 = (_idris_t452 * _idris_t501);
  float _idris_t503 = (_idris_t499 - _idris_t502);
  float _idris_t506 = (_idris_t449 * _idris_t501);
  float _idris_t509 = (_idris_t452 * _idris_t498);
  float _idris_t510 = (_idris_t506 + _idris_t509);
  vec2 _idris_t511 = vec2(_idris_t503, _idris_t510);
  vec2 _idris_t512 = (_idris_t444 + _idris_t511);
  float _idris_t514 = _idris_t512.x;
  float _idris_t515 = (_idris_t449 * _idris_t514);
  float _idris_t517 = _idris_t512.y;
  float _idris_t518 = (_idris_t452 * _idris_t517);
  float _idris_t519 = (_idris_t515 - _idris_t518);
  float _idris_t522 = (_idris_t449 * _idris_t517);
  float _idris_t525 = (_idris_t452 * _idris_t514);
  float _idris_t526 = (_idris_t522 + _idris_t525);
  vec2 _idris_t527 = vec2(_idris_t519, _idris_t526);
  float _idris_t528 = _idris_t527.y;
  float _idris_t530 = (_idris_t528 / 6.283185307179586);
  float _idris_t531 = floor(_idris_t530);
  float _idris_t532 = (6.283185307179586 * _idris_t531);
  float _idris_t533 = (_idris_t528 - _idris_t532);
  float _idris_t534 = _idris_t527.x;
  float _idris_t536 = (_idris_t534 / 2.302585092994046);
  float _idris_t537 = floor(_idris_t536);
  float _idris_t538 = (2.302585092994046 * _idris_t537);
  float _idris_t539 = (_idris_t534 - _idris_t538);
  float _idris_t540 = _idris_t27.x;
  float _idris_t541 = (_idris_t533 + _idris_t540);
  float _idris_t542 = _idris_t27.y;
  float _idris_t543 = (_idris_t539 + _idris_t542);
  vec2 _idris_t544 = vec2(_idris_t541, _idris_t543);
  float _idris_t545 = _idris_t544.x;
  float _idris_t546 = _idris_t544.y;
  float _idris_t547 = (_idris_t545 / 6.283185307179586);
  float _idris_t548 = floor(_idris_t547);
  float _idris_t549 = (_idris_t547 - _idris_t548);
  float _idris_t550 = (360.0 * _idris_t549);
  float _idris_t551 = (_idris_t546 / 2.302585092994046);
  float _idris_t552 = floor(_idris_t551);
  float _idris_t553 = (_idris_t551 - _idris_t552);
  float _idris_t554 = (4.0 * _idris_t553);
  float _idris_t555 = (66.0 + _idris_t554);
  float _idris_t556 = (_idris_t550 / 100.0);
  float _idris_t557 = floor(_idris_t556);
  float _idris_t558 = (_idris_t556 - _idris_t557);
  float _idris_t559 = (3.0 * _idris_t558);
  float _idris_t560 = (_idris_t555 + _idris_t559);
  float _idris_t561 = (_idris_t550 * 3.141592653589793);
  float _idris_t562 = (_idris_t561 / 180.0);
  float _idris_t563 = cos(_idris_t562);
  float _idris_t564 = (45.0 * _idris_t563);
  float _idris_t565 = sin(_idris_t562);
  float _idris_t566 = (45.0 * _idris_t565);
  bool _idris_t567 = (_idris_t560 > 8.0);
  float _idris_t569;
  if (_idris_t567) {
    float _idris_t571 = (_idris_t560 + 16.0);
    float _idris_t572 = (_idris_t571 / 116.0);
    float _idris_t573 = pow(_idris_t572, 3.0);
    _idris_t569 = _idris_t573;
  } else {
    float _idris_t570 = (_idris_t560 / 903.2962962962963);
    _idris_t569 = _idris_t570;
  }
  float _idris_t574 = (13.0 * _idris_t560);
  float _idris_t575 = (_idris_t564 / _idris_t574);
  float _idris_t576 = (_idris_t575 + 0.19783982482140777);
  float _idris_t578 = (_idris_t566 / _idris_t574);
  float _idris_t579 = (_idris_t578 + 0.46833630293240974);
  float _idris_t580 = (9.0 * _idris_t569);
  float _idris_t581 = (_idris_t580 * _idris_t576);
  float _idris_t582 = (4.0 * _idris_t579);
  float _idris_t583 = (_idris_t581 / _idris_t582);
  float _idris_t584 = (3.0 * _idris_t576);
  float _idris_t585 = (12.0 - _idris_t584);
  float _idris_t586 = (20.0 * _idris_t579);
  float _idris_t587 = (_idris_t585 - _idris_t586);
  float _idris_t588 = (_idris_t569 * _idris_t587);
  float _idris_t590 = (_idris_t588 / _idris_t582);
  float _idris_t591 = (3.2404542 * _idris_t583);
  float _idris_t592 = (1.5371385 * _idris_t569);
  float _idris_t593 = (_idris_t591 - _idris_t592);
  float _idris_t594 = (0.4985314 * _idris_t590);
  float _idris_t595 = (_idris_t593 - _idris_t594);
  float _idris_t596 = (-0.969266);
  float _idris_t597 = (_idris_t596 * _idris_t583);
  float _idris_t598 = (1.8760108 * _idris_t569);
  float _idris_t599 = (_idris_t597 + _idris_t598);
  float _idris_t600 = (0.041556 * _idris_t590);
  float _idris_t601 = (_idris_t599 + _idris_t600);
  float _idris_t602 = (0.0556434 * _idris_t583);
  float _idris_t603 = (0.2040259 * _idris_t569);
  float _idris_t604 = (_idris_t602 - _idris_t603);
  float _idris_t605 = (1.0572252 * _idris_t590);
  float _idris_t606 = (_idris_t604 + _idris_t605);
  float _idris_t607 = max(_idris_t595, 0.0);
  bool _idris_t608 = (_idris_t607 <= 0.0031308);
  float _idris_t610;
  if (_idris_t608) {
    float _idris_t615 = (12.92 * _idris_t607);
    _idris_t610 = _idris_t615;
  } else {
    float _idris_t611 = (1.0 / 2.4);
    float _idris_t612 = pow(_idris_t607, _idris_t611);
    float _idris_t613 = (1.055 * _idris_t612);
    float _idris_t614 = (_idris_t613 - 0.055);
    _idris_t610 = _idris_t614;
  }
  float _idris_t616 = clamp(_idris_t610, 0.0, 1.0);
  float _idris_t617 = max(_idris_t601, 0.0);
  bool _idris_t618 = (_idris_t617 <= 0.0031308);
  float _idris_t620;
  if (_idris_t618) {
    float _idris_t625 = (12.92 * _idris_t617);
    _idris_t620 = _idris_t625;
  } else {
    float _idris_t621 = (1.0 / 2.4);
    float _idris_t622 = pow(_idris_t617, _idris_t621);
    float _idris_t623 = (1.055 * _idris_t622);
    float _idris_t624 = (_idris_t623 - 0.055);
    _idris_t620 = _idris_t624;
  }
  float _idris_t626 = clamp(_idris_t620, 0.0, 1.0);
  float _idris_t627 = max(_idris_t606, 0.0);
  bool _idris_t628 = (_idris_t627 <= 0.0031308);
  float _idris_t630;
  if (_idris_t628) {
    float _idris_t635 = (12.92 * _idris_t627);
    _idris_t630 = _idris_t635;
  } else {
    float _idris_t631 = (1.0 / 2.4);
    float _idris_t632 = pow(_idris_t627, _idris_t631);
    float _idris_t633 = (1.055 * _idris_t632);
    float _idris_t634 = (_idris_t633 - 0.055);
    _idris_t630 = _idris_t634;
  }
  float _idris_t636 = clamp(_idris_t630, 0.0, 1.0);
  vec3 _idris_t637 = vec3(_idris_t616, _idris_t626, _idris_t636);
  float _idris_t638 = _idris_t27.z;
  bool _idris_t639 = (_idris_t638 > 0.0);
  vec3 _idris_t641;
  if (_idris_t639) {
    _idris_t641 = _idris_t26;
  } else {
    bool _idris_t643 = (_idris_t638 < 0.0);
    vec3 _idris_t645;
    if (_idris_t643) {
      vec3 _idris_t646 = vec3(1.0, 1.0, 1.0);
      _idris_t645 = _idris_t646;
    } else {
      _idris_t645 = _idris_t637;
    }
    _idris_t641 = _idris_t645;
  }
  float _idris_t648 = float(u_zero_count);
  vec3 _idris_t649 = _idris_t641;
  for (int _idris_t649_index = 0; _idris_t649_index < 32 && float(_idris_t649_index) < _idris_t648; ++_idris_t649_index) {
    vec2 _idris_t651 = u_zero_positions[int(float(_idris_t649_index))];
    vec2 _idris_t652 = (_idris_t14 * _idris_t651);
    vec2 _idris_t653 = (_idris_t16 + _idris_t652);
    float _idris_t654 = (9.0 - 1.25);
    float _idris_t655 = (9.0 + 1.25);
    vec2 _idris_t656 = (_idris_t9 - _idris_t653);
    float _idris_t657 = length(_idris_t656);
    float _idris_t658 = smoothstep(_idris_t654, _idris_t655, _idris_t657);
    float _idris_t659 = (1.0 - _idris_t658);
    float _idris_t660 = (5.0 - 1.25);
    float _idris_t661 = (5.0 + 1.25);
    float _idris_t664 = smoothstep(_idris_t660, _idris_t661, _idris_t657);
    float _idris_t665 = (1.0 - _idris_t664);
    float _idris_t666 = (_idris_t659 - _idris_t665);
    float _idris_t667 = max(0.0, _idris_t666);
    vec3 _idris_t668 = vec3(0.04, 0.04, 0.04);
    float _idris_t669 = (1.0 - _idris_t667);
    vec3 _idris_t670 = (_idris_t669 * _idris_t649);
    vec3 _idris_t671 = (_idris_t667 * _idris_t668);
    vec3 _idris_t672 = (_idris_t670 + _idris_t671);
    float _idris_t673 = (6.8 - 1.25);
    float _idris_t674 = (6.8 + 1.25);
    float _idris_t677 = smoothstep(_idris_t673, _idris_t674, _idris_t657);
    float _idris_t678 = (1.0 - _idris_t677);
    float _idris_t679 = (5.5 - 1.25);
    float _idris_t680 = (5.5 + 1.25);
    float _idris_t683 = smoothstep(_idris_t679, _idris_t680, _idris_t657);
    float _idris_t684 = (1.0 - _idris_t683);
    float _idris_t685 = (_idris_t678 - _idris_t684);
    float _idris_t686 = max(0.0, _idris_t685);
    vec3 _idris_t687 = vec3(0.98, 0.98, 0.98);
    float _idris_t688 = (1.0 - _idris_t686);
    vec3 _idris_t689 = (_idris_t688 * _idris_t672);
    vec3 _idris_t690 = (_idris_t686 * _idris_t687);
    vec3 _idris_t691 = (_idris_t689 + _idris_t690);
    float _idris_t692 = (float(_idris_t649_index) + 1.0);
    _idris_t649 = _idris_t691;
  }
  float _idris_t693 = float(u_pole_count);
  vec3 _idris_t694 = _idris_t649;
  for (int _idris_t694_index = 0; _idris_t694_index < 32 && float(_idris_t694_index) < _idris_t693; ++_idris_t694_index) {
    vec2 _idris_t696 = u_pole_positions[int(float(_idris_t694_index))];
    vec2 _idris_t697 = (_idris_t14 * _idris_t696);
    vec2 _idris_t698 = (_idris_t16 + _idris_t697);
    float _idris_t699 = (-7.0);
    vec2 _idris_t701 = vec2(_idris_t699, _idris_t699);
    vec2 _idris_t702 = (_idris_t698 + _idris_t701);
    vec2 _idris_t703 = vec2(7.0, 7.0);
    vec2 _idris_t704 = (_idris_t698 + _idris_t703);
    vec2 _idris_t705 = (_idris_t704 - _idris_t702);
    float _idris_t706 = dot(_idris_t705, _idris_t705);
    float _idris_t707 = max(_idris_t706, 1e-6);
    vec2 _idris_t708 = (_idris_t9 - _idris_t702);
    float _idris_t709 = dot(_idris_t708, _idris_t705);
    float _idris_t710 = (_idris_t709 / _idris_t707);
    float _idris_t711 = clamp(_idris_t710, 0.0, 1.0);
    vec2 _idris_t712 = (_idris_t711 * _idris_t705);
    vec2 _idris_t713 = (_idris_t702 + _idris_t712);
    vec2 _idris_t714 = (_idris_t9 - _idris_t713);
    float _idris_t715 = length(_idris_t714);
    float _idris_t716 = (2.4 - 1.0);
    float _idris_t717 = (2.4 + 1.0);
    float _idris_t718 = smoothstep(_idris_t716, _idris_t717, _idris_t715);
    float _idris_t719 = (1.0 - _idris_t718);
    vec2 _idris_t721 = vec2(_idris_t699, 7.0);
    vec2 _idris_t722 = (_idris_t698 + _idris_t721);
    vec2 _idris_t724 = vec2(7.0, _idris_t699);
    vec2 _idris_t725 = (_idris_t698 + _idris_t724);
    vec2 _idris_t726 = (_idris_t725 - _idris_t722);
    float _idris_t727 = dot(_idris_t726, _idris_t726);
    float _idris_t728 = max(_idris_t727, 1e-6);
    vec2 _idris_t729 = (_idris_t9 - _idris_t722);
    float _idris_t730 = dot(_idris_t729, _idris_t726);
    float _idris_t731 = (_idris_t730 / _idris_t728);
    float _idris_t732 = clamp(_idris_t731, 0.0, 1.0);
    vec2 _idris_t733 = (_idris_t732 * _idris_t726);
    vec2 _idris_t734 = (_idris_t722 + _idris_t733);
    vec2 _idris_t735 = (_idris_t9 - _idris_t734);
    float _idris_t736 = length(_idris_t735);
    float _idris_t739 = smoothstep(_idris_t716, _idris_t717, _idris_t736);
    float _idris_t740 = (1.0 - _idris_t739);
    vec3 _idris_t741 = vec3(0.04, 0.04, 0.04);
    float _idris_t742 = max(_idris_t719, _idris_t740);
    float _idris_t743 = (1.0 - _idris_t742);
    vec3 _idris_t744 = (_idris_t743 * _idris_t694);
    vec3 _idris_t745 = (_idris_t742 * _idris_t741);
    vec3 _idris_t746 = (_idris_t744 + _idris_t745);
    float _idris_t747 = (float(_idris_t694_index) + 1.0);
    _idris_t694 = _idris_t746;
  }
  vec3 _idris_t748 = _idris_t694;
  for (int _idris_t748_index = 0; _idris_t748_index < 24 && float(_idris_t748_index) < 24.0; ++_idris_t748_index) {
    vec2 _idris_t750 = u_remote_pole_positions[int(float(_idris_t748_index))];
    vec2 _idris_t751 = (_idris_t14 * _idris_t750);
    vec2 _idris_t752 = (_idris_t16 + _idris_t751);
    float _idris_t753 = (-7.0);
    vec2 _idris_t755 = vec2(_idris_t753, _idris_t753);
    vec2 _idris_t756 = (_idris_t752 + _idris_t755);
    vec2 _idris_t757 = vec2(7.0, 7.0);
    vec2 _idris_t758 = (_idris_t752 + _idris_t757);
    vec2 _idris_t759 = (_idris_t758 - _idris_t756);
    float _idris_t760 = dot(_idris_t759, _idris_t759);
    float _idris_t761 = max(_idris_t760, 1e-6);
    vec2 _idris_t762 = (_idris_t9 - _idris_t756);
    float _idris_t763 = dot(_idris_t762, _idris_t759);
    float _idris_t764 = (_idris_t763 / _idris_t761);
    float _idris_t765 = clamp(_idris_t764, 0.0, 1.0);
    vec2 _idris_t766 = (_idris_t765 * _idris_t759);
    vec2 _idris_t767 = (_idris_t756 + _idris_t766);
    vec2 _idris_t768 = (_idris_t9 - _idris_t767);
    float _idris_t769 = length(_idris_t768);
    float _idris_t770 = (2.4 - 1.0);
    float _idris_t771 = (2.4 + 1.0);
    float _idris_t772 = smoothstep(_idris_t770, _idris_t771, _idris_t769);
    float _idris_t773 = (1.0 - _idris_t772);
    vec2 _idris_t775 = vec2(_idris_t753, 7.0);
    vec2 _idris_t776 = (_idris_t752 + _idris_t775);
    vec2 _idris_t778 = vec2(7.0, _idris_t753);
    vec2 _idris_t779 = (_idris_t752 + _idris_t778);
    vec2 _idris_t780 = (_idris_t779 - _idris_t776);
    float _idris_t781 = dot(_idris_t780, _idris_t780);
    float _idris_t782 = max(_idris_t781, 1e-6);
    vec2 _idris_t783 = (_idris_t9 - _idris_t776);
    float _idris_t784 = dot(_idris_t783, _idris_t780);
    float _idris_t785 = (_idris_t784 / _idris_t782);
    float _idris_t786 = clamp(_idris_t785, 0.0, 1.0);
    vec2 _idris_t787 = (_idris_t786 * _idris_t780);
    vec2 _idris_t788 = (_idris_t776 + _idris_t787);
    vec2 _idris_t789 = (_idris_t9 - _idris_t788);
    float _idris_t790 = length(_idris_t789);
    float _idris_t793 = smoothstep(_idris_t770, _idris_t771, _idris_t790);
    float _idris_t794 = (1.0 - _idris_t793);
    vec3 _idris_t795 = vec3(0.04, 0.04, 0.04);
    float _idris_t796 = max(_idris_t773, _idris_t794);
    float _idris_t797 = (1.0 - _idris_t796);
    vec3 _idris_t798 = (_idris_t797 * _idris_t748);
    vec3 _idris_t799 = (_idris_t796 * _idris_t795);
    vec3 _idris_t800 = (_idris_t798 + _idris_t799);
    float _idris_t801 = (float(_idris_t748_index) + 1.0);
    _idris_t748 = _idris_t800;
  }
  float _idris_t805 = (0.048 * _idris_t12);
  float _idris_t806 = clamp(_idris_t805, 26.0, 38.0);
  float _idris_t807 = (_idris_t806 + 16.0);
  vec2 _idris_t809 = vec2(_idris_t807, _idris_t807);
  float _idris_t810 = _idris_t809.x;
  float _idris_t811 = (2.0 * _idris_t806);
  float _idris_t812 = (_idris_t810 + _idris_t811);
  float _idris_t813 = (_idris_t812 + 14.0);
  float _idris_t814 = _idris_t809.y;
  vec2 _idris_t815 = vec2(_idris_t813, _idris_t814);
  float _idris_t816 = float(u_placement_kind);
  bool _idris_t817 = (_idris_t816 == 0.0);
  bool _idris_t820 = (_idris_t816 == 1.0);
  float _idris_t822 = (_idris_t806 - 1.25);
  float _idris_t823 = (_idris_t806 + 1.25);
  vec2 _idris_t824 = (_idris_t9 - _idris_t809);
  float _idris_t825 = length(_idris_t824);
  float _idris_t826 = smoothstep(_idris_t822, _idris_t823, _idris_t825);
  float _idris_t827 = (1.0 - _idris_t826);
  vec3 _idris_t828;
  if (_idris_t817) {
    vec3 _idris_t830 = vec3(0.94, 0.94, 0.94);
    _idris_t828 = _idris_t830;
  } else {
    vec3 _idris_t829 = vec3(0.04, 0.04, 0.04);
    _idris_t828 = _idris_t829;
  }
  vec3 _idris_t831;
  if (_idris_t817) {
    vec3 _idris_t833 = vec3(0.05, 0.05, 0.05);
    _idris_t831 = _idris_t833;
  } else {
    vec3 _idris_t832 = vec3(0.96, 0.96, 0.96);
    _idris_t831 = _idris_t832;
  }
  float _idris_t834 = (_idris_t827 * 0.86);
  float _idris_t835 = (1.0 - _idris_t834);
  vec3 _idris_t836 = (_idris_t835 * _idris_t748);
  vec3 _idris_t837 = (_idris_t834 * _idris_t828);
  vec3 _idris_t838 = (_idris_t836 + _idris_t837);
  float _idris_t839 = (_idris_t806 * 0.4);
  float _idris_t840 = (_idris_t806 * 0.25);
  float _idris_t841 = (_idris_t839 - 1.25);
  float _idris_t842 = (_idris_t839 + 1.25);
  float _idris_t845 = smoothstep(_idris_t841, _idris_t842, _idris_t825);
  float _idris_t846 = (1.0 - _idris_t845);
  float _idris_t847 = (_idris_t840 - 1.25);
  float _idris_t848 = (_idris_t840 + 1.25);
  float _idris_t851 = smoothstep(_idris_t847, _idris_t848, _idris_t825);
  float _idris_t852 = (1.0 - _idris_t851);
  float _idris_t853 = (_idris_t846 - _idris_t852);
  float _idris_t854 = max(0.0, _idris_t853);
  float _idris_t855 = (1.0 - _idris_t854);
  vec3 _idris_t856 = (_idris_t855 * _idris_t838);
  vec3 _idris_t857 = (_idris_t854 * _idris_t831);
  vec3 _idris_t858 = (_idris_t856 + _idris_t857);
  vec2 _idris_t861 = (_idris_t9 - _idris_t815);
  float _idris_t862 = length(_idris_t861);
  float _idris_t863 = smoothstep(_idris_t822, _idris_t823, _idris_t862);
  float _idris_t864 = (1.0 - _idris_t863);
  vec3 _idris_t865;
  if (_idris_t820) {
    vec3 _idris_t867 = vec3(0.94, 0.94, 0.94);
    _idris_t865 = _idris_t867;
  } else {
    vec3 _idris_t866 = vec3(0.04, 0.04, 0.04);
    _idris_t865 = _idris_t866;
  }
  vec3 _idris_t868;
  if (_idris_t820) {
    vec3 _idris_t870 = vec3(0.05, 0.05, 0.05);
    _idris_t868 = _idris_t870;
  } else {
    vec3 _idris_t869 = vec3(0.96, 0.96, 0.96);
    _idris_t868 = _idris_t869;
  }
  float _idris_t871 = (_idris_t864 * 0.86);
  float _idris_t872 = (1.0 - _idris_t871);
  vec3 _idris_t873 = (_idris_t872 * _idris_t858);
  vec3 _idris_t874 = (_idris_t871 * _idris_t865);
  vec3 _idris_t875 = (_idris_t873 + _idris_t874);
  float _idris_t876 = (-9.0);
  vec2 _idris_t878 = vec2(_idris_t876, _idris_t876);
  vec2 _idris_t879 = (_idris_t815 + _idris_t878);
  vec2 _idris_t880 = vec2(9.0, 9.0);
  vec2 _idris_t881 = (_idris_t815 + _idris_t880);
  vec2 _idris_t882 = (_idris_t881 - _idris_t879);
  float _idris_t883 = dot(_idris_t882, _idris_t882);
  float _idris_t884 = max(_idris_t883, 1e-6);
  vec2 _idris_t885 = (_idris_t9 - _idris_t879);
  float _idris_t886 = dot(_idris_t885, _idris_t882);
  float _idris_t887 = (_idris_t886 / _idris_t884);
  float _idris_t888 = clamp(_idris_t887, 0.0, 1.0);
  vec2 _idris_t889 = (_idris_t888 * _idris_t882);
  vec2 _idris_t890 = (_idris_t879 + _idris_t889);
  vec2 _idris_t891 = (_idris_t9 - _idris_t890);
  float _idris_t892 = length(_idris_t891);
  float _idris_t893 = (2.2 - 1.0);
  float _idris_t894 = (2.2 + 1.0);
  float _idris_t895 = smoothstep(_idris_t893, _idris_t894, _idris_t892);
  float _idris_t896 = (1.0 - _idris_t895);
  vec2 _idris_t898 = vec2(_idris_t876, 9.0);
  vec2 _idris_t899 = (_idris_t815 + _idris_t898);
  vec2 _idris_t901 = vec2(9.0, _idris_t876);
  vec2 _idris_t902 = (_idris_t815 + _idris_t901);
  vec2 _idris_t903 = (_idris_t902 - _idris_t899);
  float _idris_t904 = dot(_idris_t903, _idris_t903);
  float _idris_t905 = max(_idris_t904, 1e-6);
  vec2 _idris_t906 = (_idris_t9 - _idris_t899);
  float _idris_t907 = dot(_idris_t906, _idris_t903);
  float _idris_t908 = (_idris_t907 / _idris_t905);
  float _idris_t909 = clamp(_idris_t908, 0.0, 1.0);
  vec2 _idris_t910 = (_idris_t909 * _idris_t903);
  vec2 _idris_t911 = (_idris_t899 + _idris_t910);
  vec2 _idris_t912 = (_idris_t9 - _idris_t911);
  float _idris_t913 = length(_idris_t912);
  float _idris_t916 = smoothstep(_idris_t893, _idris_t894, _idris_t913);
  float _idris_t917 = (1.0 - _idris_t916);
  float _idris_t918 = max(_idris_t896, _idris_t917);
  float _idris_t919 = (1.0 - _idris_t918);
  vec3 _idris_t920 = (_idris_t919 * _idris_t875);
  vec3 _idris_t921 = (_idris_t918 * _idris_t868);
  vec3 _idris_t922 = (_idris_t920 + _idris_t921);
  float _idris_t925 = (_idris_t540 + _idris_t528);
  float _idris_t928 = (_idris_t542 + _idris_t534);
  float _idris_t929 = abs(_idris_t925);
  bool _idris_t930 = (_idris_t929 <= 3.4028234663852886e38);
  float _idris_t932 = (_idris_t930 ? 1.0 : 0.0);
  float _idris_t933 = abs(_idris_t928);
  bool _idris_t934 = (_idris_t933 <= 3.4028234663852886e38);
  float _idris_t936 = (_idris_t934 ? 1.0 : 0.0);
  float _idris_t937 = (_idris_t932 * _idris_t936);
  float _idris_t939 = abs(_idris_t534);
  bool _idris_t940 = (_idris_t939 <= 3.4028234663852886e38);
  float _idris_t942 = (_idris_t940 ? 1.0 : 0.0);
  float _idris_t943 = (_idris_t937 * _idris_t942);
  float _idris_t945 = abs(_idris_t528);
  bool _idris_t946 = (_idris_t945 <= 3.4028234663852886e38);
  float _idris_t948 = (_idris_t946 ? 1.0 : 0.0);
  float _idris_t949 = (_idris_t943 * _idris_t948);
  float _idris_t952 = abs(_idris_t540);
  bool _idris_t953 = (_idris_t952 > 0.0);
  float _idris_t955;
  if (_idris_t953) {
    bool _idris_t956 = (_idris_t925 == _idris_t528);
    float _idris_t958 = (_idris_t956 ? 0.0 : 1.0);
    _idris_t955 = _idris_t958;
  } else {
    _idris_t955 = 1.0;
  }
  float _idris_t959 = (_idris_t949 * _idris_t955);
  float _idris_t962 = abs(_idris_t542);
  bool _idris_t963 = (_idris_t962 > 0.0);
  float _idris_t965;
  if (_idris_t963) {
    bool _idris_t966 = (_idris_t928 == _idris_t534);
    float _idris_t968 = (_idris_t966 ? 0.0 : 1.0);
    _idris_t965 = _idris_t968;
  } else {
    _idris_t965 = 1.0;
  }
  float _idris_t969 = (_idris_t959 * _idris_t965);
  vec4 _idris_t971 = vec4(_idris_t925, _idris_t928, _idris_t638, _idris_t969);
  vec4 _idris_t972;
  if (_idris_t22) {
    _idris_t972 = _idris_t971;
  } else {
    vec4 _idris_t973;
    if (_idris_t20) {
      float _idris_t978 = _idris_t641.x;
      float _idris_t979 = _idris_t641.y;
      float _idris_t980 = _idris_t641.z;
      vec4 _idris_t981 = vec4(_idris_t978, _idris_t979, _idris_t980, 1.0);
      _idris_t973 = _idris_t981;
    } else {
      float _idris_t974 = _idris_t922.x;
      float _idris_t975 = _idris_t922.y;
      float _idris_t976 = _idris_t922.z;
      vec4 _idris_t977 = vec4(_idris_t974, _idris_t975, _idris_t976, 1.0);
      _idris_t973 = _idris_t977;
    }
    _idris_t972 = _idris_t973;
  }
  _idris_fragColor = _idris_t972;
}

