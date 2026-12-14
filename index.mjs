#!/usr/bin/env node
/* TraderTurks Crypto Intelligence MCP Server (Zero-dependency JSON-RPC 2.0 over stdio).
   - Free tier (no API key): 15 req/hour preview data.
   - Premium tier (TRADERTURKS_API_KEY=tt_live_...): 300 req/min full market depth.
   Docs in 13 languages: https://traderturks.com/mcp/en */

import readline from "node:readline";

const API_BASE = (process.env.TRADERTURKS_API_BASE || "https://traderturks.com").replace(/\/+$/, "");
const API_KEY = (process.env.TRADERTURKS_API_KEY || "").trim();

const TOOLS = [
  {
    name: "get_crypto_scores",
    description: "Get live crypto pairs scored 0-100 by technical trend, RSI(14), RVOL volume radar, and perpetual funding rate. Free: top 10. Premium: up to 200.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max coins to return (Free: 10, Premium: 1-200)" },
      },
    },
  },
  {
    name: "get_hyperliquid_whales",
    description: "Get live Hyperliquid on-chain whale positions with exact leverage, entry price, and REAL exchange liquidation prices. Free: top 5. Premium: top 50 + wallet address & coin filter.",
    inputSchema: {
      type: "object",
      properties: {
        coin: { type: "string", description: "Optional coin filter like BTC, ETH, SOL (Premium tier)" },
      },
    },
  },
  {
    name: "get_exchange_arbitrage",
    description: "Get live cross-exchange spot crypto price spreads across 8 exchanges (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX). Free: top 5. Premium: top 50.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_funding_rates",
    description: "Get extreme 8h perpetual futures funding rates and RSI squeeze signals across crypto pairs. Free: top 10. Premium: top 100.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_liquidations",
    description: "Get live 24h Binance Futures forced long/short liquidation totals and top liquidated coins. Free: top 5. Premium: top 30.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_crypto_oi_history",
    description: "Get Binance Futures Open Interest history series for any USDT perpetual pair. Free: 30 candles. Premium: 200 candles.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Pair symbol like BTCUSDT or ETHUSDT (default BTCUSDT)" },
        interval: { type: "string", description: "Timeframe: 5m, 15m, 30m, 1h, 4h, 1d (default 1h)" },
      },
    },
  },
];

async function fetchMcp(query) {
  const headers = {
    accept: "application/json",
    "user-agent": "traderturks-mcp/1.1.0",
    ...(API_KEY ? { authorization: `Bearer ${API_KEY}` } : {}),
  };
  const res = await fetch(`${API_BASE}/api/mcp?${query}`, {
    headers,
    signal: AbortSignal.timeout(10000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.hata || `HTTP ${res.status}`);
  }
  return body;
}

async function callTool(name, args = {}) {
  if (name === "get_crypto_scores") {
    const lim = Math.min(200, Math.max(1, Number(args.limit) || 20));
    return fetchMcp(`arac=scores&limit=${lim}`);
  }
  if (name === "get_hyperliquid_whales") {
    const coin = args.coin ? `&coin=${encodeURIComponent(String(args.coin).toUpperCase())}` : "";
    return fetchMcp(`arac=whales${coin}`);
  }
  if (name === "get_exchange_arbitrage") return fetchMcp("arac=arbitrage");
  if (name === "get_funding_rates") return fetchMcp("arac=funding");
  if (name === "get_liquidations") return fetchMcp("arac=liquidations");
  if (name === "get_crypto_oi_history") {
    const sym = String(args.symbol || "BTCUSDT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const iv = String(args.interval || "1h");
    return fetchMcp(`arac=oi&sembol=${encodeURIComponent(sym)}&periyot=${encodeURIComponent(iv)}`);
  }
  throw new Error(`Unknown tool: ${name}`);
}

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let req;
  try {
    req = JSON.parse(line);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (method === "notifications/initialized") return;

  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "traderturks-mcp", version: "1.1.0" },
        },
      });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const out = await callTool(params?.name, params?.arguments);
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] },
      });
    } else if (id !== undefined) {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    if (id !== undefined) {
      send({
        jsonrpc: "2.0",
        id,
        result: { isError: true, content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }] },
      });
    }
  }
});
