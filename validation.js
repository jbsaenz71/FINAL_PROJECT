(function () {
  "use strict";

  const cases = [
    {
      name: "Baseline weather example",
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
      },
      expected: {
        windForce: 24.576,
        rainWeight: 26,
        snowWeight: 0,
        iceWeight: 0,
        verticalDemand: 526,
        seismicForce: 0,
        bendingDemand: 2491.52,
        heatFactor: 1,
        materialBendingFactor: 1,
        materialVerticalFactor: 1,
        foundationBendingFactor: 0.8,
        referenceMomentCapacity: 10000,
        referenceVerticalCapacity: 4000,
        momentCapacity: 8000,
        verticalCapacity: 4000,
        utilization: 0.338
      },
      status: "within illustrative range"
    },
    {
      name: "Snow, ice, and earthquake example",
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
      },
      expected: {
        windForce: 0,
        rainWeight: 0,
        snowWeight: 200,
        iceWeight: 47.833333,
        verticalDemand: 747.833333,
        seismicForce: 186.958333,
        bendingDemand: 5739.166667,
        heatFactor: 1,
        materialBendingFactor: 1,
        materialVerticalFactor: 1,
        foundationBendingFactor: 0.8,
        referenceMomentCapacity: 10000,
        referenceVerticalCapacity: 4000,
        momentCapacity: 8000,
        verticalCapacity: 4000,
        utilization: 0.741
      },
      status: "within illustrative range"
    },
    {
      name: "Combined-load example",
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
      },
      expected: {
        windForce: 69.12,
        rainWeight: 104,
        snowWeight: 300,
        iceWeight: 47.833333,
        verticalDemand: 1451.833333,
        seismicForce: 725.916667,
        bendingDemand: 24875.916667,
        heatFactor: 0.96,
        materialBendingFactor: 1,
        materialVerticalFactor: 1,
        foundationBendingFactor: 0.8,
        referenceMomentCapacity: 10000,
        referenceVerticalCapacity: 4000,
        momentCapacity: 7680,
        verticalCapacity: 3840,
        utilization: 3.261
      },
      status: "exceeds illustrative range"
    }
  ];

  const metrics = [
    ["windForce", "Wind force", "lbf"],
    ["rainWeight", "Rain weight", "lbf"],
    ["snowWeight", "Snow weight", "lbf"],
    ["iceWeight", "Ice weight", "lbf"],
    ["verticalDemand", "Vertical demand", "lbf"],
    ["seismicForce", "Seismic load", "lbf"],
    ["bendingDemand", "Bending demand", "lbf·ft"],
    ["heatFactor", "Heat factor", "unitless"],
    ["materialBendingFactor", "Selected material bending factor", "unitless"],
    ["materialVerticalFactor", "Selected material vertical factor", "unitless"],
    ["foundationBendingFactor", "Selected foundation bending factor", "unitless"],
    ["referenceMomentCapacity", "Reference bending capacity", "lbf·ft"],
    ["referenceVerticalCapacity", "Reference vertical capacity", "lbf"],
    ["momentCapacity", "Bending capacity", "lbf·ft"],
    ["verticalCapacity", "Vertical capacity", "lbf"],
    ["utilization", "Combined utilization", "unitless"]
  ];

  const body = document.getElementById("validation-results");
  let passed = 0;
  let failed = 0;

  function addRow(scenario, quantity, expected, actual, isPassing) {
    const row = document.createElement("tr");
    for (const value of [scenario, quantity, expected, actual]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }
    const result = document.createElement("td");
    result.textContent = isPassing ? "PASS" : "FAIL";
    result.className = isPassing ? "pass" : "fail";
    row.append(result);
    body.append(row);
    if (isPassing) {
      passed += 1;
    } else {
      failed += 1;
    }
  }

  for (const testCase of cases) {
    const actual = window.PowerlineLoadCalculations.calculateScenario(testCase.input);
    for (const [key, label, unit] of metrics) {
      const expected = testCase.expected[key];
      const tolerance = key === "utilization" ? 0.0005 : 0.001;
      const isPassing = Math.abs(actual[key] - expected) <= tolerance;
      addRow(
        testCase.name,
        label,
        `${expected.toFixed(6)} ${unit}`,
        `${actual[key].toFixed(6)} ${unit}`,
        isPassing
      );
    }
    const statusMatches = actual.status === testCase.status;
    addRow(testCase.name, "Status", testCase.status, actual.status, statusMatches);
  }

  const thresholdChecks = [
    ["Below lower threshold", 0.799999, "within illustrative range"],
    ["At lower threshold", 0.8, "near illustrative limit"],
    ["At upper threshold", 1.0, "near illustrative limit"],
    ["Above upper threshold", 1.000001, "exceeds illustrative range"]
  ];
  for (const [label, value, expected] of thresholdChecks) {
    const actual = window.PowerlineLoadCalculations.statusFor(value);
    addRow(
      `${label} (${value.toFixed(6)} unitless)`,
      "Status",
      expected,
      actual,
      actual === expected
    );
  }

  const zeroCase = {
    windSpeed: 0,
    projectedArea: 0,
    dragCoefficient: 1.2,
    exposedHeight: 40,
    airTemperature: 70,
    rainDepth: 0,
    rainArea: 0,
    snowDepth: 0,
    snowDensity: 20,
    snowArea: 0,
    iceThickness: 0,
    iceDensity: 57.4,
    iceArea: 0,
    seismicCoefficient: 0,
    additionalLateral: 0,
    additionalVertical: 0,
    material: "wood",
    foundation: "direct-buried",
    foundationWidth: 4,
    foundationDepth: 4
  };
  const zeroResult = window.PowerlineLoadCalculations.calculateScenario(zeroCase);
  const zeroMetrics = [
    ["Wind force", zeroResult.windForce, "lbf"],
    ["Rain weight", zeroResult.rainWeight, "lbf"],
    ["Snow weight", zeroResult.snowWeight, "lbf"],
    ["Ice weight", zeroResult.iceWeight, "lbf"],
    ["Vertical demand", zeroResult.verticalDemand, "lbf"],
    ["Seismic load", zeroResult.seismicForce, "lbf"],
    ["Bending demand", zeroResult.bendingDemand, "lbf·ft"],
    ["Combined utilization", zeroResult.utilization, "unitless"]
  ];
  for (const [label, value, unit] of zeroMetrics) {
    addRow(
      "Zero-load edge case",
      label,
      `0.000000 ${unit}`,
      `${value.toFixed(6)} ${unit}`,
      value === 0
    );
  }

  const isolatedZeroCases = [
    ["Zero wind speed", { ...zeroCase, windSpeed: 0, projectedArea: 20 }, "Wind force", "windForce", "lbf"],
    ["Zero projected area", { ...zeroCase, windSpeed: 20, projectedArea: 0 }, "Wind force", "windForce", "lbf"],
    ["Zero rain catch area", { ...zeroCase, rainDepth: 1, rainArea: 0 }, "Rain weight", "rainWeight", "lbf"],
    ["Zero rain accumulation", { ...zeroCase, rainDepth: 0, rainArea: 10 }, "Rain weight", "rainWeight", "lbf"],
    ["Zero snow catch area", { ...zeroCase, snowDepth: 12, snowArea: 0 }, "Snow weight", "snowWeight", "lbf"],
    ["Zero snow accumulation", { ...zeroCase, snowDepth: 0, snowArea: 10 }, "Snow weight", "snowWeight", "lbf"],
    ["Zero ice catch area", { ...zeroCase, iceThickness: 1, iceArea: 0 }, "Ice weight", "iceWeight", "lbf"],
    ["Zero ice thickness", { ...zeroCase, iceThickness: 0, iceArea: 10 }, "Ice weight", "iceWeight", "lbf"]
  ];
  for (const [name, input, label, key, unit] of isolatedZeroCases) {
    const actual = window.PowerlineLoadCalculations.calculateScenario(input)[key];
    addRow(
      name,
      label,
      `0.000000 ${unit}`,
      `${actual.toFixed(6)} ${unit}`,
      Number.isFinite(actual) && actual === 0
    );
  }

  const capacityCases = [
    ["Steel with shallow footing", { ...zeroCase, material: "steel", foundation: "shallow footing" }, 9600, 6000],
    ["Reinforced concrete with reinforced footing", { ...zeroCase, material: "reinforced concrete", foundation: "reinforced footing" }, 13000, 7200]
  ];
  for (const [name, input, expectedMoment, expectedVertical] of capacityCases) {
    const actual = window.PowerlineLoadCalculations.calculateScenario(input);
    addRow(
      name,
      "Bending capacity",
      `${expectedMoment.toFixed(6)} lbf·ft`,
      `${actual.momentCapacity.toFixed(6)} lbf·ft`,
      actual.momentCapacity === expectedMoment
    );
    addRow(
      name,
      "Vertical capacity",
      `${expectedVertical.toFixed(6)} lbf`,
      `${actual.verticalCapacity.toFixed(6)} lbf`,
      actual.verticalCapacity === expectedVertical
    );
  }

  const baselineWithDimensions = window.PowerlineLoadCalculations.calculateScenario(cases[0].input);
  const customDimensions = window.PowerlineLoadCalculations.calculateScenario({
    ...cases[0].input,
    foundationWidth: 12,
    foundationDepth: 20
  });
  for (const [key, label, unit] of metrics) {
    addRow(
      "Foundation dimensions are schematic only",
      label,
      `${baselineWithDimensions[key].toFixed(6)} ${unit}`,
      `${customDimensions[key].toFixed(6)} ${unit}`,
      customDimensions[key] === baselineWithDimensions[key]
    );
  }
  addRow(
    "Foundation dimensions are schematic only",
    "Status",
    baselineWithDimensions.status,
    customDimensions.status,
    customDimensions.status === baselineWithDimensions.status
  );

  document.getElementById("validation-summary").textContent =
    failed === 0
      ? `Passed ${passed} calculation and status checks.`
      : `${failed} check(s) failed; ${passed} passed.`;
})();
