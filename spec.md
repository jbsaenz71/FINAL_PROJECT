# Powerline Resistant Strength Simulator

## Purpose
An educational web app intended for students for exploring how weather and applied loads affect a simplified power-line support pole. Users can change environmental conditions, pole material, and foundation type and see an illustrative load assessment; it is not an engineering design or safety tool.

## Load assumptions

- Treat every load as a static equivalent load for this teaching model. The model does not calculate dynamic response, fatigue, load cycling, load duration, or combined-direction effects.
- Use positive vertical demand as downward load and positive horizontal demand as lateral load in the global diagram directions.
- Apply wind, additional lateral load, and seismic load at the midpoint of the exposed pole height \(H/2\). The resulting bending demand is calculated at the foundation reference point.
- Apply rain, snow, ice, and additional vertical load as downward vertical demand. The model does not calculate eccentricity, torsion, or separate moment contributions from vertical loads.
- The direct-buried, shallow-footing, and reinforced-footing selections are illustrative bending-capacity factors. They do not represent soil behavior, footing geometry, embedment, uplift, sliding, overturning, or foundation failure modes.
- The pole cross-section and elevation are schematic. The model does not infer actual pole diameter, wall thickness, conductor geometry, structural section properties, or support-point heights.
- User-entered foundation width and below-grade depth change only the schematic drawing. They do not change the illustrative foundation factor, capacities, or load calculations and must not imply a foundation design.
- Snow, ice, rain, and seismic inputs describe hypothetical scenario values, not measured site conditions or required design values.

## Inputs
Show each numeric value with its US customary unit. Numeric fields should allow direct entry; sliders can be used where practical and must stay synchronized with the fields.

| Input | Control and range | Meaning |
|---|---|---|
| Wind speed | Slider and number box, 0–150 mph | Steady wind speed for the scenario. |
| Projected area | Number box, 0–500 ft² | Combined area of the pole and attached lines/equipment facing the wind. |
| Drag coefficient | Dropdown: 0.5, 0.8, 1.0, 1.2, 1.5, or 2.0 (unitless) | Simplified wind-shape factor; explain that it is an assumption. |
| Exposed pole height | Number box, 10–100 ft | Height used to estimate the lateral-load lever arm. |
| Air temperature | Slider and number box, −40–140 °F | Simplified heat adjustment to assumed capacity. |
| Rain accumulation | Number box, 0–12 in | Water depth retained on the scenario's catch area, not rainfall rate. |
| Rain catch area | Number box, 0–100 ft² | Horizontal area holding the accumulated rainwater. |
| Snow accumulation | Number box, 0–60 in | Estimated vertical snow depth on the scenario's snow catch area. |
| Snow density | Number box, 5–40 lbf/ft³ | Simplified snow weight density. A dry-snow-to-wet-snow range is presented as an assumption, not a site measurement. |
| Snow catch area | Number box, 0–100 ft² | Horizontal area supporting the accumulated snow. |
| Ice thickness | Number box, 0–3 in | Estimated radial ice thickness added to the scenario's ice catch area. |
| Ice density | Number box, 30–62.4 lbf/ft³ | Simplified ice weight density. The default should be 57.4 lbf/ft³. |
| Ice catch area | Number box, 0–100 ft² | Area used to estimate ice weight. This is a simplified equivalent area, not conductor-specific geometry. |
| Seismic coefficient | Number box, 0–1.5 g/g | Simplified horizontal ground-effect coefficient. The unit is dimensionless but is labeled in fractions of gravity (g/g) to make the input clear. |
| Additional lateral load | Number box, 0–10,000 lbf | Other horizontal load, such as a user-specified pull. |
| Additional vertical load | Number box, 0–10,000 lbf | Combined user-estimated downward pole/equipment load. Snow, ice, and rain are entered and calculated separately. |
| Pole material | Dropdown: wood, steel, reinforced concrete | Selects an illustrative material factor. |
| Foundation type | Dropdown: direct-buried, shallow footing, reinforced footing | Selects an illustrative foundation factor. |
| Foundation width | Number box, 2–12 ft in 0.5 ft increments | User-selected schematic width for the selected foundation type; does not affect calculations. |
| Foundation below-grade depth | Number box, 1–20 ft in 0.5 ft increments | User-selected schematic vertical depth below ground; does not affect calculations. |

Use a default foundation width of 4 ft and below-grade depth of 4 ft for the baseline example. Provide a reset-to-example control. The default scenario should be described as a Northwest-oriented example only; do not imply that it represents local weather data, a design code, or a recommended installation.

### Input validation

- Preserve the documented minimum and maximum for every numeric input and preserve the exact allowed dropdown choices.
- Validate foundation width and below-grade depth against their documented limits and 0.5 ft increments.
- Do not silently clamp, round, or replace an out-of-range or nonnumeric entry. Mark the associated control with an understandable error and prevent a stale or newly calculated result until every input is valid.
- When one input is invalid or cleared, retain all other valid entries and show an empty or disabled result area rather than presenting an outdated combined utilization or status.
- Sliders and number fields for wind speed and air temperature must display and use the same underlying value, with a change in one control immediately updating the other.
- Numeric input increments must match the input precision in “Standardized units and rounding.” The drag-coefficient dropdown must use exactly the choices listed in the Inputs table.
- Allow zero accumulation, area, load, and coefficient values. A value of zero must contribute exactly zero to its corresponding calculated load.
- Apply the display precision in “Standardized units and rounding” consistently. Retain full calculator precision for subsequent calculations.
- State decimal separators and units in the visible label; do not use scientific notation or a unit-less numeric value in result summaries.
### Standardized units and rounding

Use US customary units consistently, with a comma separating thousands and no unit conversions. Display every numeric input, result, compact-summary value, diagram label, and time value with the unit shown below. Do not display a bare number when a unit applies.

| Value | Display unit | Rounding |
|---|---|---|
| Wind speed | mph | Whole mph |
| Projected area and catch areas | ft² | Whole ft² |
| Drag coefficient and utilization factor values | unitless | Up to 1 decimal for coefficients; 3 decimal places for combined utilization |
| Exposed pole height | ft | Whole ft |
| Foundation width and below-grade depth | ft | 1 decimal place |
| Air temperature | °F | Whole °F |
| Rain, snow, and ice accumulation | in | 1 decimal place |
| Snow and ice weight density | lbf/ft³ | 1 decimal place |
| Seismic coefficient | g/g | 2 decimal places |
| Additional lateral and vertical loads | lbf | Whole lbf |
| Wind force and other calculated weights and loads | lbf | Whole lbf |
| Bending demand and bending capacity | lbf·ft | Whole lbf·ft |
| Vertical demand and vertical capacity | lbf | Whole lbf |
| Heat factor and material/foundation factors | unitless | 2 decimal places |
| Simulation time | hr | 0.1 hr increments |
| Total timeline duration | hr | Whole hr |

Round only the displayed value, not the underlying calculation. Use standard round-to-nearest behavior and show trailing zeroes required by the rounding rule. For example, show `24.576 lbf` before final display as `25 lbf`, `47.833 lbf` as `48 lbf`, `0.741 unitless` as `0.741 unitless`, and `57.4 lbf/ft³` unchanged. A rounding example must not be interpreted as an additional precision requirement in the formulas.

Use these status values exactly: `within illustrative range`, `near illustrative limit`, and `exceeds illustrative range`. Preserve the `lbf·ft` symbol for bending values and the `ft²`, `lbf/ft³`, `g/g`, `°F`, `mph`, `in`, `hr`, `lbf`, and `unitless` labels shown above.

### Load-combination guidance

- Treat additional vertical load \(P_u\) as pole/equipment weight only. Do not include rain, snow, or ice there because those are calculated separately.
- Treat additional lateral load \(L\) as a user-specified horizontal load only. Do not include wind or the seismic load there because those are calculated separately.
- Rain, snow, and ice values represent separate retained loads. When more than one of these accumulations is nonzero, show a clear warning that they may describe overlapping water or storm loads and could be counted twice. Do not silently remove, combine, or alter user inputs; let users correct the scenario.
- Explain that projected area \(A\) is the effective wind-facing area entered by the user. Ice does not automatically change it, so users must not assume the model accounts for increased wind area from ice.
- Explain that the rain, snow, and ice catch areas are simplified load-estimation areas and may overlap physically. The model does not determine overlap or infer site-specific accumulation.

## Calculations
This is a deliberately simplified teaching model. Its factors and reference capacities are illustrative placeholders, not published material properties or foundation ratings. Display assumptions alongside results.

Use the following variables:

- \(V\): wind speed (mph)
- \(A\): projected area (ft²)
- \(C_d\): drag coefficient (unitless)
- \(H\): exposed pole height (ft)
- \(L\): additional lateral load (lbf)
- \(r\): accumulated rain depth (in)
- \(A_r\): rain catch area (ft²)
- \(S\): snow accumulation depth (in)
- \(\rho_s\): snow weight density (lbf/ft³)
- \(A_s\): snow catch area (ft²)
- \(I\): ice thickness (in)
- \(\rho_i\): ice weight density (lbf/ft³)
- \(A_i\): ice catch area (ft²)
- \(C_e\): seismic coefficient (g/g)
- \(P_u\): additional vertical load (lbf)
- \(T\): air temperature (°F)
- \(F_w\): estimated wind force (lbf)
- \(W_r\): estimated retained-rain weight (lbf)
- \(W_s\): estimated snow weight (lbf)
- \(W_i\): estimated ice weight (lbf)
- \(F_e\): estimated horizontal seismic load (lbf)
- \(M_d\): estimated bending-moment demand (lbf·ft)
- \(P_d\): estimated vertical-load demand (lbf)
- \(M_a\): illustrative bending-moment capacity (lbf·ft)
- \(P_a\): illustrative vertical-load capacity (lbf)
- \(U\): combined utilization (unitless)

Calculate:

- Wind force: \(F_w = 0.00256\ \text{lbf}/(\text{ft}^2\cdot\text{mph}^2)\times V^2\times C_d\times A\). This formula represents the steady, unshielded wind force assumed by the demo; use \(V\) in mph and \(A\) in ft². The coefficient \(0.00256\) follows from the demo's assumed standard-air-pressure simplification.
- Enter \(A\) as the effective projected area normal to the wind direction. The app does not calculate aspect ratio, shielding, pressure variation with height, gust duration, turbulence, drag redistribution, or an increased wind area caused by ice.
- Retained-rain weight: \(W_r = 62.4\ \text{lbf}/\text{ft}^3\times(r/12\ \text{in per ft})\times A_r\).
- Snow weight: \(W_s=\rho_s\times(S/12\ \text{in per ft})\times A_s\).
- Ice weight: \(W_i=\rho_i\times(I/12\ \text{in per ft})\times A_i\). This simplification treats the entered thickness as an equivalent vertical load depth.
- Vertical demand: \(P_d=P_u+W_r+W_s+W_i\).
- Horizontal seismic load: \(F_e=C_e\times P_d\). This is a static equivalent teaching approximation that applies the coefficient to the total calculated vertical demand. It represents a horizontal fraction of gravity, without spectral shape, soil amplification, damping, dynamic response, duration, or direction-specific acceleration.
- Bending demand: \(M_d=(F_w+L+F_e)\times H/2\). This assumes the wind, additional lateral, and seismic loads act at the pole's midpoint.
- Heat factor: \(f_T=\max(0.50,\ 1-(0.002\ \text{per }^\circ\text{F})\times\max(0,\ T-70\ ^\circ\text{F}))\). Temperatures at or below 70 °F do not increase capacity.
- Material factors, shown as bending / vertical (unitless): wood 1.0 / 1.0; steel 1.6 / 1.5; reinforced concrete 1.3 / 1.8.
- Foundation bending factors (unitless): direct-buried 0.80; shallow footing 0.60; reinforced footing 1.00.
- Reference capacities: \(M_0=10{,}000\ \text{lbf·ft}\) and \(P_0=4{,}000\ \text{lbf}\).
- Illustrative capacities: \(M_a=M_0\times\text{material bending factor}\times\text{foundation factor}\times f_T\); \(P_a=P_0\times\text{material vertical factor}\times f_T\).
- The material factors and foundation factors are fixed placeholders used consistently for every scenario. They are not published strengths, allowable stresses, foundation ratings, connection capacities, or construction recommendations.
- \(M_a\) and \(P_a\) are independent illustrative limit values, not interacting capacity curves. The app does not reduce bending capacity for axial load or vertical capacity for eccentricity.
- Combined utilization: \(U=\sqrt{(M_d/M_a)^2+(P_d/P_a)^2}\).

Show “within illustrative range” when \(U<0.80\), “near illustrative limit” when \(0.80\leq U\leq1.00\), and “exceeds illustrative range” when \(U>1.00\). These labels describe only this demo calculation and must never be presented as a real pass/fail determination.

## Outputs
- Show wind force, rain weight, snow weight, ice weight, horizontal seismic load, bending demand, vertical demand, assumed capacities, heat factor, and combined utilization using the standardized units and rounding in “Standardized units and rounding.”
- Show the selected material bending and vertical factors, selected foundation bending factor, and reference capacities alongside the results. Label these as fixed illustrative assumptions, not measured properties or ratings.
- Show the snow, ice, and seismic inputs separately in the compact input summary so the contribution of each added load is clear.
- Show the selected foundation width and below-grade depth in the compact input summary and on the schematic; changing either dimension updates only the diagram and never changes calculated loads, capacities, or utilization.
- Display the load-combination guidance and any applicable rain/snow/ice overlap warning near the relevant inputs and in the scenario summary.
- Show the scenario status with text and a green, amber, or red color. Do not rely on color alone.
- Draw a simple pole diagram with a wind/lateral arrow acting toward the right, an earthquake arrow labeled \(F_e\) acting toward the right, and separate rain, snow, ice, and additional-vertical downward-load arrows. Label the horizontal loads at \(H/2\) and the vertical loads at the top or attachment area.
- Display the resulting load values below each arrow title, using the same units and display precision as the result summary. Give all load arrows the wind arrow's common color, line, and arrowhead style while preserving their distinct directions; do not use color to distinguish load type.
- Draw the wind and additional lateral arrows as positive lateral demand; draw rain, snow, ice, and additional vertical loads as separate downward arrows. Do not visually merge these loads even when their numeric total is shown.
- Keep arrow lengths schematic and explicitly not to scale; show each nonzero load's numeric value beside its distinct arrow, and hide arrows for zero-valued loads.
- Update the diagram and compact input summary whenever valid inputs change, and keep the selected material and foundation identifiable without implying actual geometry or capacity.
- When combined utilization reaches or exceeds 1.000 unitless, show the pole shaft leaning 12° toward the lateral load while keeping the foundation stationary. Label this as a fixed illustration, not a calculated angle or prediction of actual movement or failure; show the pole upright below this threshold. Do not animate the lean.
- Give the diagram an accessible text description that identifies every nonzero load direction and value, or mark it decorative only when the complete load information is presented in adjacent text.
- Include a compact input summary and a visible note that the calculation omits important real-world behavior.

## Look and feel
Use a clear, accessible dashboard: scenario inputs beside the result summary on wide screens, with the pole diagram and status prominent. On narrow screens, stack inputs, status, and diagram vertically; keep controls usable without horizontal scrolling. Start with the hand-worked example from the Validation section and label it as illustrative.

Accessibility requirements:

- Apply and check these requirements during every implementation stage, not only in the final review.
- Give every control a persistent visible label, its unit, and any needed assumption or range help. Do not use placeholder text as the only label.
- Support keyboard operation for every input, the time slider, and any playback controls; provide visible focus indicators and preserve a logical focus order.
- Associate input errors with their controls and announce them to assistive technology. Announce a concise result/status update when calculations finish or the status changes, without repeatedly interrupting users while they adjust a slider.
- Ensure status is conveyed in text as well as color. Give the pole diagram an accessible text description of the displayed loads and direction, or mark it decorative when the same information is fully available in adjacent text.
- Maintain readable contrast, allow text zoom and reflow without loss of content or operation, and provide a way to pause the simulation. Respect reduced-motion preferences and do not rely on animation to communicate a result.

Include a time-slider-controlled pole simulation using the three documented hand-worked scenarios as anchor examples. Provide a total-duration input in whole hours, from 2 hr through 336 hr, defaulting to 2 hr; 336 hr is 14 days. Place the examples at 0 hr, the nearest whole-hour midpoint (round half hours up), and the configured endpoint. At the default duration, these positions are 0 hr (baseline weather), 1 hr (snow, ice, and earthquake), and 2 hr (combined loads). Allow the user to select time in 0.1 hr increments throughout the timeline, not only at the three examples. Between adjacent examples, linearly interpolate every numeric scenario input; keep categorical selections unchanged. Use the full interpolated values in calculations and show generated input and summary values to 2 decimal places. Generated values may fall between the direct-entry increments; when the user edits a generated field, restore that field's documented direct-entry increment and identify the current point as a custom scenario. Mark every intermediate scenario as synthetic and illustrative, not measured weather, a forecast, or a causal weather progression. Each slider position updates the inputs, scenario summary, calculated results, status, and diagram together. Each example starts with the illustrative foundation dimensions of 4 ft width and 4 ft below-grade depth. When duration changes, remap the current position within its current example-to-example interval so its interpolated values remain unchanged; only the timeline labels and total span change.

Users may edit the inputs at any selected time. Preserve each edited field as a custom override while the user moves or plays through the timeline; fields not edited continue using the generated values for each selected time. Identify the scenario as custom while any overrides are active. Reset restores the baseline example at 0 hr, clears all custom overrides, and does not change the configured duration. Reject empty, non-integer, or out-of-range duration values with an associated error and pause or disable timeline navigation until corrected. Playback advances through the continuous timeline, can be paused at any point, and stops at the configured endpoint; starting playback again from the endpoint starts at the baseline. Do not animate structural movement or imply dynamic pole response.

Place the timeline controls directly below the diagram in the same card. Between the timeline and equations, show the first time on the unedited interpolated preset timeline when combined utilization reaches or exceeds 1.000 unitless, at 0.1 hr timeline resolution. Include a control to inspect that timeline point. Explicitly state that this is only an illustrative model threshold, not a prediction of actual pole failure, leaning, or falling; the fixed diagram lean is only a visual cue and is not calculated. Temporary custom edits at the current time do not change the preset-timeline crossing.

Show the simulation as a cross-section of the ground, with the entire pole and its foundation visible together.

## Validation
### Validation case 1: baseline weather example

For this exact hand-worked scenario:

- Wind speed \(V=20\ \text{mph}\), projected area \(A=20\ \text{ft}^2\), and drag coefficient \(C_d=1.2\) (unitless).
- Exposed height \(H=40\ \text{ft}\), additional lateral load \(L=100\ \text{lbf}\), and additional vertical load \(P_u=500\ \text{lbf}\).
- Rain accumulation \(r=0.5\ \text{in}\) over catch area \(A_r=10\ \text{ft}^2\).
- Snow accumulation \(S=0\ \text{in}\), snow weight density \(\rho_s=20\ \text{lbf/ft}^3\), and snow catch area \(A_s=0\ \text{ft}^2\).
- Ice thickness \(I=0\ \text{in}\), ice weight density \(\rho_i=57.4\ \text{lbf/ft}^3\), and ice catch area \(A_i=0\ \text{ft}^2\).
- Seismic coefficient \(C_e=0.0\ \text{g/g}\).
- Temperature \(T=70\ ^\circ\text{F}\), wood pole, and direct-buried foundation.

Expected calculations:

- \(F_w=0.00256\times20^2\times1.2\times20=24.576\ \text{lbf}\).
- \(W_r=62.4\times(0.5/12)\times10=26\ \text{lbf}\).
- \(W_s=20\times(0/12)\times0=0\ \text{lbf}\).
- \(W_i=57.4\times(0/12)\times0=0\ \text{lbf}\).
- \(P_d=500+26=526\ \text{lbf}\).
- \(F_e=0.0\times526=0\ \text{lbf}\).
- \(M_d=(24.576+100+0)\times40/2=2{,}491.52\ \text{lbf·ft}\).
- \(f_T=1.0\) (unitless), \(M_a=10{,}000\times1.0\times0.80\times1.0=8{,}000\ \text{lbf·ft}\), and \(P_a=4{,}000\times1.0\times1.0=4{,}000\ \text{lbf}\).
- \(U=\sqrt{(2{,}491.52/8{,}000)^2+(526/4{,}000)^2}\approx0.338\) (unitless), so the status is “within illustrative range.”

### Validation case 2: snow, ice, and earthquake loads

- \(V=0\ \text{mph}\), \(A=0\ \text{ft}^2\), \(C_d=1.2\) (unitless), \(H=40\ \text{ft}\), \(L=100\ \text{lbf}\), and \(P_u=500\ \text{lbf}\).
- \(r=0\ \text{in}\), \(A_r=0\ \text{ft}^2\).
- \(S=12\ \text{in}\), \(\rho_s=20\ \text{lbf/ft}^3\), \(A_s=10\ \text{ft}^2\).
- \(I=1\ \text{in}\), \(\rho_i=57.4\ \text{lbf/ft}^3\), \(A_i=10\ \text{ft}^2\).
- \(C_e=0.25\ \text{g/g}\), \(T=70\ ^\circ\text{F}\), wood, and direct-buried foundation.

Expected calculations:

- \(F_w=0\ \text{lbf}\), \(W_r=0\ \text{lbf}\).
- \(W_s=20\times(12/12)\times10=200\ \text{lbf}\).
- \(W_i=57.4\times(1/12)\times10\approx47.833\ \text{lbf}\).
- \(P_d=500+200+47.833333\approx747.833333\ \text{lbf}\).
- \(F_e=0.25\times747.833333\approx186.958333\ \text{lbf}\).
- \(M_d=(100+186.958333)\times40/2\approx5{,}739.166667\ \text{lbf·ft}\).
- \(M_a=8{,}000\ \text{lbf·ft}\) and \(P_a=4{,}000\ \text{lbf}\).
- \(U=\sqrt{(5{,}739.166667/8{,}000)^2+(747.833333/4{,}000)^2}\approx0.741\) (unitless), so the status is “within illustrative range.”

### Validation case 3: combined-load red-range example

- \(V=30\ \text{mph}\), \(A=25\ \text{ft}^2\), \(C_d=1.2\) (unitless), \(H=50\ \text{ft}\), \(L=200\ \text{lbf}\), and \(P_u=1{,}000\ \text{lbf}\).
- \(r=1\ \text{in}\), \(A_r=20\ \text{ft}^2\).
- \(S=6\ \text{in}\), \(\rho_s=30\ \text{lbf/ft}^3\), \(A_s=20\ \text{ft}^2\).
- \(I=0.5\ \text{in}\), \(\rho_i=57.4\ \text{lbf/ft}^3\), \(A_i=20\ \text{ft}^2\).
- \(C_e=0.5\ \text{g/g}\), \(T=90\ ^\circ\text{F}\), wood, and direct-buried foundation.

Expected calculations:

- \(F_w=0.00256\times30^2\times1.2\times25=69.12\ \text{lbf}\).
- \(W_r=62.4\times(1/12)\times20=104\ \text{lbf}\).
- \(W_s=30\times(6/12)\times20=300\ \text{lbf}\).
- \(W_i=57.4\times(0.5/12)\times20\approx47.833\ \text{lbf}\).
- \(P_d=1{,}000+104+300+47.8333\approx1{,}451.8333\ \text{lbf}\).
- \(F_e=0.5\times1{,}451.8333\approx725.9167\ \text{lbf}\).
- \(M_d=(69.12+200+725.9167)\times50/2=24{,}875.9167\ \text{lbf·ft}\).
- \(f_T=\max(0.50,1-0.002\times20)=0.96\) (unitless).
- \(M_a=10{,}000\times1.0\times0.80\times0.96=7{,}680\ \text{lbf·ft}\), and \(P_a=4{,}000\times1.0\times0.96=3{,}840\ \text{lbf}\).
- \(U=\sqrt{(24{,}875.9167/7{,}680)^2+(1{,}451.8333/3{,}840)^2}\approx3.261\) (unitless), so the status is “exceeds illustrative range.”

### Input and status edge checks

- Confirm every numeric input accepts its documented minimum and maximum, and rejects values below or above its documented range. Reject nonnumeric entries and show an associated, understandable error; do not silently clamp values, substitute defaults, or present stale results as current.
- Confirm that clearing a required numeric input or entering an invalid value prevents a new result from being presented until the input is valid. Identify the invalid control and retain the user's other valid inputs.
- Confirm zero values for wind, rain, snow, ice, seismic coefficient, and additional loads produce zero contribution from those loads without errors or non-finite results.
- Confirm a zero catch area produces zero calculated rain, snow, or ice weight, and that zero accumulation or thickness likewise produces zero weight.
- Confirm the status classification immediately below, exactly at, and immediately above each utilization threshold, including that equality follows the documented boundary rule.
- Confirm that entering any combination of multiple nonzero rain, snow, and ice accumulations displays the overlap warning, while all entered values remain visible and are included only according to the stated formulas.
- Confirm foundation width and below-grade depth accept their documented limits and increments, update the diagram and summary, and leave all calculated results unchanged.
- Confirm changing each weather or additional-load input updates its corresponding displayed contribution, total demand, status, and diagram; resetting restores the documented example.
- Confirm duration accepts whole hours from 2 hr through 336 hr. Verify a 2 hr span labels examples at 0.0 hr, 1.0 hr, and 2.0 hr; an odd duration rounds its midpoint up to the nearest whole hour; and a 336 hr span labels them at 0.0 hr, 168.0 hr, and 336.0 hr. Invalid duration values must be associated with an error and prevent timeline navigation until corrected.
- Confirm slider positions between examples interpolate numeric inputs and recalculate the summary, status, loads, and diagram; generated values use full precision in calculations and display to 2 decimal places. Confirm direct edits restore the documented input increment, remain unchanged while the slider or playback moves, and are identified as custom while unedited fields continue interpolating. Confirm reset clears custom overrides and restores the baseline.
- Confirm changing duration preserves the current interpolated position within its example interval; playback advances through the full timeline, pauses on request, stops at the endpoint, and restarts at the baseline when played again. Verify keyboard operation and reduced-motion behavior.
- Confirm the timeline controls appear directly below the diagram in the same card. Confirm every visible nonzero SVG arrow has the same styling and arrowhead, a title followed by its magnitude and units, preserves its correct direction, hides when zero, and exposes a matching accessible description.
- Confirm the pole remains upright below combined utilization 1.000 unitless and is shown leaning 12° toward the lateral load at or above the threshold; verify the foundation stays stationary and the label and accessible description identify the lean as fixed and illustrative.
- Confirm the limit-crossing section reports the first preset-timeline time with combined utilization at or above 1.000 unitless, updates for duration changes, and clearly disclaims physical failure, leaning, or falling predictions.
- Confirm the full diagram, controls, and results reflow without horizontal scrolling at narrow viewports.

### Accessibility checks

- Complete all input, reset, time-slider, and pause/play interactions using only a keyboard, and verify visible focus and a logical focus order.
- Verify each control's accessible name includes its meaning and unit, and invalid input errors are programmatically associated with the relevant control and announced.
- Verify results and status changes are announced concisely, status remains understandable without color, and the diagram information is available as text or is correctly marked decorative.
- Verify text zoom/reflow, readable contrast, reduced-motion behavior, and the simulation pause control without loss of information or functionality.

## Out of scope
- Certifying a pole, line, or foundation as safe, code-compliant, or suitable for construction.
- Replacing a licensed engineer, site inspection, manufacturer data, or applicable utility requirements.
- Real material testing, pole geometry-based strength, soil or groundwater modeling, foundation design, or local code and weather lookups.
- Using user-entered foundation dimensions to estimate capacity, soil interaction, or any real foundation performance.
- Electrical behavior, conductor sag and clearance, dynamic gusts, fatigue, corrosion, fire, lightning, erosion, and storm damage.

## Suggested implementation plan

This is a proposed delivery sequence, not an additional user-facing feature requirement. The app is a small client-side implementation using HTML, CSS, and JavaScript; no backend is needed. Keep the calculation logic independent of the interface, and use SVG for the pole diagram.

### Stage One: settle implementation decisions and scaffold

- Use snow and ice weight densities, labeled in lbf/ft³, so the input units match the weight formulas.
- Use three predefined hypothetical anchor examples; linearly interpolate numeric inputs between them on a configurable timeline.
- Use the exact drag-coefficient dropdown choices from the Inputs table and numeric input increments matching the standardized display precision.
- Establish the application shell, responsive layout, and accessible page structure.

### Stage Two: implement and test the calculation engine

- Implement the documented formulas as independent functions that accept validated scenario inputs and return named load, demand, capacity, utilization, and status values.
- Preserve full calculation precision internally and apply formatting only to displayed values.
- Before connecting calculations to controls, verify the three hand-worked cases, zero-load behavior, input boundaries, status thresholds, and rounding.
- Provide a no-dependency browser validation page with a table comparing each documented expected value against the calculation engine's actual value.

### Stage Three: build the input and result experience

- Start with the validated baseline example as the default working scenario, then connect the labeled numeric controls, synchronized wind and temperature sliders, dropdowns, input validation, reset-to-example behavior, and overlap warnings.
- Display the calculated loads, capacities, assumptions, utilization, and text status.
- Show the currently selected material and foundation factors and reference capacities as fixed illustrative assumptions.
- Ensure invalid input cannot leave a stale result or status visible, and implement the specified accessible error and status announcements.
- Replace the input and result scaffold placeholders with working controls and output as these features are completed.

### Stage Four: add the pole diagram

- Draw the schematic pole and foundation with SVG, including distinct arrows and labels for each load.
- Make the schematic foundation width and below-grade depth respond to their inputs without changing any calculations; label both dimensions and keep the drawing identified as illustrative.
- Keep arrow lengths schematic rather than to scale, hide zero-valued loads, and provide an accessible text equivalent that names each nonzero load's direction and value.
- Show the complete pole and selected foundation across the ground cross-section, while clearly identifying the drawing as a simplified schematic.
- Preserve the wide-screen dashboard layout. Verify the diagram and summary remain legible on narrow and wide screens and refresh together with valid input changes; use the adjacent load legend and dimension caption when SVG text is hidden at narrow widths.
- Replace the diagram placeholder with the implemented diagram; do not ship implementation-stage placeholder copy.

### Stage Five: add the timeline interaction

- Implement the configurable total-duration input and continuous 0.1 hr slider, preserving the three documented examples as anchor positions and retaining their nearest-whole-hour midpoint.
- Interpolate numeric inputs between adjacent anchors, recalculate the input summary, results, status, and diagram at every timeline position, and preserve direct-entry validation for user edits.
- Put the timeline below the diagram, add the first illustrative utilization-threshold crossing before the equations, and standardize arrow styling and load labels.
- Keep playback ordered and predictable, stop at the endpoint, support keyboard operation, and do not model structural dynamics.
- Replace the timeline placeholder with the implemented timeline; do not ship implementation-stage placeholder copy.

### Stage Six: verify and deliver

- Run every hand-worked calculation, input-edge, overlap-warning, and status-boundary check in this specification.
- Verify keyboard-only operation, accessible names and announcements, diagram text alternatives, contrast, zoom/reflow, and reduced-motion behavior throughout implementation and before delivery.
- Confirm duration bounds and snapshot-time mapping, preserve the wide-screen dashboard layout, verify the narrow-screen diagram legend/caption and end-to-end snapshot/playback flow, then document how to open the app and validation page locally; no build tooling or server should be required.
