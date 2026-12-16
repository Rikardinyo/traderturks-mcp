#!/usr/bin/env node
/* TraderTurks Crypto Intelligence MCP Server v1.3.0 (Zero-dependency JSON-RPC 2.0 over stdio — 11 Live Tools).
   - Free tier (no API key): 15 req/hour preview data.
   - Premium tier (TRADERTURKS_API_KEY=tt_live_...): 300 req/min full market depth.
   Docs in 13 languages: https://traderturks.com/mcp/en */

import readline from "node:readline";

const API_BASE = (process.env.TRADERTURKS_API_BASE || "https://traderturks.com").replace(/\/+$/, "");
const API_KEY = (process.env.TRADERTURKS_API_KEY || "").trim();

const READONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
};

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
    annotations: { title: "Crypto Technical Scores", ...READONLY_ANNOTATIONS },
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
    annotations: { title: "Hyperliquid On-Chain Whales", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_exchange_arbitrage",
    description: "Get live cross-exchange spot crypto price spreads across 8 exchanges (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX). Free: top 5. Premium: top 50.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "8-Exchange Crypto Arbitrage", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_funding_rates",
    description: "Get extreme 8h perpetual futures funding rates and RSI squeeze signals across crypto pairs. Free: top 10. Premium: top 100.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Perpetual Funding Rates", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_liquidations_24h",
    description: "Get live 24h Binance Futures forced long/short liquidation totals and top liquidated coins. Free: top 5. Premium: top 30.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "24h Forced Liquidations", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_futures_oi_history",
    description: "Get Binance Futures Open Interest history series for any USDT perpetual pair. Free: 30 candles. Premium: 200 candles.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Pair symbol like BTCUSDT or ETHUSDT (default BTCUSDT)" },
        interval: { type: "string", description: "Timeframe: 5m, 15m, 30m, 1h, 4h, 1d (default 1h)" },
      },
    },
    annotations: { title: "Futures Open Interest History", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_btc_cycle_signals",
    description: "Get 12 live Bitcoin Bull Market Peak Indicators (Pi Cycle Top, Mayer Multiple, 200W MA, 2Y MA×5, AHR999, Power-Law Rainbow Band, Weekly RSI) + BTC/ETH monthly returns.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Bitcoin Cycle & 12 Bull Peak Signals", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_coinbase_premium",
    description: "Get live US institutional Coinbase vs Binance BTC & ETH Premium Index (USD & %), futures basis carry APR, and global stablecoin liquidity & DeFi chain TVL.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Coinbase Premium & Stablecoin Liquidity", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_altcoin_season",
    description: "Get live Altcoin Season Index (0-100), 500+ pair market breadth, and 8-sector crypto narrative rotation performance.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Altcoin Season Index & Sector Rotation", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_funding_arbitrage",
    description: "Get live delta-neutral cross-exchange perpetual funding rate arbitrage spreads (APR %) and Spot+Perp Cash & Carry APR across Binance, Bybit, Bitget & Gate.io.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Delta-Neutral Funding Rate Arbitrage", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_unusual_oi_radar",
    description: "Get live Unusual Open Interest (OI) explosion alerts, negative-funding short squeezes, and Top Trader Whale vs Global Retail Long/Short positioning delta.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Unusual OI Explosion & Whale L/S Radar", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_news_sentiment",
    description: "Get clean crypto-only news sentiment score (-100 to +100) and verified headlines with coin tags (zero stock/API spam).",
    inputSchema: { type: "object", properties: { symbol: { type: "string", description: "Optional coin filter like BTC, ETH, SOL" } } },
    annotations: { title: "Clean Crypto News Sentiment", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_ai_consensus",
    description: "Get 3-Brain Crypto AI Consensus combining Clean News Sentiment, ML upside probability, and Spot/Perp Orderflow + Whale positioning.",
    inputSchema: { type: "object", properties: { symbol: { type: "string", description: "Optional coin filter like BTC, ETH, SOL" } } },
    annotations: { title: "3-Brain Crypto AI Consensus", ...READONLY_ANNOTATIONS },
  },
];

async function fetchMcp(query) {
  const headers = {
    accept: "application/json",
    "user-agent": "traderturks-mcp/1.3.0",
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
  if (name === "get_liquidations_24h" || name === "get_liquidations") return fetchMcp("arac=liquidations");
  if (name === "get_futures_oi_history" || name === "get_crypto_oi_history") {
    const sym = String(args.symbol || "BTCUSDT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const iv = String(args.interval || "1h");
    return fetchMcp(`arac=oi&sembol=${encodeURIComponent(sym)}&periyot=${encodeURIComponent(iv)}`);
  }
  if (name === "get_btc_cycle_signals" || name === "get_btc_cycle") return fetchMcp("arac=btc_cycle");
  if (name === "get_coinbase_premium") return fetchMcp("arac=coinbase_premium");
  if (name === "get_altcoin_season") return fetchMcp("arac=altcoin_season");
  if (name === "get_funding_arbitrage") return fetchMcp("arac=funding_arbitrage");
  if (name === "get_unusual_oi_radar") return fetchMcp("arac=oi_radar");
  if (name === "get_news_sentiment") {
    const sym = args.symbol ? `&sembol=${encodeURIComponent(String(args.symbol).toUpperCase())}` : "";
    return fetchMcp(`arac=news_sentiment${sym}`);
  }
  if (name === "get_ai_consensus") {
    const sym = args.symbol ? `&sembol=${encodeURIComponent(String(args.symbol).toUpperCase())}` : "";
    return fetchMcp(`arac=ai_consensus${sym}`);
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
          serverInfo: { name: "traderturks-mcp", version: "1.4.0" },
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
