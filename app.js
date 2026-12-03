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
  const errorByField = new Map();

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
      additionalVertical: "lbf"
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

  function updateResults(output) {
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
    statusAnnouncer.textContent =
      `Combined utilization: ${formatUtilization(output.utilization)}. Assessment status: ${output.status}.`;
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

  function render() {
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
      overlapWarning.hidden = true;
      inputOverlapWarning.hidden = true;
      return;
    }

    invalidMessage.hidden = true;
    const output = window.PowerlineLoadCalculations.calculateScenario(scenario);
    updateResults(output);
    renderSummary(scenario);
    updateOverlapWarning(scenario);
    results.hidden = false;
  }

  form.addEventListener("input", event => {
    syncPairedControl(event.target);
    render();
  });
  form.addEventListener("change", render);

  document.getElementById("reset-example").addEventListener("click", () => {
    form.reset();
    render();
  });

  render();
})();
