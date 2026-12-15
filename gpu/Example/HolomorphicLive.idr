module Example.HolomorphicLive

-- Maintained mathematical/rendering source for the generated Android fragment.
-- Compiled by the registered Idris2 -> GLSL ES backend. The old GLSL template
-- remains an independently named legacy baseline, not a generated fallback.
-- Start at holomorphic_live. Follow render_field_at for the portrait,
-- draw_marks_and_controls for interaction, or raw_probe for diagnostics.
-- See docs/holomorphic-mathematical-contract.md and issue #55.

import Shader.Source
import Shader.PhasePortrait

%default total

-- These projections keep the pair of complex polynomials distinct from the
-- phase, log modulus, signed order and validity stored in a probe result.
numerator_value : ShaderFloatTuple 4 -> ShaderFloatTuple 2
numerator_value pair = vec2 (x pair) (y pair)

denominator_value : ShaderFloatTuple 4 -> ShaderFloatTuple 2
denominator_value pair = vec2 (z pair) (w pair)

phase_of : ShaderFloatTuple 3 -> Double
phase_of divisor = x divisor

log_modulus_of : ShaderFloatTuple 3 -> Double
log_modulus_of divisor = y divisor

signed_order : ShaderFloatTuple 3 -> Double
signed_order divisor = z divisor

is_zero : ShaderFloatTuple 3 -> Bool
is_zero divisor = signed_order divisor > 0.0

is_pole : ShaderFloatTuple 3 -> Bool
is_pole divisor = signed_order divisor < 0.0

measurement_validity : ShaderFloatTuple 4 -> Double
measurement_validity measurement = w measurement

divisor_measurement : ShaderFloatTuple 4 -> ShaderFloatTuple 3
divisor_measurement measurement = vec3 (x measurement) (y measurement) (z measurement)

series_coordinate : ShaderFloatTuple 2 -> ShaderFloatTuple 2
series_coordinate point = scale_components (1.0 / 3.0) point

real_part : ShaderFloatTuple 2 -> Double
real_part value = x value

imaginary_part : ShaderFloatTuple 2 -> Double
imaginary_part value = y value

complex_multiply : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
complex_multiply left right =
  vec2 (real_part left * real_part right - imaginary_part left * imaginary_part right)
       (real_part left * imaginary_part right + imaginary_part left * real_part right)

||| The live five-term entire polynomial in the same fixed z/3 coordinate as
||| the 2026-10-10 Android renderer. Coefficient count and order are structural.
||| Horner evaluation changes association, not the mathematical polynomial.
original_exponent : ShaderFloatTuple 2 -> SArray 5 (ShaderFloatTuple 2) -> ShaderFloatTuple 2
original_exponent point coefficients =
  let coordinate = series_coordinate point
      linear = array_at coefficients 0.0
      quadratic = array_at coefficients 1.0
      cubic = array_at coefficients 2.0
      quartic = array_at coefficients 3.0
      quintic = array_at coefficients 4.0
      through_fourth = add_components quartic (complex_multiply coordinate quintic)
      through_third = add_components cubic (complex_multiply coordinate through_fourth)
      through_second = add_components quadratic (complex_multiply coordinate through_third)
      through_first = add_components linear (complex_multiply coordinate through_second)
   in complex_multiply coordinate through_first

||| Active coefficients are highest power first, ending in the constant.
||| The pair is F,G in the same complex coordinate u = z/3. No division
||| takes place here, so poles survive as zeros of the second polynomial.
horner_step : ShaderFloatTuple 2 -> ShaderFloatTuple 4 -> ShaderFloatTuple 4 ->
              ShaderFloatTuple 4
horner_step coordinate previous coefficient =
  let numerator_product = complex_multiply (numerator_value previous) coordinate
      denominator_product = complex_multiply (denominator_value previous) coordinate
      products = vec4 (x numerator_product) (y numerator_product)
                      (x denominator_product) (y denominator_product)
   in add_components products coefficient

covering
evaluate_numerator_and_denominator : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
                                     Double -> ShaderFloatTuple 4 -> ShaderFloatTuple 4
evaluate_numerator_and_denominator coordinate active_count coefficients index partial_pair =
  if index < minF active_count 33.0
     then let next_pair = horner_step coordinate partial_pair (array_at coefficients index)
           in evaluate_numerator_and_denominator coordinate active_count coefficients (index + 1.0) next_pair
     else partial_pair

||| Evaluate only one series in the fixed-divisor mode.
covering
wave_exponent_from : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
                     Double -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
wave_exponent_from coordinate active_count coefficients index partial_sum =
  if index < minF active_count 33.0
     then let coefficient = array_at coefficients index
              next_sum = add_components (complex_multiply partial_sum coordinate)
                                        (vec2 (x coefficient) (y coefficient))
           in wave_exponent_from coordinate active_count coefficients (index + 1.0) next_sum
     else partial_sum

||| At a simple zero cancelled by an explicit pole (or vice versa),
||| the removed linear factor leaves the world-coordinate derivative.
covering
world_derivatives_from : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
                         Double -> ShaderFloatTuple 4 -> ShaderFloatTuple 4
world_derivatives_from coordinate degree coefficients index partial_pair =
  if index < minF degree 33.0
     then let derivative_coefficient = scale_components ((degree - index) / 3.0) (array_at coefficients index)
              next_pair = horner_step coordinate partial_pair derivative_coefficient
           in world_derivatives_from coordinate degree coefficients (index + 1.0) next_pair
     else partial_pair

||| Select already computed scalars. Both alternatives have finite operands.
choose_scalar : Bool -> Double -> Double -> Double
choose_scalar condition yes no = if condition then yes else no

||| atan(t) for 0 <= t <= 1, with exact axis and diagonal endpoints.
||| Evaluate the degree-eight Chebyshev interpolant of
||| (atan(sqrt(u))/sqrt(u) - pi/4)/(1 - u) in Horner form.
octant_correction : Double -> Double
octant_correction slope_squared =
  let linear = 0.0012749174970199104 * slope_squared - 0.007228494741331712
      quadratic = linear * slope_squared + 0.019259870761957436
      cubic = quadratic * slope_squared - 0.033754392723686716
      quartic = cubic * slope_squared + 0.047223604046767446
      quintic = quartic * slope_squared - 0.06117875757637405
      degree_six = quintic * slope_squared + 0.08123062555267777
      degree_seven = degree_six * slope_squared - 0.11873011472427665
   in degree_seven * slope_squared + 0.214601828118056

octant_phase : Double -> Double
octant_phase slope =
  let slope_squared = slope * slope
   in slope * (0.7853981633974483 + (1.0 - slope_squared) * octant_correction slope_squared)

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

opposite_orders : Double -> Double -> Bool
opposite_orders first_order second_order = first_order * second_order < 0.0

||| A common root of the numerator and denominator is outside this family.
||| A simple root cancelling an explicit factor leaves a derivative instead.
covering
measure_quotient_at : ShaderFloatTuple 2 -> Double -> SArray 33 (ShaderFloatTuple 4) ->
                      ShaderFloatTuple 3 -> ShaderFloatTuple 4
measure_quotient_at coordinate active_count coefficients explicit_divisor =
  let pair = evaluate_numerator_and_denominator coordinate active_count coefficients
                                               0.0 (vec4 0.0 0.0 0.0 0.0)
      numerator = factor_measure_stable (numerator_value pair) (vec3 0.0 0.0 1.0)
      denominator = factor_measure_stable (denominator_value pair) (vec3 0.0 0.0 (-1.0))
      quotient_order = signed_order numerator + signed_order denominator
      reduced = add_components explicit_divisor (add_components numerator denominator)
      common_root = opposite_orders (signed_order numerator) (signed_order denominator)
      validity = if common_root then 0.0 else 1.0
   in if opposite_orders (signed_order explicit_divisor) quotient_order
         then account_for_cancellation quotient_order reduced validity
         else vec4 (phase_of reduced) (log_modulus_of reduced) (signed_order reduced) validity
  where
    account_for_cancellation : Double -> ShaderFloatTuple 3 -> Double -> ShaderFloatTuple 4
    account_for_cancellation quotient_order reduced validity =
      let derivatives = world_derivatives_from coordinate (active_count - 1.0) coefficients
                                               0.0 (vec4 0.0 0.0 0.0 0.0)
          derivative = if quotient_order > 0.0 then numerator_value derivatives
                       else denominator_value derivatives
          correction = factor_measure_stable derivative (vec3 0.0 0.0 quotient_order)
       in vec4 (phase_of reduced + phase_of correction)
               (log_modulus_of reduced + log_modulus_of correction)
               (signed_order reduced)
               (if signed_order correction == 0.0 then validity else 0.0)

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

raw_phase_and_log_modulus : ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 4
raw_phase_and_log_modulus divisor exponent =
  let phase = phase_of divisor + imaginary_part exponent
      log_modulus = log_modulus_of divisor + real_part exponent
      usable = finite_marker phase * finite_marker log_modulus *
               finite_marker (real_part exponent) * finite_marker (imaginary_part exponent) *
               addition_marker (imaginary_part exponent) (phase_of divisor) phase *
               addition_marker (real_part exponent) (log_modulus_of divisor) log_modulus
   in vec4 phase log_modulus (signed_order divisor) usable

covering
public export
holomorphic_measure : ShaderFloatTuple 2 -> Double -> SArray 96 (ShaderFloatTuple 3) ->
                      SArray 5 (ShaderFloatTuple 2) -> ShaderFloatTuple 4
holomorphic_measure point count factors coefficients =
  let divisor = holomorphic_divisor_measure point count factors
      exponent = original_exponent point coefficients
   in raw_phase_and_log_modulus divisor exponent

||| Reduce the exponent first. In binary32 a very large exponent can erase
||| a small divisor contribution if we add before reducing.
periodic_coordinates_for_colour : ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
periodic_coordinates_for_colour divisor exponent =
  let phase_period = 6.28318530717958647692
      log_period = 2.30258509299404568402
      phase_shift = imaginary_part exponent - phase_period * floorF (imaginary_part exponent / phase_period)
      log_shift = real_part exponent - log_period * floorF (real_part exponent / log_period)
   in vec2 (phase_shift + phase_of divisor) (log_shift + log_modulus_of divisor)

portrait_colour : ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 3
portrait_colour divisor coordinates =
  let regular_colour = wegert_rgb_from_measure coordinates
   in if is_zero divisor then black
      else if is_pole divisor then white
      else regular_colour
  where
    black : ShaderFloatTuple 3
    black = vec3 0.0 0.0 0.0

    white : ShaderFloatTuple 3
    white = vec3 1.0 1.0 1.0

raw_probe : ShaderFloatTuple 4 -> ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 4
raw_probe checked_divisor divisor exponent =
  let raw = raw_phase_and_log_modulus divisor exponent
   in vec4 (x raw) (y raw) (z raw) (measurement_validity checked_divisor * measurement_validity raw)

||| Raw addition loss does not invalidate the separately reduced coordinates.
precolour_probe : ShaderFloatTuple 4 -> ShaderFloatTuple 3 -> ShaderFloatTuple 2 -> ShaderFloatTuple 4
precolour_probe checked_divisor divisor coordinates =
  vec4 (x coordinates) (y coordinates) (signed_order divisor)
       (finite_marker (x coordinates) * finite_marker (y coordinates) *
        finite_marker (signed_order divisor) * measurement_validity checked_divisor)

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
      shape = motion_symbol_distance button selected horizontal vertical
      mark = 1.0 - smoothstepF (-0.9) 0.9 (shape * radius)
      cells = maxF 2.0 (floorF (radius * 0.095 + 0.5))
      label = if selected then degree_mask (horizontal * radius / cells)
                                            ((vertical + 0.34) * radius / cells) degree
              else 0.0
   in mix_rgb backdrop ink (disk * maxF mark label)
  where
    motion_symbol_distance : Double -> Bool -> Double -> Double -> Double
    motion_symbol_distance button selected horizontal vertical =
      let from_axis = absF horizontal
          symbol_height = if selected then vertical - 0.29 else vertical
          division_bar = maxF (from_axis - 0.43) (absF symbol_height - 0.055)
          division_dots = sqrtF (from_axis * from_axis +
                               (absF symbol_height - 0.232) * (absF symbol_height - 0.232)) - 0.085
          wave = maxF (from_axis - 0.51)
                      (absF (symbol_height - 0.18 * sinF (6.28318530718 * horizontal)) - 0.075)
          pause_bars = maxF (absF (from_axis - 0.177) - 0.075) (absF vertical - 0.37)
          play_triangle = maxF (-0.23 - horizontal) (horizontal + 1.6 * absF vertical - 0.44)
       in if button == 2.0 then wave
          else if button == 1.0 then minF division_bar division_dots
          else if paused > 0.0 then play_triangle else pause_bars

||| Restore the half-integer centre before projection. Interpolation can miss
||| it by one unit in the last place, even for a tap on an exact zero.
pixel_centre : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> ShaderFloatTuple 2
pixel_centre ndc resolution =
  let relative = scale_components 0.5 (add_components (vec2 1.0 1.0) ndc)
   in vec2 (floorF (x relative * x resolution) + 0.5)
           (floorF (y relative * y resolution) + 0.5)

complex_point_at_pixel : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Double -> ShaderFloatTuple 2
complex_point_at_pixel pixel resolution pixels_per_unit =
  scale_components (1.0 / pixels_per_unit)
                   (subtract_components pixel (scale_components 0.5 resolution))

opaque : ShaderFloatTuple 3 -> ShaderFloatTuple 4
opaque colour = vec4 (x colour) (y colour) (z colour) 1.0

-- Field modes and output requests are distinct Android uniforms.
is_wave : Double -> Bool
is_wave field = field == 1.0

is_quotient : Double -> Bool
is_quotient field = field == 2.0

||| Only the quotient introduces additional zeros and poles.
covering
divisor_for_field : Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 2 ->
                    Double -> SArray 33 (ShaderFloatTuple 4) -> ShaderFloatTuple 4
divisor_for_field field explicit_divisor coordinate active_count coefficients =
  if is_quotient field
     then measure_quotient_at coordinate active_count coefficients explicit_divisor
     else vec4 (phase_of explicit_divisor) (log_modulus_of explicit_divisor)
               (signed_order explicit_divisor) 1.0

||| Wave and the original walk multiply by exp(exponent). For the quotient
||| all contributions have already been included in the divisor.
covering
exponent_for_field : Double -> ShaderFloatTuple 2 -> ShaderFloatTuple 2 ->
                     Double -> SArray 33 (ShaderFloatTuple 4) ->
                     SArray 5 (ShaderFloatTuple 2) -> ShaderFloatTuple 2
exponent_for_field field point coordinate active_count coefficients original_coefficients =
  if is_wave field
     then wave_exponent_from coordinate active_count coefficients 0.0 (vec2 0.0 0.0)
     else if is_quotient field then vec2 0.0 0.0
          else original_exponent point original_coefficients

||| Outputs 1, 2 and 3 probe a supplied point. Output 4 draws just the
||| portrait at the pixel. Output 0 adds the markers and controls.
uses_probe_point : Double -> Bool
uses_probe_point output =
  let field_only = output == 4.0
   in if field_only then False else output > 0.0

pixels_per_complex_unit : ShaderFloatTuple 2 -> Double -> Double
pixels_per_complex_unit resolution zoom = 0.42 * minF (x resolution) (y resolution) * zoom

%export "glsles:fragment|v_ndc=in,u_resolution=uniform,u_zero_count=uniform,u_pole_count=uniform,u_zero_positions=uniform,u_pole_positions=uniform,u_remote_pole_positions=uniform,u_holomorphic_coefficients=uniform,u_divisor_count=uniform,u_divisor_factors=uniform,u_zoom=uniform,u_placement_kind=uniform,u_numeric_output=uniform,u_numeric_point=uniform,u_field_mode=uniform,u_series_count=uniform,u_series=uniform,u_paused=uniform"
covering
holomorphic_live : ShaderFloatTuple 2 -> ShaderFloatTuple 2 -> Int -> Int ->
                   SArray 32 (ShaderFloatTuple 2) -> SArray 32 (ShaderFloatTuple 2) ->
                   SArray 24 (ShaderFloatTuple 2) -> SArray 5 (ShaderFloatTuple 2) ->
                   Int -> SArray 96 (ShaderFloatTuple 3) ->
                   Double -> Int -> Int -> ShaderFloatTuple 2 -> Int -> Int ->
                   SArray 33 (ShaderFloatTuple 4) -> Int -> ShaderFloatTuple 4
holomorphic_live ndc resolution zero_count pole_count zeros poles remote_positions
                 original_coefficients divisor_count factors zoom placement_kind
                 numeric_output probe_point field_mode series_count coefficients paused =
  let pixel = pixel_centre ndc resolution
      pixels_per_unit = pixels_per_complex_unit resolution zoom
      displayed_point = complex_point_at_pixel pixel resolution pixels_per_unit
   in render_requested_pixel pixel pixels_per_unit displayed_point (int_to_double numeric_output)
  where
    render_requested_pixel : ShaderFloatTuple 2 -> Double -> ShaderFloatTuple 2 -> Double ->
                             ShaderFloatTuple 4
    render_requested_pixel pixel pixels_per_unit displayed_point output =
      let probing = uses_probe_point output
          wants_raw = output == 1.0
          wants_precolour = output == 3.0
          point = if probing then probe_point else displayed_point
       in render_field_at point wants_raw wants_precolour
      where
        render_field_at : ShaderFloatTuple 2 -> Bool -> Bool -> ShaderFloatTuple 4
        render_field_at point wants_raw wants_precolour =
          let explicit_divisor = holomorphic_divisor_measure point (int_to_double divisor_count) factors
              field = int_to_double field_mode
              active_count = int_to_double series_count
              coordinate = series_coordinate point
              checked_divisor = divisor_for_field field explicit_divisor coordinate active_count coefficients
              divisor = divisor_measurement checked_divisor
              exponent = exponent_for_field field point coordinate active_count coefficients original_coefficients
              coordinates = periodic_coordinates_for_colour divisor exponent
              colour = portrait_colour divisor coordinates
           in if wants_raw then raw_probe checked_divisor divisor exponent
              else if wants_precolour then precolour_probe checked_divisor divisor coordinates
              else if output > 0.0 then opaque colour
              else draw_marks_and_controls field active_count colour
          where
            -- Keep every overlay loop inside the composite branch.
            draw_marks_and_controls : Double -> Double -> ShaderFloatTuple 3 -> ShaderFloatTuple 4
            draw_marks_and_controls field active_count portrait =
              let with_zeros = zero_overlays_from pixel resolution pixels_per_unit
                                                  (int_to_double zero_count) zeros 0.0 portrait
                  with_poles = pole_overlays_from pixel resolution pixels_per_unit
                                                  (int_to_double pole_count) poles 0.0 with_zeros
                  with_remote_poles = remote_overlays_from pixel resolution pixels_per_unit
                                                           24.0 remote_positions 0.0 with_poles
                  controls = draw_placement_controls pixel resolution placement_kind with_remote_poles
                  colour = if field > 0.0 then motion_controls pixel resolution field
                                               (active_count - 1.0) (int_to_double paused) controls
                           else controls
               in opaque colour

main : IO ()
main = pure ()
