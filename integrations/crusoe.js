const { randomUUID } = require('node:crypto');

const CRUSOE_CONFIG = {
  provider: "Crusoe Cloud",
  mode: "SIMULATION",
  connected: false,
  providerApiCalled: false,
  notice: "No Crusoe account, cluster, GPU workload, or energy telemetry is connected."
};

function getCrusoeTelemetry() {
  return {
    provider: "Crusoe Cloud",
    mode: "SIMULATION",
    connected: false,
    providerApiCalled: false,
    telemetrySource: "unavailable — no provider connection",
    telemetry: null,
    activeJobs: [],
    notice: "No provider telemetry, GPU execution, clean-energy measurement, or carbon reduction has been verified."
  };
}

/**
 * Run a deterministic local CPU demonstration.
 * This function does not contact Crusoe or any external provider.
 */
function runCleanComputeSimulation(simulationType = "DISRUPTION_REHEARSAL") {
  const start = process.hrtime.bigint();
  const iterations = 1000;
  let aggregate = 0;

  for (let i = 0; i < iterations; i += 1) {
    const sample = ((i * 48271 + 1) % 2147483647) / 2147483647;
    aggregate += Math.sqrt(sample * (i + 1));
  }

  const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
  const job = {
    simulationId: randomUUID(),
    type: simulationType,
    executionMode: "LOCAL_SIMULATION",
    externalProviderCallMade: false,
    status: "SIMULATED",
    iterations,
    durationMs: Number(durationMs.toFixed(3))
  };

  return {
    ok: true,
    mode: "SIMULATION",
    externalProviderCallMade: false,
    notice: "This result was computed locally. No Crusoe API, GPU cluster, energy telemetry, or carbon accounting was used.",
    job,
    summary: {
      permutationsSimulated: iterations,
      localRuntimeMs: job.durationMs,
      deterministicAggregate: Number(aggregate.toFixed(6))
    },
    telemetry: getCrusoeTelemetry()
  };
}

module.exports = {
  CRUSOE_CONFIG,
  getCrusoeTelemetry,
  runCleanComputeSimulation
};
