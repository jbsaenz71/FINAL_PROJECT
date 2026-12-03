(function () {
  "use strict";

  const form = document.getElementById("scenario-form");
  const results = document.getElementById("results-content");
  const invalidMessage = document.getElementById("invalid-message");
  const validationSummary = document.getElementById("validation-summary");
  const overlapWarning = document.getElementById("overlap-warning");
  const inputOverlapWarning = document.getElementById("overlap-input-warning");
  const statusValue = document.getElementById("status-value");
  const statusAnnouncer = document.getElementById("status-announcer");
  const assumptionSummary = document.getElementById("assumption-summary");
  const scenarioTime = document.getElementById("scenario-time");
  const timelineDurationInput = document.getElementById("timeline-duration");
  const timelineDurationError = document.getElementById("timeline-duration-error");
  const timelineCurrent = document.getElementById("timeline-current");
  const timelineCustomNote = document.getElementById("timeline-custom-note");
  const playbackButton = document.getElementById("play-pause");
  const diagramVisual = document.getElementById("diagram-visual");
  const diagramUnavailable = document.getElementById("diagram-unavailable");
  const diagramDescription = document.getElementById("diagram-description");
  const diagramLegend = document.getElementById("diagram-legend");
  const diagramMobileCaption = document.getElementById("diagram-mobile-caption");
  const poleBody = document.getElementById("pole-body");
  const foundationShape = document.getElementById("foundation-shape");
  let timelineDurationHours = Number(timelineDurationInput.value);
  const snapshots = [
    {
      label: "Baseline weather example",
      input: {
        windSpeed: 20,
        projectedArea: 20,
        dragCoefficient: 1.2,
        exposedHeight: 40,
        airTemperature: 70,
        rainDepth: 0.5,
        rainArea: 10,
        snowDepth: 0,
        snowDensity: 20,
        snowArea: 0,
        iceThickness: 0,
        iceDensity: 57.4,
        iceArea: 0,
        seismicCoefficient: 0,
        additionalLateral: 100,
        additionalVertical: 500,
        material: "wood",
        foundation: "direct-buried",
        foundationWidth: 4,
        foundationDepth: 4
      }
    },
    {
      label: "Snow, ice, and earthquake example",
      input: {
        windSpeed: 0,
        projectedArea: 0,
        dragCoefficient: 1.2,
        exposedHeight: 40,
        airTemperature: 70,
        rainDepth: 0,
        rainArea: 0,
        snowDepth: 12,
        snowDensity: 20,
        snowArea: 10,
        iceThickness: 1,
        iceDensity: 57.4,
        iceArea: 10,
        seismicCoefficient: 0.25,
        additionalLateral: 100,
        additionalVertical: 500,
        material: "wood",
        foundation: "direct-buried",
        foundationWidth: 4,
        foundationDepth: 4
      }
    },
    {
      label: "Combined-load example",
      input: {
        windSpeed: 30,
        projectedArea: 25,
        dragCoefficient: 1.2,
        exposedHeight: 50,
        airTemperature: 90,
        rainDepth: 1,
        rainArea: 20,
        snowDepth: 6,
        snowDensity: 30,
        snowArea: 20,
        iceThickness: 0.5,
        iceDensity: 57.4,
        iceArea: 20,
        seismicCoefficient: 0.5,
        additionalLateral: 200,
        additionalVertical: 1000,
        material: "wood",
        foundation: "direct-buried",
        foundationWidth: 4,
        foundationDepth: 4
      }
    }
  ];
  const diagramLoads = [
    { key: "wind", label: "Wind force", output: "windForce", unit: "lbf", direction: "right at pole midheight", swatch: "legend-wind" },
    { key: "lateral", label: "Additional lateral load", input: "additionalLateral", unit: "lbf", direction: "right at pole midheight", swatch: "legend-lateral" },
    { key: "seismic", label: "Horizontal seismic load", output: "seismicForce", unit: "lbf", direction: "right at pole midheight", swatch: "legend-seismic" },
    { key: "rain", label: "Retained-rain weight", output: "rainWeight", unit: "lbf", direction: "down at the attachment area", swatch: "legend-rain" },
    { key: "snow", label: "Snow weight", output: "snowWeight", unit: "lbf", direction: "down at the attachment area", swatch: "legend-snow" },
    { key: "ice", label: "Ice weight", output: "iceWeight", unit: "lbf", direction: "down at the attachment area", swatch: "legend-ice" },
    { key: "vertical", label: "Additional vertical load", input: "additionalVertical", unit: "lbf", direction: "down at the attachment area", swatch: "legend-vertical" }
  ];
  const errorByField = new Map();
  let selectedSnapshotIndex = 0;
  let isCustomScenario = false;
  let playbackTimer = null;

  const fieldInputs = Array.from(form.querySelectorAll("[data-scenario-field]"));

  function setFieldError(control, message) {
    const error = document.getElementById(control.dataset.error);
    control.setAttribute("aria-invalid", message ? "true" : "false");
    if (error.textContent !== message) {
      error.textContent = message;
    }
    if (message) {
      errorByField.set(control.id, message);
    } else {
      errorByField.delete(control.id);
    }
  }

  function validateControl(control) {
    const raw = control.value.trim();
    if (raw === "") {
      setFieldError(control, "Enter a value.");
      return null;
    }

    if (control instanceof HTMLSelectElement) {
      if (!Array.from(control.options).some(option => option.value === raw)) {
        setFieldError(control, "Choose one of the listed options.");
        return null;
      }
      setFieldError(control, "");
      return control.dataset.scenarioField === "dragCoefficient"
        ? Number(raw)
        : raw;
    }

    const value = Number(raw);
    const min = Number(control.min);
    const max = Number(control.max);
    const step = Number(control.step);
    if (!Number.isFinite(value)) {
      setFieldError(control, "Enter a valid number.");
      return null;
    }
    if (value < min || value > max) {
      setFieldError(control, `Enter a value from ${min} to ${max} ${control.dataset.unit}.`);
      return null;
    }
    const stepCount = (value - min) / step;
    if (Math.abs(stepCount - Math.round(stepCount)) > 1e-8) {
      setFieldError(control, `Use increments of ${step} ${control.dataset.unit}.`);
      return null;
    }

    setFieldError(control, "");
    return value;
  }

  function readScenario() {
    const scenario = {};
    let valid = true;
    for (const control of fieldInputs) {
      const value = validateControl(control);
      if (value === null) {
        valid = false;
      } else {
        scenario[control.dataset.scenarioField] = value;
      }
    }
    return { scenario, valid };
  }

  function formatWhole(value, unit) {
    return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value)} ${unit}`;
  }

  function formatFactor(value) {
    return `${value.toFixed(2)} unitless`;
  }

  function formatUtilization(value) {
    return `${value.toFixed(3)} unitless`;
  }

  function formatFixed(value, precision) {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision
    }).format(value);
  }

  function setResult(id, value) {
    document.getElementById(id).textContent = value;
  }

  function renderSummary(scenario) {
    const units = {
      windSpeed: "mph",
      projectedArea: "ft²",
      dragCoefficient: "unitless",
      exposedHeight: "ft",
      airTemperature: "°F",
      rainDepth: "in",
      rainArea: "ft²",
      snowDepth: "in",
      snowDensity: "lbf/ft³",
      snowArea: "ft²",
      iceThickness: "in",
      iceDensity: "lbf/ft³",
      iceArea: "ft²",
      seismicCoefficient: "g/g",
      additionalLateral: "lbf",
      additionalVertical: "lbf",
      foundationWidth: "ft",
      foundationDepth: "ft"
    };
    const labels = {
      windSpeed: "Wind speed",
      projectedArea: "Projected area",
      dragCoefficient: "Drag coefficient",
      exposedHeight: "Exposed pole height",
      airTemperature: "Air temperature",
      rainDepth: "Rain accumulation",
      rainArea: "Rain catch area",
      snowDepth: "Snow accumulation",
      snowDensity: "Snow weight density",
      snowArea: "Snow catch area",
      iceThickness: "Ice thickness",
      iceDensity: "Ice weight density",
      iceArea: "Ice catch area",
      seismicCoefficient: "Seismic coefficient",
      additionalLateral: "Additional lateral load",
      additionalVertical: "Additional vertical load",
      foundationWidth: "Foundation width",
      foundationDepth: "Foundation below-grade depth",
      material: "Pole material",
      foundation: "Foundation type"
    };
    const summary = document.getElementById("scenario-summary");
    summary.replaceChildren();

    for (const [key, value] of Object.entries(scenario)) {
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = labels[key];
      if (typeof value === "number") {
        const precision = key === "dragCoefficient" ? 1 :
          key === "airTemperature" || key === "windSpeed" ||
          key === "projectedArea" || key === "rainArea" ||
          key === "snowArea" || key === "iceArea" ||
          key === "exposedHeight" || key === "additionalLateral" ||
          key === "additionalVertical" ? 0 :
          key === "seismicCoefficient" ? 2 : 1;
        definition.textContent = `${formatFixed(value, precision)} ${units[key]}`;
      } else {
        definition.textContent = value;
      }
      summary.append(term, definition);
    }
  }

  function renderAssumptions(scenario, output) {
    const assumptions = [
      [`${scenario.material} material bending factor`, formatFactor(output.materialBendingFactor)],
      [`${scenario.material} material vertical factor`, formatFactor(output.materialVerticalFactor)],
      [`${scenario.foundation} foundation bending factor`, formatFactor(output.foundationBendingFactor)],
      ["Reference bending capacity", formatWhole(output.referenceMomentCapacity, "lbf·ft")],
      ["Reference vertical capacity", formatWhole(output.referenceVerticalCapacity, "lbf")]
    ];
    assumptionSummary.replaceChildren();

    for (const [label, value] of assumptions) {
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = label;
      definition.textContent = value;
      assumptionSummary.append(term, definition);
    }
  }

  function updateResults(output, announce) {
    setResult("result-wind-force", formatWhole(output.windForce, "lbf"));
    setResult("result-rain-weight", formatWhole(output.rainWeight, "lbf"));
    setResult("result-snow-weight", formatWhole(output.snowWeight, "lbf"));
    setResult("result-ice-weight", formatWhole(output.iceWeight, "lbf"));
    setResult("result-seismic-force", formatWhole(output.seismicForce, "lbf"));
    setResult("result-bending-demand", formatWhole(output.bendingDemand, "lbf·ft"));
    setResult("result-vertical-demand", formatWhole(output.verticalDemand, "lbf"));
    setResult("result-heat-factor", formatFactor(output.heatFactor));
    setResult("result-moment-capacity", formatWhole(output.momentCapacity, "lbf·ft"));
    setResult("result-vertical-capacity", formatWhole(output.verticalCapacity, "lbf"));
    setResult("result-utilization", formatUtilization(output.utilization));

    statusValue.textContent = output.status;
    statusValue.dataset.status = output.status;
    if (announce) {
      statusAnnouncer.textContent =
        `Combined utilization: ${formatUtilization(output.utilization)}. Assessment status: ${output.status}.`;
    }
  }

  function renderDiagram(scenario, output) {
    const activeLoads = [];
    diagramLegend.replaceChildren();

    for (const load of diagramLoads) {
      const value = load.output ? output[load.output] : scenario[load.input];
      const arrow = document.getElementById(`diagram-arrow-${load.key}`);
      arrow.toggleAttribute("hidden", value === 0);
      if (value === 0) {
        continue;
      }

      activeLoads.push(`${load.label}: ${formatWhole(value, load.unit)}, acts ${load.direction}`);
      const item = document.createElement("li");
      const swatch = document.createElement("span");
      const description = document.createElement("span");
      swatch.className = `legend-swatch ${load.swatch}`;
      swatch.setAttribute("aria-hidden", "true");
      description.textContent =
        `${load.label}: ${formatWhole(value, load.unit)}; acts ${load.direction}.`;
      item.append(swatch, description);
      diagramLegend.append(item);
    }

    poleBody.dataset.material = scenario.material;
    const centerX = 450;
    const groundY = 360;
    const foundationWidth = scenario.foundationWidth * 16;
    const foundationDepth = scenario.foundationDepth * 5;
    const left = centerX - foundationWidth / 2;
    const right = centerX + foundationWidth / 2;
    const bottom = groundY + foundationDepth;
    let foundationPath;
    if (scenario.foundation === "shallow footing") {
      const topInset = foundationWidth * 0.12;
      foundationPath = `M${left + topInset} ${groundY} H${right - topInset} L${right} ${bottom} H${left} Z`;
    } else if (scenario.foundation === "reinforced footing") {
      const stemHalfWidth = foundationWidth * 0.3;
      const midY = groundY + foundationDepth * 0.45;
      foundationPath = `M${centerX - stemHalfWidth} ${groundY} H${centerX + stemHalfWidth} V${midY} H${right} V${bottom} H${left} V${midY} H${centerX - stemHalfWidth} Z`;
    } else {
      foundationPath = `M${left} ${groundY} H${right} V${bottom} H${left} Z`;
    }
    foundationShape.setAttribute("d", foundationPath);
    document.getElementById("diagram-height-label").textContent =
      `Exposed height: ${formatWhole(scenario.exposedHeight, "ft")}`;
    const foundationLabel = document.getElementById("diagram-foundation-label");
    foundationLabel.textContent = `${scenario.foundation} foundation (schematic)`;
    foundationLabel.setAttribute("y", String(bottom + 15));
    const foundationDimensions = document.getElementById("diagram-foundation-dimensions");
    foundationDimensions.textContent =
      `${formatFixed(scenario.foundationWidth, 1)} ft wide × ${formatFixed(scenario.foundationDepth, 1)} ft below grade`;
    foundationDimensions.setAttribute("y", String(bottom + 31));
    diagramMobileCaption.textContent =
      `${scenario.material} pole, ${formatWhole(scenario.exposedHeight, "ft")} exposed height; ${scenario.foundation} foundation, ${formatFixed(scenario.foundationWidth, 1)} ft wide × ${formatFixed(scenario.foundationDepth, 1)} ft below grade. Schematic dimensions only.`;
    diagramDescription.textContent = [
      `${scenario.material} pole with ${scenario.foundation} foundation, shown as a simplified cross-section through the ground. Foundation dimensions are ${formatFixed(scenario.foundationWidth, 1)} ft wide by ${formatFixed(scenario.foundationDepth, 1)} ft below grade and affect the schematic only, not the calculations.`,
      `Exposed height: ${formatWhole(scenario.exposedHeight, "ft")}. Horizontal loads act to the right at pole midheight; vertical loads act downward at the attachment area.`,
      activeLoads.length ? activeLoads.join(". ") + "." : "No nonzero load arrows are shown.",
      "Arrow lengths are schematic and not to scale."
    ].join(" ");
    diagramUnavailable.hidden = true;
    diagramVisual.hidden = false;
  }

  function getSnapshotTime(index) {
    if (index === 0) {
      return 0;
    }
    if (index === snapshots.length - 1) {
      return timelineDurationHours;
    }
    return Math.round(timelineDurationHours / 2);
  }

  function updateTimelineDisplay() {
    const snapshot = snapshots[selectedSnapshotIndex];
    const snapshotTime = getSnapshotTime(selectedSnapshotIndex);
    scenarioTime.value = String(selectedSnapshotIndex);
    scenarioTime.setAttribute(
      "aria-valuetext",
      `Snapshot ${selectedSnapshotIndex + 1} of ${snapshots.length}, ${snapshotTime} hr, ${snapshot.label}`
    );
    timelineCurrent.textContent = `${snapshotTime} hr — ${snapshot.label}`;
    timelineCustomNote.hidden = !isCustomScenario;
    if (isCustomScenario) {
      timelineCustomNote.textContent =
        `Custom scenario based on ${snapshotTime} hr. Selecting another snapshot restores its preset values.`;
    }
  }

  function updateTimelineDuration() {
    const valid = timelineDurationInput.value !== "" &&
      timelineDurationInput.validity.valid;
    timelineDurationInput.setAttribute("aria-invalid", String(!valid));
    timelineDurationError.textContent = valid
      ? ""
      : "Enter a whole number of hours from 2 to 336.";
    scenarioTime.disabled = !valid;
    playbackButton.disabled = !valid;

    if (!valid) {
      pausePlayback("Playback paused because the timeline duration is invalid.");
      return;
    }

    const newDuration = timelineDurationInput.valueAsNumber;
    if (newDuration !== timelineDurationHours) {
      pausePlayback("Playback paused because the timeline duration changed.");
      timelineDurationHours = newDuration;
      updateTimelineDisplay();
    }
  }

  function loadSnapshot(index, announce) {
    selectedSnapshotIndex = Math.max(0, Math.min(snapshots.length - 1, index));
    isCustomScenario = false;
    const snapshot = snapshots[selectedSnapshotIndex];
    for (const control of fieldInputs) {
      control.value = String(snapshot.input[control.dataset.scenarioField]);
    }
    for (const range of form.querySelectorAll('input[type="range"][data-sync-target]')) {
      const target = document.getElementById(range.dataset.syncTarget);
      range.value = target.value;
    }
    updateTimelineDisplay();
    render(announce);
  }

  function setPlaybackState(playing, message) {
    playbackButton.textContent = playing ? "Pause snapshots" : "Play snapshots";
    playbackButton.setAttribute("aria-pressed", String(playing));
    document.getElementById("playback-status").textContent = message;
  }

  function pausePlayback(message) {
    if (playbackTimer !== null) {
      window.clearInterval(playbackTimer);
      playbackTimer = null;
      setPlaybackState(false, message || "Playback paused.");
    }
  }

  function startPlayback() {
    if (selectedSnapshotIndex === snapshots.length - 1) {
      loadSnapshot(0, false);
    }
    setPlaybackState(true, "Playing the hypothetical snapshots.");
    playbackTimer = window.setInterval(() => {
      const nextIndex = selectedSnapshotIndex + 1;
      loadSnapshot(nextIndex, true);
      if (nextIndex === snapshots.length - 1) {
        pausePlayback("Last snapshot reached; playback stopped.");
      }
    }, 1400);
  }

  function updateOverlapWarning(scenario) {
    const precipitationLoads = [
      scenario.rainDepth,
      scenario.snowDepth,
      scenario.iceThickness
    ].filter(value => value > 0).length;
    const showWarning = precipitationLoads >= 2;
    overlapWarning.hidden = !showWarning;
    inputOverlapWarning.hidden = !showWarning;
  }

  function syncPairedControl(changedControl) {
    const targetId = changedControl.dataset.syncTarget;
    if (!targetId) {
      return;
    }
    const target = document.getElementById(targetId);
    if (changedControl.type === "range") {
      target.value = changedControl.value;
      return;
    }

    const value = Number(changedControl.value);
    const min = Number(changedControl.min);
    const max = Number(changedControl.max);
    const step = Number(changedControl.step);
    const stepCount = (value - min) / step;
    if (
      Number.isFinite(value) &&
      value >= min &&
      value <= max &&
      Math.abs(stepCount - Math.round(stepCount)) <= 1e-8
    ) {
      target.value = changedControl.value;
    }
  }

  function render(announce) {
    const { scenario, valid } = readScenario();
    const errorMessage = errorByField.size
      ? "Correct the marked inputs before a current assessment can be shown."
      : "";
    if (validationSummary.textContent !== errorMessage) {
      validationSummary.textContent = errorMessage;
    }

    if (!valid) {
      results.hidden = true;
      invalidMessage.hidden = false;
      statusAnnouncer.textContent = "";
      diagramVisual.hidden = true;
      diagramUnavailable.hidden = false;
      diagramLegend.replaceChildren();
      diagramDescription.textContent = "";
      overlapWarning.hidden = true;
      inputOverlapWarning.hidden = true;
      return;
    }

    invalidMessage.hidden = true;
    const output = window.PowerlineLoadCalculations.calculateScenario(scenario);
    if (!announce) {
      statusAnnouncer.textContent = "";
    }
    updateResults(output, announce);
    renderAssumptions(scenario, output);
    renderSummary(scenario);
    renderDiagram(scenario, output);
    updateOverlapWarning(scenario);
    results.hidden = false;
  }

  function handleScenarioEdit(event, announce) {
    syncPairedControl(event.target);
    if (event.target.hasAttribute("data-scenario-field") ||
      event.target.hasAttribute("data-sync-target")) {
      pausePlayback("Playback paused because the inputs changed.");
      isCustomScenario = true;
      updateTimelineDisplay();
    }
    render(announce);
  }

  form.addEventListener("input", event => handleScenarioEdit(event, false));
  form.addEventListener("change", event => handleScenarioEdit(event, true));

  scenarioTime.addEventListener("input", () => {
    pausePlayback("Playback paused by changing the selected snapshot.");
    loadSnapshot(Number(scenarioTime.value), false);
  });
  scenarioTime.addEventListener("change", () => {
    render(true);
  });

  timelineDurationInput.addEventListener("input", updateTimelineDuration);

  playbackButton.addEventListener("click", () => {
    if (playbackTimer === null) {
      startPlayback();
    } else {
      pausePlayback("Playback paused.");
    }
  });

  document.getElementById("reset-example").addEventListener("click", () => {
    pausePlayback("Playback stopped; baseline restored.");
    loadSnapshot(0, true);
  });

  loadSnapshot(0, false);
})();
