# Powerline Resistant Strength Simulator

## Run the app

Open `powerline-resistant-strength-simulator.html` in a modern web browser. The app runs locally and does not require a web server, build step, or package installation. Keep `app.js` and `calculations.js` in the same folder as the HTML file.

The app compares three separate hypothetical snapshots. The total timeline span defaults to 2 hr and can be set from 2 hr to 336 hr (14 days); the three presets appear at the start, nearest-hour midpoint, and end of that span. Intermediate weather scenarios are not generated. Use the inputs to explore a custom scenario, or reset to the baseline example. Results are educational illustrations, not engineering or safety assessments.

Foundation width and below-grade depth can be adjusted to change the schematic. These dimensions do not affect the load calculations or illustrative capacities.

## Run validation

Open `validation.html` in a browser to run the hand-worked calculation, zero-load, capacity, status-boundary, and foundation-dimension-independence checks. The page displays expected and actual values in a table. Keep `validation.js` and `calculations.js` in the same folder as the validation page.
