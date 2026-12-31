const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const sponsors = require('../integrations/sponsors');

const PORT = Number(process.env.PORT || 4242);

function request(method, path, payload) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: '127.0.0.1',
      port: PORT,
      path,
      method,
      headers: payload ? { 'Content-Type': 'application/json' } : {}
    }, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: body ? JSON.parse(body) : null });
        } catch (error) {
          reject(new Error(`${method} ${path} returned invalid JSON: ${error.message}`));
        }
      });
    });
    req.on('error', reject);
    if (payload) req.write(JSON.stringify(payload));
    req.end();
  });
}

async function main() {
  const sponsorChecks = [
    sponsors.crusoe.runTelemetry(),
    sponsors.duplocloud.getBlueprintStatus(),
    sponsors.plaud.transcribeVoiceBrief(),
    sponsors.neo4j.queryCausalImpact('SKU-STRAWBERRY'),
    sponsors.openrouter.routeRequest('example', 'web'),
    sponsors.similarweb.fetchSnackTrends(),
    sponsors.vultr.verifyStorefrontLinks(),
    sponsors.band.verifyQuorum({ id: 'fixture' }),
    sponsors.merge.syncInventoryState(),
    sponsors.nebius.auditContent('example'),
    sponsors.brave.getMarketContext(),
    sponsors.usertesting.fetchCustomerSentiment()
  ];
  assert.ok(sponsorChecks.every(item => item.mode === 'SIMULATION'));
  assert.ok(sponsorChecks.every(item => item.mode === 'SIMULATION'));
  assert.equal(sponsors.crusoe.runTelemetry().cleanPowerVerified, false);
  assert.equal(sponsors.neo4j.queryCausalImpact('SKU-STRAWBERRY').queryExecuted, false);
  assert.equal(sponsors.band.verifyQuorum({}).consensusReached, false);
  assert.equal(sponsors.merge.syncInventoryState().reservedStockLock, 'NOT_LOCKED');
  assert.equal(sponsors.vultr.verifyStorefrontLinks().httpStatus, null);

  const state = await request('GET', '/api/state');
  assert.equal(state.status, 200);
  assert.equal(state.body.mode, 'SIMULATION');
  assert.equal(state.body.externalProviderCallsMade, false);
  assert.equal(state.body.meta.operationalStatus, 'SIMULATION_ONLY');
  assert.ok(state.body.octoArms.every(arm => arm.status === 'SIMULATED'));
  assert.ok(state.body.sponsors.every(sponsor => sponsor.status === 'SIMULATED'));

  const crusoe = await request('GET', '/api/crusoe/status');
  assert.equal(crusoe.body.mode, 'SIMULATION');
  assert.equal(crusoe.body.connected, false);
  assert.equal(crusoe.body.providerApiCalled, false);
  assert.equal(crusoe.body.telemetry, null);

  const localCompute = await request('POST', '/api/crusoe/simulate', { type: 'CI_LOCAL_DEMO' });
  assert.equal(localCompute.body.mode, 'SIMULATION');
  assert.equal(localCompute.body.externalProviderCallMade, false);
  assert.equal(localCompute.body.job.executionMode, 'LOCAL_SIMULATION');
  assert.equal(localCompute.body.job.iterations, 1000);
  assert.equal(Object.hasOwn(localCompute.body.job, 'proofHash'), false);
  assert.equal(Object.hasOwn(localCompute.body.job, 'carbonMitigatedKg'), false);

  const plaud = await request('GET', '/api/plaud/status');
  assert.equal(plaud.body.device.mode, 'SIMULATION');
  assert.equal(plaud.body.device.hardwareConnected, false);
  assert.equal(plaud.body.device.providerApiCalled, false);

  const bandProof = await request('GET', '/api/run-band-proof');
  assert.equal(bandProof.body.mode, 'SIMULATION');
  assert.equal(bandProof.body.externalProviderCallsMade, false);
  assert.equal(bandProof.body.proofTrail.bandProtocol.quorumVerified, false);

  const graph = await request('GET', '/api/neo4j/graph');
  assert.equal(graph.body.mode, 'SIMULATION');
  assert.equal(graph.body.queryExecuted, false);
  assert.equal(graph.body.causalProof.queryExecuted, false);
  assert.deepEqual(graph.body.causalProof.affectedEntities, []);

  const voice = await request('POST', '/api/voice-brief', { text: 'fixture test only' });
  assert.equal(voice.body.mode, 'SIMULATION');
  assert.equal(voice.body.providerApiCalled, false);
  assert.equal(voice.body.source, 'PREWRITTEN_TRANSCRIPT_FIXTURE');
  assert.equal(voice.body.transcription.confidence, null);
  assert.equal(voice.body.handoff.neo4jSync, 'NOT_EXECUTED');
  assert.equal(voice.body.handoff.bandMentionReady, false);

  const band = await request('GET', '/api/band/room');
  assert.equal(band.body.mode, 'SIMULATION');
  assert.equal(band.body.externalProviderCallsMade, false);
  assert.equal(band.body.duploCloudProof.verified, false);
  assert.equal(band.body.crusoeProof.carbonMitigatedKg, null);

  const wholesale = await request('POST', '/api/wholesale/accept', { quoteId: 'CI-SIMULATION-ONLY' });
  assert.equal(wholesale.body.mode, 'SIMULATION');
  assert.equal(wholesale.body.status, 'SIMULATED_ACCEPTANCE');
  assert.equal(wholesale.body.inventoryLocked, false);
  assert.equal(wholesale.body.stripeInvoiceUrl, null);
  assert.equal(wholesale.body.shopifyDraftOrderId, null);

  await request('POST', '/api/rehearse/chaos', { crisis: 'STRAWBERRY_DEPLETED' });
  const approval = await request('POST', '/api/approve', { signature: 'CI-LOCAL-ONLY' });
  assert.equal(approval.body.state.mode, 'SIMULATION');
  assert.match(approval.body.message, /No storefront update or Postiz broadcast was executed/);
  assert.equal(approval.body.state.postizCampaign.status, 'SIMULATION_ONLY');
  assert.equal(
    approval.body.state.commitments.find(item => item.id === 'COM-03').status,
    'SIMULATED'
  );

  const root = path.resolve(__dirname, '..');
  const publicHtml = fs.readFileSync(path.join(root, 'public/index.html'), 'utf8');
  const docsHtml = fs.readFileSync(path.join(root, 'docs/index.html'), 'utf8');
  const publicApp = fs.readFileSync(path.join(root, 'public/app.js'), 'utf8');
  const docsApp = fs.readFileSync(path.join(root, 'docs/app.js'), 'utf8');

  for (const [label, html] of [['public', publicHtml], ['docs', docsHtml]]) {
    assert.match(html, /SIMULATION ONLY/);
    assert.doesNotMatch(html, /98\.4% Clean|2\.44 kg CO2e Mitigated|BLE 5\.3 Connected|Storefront updated, kitchen trays swapped/);
  }

  for (const [label, app] of [['public', publicApp], ['docs', docsApp]]) {
    assert.doesNotMatch(app, /Crusoe ESG Zero-Carbon Operational Certificate/);
    assert.doesNotMatch(app, /Verified clean compute execution on Crusoe/);
    assert.doesNotMatch(app, /Changes verified & scheduled across 5 Postiz channels/);
    assert.match(app, /Simulation only — no signature issued/);
  }

  console.log('Simulation boundary checks passed. No provider calls or external writes were made.');

}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
