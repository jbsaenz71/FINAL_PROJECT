# Powerline Resistant Strength Simulator

## Open in a browser

[Launch the public app](https://jbsaenz71.github.io/FINAL_PROJECT/)

The public link is hosted with GitHub Pages. If it displays a 404 page immediately after a repository update, wait for the Pages deployment workflow to finish or verify Pages is enabled for this repository.

## Run the app

Open `powerline-resistant-strength-simulator.html` in a modern web browser. The app runs locally and does not require a web server, build step, or package installation. Keep `app.js` and `calculations.js` in the same folder as the HTML file.

The continuous timeline spans 2–336 hr (up to 14 days) and uses the three documented hypothetical examples as anchors at the start, nearest-hour midpoint, and endpoint. Numeric inputs are interpolated between anchors at 0.1 hr slider increments; these synthetic values are educational, not measured weather or a forecast. Edited inputs remain as custom overrides as you move or play through the timeline, while unedited fields continue interpolating; reset clears the overrides. The diagram, timeline, and results appear together. The limit-crossing section identifies when the model's combined utilization first reaches or exceeds 1.000 unitless, which is not a prediction of actual pole failure, leaning, or falling. At that threshold the diagram shows a fixed 12° illustrative lean toward the lateral load; the angle is not calculated and does not predict real movement. Use the inputs to explore a custom scenario, or reset to the baseline example. Results are not engineering or safety assessments.

Foundation width and below-grade depth can be adjusted to change the schematic. These dimensions do not affect the load calculations or illustrative capacities.

## Run validation

Open `validation.html` in a browser to run the hand-worked calculation, zero-load, capacity, status-boundary, and foundation-dimension-independence checks. The page displays expected and actual values in a table. Keep `validation.js` and `calculations.js` in the same folder as the validation page.
