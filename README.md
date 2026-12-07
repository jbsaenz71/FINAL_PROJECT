# Powerline Resistant Strength Simulator

## Open in a browser

[Launch the public app](https://jbsaenz71.github.io/FINAL_PROJECT/)

Copyable URL: `https://jbsaenz71.github.io/FINAL_PROJECT/`

The public link is hosted with GitHub Pages. GitHub Pages must be enabled for this repository before the link works. A repository administrator can enable it under **Settings → Pages** by setting **Build and deployment → Source** to **GitHub Actions**, then rerunning the **Deploy GitHub Pages** workflow. If the link shows a 404 after deployment, confirm that the workflow completed successfully.

## Run the app

Open `powerline-resistant-strength-simulator.html` in a modern web browser. The app runs locally and does not require a web server, build step, or package installation. Keep `app.js` and `calculations.js` in the same folder as the HTML file.

The continuous timeline spans 2–336 hr (up to 14 days) and uses the documented hypothetical examples as anchors at the start, nearest-hour midpoint, and endpoint. Numeric inputs are interpolated between anchors at 0.1 hr slider increments; these synthetic values are educational, not measured weather or a forecast. Edited inputs remain as custom overrides as you move or play through the timeline, while unedited fields continue interpolating; reset clears the overrides. The diagram, timeline, and results appear together. The limit-crossing section identifies when the model's combined utilization first reaches or exceeds 1.000 unitless, which is not a prediction of actual pole failure, leaning, or falling. At that threshold the diagram shows a fixed 12° illustrative lean toward the lateral load; the angle is not calculated and does not predict real movement. Use the inputs to explore a custom scenario, or reset to the baseline example. Results are not engineering or safety assessments.

Foundation width and below-grade depth can be adjusted to change the schematic. These dimensions do not affect the load calculations or illustrative capacities.

## How to use the app

- **Set up a scenario.** The app opens with the baseline example. Enter values in the labeled input fields or use the wind-speed and air-temperature sliders; each slider stays synchronized with its matching number field. Choose a pole material and illustrative foundation type from their menus. Foundation width and below-grade depth change the drawing only, not the calculated results.
- **Review the assessment.** Read the status and the load/capacity table. The status describes this educational model only. Keep additional lateral load separate from wind and seismic; keep additional vertical load separate from rain, snow, and ice. If multiple rain, snow, and ice inputs are nonzero, review the overlap warning because those assumed loads may be double-counted.
- **Read the diagram.** Arrows show the direction and magnitude of each nonzero load; zero-valued loads are hidden. The pole and foundation are schematic, and dimensions and arrow lengths are not to scale. When combined utilization reaches 1.000 unitless, the pole is drawn at a fixed 12° lean as an illustration—not as a prediction of real movement or failure.
- **Explore the timeline.** Set a total duration from 2 hr to 336 hr, then move the simulation-time slider in 0.1 hr steps or use **Play timeline** and **Pause timeline**. The documented examples anchor a synthetic interpolation; intermediate values are not measured weather or a forecast. You can edit inputs while exploring: edited values stay fixed as time changes, while untouched values continue to interpolate.
- **Inspect the illustrative limit crossing.** The section below the timeline reports the first preset-timeline position where combined utilization reaches or exceeds 1.000 unitless. Use its button to inspect that position. Custom edits affect the current assessment but do not change this preset-timeline crossing.
- **Start over.** Select **Reset to baseline example** to clear custom edits and return to the baseline at 0 hr. Your selected timeline duration remains unchanged.

Invalid input is marked beside its field; correct it before relying on the displayed assessment. This app is for learning and is not an engineering design or safety assessment.

## App screenshots

These screenshots show the main controls and the simulator's illustrative outputs.
Screen shots found in screenshots/

**Scenario inputs and load assessment**

![Scenario inputs and load assessment](screenshots/app-inputs-and-assessment.png)
**Add input such as the wind speed and temperature**

**Pole material and foundation controls**

![Pole material and foundation controls](screenshots/app-foundation-controls.png)
**Input material and foundation type**

**Upright pole diagram and load arrows**

![Upright pole diagram and load arrows](screenshots/app-upright-diagram.png)
**Use the diagram to see how the weather affect the pole**

**Continuous timeline and playback controls**

![Continuous timeline and playback controls](screenshots/app-timeline.png)
**use the timeline slider to watch the changes over time**


**Illustrative lean when the model threshold is reached**

![Illustrative leaning pole diagram](screenshots/app-illustrative-lean.png)

## Run validation

Open `validation.html` in a browser to run the hand-worked calculation, zero-load, capacity, status-boundary, and foundation-dimension-independence checks. The page displays expected and actual values in a table. Keep `validation.js` and `calculations.js` in the same folder as the validation page.
