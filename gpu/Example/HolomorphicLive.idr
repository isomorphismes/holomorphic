module Example.HolomorphicLive

-- Maintained mathematical/rendering source for the generated Android fragment.
-- Compiled by the registered Idris2 -> GLSL ES backend. The old GLSL template
-- remains an independently named legacy baseline, not a generated fallback.
-- See docs/holomorphic-mathematical-contract.md and issue #55.

import Shader.Source
import Shader.PhasePortrait

%default total

complex_multiply : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
complex_multiply left right =
  vec2 (x left * x right - y left * y right)
       (x left * y right + y left * x right)

||| The live five-term entire polynomial in the same fixed z/3 coordinate as
||| the 2026-10-10 Android renderer. Coefficient count and order are structural.
||| Horner evaluation changes association, not the mathematical polynomial.
holomorphic_q5 : ShaderFloatTuple 2 -> SArray 5 (ShaderFloatTuple 2) -> ShaderFloatTuple 2
holomorphic_q5 point coefficients =
  let u = scale_components (1.0 / 3.0) point
      c1 = array_at coefficients 0.0
      c2 = array_at coefficients 1.0
      c3 = array_at coefficients 2.0
      c4 = array_at coefficients 3.0
      c5 = array_at coefficients 4.0
   in complex_multiply u
        (add_components c1
          (complex_multiply u
            (add_components c2
              (complex_multiply u
                (add_components c3
                  (complex_multiply u
                    (add_components c4 (complex_multiply u c5))))))))

||| Active coefficients are highest power first, ending in the constant.
||| The pair is F,G in the same complex coordinate u = z/3. No division
||| takes place here, so poles survive as zeros of the second polynomial.
horner_step : ShaderFloatTuple 2 -> ShaderFloatTuple 4 -> ShaderFloatTuple 4 ->
              ShaderFloatTuple 4
horner_step u prior coefficient =
  let top = complex_multiply (vec2 (x prior) (y prior)) u
      bottom = complex_multiply (vec2 (z prior) (w prior)) u
   in add_components (vec4 (x top) (y top) (x bottom) (y bottom)) coefficient

covering
series_pair : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
              Double -> ShaderFloatTuple 4 -> ShaderFloatTuple 4
series_pair u count series index prior =
  if index < minF count 33.0
     then let next = horner_step u prior (array_at series index)
           in series_pair u count series (index + 1.0) next
     else prior

||| Evaluate only one series in the fixed-divisor mode.
covering
series_log : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
             Double -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
series_log u count series index prior =
  if index < minF count 33.0
     then let coefficient = array_at series index
              next = add_components (complex_multiply prior u) (vec2 (x coefficient) (y coefficient))
           in series_log u count series (index + 1.0) next
     else prior

||| At a simple zero cancelled by an explicit pole (or vice versa),
||| the removed linear factor leaves the world-coordinate derivative.
covering
series_derivative : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
                    Double -> ShaderFloatTuple 4 -> ShaderFloatTuple 4
series_derivative u degree series index prior =
  if index < minF degree 33.0
     then let coefficient = scale_components ((degree - index) / 3.0) (array_at series index)
              next = horner_step u prior coefficient
           in series_derivative u degree series (index + 1.0) next
     else prior

||| Select already computed scalars. Both alternatives have finite operands.
choose_scalar : Bool -> Double -> Double -> Double
choose_scalar condition yes no = if condition then yes else no

||| atan(t) for 0 <= t <= 1, with exact axis and diagonal endpoints.
||| Evaluate the degree-eight Chebyshev interpolant of
||| (atan(sqrt(u))/sqrt(u) - pi/4)/(1 - u) in Horner form.
octant_correction : Double -> Double
octant_correction u =
  let a = 0.0012749174970199104 * u - 0.007228494741331712
      b = a * u + 0.019259870761957436
      c = b * u - 0.033754392723686716
      d = c * u + 0.047223604046767446
      e = d * u - 0.06117875757637405
      f = e * u + 0.08123062555267777
      g = f * u - 0.11873011472427665
   in g * u + 0.214601828118056

octant_phase : Double -> Double
octant_phase slope =
  let u = slope * slope
   in slope * (0.7853981633974483 + (1.0 - u) * octant_correction u)

restore_phase : ShaderFloatTuple 2 -> Double -> Double
restore_phase delta acute =
  let reflected = absF (x delta) < absF (y delta)
      angle = choose_scalar reflected (1.5707963267948966 - acute) acute
      above = choose_scalar (x delta < 0.0) (3.141592653589793 - angle) angle
   in choose_scalar (y delta < 0.0) (-above) above

||| Normalize by the larger absolute component. In these coordinates the
||| squared norm is 1 + slope^2. Share the slope between phase and log.
measure_slope : ShaderFloatTuple 2 -> Double -> Double -> Double -> Double -> ShaderFloatTuple 3
measure_slope delta slope scale_value order singular_order =
  let phase = restore_phase delta (octant_phase slope)
      log_radius = logF scale_value + 0.5 * logF (1.0 + slope * slope)
   in vec3 (order * phase) (order * log_radius) singular_order

||| Factor multiplicities have already been reduced at exact coordinates.
||| At a singular point scale_value = 1 and slope = 0, so the placeholder
||| phase and log are both zero. Preserve the signed order separately.
factor_measure_stable : ShaderFloatTuple 2 -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
factor_measure_stable point factor =
  let delta : ShaderFloatTuple 2
      delta = subtract_components point (vec2 (x factor) (y factor))
      largest : Double
      largest = maxF (absF (x delta)) (absF (y delta))
      regular : Bool
      regular = largest > 0.0
      safe_largest : Double
      safe_largest = choose_scalar regular largest 1.0
      slope = minF (absF (x delta)) (absF (y delta)) / safe_largest
   in measure_slope delta slope safe_largest (z factor) (choose_scalar regular 0.0 (z factor))

covering
divisor_measure_from : ShaderFloatTuple 2 -> Double -> SArray 96 (ShaderFloatTuple 3) ->
                       Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
divisor_measure_from point count factors index accumulated =
  if index < minF count 96.0
     then
       let factor = array_at factors index
           next = add_components accumulated (factor_measure_stable point factor)
        in divisor_measure_from point count factors (index + 1.0) next
     else accumulated

covering
public export
holomorphic_divisor_measure : ShaderFloatTuple 2 -> Double -> SArray 96 (ShaderFloatTuple 3) -> ShaderFloatTuple 3
holomorphic_divisor_measure point count factors =
  divisor_measure_from point count factors 0.0 (vec3 0.0 0.0 0.0)

||| Input family has disjoint, simple F and G roots. A coincident root of
||| both series is outside this contract. Return validity separately.
covering
quotient_measure : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
                   ShaderFloatTuple 3 -> ShaderFloatTuple 4
quotient_measure u count series base =
  let pair = series_pair u count series 0.0 (vec4 0.0 0.0 0.0 0.0)
      top = factor_measure_stable (vec2 (x pair) (y pair)) (vec3 0.0 0.0 1.0)
      bottom = factor_measure_stable (vec2 (z pair) (w pair)) (vec3 0.0 0.0 (-1.0))
      order = z top + z bottom
      reduced = add_components base (add_components top bottom)
      valid = if z top * z bottom < 0.0 then 0.0 else 1.0
   in if z base * order < 0.0
         then let derivative = series_derivative u (count - 1.0) series 0.0 (vec4 0.0 0.0 0.0 0.0)
                  value = if order > 0.0 then vec2 (x derivative) (y derivative)
                          else vec2 (z derivative) (w derivative)
                  correction = factor_measure_stable value (vec3 0.0 0.0 order)
               in vec4 (x reduced + x correction) (y reduced + y correction)
                       (z reduced) (if z correction == 0.0 then valid else 0.0)
         else vec4 (x reduced) (y reduced) (z reduced) valid

||| Numerical output, before the Wegert colour mapping. The final component
||| identifies a usable produced sample; zero rejects nonfinite/erased output.
||| At an actual zero/pole the first two components are finite placeholders;
||| the signed order MUST be checked before treating them as a regular field.
finite_marker : Double -> Double
finite_marker value =
  if absF value <= 3.4028234663852886e38 then 1.0 else 0.0

||| A nonzero term smaller than |entire| times 2^-25 is below even the
||| smaller half-step at a binary32 binade boundary. Check it directly:
||| a floating optimizer can simplify the rounded-sum comparison. Keep
||| equality as well for other erased terms. This is only a rejection test.
addition_marker : Double -> Double -> Double -> Double
addition_marker entire divisor result =
  if absF divisor > 0.0
     then if absF divisor < absF entire * 0.0000000298023223876953125 then 0.0
          else if result == entire then 0.0 else 1.0
     else 1.0

numerical_measure : ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 4
numerical_measure divisor q =
  let phase = x divisor + y q
      log_modulus = y divisor + x q
      usable = finite_marker phase * finite_marker log_modulus *
               finite_marker (x q) * finite_marker (y q) *
               addition_marker (y q) (x divisor) phase *
               addition_marker (x q) (y divisor) log_modulus
   in vec4 phase log_modulus (z divisor) usable

covering
public export
holomorphic_measure : ShaderFloatTuple 2 -> Double -> SArray 96 (ShaderFloatTuple 3) ->
                      SArray 5 (ShaderFloatTuple 2) -> ShaderFloatTuple 4
holomorphic_measure point count factors coefficients =
  let divisor = holomorphic_divisor_measure point count factors
      q = holomorphic_q5 point coefficients
   in numerical_measure divisor q

||| Reduce the entire term before adding a small divisor contribution. Adding
||| a huge q first can erase a displaced pair in binary32. This preserves only
||| the canonical colour coordinates; holomorphic_measure retains the raw log.
colour_measure : ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
colour_measure divisor q =
  let phase_period = 6.28318530717958647692
      log_period = 2.30258509299404568402
      q_phase = y q - phase_period * floorF (y q / phase_period)
      q_log = x q - log_period * floorF (x q / log_period)
   in vec2 (q_phase + x divisor) (q_log + y divisor)

mix_rgb : ShaderFloatTuple 3 -> ShaderFloatTuple 3 -> Double -> ShaderFloatTuple 3
mix_rgb before after weight =
  add_components (scale_components (1.0 - weight) before) (scale_components weight after)

circle_mask : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double
circle_mask pixel center radius =
  1.0 - smoothstepF (radius - 1.25) (radius + 1.25)
                    (euclidean_component_norm (subtract_components pixel center))

ring_mask : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double -> Double
ring_mask pixel center outside inside =
  maxF 0.0 (circle_mask pixel center outside - circle_mask pixel center inside)

line_mask : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double
line_mask pixel start finish half_width =
  let segment = subtract_components finish start
      denominator = maxF (component_product_sum segment segment) 0.000001
      along = clampF (component_product_sum (subtract_components pixel start) segment / denominator) 0.0 1.0
      nearest = add_components start (scale_components along segment)
      distance = euclidean_component_norm (subtract_components pixel nearest)
   in 1.0 - smoothstepF (half_width - 1.0) (half_width + 1.0) distance

draw_zero : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
draw_zero pixel center radius color =
  let mark = ring_mask pixel center 9.0 5.0
      dark = mix_rgb color (vec3 0.04 0.04 0.04) mark
      highlight = ring_mask pixel center 6.8 5.5
   in mix_rgb dark (vec3 0.98 0.98 0.98) highlight

draw_pole : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
draw_pole pixel center color =
  let first = line_mask pixel
                (add_components center (vec2 (-7.0) (-7.0)))
                (add_components center (vec2 7.0 7.0)) 2.4
      second = line_mask pixel
                 (add_components center (vec2 (-7.0) 7.0))
                 (add_components center (vec2 7.0 (-7.0))) 2.4
   in mix_rgb color (vec3 0.04 0.04 0.04) (maxF first second)

covering
zero_overlays_from : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double ->
                     SArray 32 (ShaderFloatTuple 2) -> Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
zero_overlays_from pixel resolution pixel_radius count positions index color =
  if index < minF count 32.0
     then
       let center = add_components (scale_components 0.5 resolution)
                         (scale_components pixel_radius (array_at positions index))
           next = draw_zero pixel center pixel_radius color
        in zero_overlays_from pixel resolution pixel_radius count positions
                              (index + 1.0) next
     else color

covering
pole_overlays_from : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double ->
                     SArray 32 (ShaderFloatTuple 2) -> Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
pole_overlays_from pixel resolution pixel_radius count positions index color =
  if index < minF count 32.0
     then
       let center = add_components (scale_components 0.5 resolution)
                         (scale_components pixel_radius (array_at positions index))
           next = draw_pole pixel center color
        in pole_overlays_from pixel resolution pixel_radius count positions
                              (index + 1.0) next
     else color

||| Markers retain their pole identity even when an exact opposite factor
||| removes their contribution from the reduced mathematical divisor.
covering
remote_overlays_from : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double ->
                       SArray 24 (ShaderFloatTuple 2) -> Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
remote_overlays_from pixel resolution pixel_radius count positions index color =
  if index < minF count 24.0
     then
       let center = add_components (scale_components 0.5 resolution)
                         (scale_components pixel_radius (array_at positions index))
           next = draw_pole pixel center color
        in remote_overlays_from pixel resolution pixel_radius count positions
                                (index + 1.0) next
     else color

draw_placement_controls : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Int -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
draw_placement_controls pixel resolution kind color =
  let radius = clampF (0.048 * minF (x resolution) (y resolution)) 26.0 38.0
      zero_center = vec2 (radius + 16.0) (radius + 16.0)
      pole_center = vec2 (x zero_center + 2.0 * radius + 14.0)
                         (y zero_center)
      zero_selected = int_to_double kind == 0.0
      pole_selected = int_to_double kind == 1.0
      zero_disk = circle_mask pixel zero_center radius
      zero_background = if zero_selected then vec3 0.94 0.94 0.94
                                         else vec3 0.04 0.04 0.04
      zero_mark_color = if zero_selected then vec3 0.05 0.05 0.05
                                         else vec3 0.96 0.96 0.96
      after_zero_disk = mix_rgb color zero_background (zero_disk * 0.86)
      zero_ring = ring_mask pixel zero_center (radius * 0.40) (radius * 0.25)
      after_zero_mark = mix_rgb after_zero_disk zero_mark_color zero_ring
      pole_disk = circle_mask pixel pole_center radius
      pole_background = if pole_selected then vec3 0.94 0.94 0.94
                                         else vec3 0.04 0.04 0.04
      pole_mark_color = if pole_selected then vec3 0.05 0.05 0.05
                                         else vec3 0.96 0.96 0.96
      after_pole_disk = mix_rgb after_zero_mark pole_background (pole_disk * 0.86)
      pole_a = line_mask pixel
                 (add_components pole_center (vec2 (-9.0) (-9.0)))
                 (add_components pole_center (vec2 9.0 9.0)) 2.2
      pole_b = line_mask pixel
                 (add_components pole_center (vec2 (-9.0) 9.0))
                 (add_components pole_center (vec2 9.0 (-9.0))) 2.2
   in mix_rgb after_pole_disk pole_mark_color (maxF pole_a pole_b)

||| Three columns by five rows. The top left pixel occupies bit 14.
degree_digit : Double -> Double
degree_digit digit =
  if digit == 1.0 then 11415.0 else if digit == 2.0 then 29671.0
  else if digit == 3.0 then 29647.0 else if digit == 4.0 then 23497.0
  else if digit == 6.0 then 31215.0 else 0.0

degree_mask : Double -> Double -> Double -> Double
degree_mask horizontal vertical degree =
  let tens = floorF (degree / 10.0)
      centered = if tens > 0.0 then 3.5 else 5.5
      column = floorF (horizontal + centered)
      row = floorF (2.5 - vertical)
      digit = if column < 3.5 then tens else degree - 10.0 * tens
      local_column = if column < 3.5 then column else column - 4.0
      bit_index = 14.0 - 3.0 * row - local_column
      bits = floorF ((degree_digit digit + 0.5) / powF 2.0 (clampF bit_index 0.0 14.0))
      ink = bits - 2.0 * floorF (0.5 * bits)
   in if absF (local_column - 1.0) > 1.0 then 0.0
      else if absF (row - 2.0) > 2.0 then 0.0 else ink

||| Keep the controller in the same generated program as the marks.
||| Each fragment uses coordinates relative to its nearest button.
motion_controls : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> Double ->
                  Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 3
motion_controls pixel resolution mode degree paused color =
  let radius = clampF (0.048 * minF (x resolution) (y resolution)) 26.0 38.0
      margin = radius + 16.0
      pitch = 2.0 * radius + 14.0
      from_right = x resolution - margin - x pixel
      button = clampF (floorF (from_right / pitch + 0.5)) 0.0 2.0
      horizontal = (pitch * button - from_right) / radius
      row = if x resolution < 10.0 * radius + 88.0 then margin + pitch else margin
      vertical = (y pixel - row) / radius
      selected = 3.0 - button == mode
      disk = 1.0 - smoothstepF (radius - 1.0) (radius + 1.0)
               (radius * sqrtF (horizontal * horizontal + vertical * vertical))
      ink = if selected then vec3 0.04 0.08 0.09 else vec3 0.96 0.97 0.98
      paper = if selected then vec3 0.78 0.98 0.91 else vec3 0.045 0.055 0.075
      backdrop = mix_rgb color paper (disk * 0.92)
      h = absF horizontal
      v = if selected then vertical - 0.29 else vertical
      bar = maxF (h - 0.43) (absF v - 0.055)
      dots = sqrtF (h * h + (absF v - 0.232) * (absF v - 0.232)) - 0.085
      wave = maxF (h - 0.51) (absF (v - 0.18 * sinF (6.28318530718 * horizontal)) - 0.075)
      bars = maxF (absF (h - 0.177) - 0.075) (absF vertical - 0.37)
      triangle = maxF (-0.23 - horizontal) (horizontal + 1.6 * absF vertical - 0.44)
      shape = if button == 2.0 then wave else if button == 1.0 then minF bar dots
              else if paused > 0.0 then triangle else bars
      mark = 1.0 - smoothstepF (-0.9) 0.9 (shape * radius)
      cells = maxF 2.0 (floorF (radius * 0.095 + 0.5))
      label = if selected then degree_mask (horizontal * radius / cells)
                                            ((vertical + 0.34) * radius / cells) degree
              else 0.0
   in mix_rgb backdrop ink (disk * maxF mark label)

||| The output of this ordinary checked Idris function is the real Android
||| fragment, not a typed copy sitting beside handwritten production GLSL.
%export "glsles:fragment|v_ndc=in,u_resolution=uniform,u_zero_count=uniform,u_pole_count=uniform,u_zero_positions=uniform,u_pole_positions=uniform,u_remote_pole_positions=uniform,u_holomorphic_coefficients=uniform,u_divisor_count=uniform,u_divisor_factors=uniform,u_zoom=uniform,u_placement_kind=uniform,u_numeric_output=uniform,u_numeric_point=uniform,u_field_mode=uniform,u_series_count=uniform,u_series=uniform,u_paused=uniform"
covering
holomorphic_live : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Int -> Int ->
                   SArray 32 (ShaderFloatTuple 2) -> SArray 32 (ShaderFloatTuple 2) ->
                   SArray 24 (ShaderFloatTuple 2) -> SArray 5 (ShaderFloatTuple 2) ->
                   Int -> SArray 96 (ShaderFloatTuple 3) ->
                   Double -> Int -> Int -> ShaderFloatTuple 2 -> Int -> Int ->
                   SArray 33 (ShaderFloatTuple 4) -> Int -> ShaderFloatTuple 4
holomorphic_live ndc resolution zero_count pole_count zeros poles remote_positions
                 coefficients divisor_count factors zoom placement_kind
                 numeric_output numeric_point field_mode series_count series paused =
  let pixel = scale_components 0.5 (add_components (vec2 1.0 1.0) ndc)
      -- Interpolation of ndc can miss the center by an ulp. Restore the
      -- half-integer sample before mapping it to the complex plane.
      fragment_pixel = vec2 (floorF (x pixel * x resolution) + 0.5)
                            (floorF (y pixel * y resolution) + 0.5)
      pixel_radius = 0.42 * minF (x resolution) (y resolution) * zoom
      displayed_point = scale_components (1.0 / pixel_radius)
                              (subtract_components fragment_pixel (scale_components 0.5 resolution))
      numeric_mode = int_to_double numeric_output
      -- Mode four renders the displayed field alone. It uses the ordinary
      -- viewport coordinates, unlike the three explicit numeric probe modes.
      field_only = numeric_mode == 4.0
      numerical = if field_only then False else numeric_mode > 0.0
      raw_measure_output = numeric_mode == 1.0
      precolour_measure_output = numeric_mode == 3.0
      point = if numerical then numeric_point else displayed_point
      base = holomorphic_divisor_measure point (int_to_double divisor_count) factors
      mode = int_to_double field_mode
      count = int_to_double series_count
      u = scale_components (1.0 / 3.0) point
      combined = if mode == 2.0 then quotient_measure u count series base
                 else vec4 (x base) (y base) (z base) 1.0
      divisor = vec3 (x combined) (y combined) (z combined)
      q = if mode == 1.0 then series_log u count series 0.0 (vec2 0.0 0.0)
          else if mode == 2.0 then vec2 0.0 0.0 else holomorphic_q5 point coefficients
      measure = colour_measure divisor q
      regular_color = wegert_rgb_from_measure measure
      wegert_color = if z divisor > 0.0 then vec3 0.0 0.0 0.0
                     else if z divisor < 0.0 then vec3 1.0 1.0 1.0
                     else regular_color
   in if raw_measure_output
         then let raw = numerical_measure divisor q
               in vec4 (x raw) (y raw) (z raw) (w combined * w raw)
      -- The actual inputs to the shared Wegert colour function. Raw addition
      -- loss does not invalidate finite pre-colour coordinates.
      else if precolour_measure_output
         then vec4 (x measure) (y measure) (z divisor)
                   (finite_marker (x measure) * finite_marker (y measure) *
                    finite_marker (z divisor) * w combined)
      else if numeric_mode > 0.0 then vec4 (x wegert_color) (y wegert_color) (z wegert_color) 1.0
      -- Keep all overlay loops and controls inside the overlay branch.
      -- The full-screen field pass needs none of these operations.
      else let zero_marks = zero_overlays_from fragment_pixel resolution pixel_radius
                              (int_to_double zero_count) zeros 0.0 wegert_color
               pole_marks = pole_overlays_from fragment_pixel resolution pixel_radius
                              (int_to_double pole_count) poles 0.0 zero_marks
               remote_marks = remote_overlays_from fragment_pixel resolution pixel_radius
                                24.0 remote_positions 0.0 pole_marks
               controls = draw_placement_controls fragment_pixel resolution placement_kind remote_marks
               color = if mode > 0.0 then motion_controls fragment_pixel resolution mode
                                    (count - 1.0) (int_to_double paused) controls
                       else controls
            in vec4 (x color) (y color) (z color) 1.0

main : IO ()
main = pure ()
