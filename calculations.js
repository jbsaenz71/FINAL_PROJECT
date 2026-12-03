(function (root) {
  "use strict";

  const materialFactors = Object.freeze({
    wood: Object.freeze({ bending: 1.0, vertical: 1.0 }),
    steel: Object.freeze({ bending: 1.6, vertical: 1.5 }),
    "reinforced concrete": Object.freeze({ bending: 1.3, vertical: 1.8 })
  });

  const foundationFactors = Object.freeze({
    "direct-buried": 0.8,
    "shallow footing": 0.6,
    "reinforced footing": 1.0
  });
  const referenceMomentCapacity = 10000;
  const referenceVerticalCapacity = 4000;

  function statusFor(utilization) {
    if (!Number.isFinite(utilization) || utilization < 0) {
      throw new RangeError("Utilization must be a finite, nonnegative number.");
    }

    if (utilization < 0.8) {
      return "within illustrative range";
    }
    if (utilization <= 1.0) {
      return "near illustrative limit";
    }
    return "exceeds illustrative range";
  }

  function calculateScenario(input) {
    const material = materialFactors[input.material];
    const foundation = foundationFactors[input.foundation];
    if (!material || foundation === undefined) {
      throw new RangeError("Choose a supported pole material and foundation.");
    }

    const windForce = 0.00256 * input.windSpeed ** 2 * input.dragCoefficient * input.projectedArea;
    const rainWeight = 62.4 * (input.rainDepth / 12) * input.rainArea;
    const snowWeight = input.snowDensity * (input.snowDepth / 12) * input.snowArea;
    const iceWeight = input.iceDensity * (input.iceThickness / 12) * input.iceArea;
    const verticalDemand = input.additionalVertical + rainWeight + snowWeight + iceWeight;
    const seismicForce = input.seismicCoefficient * verticalDemand;
    const bendingDemand = (windForce + input.additionalLateral + seismicForce) * input.exposedHeight / 2;
    const heatFactor = Math.max(0.5, 1 - 0.002 * Math.max(0, input.airTemperature - 70));
    const momentCapacity = referenceMomentCapacity * material.bending * foundation * heatFactor;
    const verticalCapacity = referenceVerticalCapacity * material.vertical * heatFactor;
    const utilization = Math.sqrt(
      (bendingDemand / momentCapacity) ** 2 +
      (verticalDemand / verticalCapacity) ** 2
    );

    return Object.freeze({
      windForce,
      rainWeight,
      snowWeight,
      iceWeight,
      verticalDemand,
      seismicForce,
      bendingDemand,
      heatFactor,
      materialBendingFactor: material.bending,
      materialVerticalFactor: material.vertical,
      foundationBendingFactor: foundation,
      referenceMomentCapacity,
      referenceVerticalCapacity,
      momentCapacity,
      verticalCapacity,
      utilization,
      status: statusFor(utilization)
    });
  }

  root.PowerlineLoadCalculations = Object.freeze({
    calculateScenario,
    statusFor
  });
})(globalThis);
