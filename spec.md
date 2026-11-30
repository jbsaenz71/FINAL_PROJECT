# Powerline Resistant Strength Simulator

## Purpose
An educational web app for exploring how weather and applied loads affect a simplified power-line support pole. Users can change environmental conditions, pole material, and foundation type and see an illustrative load assessment; it is not an engineering design or safety tool.

## Inputs
Show each numeric value with its US customary unit. Numeric fields should allow direct entry; sliders can be used where practical and must stay synchronized with the fields.

| Input | Control and range | Meaning |
|---|---|---|
| Wind speed | Slider and number box, 0–150 mph | Steady wind speed for the scenario. |
| Projected area | Number box, 0–500 ft² | Combined area of the pole and attached lines/equipment facing the wind. |
| Drag coefficient | Dropdown, 0.5–2.0 (unitless) | Simplified wind-shape factor; explain that it is an assumption. |
| Exposed pole height | Number box, 10–100 ft | Height used to estimate the lateral-load lever arm. |
| Air temperature | Slider and number box, −40–140 °F | Simplified heat adjustment to assumed capacity. |
| Rain accumulation | Number box, 0–12 in | Water depth retained on the scenario's catch area, not rainfall rate. |
| Rain catch area | Number box, 0–100 ft² | Horizontal area holding the accumulated rainwater. |
| Additional lateral load | Number box, 0–10,000 lbf | Other horizontal load, such as a user-specified pull. |
| Additional vertical load | Number box, 0–10,000 lbf | Combined pole, equipment, ice, snow, or other user-estimated downward load. |
| Pole material | Dropdown: wood, steel, reinforced concrete | Selects an illustrative material factor. |
| Foundation type | Dropdown: direct-buried, shallow footing, reinforced footing | Selects an illustrative foundation factor. |

Provide a reset-to-example control. The default scenario should be described as a Northwest-oriented example only; do not imply that it represents local weather data, a design code, or a recommended installation.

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
- \(P_u\): additional vertical load (lbf)
- \(T\): air temperature (°F)
- \(F_w\): estimated wind force (lbf)
- \(W_r\): estimated retained-rain weight (lbf)
- \(M_d\): estimated bending-moment demand (lbf·ft)
- \(P_d\): estimated vertical-load demand (lbf)
- \(M_a\): illustrative bending-moment capacity (lbf·ft)
- \(P_a\): illustrative vertical-load capacity (lbf)
- \(U\): combined utilization (unitless)

Calculate:

- Wind force: \(F_w = 0.00256\ \text{lbf}/(\text{ft}^2\cdot\text{mph}^2)\times V^2\times C_d\times A\).
- Retained-rain weight: \(W_r = 62.4\ \text{lbf}/\text{ft}^3\times(r/12\ \text{in per ft})\times A_r\).
- Bending demand: \(M_d = (F_w+L)\times H/2\). This assumes the wind and additional lateral loads act at the pole's midpoint.
- Vertical demand: \(P_d=P_u+W_r\).
- Heat factor: \(f_T=\max(0.50,\ 1-(0.002\ \text{per }^\circ\text{F})\times\max(0,\ T-70\ ^\circ\text{F}))\). Temperatures at or below 70 °F do not increase capacity.
- Material factors, shown as bending / vertical (unitless): wood 1.0 / 1.0; steel 1.6 / 1.5; reinforced concrete 1.3 / 1.8.
- Foundation bending factors (unitless): direct-buried 0.80; shallow footing 0.60; reinforced footing 1.00.
- Reference capacities: \(M_0=10{,}000\ \text{lbf·ft}\) and \(P_0=4{,}000\ \text{lbf}\).
- Illustrative capacities: \(M_a=M_0\times\text{material bending factor}\times\text{foundation factor}\times f_T\); \(P_a=P_0\times\text{material vertical factor}\times f_T\).
- Combined utilization: \(U=\sqrt{(M_d/M_a)^2+(P_d/P_a)^2}\).

Show “within illustrative range” when \(U<0.80\), “near illustrative limit” when \(0.80\leq U\leq1.00\), and “exceeds illustrative range” when \(U>1.00\). These labels describe only this demo calculation and must never be presented as a real pass/fail determination.

## Outputs
- Show wind force, rain weight, bending demand, vertical demand, assumed capacities, and combined utilization with units (or “unitless” for utilization).
- Show the scenario status with text and a green, amber, or red color. Do not rely on color alone.
- Draw a simple pole diagram with wind/lateral arrows and downward-load arrows. Update it when inputs change.
- Include a compact input summary and a visible note that the calculation omits important real-world behavior.

## Look and feel
Use a clear, accessible dashboard: scenario inputs beside the result summary on wide screens, with the pole diagram and status prominent. On narrow screens, stack inputs, status, and diagram vertically; keep controls usable without horizontal scrolling. Start with the hand-worked example from the Validation section and label it as illustrative. Provide text labels and readable contrast, and make the app usable by keyboard.

## Validation
For this exact hand-worked scenario:

- Wind speed \(V=20\ \text{mph}\), projected area \(A=20\ \text{ft}^2\), and drag coefficient \(C_d=1.2\) (unitless).
- Exposed height \(H=40\ \text{ft}\), additional lateral load \(L=100\ \text{lbf}\), and additional vertical load \(P_u=500\ \text{lbf}\).
- Rain accumulation \(r=0.5\ \text{in}\) over catch area \(A_r=10\ \text{ft}^2\).
- Temperature \(T=70\ ^\circ\text{F}\), wood pole, and direct-buried foundation.

Expected calculations:

- \(F_w=0.00256\times20^2\times1.2\times20=24.576\ \text{lbf}\).
- \(W_r=62.4\times(0.5/12)\times10=26\ \text{lbf}\).
- \(M_d=(24.576+100)\times40/2=2{,}491.52\ \text{lbf·ft}\).
- \(P_d=500+26=526\ \text{lbf}\).
- \(f_T=1.0\) (unitless), \(M_a=10{,}000\times1.0\times0.80\times1.0=8{,}000\ \text{lbf·ft}\), and \(P_a=4{,}000\times1.0\times1.0=4{,}000\ \text{lbf}\).
- \(U=\sqrt{(2{,}491.52/8{,}000)^2+(526/4{,}000)^2}\approx0.338\) (unitless), so the status is “within illustrative range.”

## Out of scope
- Certifying a pole, line, or foundation as safe, code-compliant, or suitable for construction.
- Replacing a licensed engineer, site inspection, manufacturer data, or applicable utility requirements.
- Real material testing, pole geometry-based strength, soil or groundwater modeling, foundation design, or local code and weather lookups.
- Electrical behavior, conductor sag and clearance, dynamic gusts, fatigue, corrosion, fire, lightning, erosion, and storm damage.
