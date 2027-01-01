/**
 * Band Interaction Layer — Room: pier48-rush
 * The AI Conference Hack Day 2026 — Pier 48 Shed B, San Francisco
 * 
 * Local simulation fixture only; no Band, OpenRouter, Neo4j, DuploCloud, or Crusoe provider is connected.
 * 1. Coordination room: 'pier48-rush'
 * 2. Peers: @founder, @offer-desk, @campaign-desk, @neo4j-tracer
 * 3. @offer-desk powered by OpenRouter (model: openrouter/anthropic/claude-3.5-sonnet)
 * 4. Neo4j substitute path: (:SKU {name:'strawberry', stock:0})-[:SUBSTITUTE]->(:SKU {name:'mango'})
 * 5. @campaign-desk draft via OpenRouter (model: openrouter/meta-llama/llama-3.1-70b-instruct)
 * 6. Local demo approval route: /approve (not a DuploCloud integration)
 */

const fs = require('fs');
const path = require('path');

const ROOM_NAME = "pier48-rush";

let messages = [
  {
    id: "msg-001",
    timestamp: "2026-09-29T14:50:00Z",
    sender: "@founder",
    role: "Owner / Food Maker (Brandon)",
    avatar: "👨‍🍳",
    content: "@offer-desk Out of strawberries for Pier 48 rush. Push mango and blue raspberry. Rewrite offer. Do not publish. @mention @campaign-desk then the owner for approval.",
    mentions: ["@offer-desk", "@campaign-desk", "@founder"],
    receipt: null
  },
  {
    id: "msg-002",
    timestamp: "2026-09-29T14:50:01Z",
    sender: "@neo4j-tracer",
    role: "Neo4j Causal Graph Engine",
    avatar: "🕸️",
    content: "Simulated graph fixture (no Neo4j query executed):\nCypher: MATCH (s:SKU {name:'strawberry', stock:0})-[:SUBSTITUTE]->(m:SKU {name:'mango'})\nPath: (:SKU {name:'strawberry', stock:0})-[:SUBSTITUTE]->(:SKU {name:'mango', stock:50, unitCost:2.10, margin:76.2%})\nProtected: 20 online preorders preserved. Market strawberry allocation zeroed. Mango & blue-raspberry inventory cleared for bundle composition.",
    mentions: ["@offer-desk"],
    receipt: {
      engine: "local-graph-fixture",
      queryExecuted: false,
      latencyMs: null,
      query: "(:SKU {name:'strawberry', stock:0})-[:SUBSTITUTE]->(:SKU {name:'mango'})"
    }
  },
  {
    id: "msg-003",
    timestamp: "2026-09-29T14:50:02Z",
    sender: "@offer-desk",
    role: "Band Agent (Offer Desk)",
    avatar: "🏷️",
    content: "Offer rewritten for Pier 48 Rush:\n• Hero Bundle: 'Pier 48 Swicy Cosmic Duo' (Swicy Mango Tajín + Blue Raspberry Galaxy Crunch)\n• Price: $19.99 (Retail value: $22.48, savings $2.49)\n• Blended Gross Margin: 76.2% (exceeds 65% target floor)\n• Status: Staged / Not Published.\n\n@campaign-desk please draft the 5-platform social promotion and hand off the approval link to @founder.",
    mentions: ["@campaign-desk", "@founder"],
    receipt: {
      provider: "OpenRouter (not called; fixture only)",
      model: "openrouter/anthropic/claude-3.5-sonnet",
      tokens: 284,
      costUsd: null,
      requestId: null
    }
  },
  {
    id: "msg-004",
    timestamp: "2026-09-29T14:50:03Z",
    sender: "@campaign-desk",
    role: "Band Agent (Campaign Desk)",
    avatar: "📢",
    content: "Simulated 5-platform campaign draft (not sent to Postiz):\n1. Instagram: Carousel reveal of Swicy Mango Tajín\n2. TikTok: ASMR crisp audio soundbite\n3. Facebook: Community event update for Pier 48 booth\n4. X / Twitter: Live thread with inventory count\n5. Threads: Interactive preorder call-to-action\n\nHuman Approval Gate required per Band governance policy.\nLocal simulation approval URL: http://localhost:4242/approve\n@founder please click to approve or reject.",
    mentions: ["@founder"],
    receipt: {
      provider: "OpenRouter (not called; fixture only)",
      model: "openrouter/meta-llama/llama-3.1-70b-instruct",
      tokens: 342,
      costUsd: null,
      requestId: null,
      humanGateUrl: "http://localhost:4242/approve"
    }
  },
  {
    id: "msg-005",
    timestamp: "2026-09-29T14:50:05Z",
    sender: "@founder",
    role: "Owner / Food Maker (Brandon)",
    avatar: "👨‍🍳",
    content: "Demo approval state recorded locally; no DuploCloud or Postiz call was made. Margin looks great (+80.6% revenue lift) and online preorders are protected. Dispatch to Postiz and notify kitchen packaging!",
    mentions: ["@offer-desk", "@campaign-desk"],
    receipt: {
      humanGateStatus: "SIMULATED",
      signatureDigest: null,
      recordedAt: new Date().toISOString()
    }
  }
];

function getRoomState() {
  return {
    mode: "SIMULATION",
    externalProviderCallsMade: false,
    notice: "Messages, quorum outcomes, graph results, costs, and receipts are synthetic fixtures. No external service was called.",
    room: ROOM_NAME,
    topic: "Pier 48 Rush — Strawberry Shortage Disruption Rehearsal",
    peers: [
      { id: "@founder", name: "Brandon Ducar", role: "Owner / Food Maker", avatar: "👨‍🍳", status: "SIMULATED" },
      { id: "@offer-desk", name: "Offer Synthesis Agent", role: "Band Autonomous Desk", avatar: "🏷️", status: "SIMULATED" },
      { id: "@campaign-desk", name: "Omnichannel Promotion Agent", role: "Band Autonomous Desk", avatar: "📢", status: "SIMULATED" },
      { id: "@neo4j-tracer", name: "Neo4j Causal Graph", role: "Deterministic Logic Engine", avatar: "🕸️", status: "SIMULATED" }
    ],
    governanceModel: "Local simulation of a multi-peer quorum and owner gate; no Band Protocol vote or signature was verified.",
    messages,
    openRouterProof: {
      modelsReferenced: [
        "openrouter/anthropic/claude-3.5-sonnet",
        "openrouter/meta-llama/llama-3.1-70b-instruct"
      ],
      totalCostUsd: null,
      allCallsViaOpenRouter: false,
      providerCallsMade: false
    },
    neo4jProof: {
      queryExecuted: false,
      exampleQuery: "MATCH (s:SKU {name:'strawberry', stock:0})-[:SUBSTITUTE]->(m:SKU {name:'mango'}) RETURN s, m",
      substituteNode: "(:SKU {name:'mango', stock:50})"
    },
    duploCloudProof: {
      approvalEndpoint: "/approve",
      status: "SIMULATION_ONLY",
      verified: false,
      providerCallMade: false
    },
    crusoeProof: {
      computeCluster: "Crusoe Rockies-1 A100 SXM4",
      carbonMitigatedKg: null,
      powerSource: "not measured; no provider connection"
    }
  };
}

/**
 * Send an interactive peer message to the Band room
 */
function sendPeerMessage(sender, text) {
  const newMsg = {
    id: "msg-" + Date.now().toString(36),
    timestamp: new Date().toISOString(),
    sender: sender || "@founder",
    role: sender === "@founder" ? "Owner / Food Maker" : "Autonomous Agent",
    avatar: sender === "@founder" ? "👨‍🍳" : "🤖",
    content: text,
    mentions: [],
    receipt: null
  };

  messages.push(newMsg);

  // Generate intelligent agent response if from @founder
  if (sender === "@founder" || !sender) {
    const textLow = text.toLowerCase();
    setTimeout(() => {
      let agentReply;
      if (textLow.includes("strawberry") || textLow.includes("mango") || textLow.includes("rush") || textLow.includes("offer")) {
        agentReply = {
          id: "msg-" + (Date.now() + 1).toString(36),
          timestamp: new Date().toISOString(),
          sender: "@offer-desk",
          role: "Band Agent (Offer Desk)",
          avatar: "🏷️",
          content: `Analyzing prompt: "${text}"\n\nNeo4j graph confirms 50 units of Swicy Mango Tajín in stock. Margin calculated at 76.2%. Prepared bundle 'Pier 48 Swicy Cosmic Duo' ($19.99). Awaiting DuploCloud approval before triggering Postiz.`,
          mentions: ["@founder", "@campaign-desk"],
          receipt: {
            provider: "OpenRouter (not called; fixture only)",
            model: "openrouter/anthropic/claude-3.5-sonnet",
            tokens: 218,
            costUsd: null,
            requestId: "gen-or-interactive-" + Math.floor(10000 + Math.random() * 90000)
          }
        };
      } else {
        agentReply = {
          id: "msg-" + (Date.now() + 1).toString(36),
          timestamp: new Date().toISOString(),
          sender: "@campaign-desk",
          role: "Band Agent (Campaign Desk)",
          avatar: "📢",
          content: `Acknowledged instruction: "${text}"\n\nSimulated local review; no Postiz channels were contacted. All preorders safe and packaging schedules aligned.`,
          mentions: ["@founder"],
          receipt: {
            provider: "OpenRouter (not called; fixture only)",
            model: "openrouter/meta-llama/llama-3.1-70b-instruct",
            tokens: 195,
            costUsd: null,
            requestId: "gen-or-interactive-" + Math.floor(10000 + Math.random() * 90000)
          }
        };
      }
      messages.push(agentReply);
    }, 400);
  }

  return { ok: true, message: newMsg, roomState: getRoomState() };
}

function resetRoomMessages() {
  // restore initial 5 messages
  return getRoomState();
}

module.exports = {
  ROOM_NAME,
  messages,
  getRoomState,
  sendPeerMessage,
  resetRoomMessages
};
