/**
 * Sponsor integration fixtures for the DreamNet merchant-operations rehearsal.
 *
 * SIMULATION ONLY: no sponsor account, API, device, cloud cluster, commerce
 * system, analytics source, or human research panel is connected. Methods
 * preserve the demo interface but return unavailable/fixture values rather
 * than fabricating provider receipts or live measurements.
 */

const SIMULATION_NOTICE = "Simulation only — no provider API or external service was called.";

const sponsors = {
  crusoe: {
    name: "Crusoe Cloud",
    tier: "Foundation",
    role: "Compute provider adapter (not connected)",
    status: "SIMULATED",
    endpoint: null,
    instanceType: null,
    carbonIndex: "NOT MEASURED",
    runTelemetry: () => ({
      mode: "SIMULATION",
      providerConnected: false,
      providerApiCalled: false,
      jobId: null,
      computeLatencyMs: null,
      gpuUtilization: null,
      cleanPowerVerified: false,
      timestamp: null,
      notice: SIMULATION_NOTICE
    })
  },

  duplocloud: {
    name: "DuploCloud DevKit",
    tier: "Core",
    role: "Infrastructure automation adapter (not connected)",
    status: "SIMULATED",
    repo: "https://github.com/duplocloud/devkit",
    serviceBlueprint: null,
    complianceChecks: [],
    getBlueprintStatus: () => ({
      mode: "SIMULATION",
      providerConnected: false,
      blueprintId: null,
      containerHealth: "NOT_CHECKED",
      autoScaling: "NOT_CHECKED",
      ingressUrl: null,
      notice: SIMULATION_NOTICE
    })
  },

  plaud: {
    name: "Plaud AI",
    tier: "Core",
    role: "Voice brief adapter (no device or SDK connected)",
    status: "SIMULATED",
    sdk: null,
    docs: "https://docs.plaud.ai",
    transcribeVoiceBrief: () => ({
      mode: "SIMULATION",
      providerApiCalled: false,
      durationSeconds: null,
      acousticConfidence: null,
      speaker: null,
      transcript: null,
      extractedEntities: null,
      notice: SIMULATION_NOTICE
    })
  },

  neo4j: {
    name: "Neo4j Graph Database",
    tier: "Core",
    role: "Graph query adapter (no database connected)",
    status: "SIMULATED",
    repo: "https://github.com/neo4j/neo4j",
    nodesCount: 0,
    relationshipsCount: 0,
    queryCausalImpact: (disruptedSkuId) => ({
      mode: "SIMULATION",
      queryExecuted: false,
      input: disruptedSkuId ?? null,
      exampleQuery: "MATCH (s:SKU)-[r:SUPPLIES*1..3]->(affected) RETURN affected",
      affectedEntities: [],
      financialDiff: null,
      notice: SIMULATION_NOTICE
    })
  },

  openrouter: {
    name: "OpenRouter Unified API",
    tier: "Core",
    role: "Model-routing adapter (not connected)",
    status: "SIMULATED",
    modelsReferenced: [
      "anthropic/claude-3.5-sonnet",
      "google/gemini-1.5-pro",
      "meta-llama/llama-3.1-70b-instruct"
    ],
    routeRequest: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      selectedModel: null,
      tokensUsed: null,
      costUsd: null,
      latencyMs: null,
      timestamp: null,
      notice: SIMULATION_NOTICE
    })
  },

  similarweb: {
    name: "Similarweb Digital Intelligence",
    tier: "Core",
    role: "Market intelligence adapter (not connected)",
    status: "SIMULATED",
    mcpSetup: "https://docs.similarweb.com/api-v5/similarweb-mcp/mcp-setup",
    fetchSnackTrends: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      region: null,
      topSearchBreakouts: [],
      recommendation: null,
      notice: SIMULATION_NOTICE
    })
  },

  vultr: {
    name: "Vultr Automated Edge Infrastructure",
    tier: "Core",
    role: "Edge and storefront verification adapter (not connected)",
    status: "SIMULATED",
    docs: "https://www.vultr.com",
    verifyStorefrontLinks: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      edgeLocationsChecked: [],
      url: null,
      httpStatus: null,
      averageLatencyMs: null,
      sslCertificateValid: null,
      allEdgesPassing: false,
      notice: SIMULATION_NOTICE
    })
  },

  band: {
    name: "Band Interaction Layer",
    tier: "Core",
    role: "Agent quorum adapter (not connected)",
    status: "SIMULATED",
    guide: "https://www.band.ai/hacker-guide",
    verifyQuorum: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      quorumRequired: 2,
      votes: [],
      consensusReached: false,
      quorumDigest: null,
      notice: SIMULATION_NOTICE
    })
  },

  merge: {
    name: "Merge Unified API",
    tier: "Spark",
    role: "Commerce sync adapter (not connected)",
    status: "SIMULATED",
    docs: "https://www.merge.dev",
    syncInventoryState: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      shopifyStore: null,
      squareTerminalId: null,
      lastSync: null,
      reservedStockLock: "NOT_LOCKED",
      bidirectionalConflict: "NOT_CHECKED",
      notice: SIMULATION_NOTICE
    })
  },

  nebius: {
    name: "Nebius AI Studio",
    tier: "Spark",
    role: "Model evaluation adapter (not connected)",
    status: "SIMULATED",
    gpuType: null,
    auditContent: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      model: null,
      hallucinationProbability: null,
      brandVoiceAlignment: null,
      compliancePass: null,
      warnings: [SIMULATION_NOTICE]
    })
  },

  brave: {
    name: "Brave Search API",
    tier: "Spark",
    role: "Market and event research adapter (not connected)",
    status: "SIMULATED",
    docs: "https://api-dashboard.search.brave.com/documentation/services/llm-context",
    getMarketContext: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      query: null,
      weather: null,
      estimatedAttendance: null,
      highTrafficHours: null,
      notice: SIMULATION_NOTICE
    })
  },

  usertesting: {
    name: "UserTesting MCP",
    tier: "Spark",
    role: "Human feedback adapter (no panel connected)",
    status: "SIMULATED",
    fetchCustomerSentiment: () => ({
      mode: "SIMULATION",
      providerCallMade: false,
      sampleSize: 0,
      persona: null,
      preferenceRatio: null,
      topFeedbackQuote: null,
      notice: SIMULATION_NOTICE
    })
  }
};

module.exports = sponsors;
