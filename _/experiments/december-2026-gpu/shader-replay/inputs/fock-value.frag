#version 300 es
precision highp float;
precision highp int;

in vec2 v_ndc;
uniform vec2 u_anchor;
uniform float u_scale;
uniform vec2 u_amplitude;
layout(location = 0) out vec4 _idris_fragColor;

void main() {
  float _idris_t0 = (u_scale * u_scale);
  float _idris_t1 = u_anchor.x;
  float _idris_t2 = u_anchor.y;
  float _idris_t3 = (-_idris_t2);
  vec2 _idris_t4 = vec2(_idris_t1, _idris_t3);
  float _idris_t5 = (1.0 / _idris_t0);
  float _idris_t6 = v_ndc.x;
  float _idris_t7 = _idris_t4.x;
  float _idris_t8 = (_idris_t6 * _idris_t7);
  float _idris_t9 = v_ndc.y;
  float _idris_t10 = _idris_t4.y;
  float _idris_t11 = (_idris_t9 * _idris_t10);
  float _idris_t12 = (_idris_t8 - _idris_t11);
  float _idris_t15 = (_idris_t6 * _idris_t10);
  float _idris_t18 = (_idris_t9 * _idris_t7);
  float _idris_t19 = (_idris_t15 + _idris_t18);
  vec2 _idris_t20 = vec2(_idris_t12, _idris_t19);
  vec2 _idris_t21 = (_idris_t5 * _idris_t20);
  float _idris_t22 = _idris_t21.x;
  float _idris_t23 = exp(_idris_t22);
  float _idris_t24 = _idris_t21.y;
  float _idris_t25 = cos(_idris_t24);
  float _idris_t26 = (_idris_t23 * _idris_t25);
  float _idris_t28 = sin(_idris_t24);
  float _idris_t29 = (_idris_t23 * _idris_t28);
  vec2 _idris_t30 = vec2(_idris_t26, _idris_t29);
  vec2 _idris_t31 = vec2(1.0, 0.0);
  vec2 _idris_t32 = (_idris_t30 - _idris_t31);
  float _idris_t33 = dot(u_anchor, u_anchor);
  float _idris_t34 = (_idris_t33 / _idris_t0);
  float _idris_t35 = exp(_idris_t34);
  float _idris_t36 = (_idris_t35 - 1.0);
  float _idris_t37 = (1.0 / _idris_t36);
  vec2 _idris_t38 = (_idris_t37 * _idris_t32);
  float _idris_t39 = u_amplitude.x;
  float _idris_t40 = _idris_t38.x;
  float _idris_t41 = (_idris_t39 * _idris_t40);
  float _idris_t42 = u_amplitude.y;
  float _idris_t43 = _idris_t38.y;
  float _idris_t44 = (_idris_t42 * _idris_t43);
  float _idris_t45 = (_idris_t41 - _idris_t44);
  float _idris_t48 = (_idris_t39 * _idris_t43);
  float _idris_t51 = (_idris_t42 * _idris_t40);
  float _idris_t52 = (_idris_t48 + _idris_t51);
  vec2 _idris_t53 = vec2(_idris_t45, _idris_t52);
  float _idris_t54 = _idris_t53.x;
  float _idris_t55 = (0.25 * _idris_t54);
  float _idris_t56 = (0.5 + _idris_t55);
  float _idris_t57 = _idris_t53.y;
  float _idris_t58 = (0.25 * _idris_t57);
  float _idris_t59 = (0.5 + _idris_t58);
  vec4 _idris_t60 = vec4(_idris_t56, _idris_t59, 0.25, 1.0);
  _idris_fragColor = _idris_t60;
}

