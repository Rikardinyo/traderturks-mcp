#!/usr/bin/env node
/* TraderTurks Crypto & Quant Intelligence MCP Server v1.9.0 (Zero-dependency JSON-RPC 2.0 over stdio — 22 Live Tools).
   - Free tier (no API key): 15 req/hour preview data.
   - Premium tier (TRADERTURKS_API_KEY=tt_live_...): 300 req/min full market depth.
   Docs in 13 languages: https://traderturks.com/en/mcp */

import readline from "node:readline";

const API_BASE = (
  process.env.TRADERTURKS_API_BASE ||
  process.env.TRADERTURKS_API_URL ||
  "https://traderturks.com"
).replace(/\/+$/, "");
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
    description:
      "Returns live crypto composite technical scores (0-100), RSI(14), relative volume (RVOL), 24h change, and 8h funding rate across Binance spot & futures pairs. Free tier: top 10 pairs; Premium API key: up to 200 pairs.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max coins to return (1-200; capped at 10 on Free tier)." },
      },
    },
    annotations: { title: "Crypto Technical Scores", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_hyperliquid_whales",
    description:
      "Returns live Hyperliquid on-chain whale positions with exact USD size, leverage, entry price, unrealized PnL, and real exchange liquidation prices (not synthetic estimates).",
    inputSchema: {
      type: "object",
      properties: {
        coin: { type: "string", description: "Optional coin filter (e.g. BTC, ETH, SOL, HYPE). Full filtering requires Premium API key." },
      },
    },
    annotations: { title: "Hyperliquid On-Chain Whales", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_exchange_arbitrage",
    description:
      "Returns live cross-exchange spot crypto arbitrage spreads across 9 exchanges (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX, and Crypto.com) with buy/sell venues and gross/net spread percentages.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "9-Exchange Crypto Arbitrage", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_funding_rates",
    description:
      "Returns extreme positive and negative 8-hour perpetual futures funding rates, 24h change, RSI(14), and short/long squeeze scores.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Perpetual Funding Rates", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_liquidations_24h",
    description:
      "Returns 24-hour forced long and short crypto futures liquidation totals and top liquidated coins on Binance Futures.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "24h Forced Liquidations", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_futures_oi_history",
    description:
      "Returns historical perpetual futures Open Interest (contracts and USD value) for any USDT symbol across 5m, 15m, 30m, 1h, 4h, or 1d intervals.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "USDT perpetual symbol, e.g. BTCUSDT, ETHUSDT, SOLUSDT." },
        interval: { type: "string", description: "5m, 15m, 30m, 1h, 4h, or 1d (default: 1h)." },
      },
    },
    annotations: { title: "Futures Open Interest History", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_btc_cycle_signals",
    description:
      "Returns 12 live Bitcoin Bull Market Peak Indicators (Pi Cycle Top, Mayer Multiple, 200W MA, 2Y MA×5, AHR999, Power-Law Rainbow Band, Weekly RSI, Halving Clock, Funding Z-Score) plus BTC/ETH historical monthly & quarterly returns.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Bitcoin Cycle & 12 Bull Peak Signals", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_coinbase_premium",
    description:
      "Returns live US institutional Coinbase vs Binance Bitcoin & Ethereum Premium Index (USD & %), perpetual futures basis carry APR, and global stablecoin liquidity & top DeFi chain TVL.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Coinbase Premium & Stablecoin Liquidity", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_altcoin_season",
    description:
      "Returns live Altcoin Season Index (0-100 based on Top 50 altcoins vs BTC over 90 days), 500+ pair market breadth, and 8-sector crypto narrative rotation performance.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Altcoin Season Index & Sector Rotation", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_funding_arbitrage",
    description:
      "Returns live delta-neutral cross-exchange perpetual funding rate arbitrage spreads (Long Exchange A / Short Exchange B APR %) and Spot+Perp Cash & Carry APR across 7 venues (Binance, Bybit, Bitget, Gate.io, Crypto.com, BitMart, and Hyperliquid).",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Delta-Neutral Funding Rate Arbitrage", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_unusual_oi_radar",
    description:
      "Returns live Unusual Open Interest (OI) explosion alerts (silent OI buildup, negative-funding short squeezes, RVOL surges) and Top Trader Whale vs Global Retail Long/Short positioning delta.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Unusual OI Explosion & Whale L/S Radar", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_news_sentiment",
    description:
      "Returns clean crypto-only news sentiment score (-100 to +100), positive/negative breakdown, and verified crypto headlines with ticker tags (zero stock/API spam). Optional symbol filter.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional coin ticker like BTC, ETH, SOL." },
      },
    },
    annotations: { title: "Clean Crypto News Sentiment", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_ai_consensus",
    description:
      "Returns the 3-Brain Crypto AI Market Consensus combining Clean News Sentiment (-100..+100), ML upside probability (%), and Spot/Perp CVD + Whale positioning into 3/3 alignment verdicts.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional coin ticker like BTC, ETH, SOL." },
      },
    },
    annotations: { title: "3-Brain Crypto AI Consensus", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_smart_money_ict",
    description:
      "Live ICT / Smart Money Concepts X-Ray for any crypto pair: 4H BOS/CHoCH structure, buy-/sell-side liquidity sweeps, unfilled Fair Value Gaps with fill %, unmitigated order blocks, OTE 0.618–0.786 entry band, estimated liquidation clusters, multi-timeframe bias, structural entry/stop/target and a 400-point scorecard.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Pair symbol like BTCUSDT or ETHUSDT (default BTCUSDT)." },
        timeframe: { type: "string", description: "Structure timeframe: 30m, 1h or 4h (default 4h)." },
      },
    },
    annotations: { title: "Smart Money (ICT/SMC) X-Ray", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_market_maker_risk",
    description:
      "Market-maker distribution & true-floor risk for any crypto pair: all-history floor, distance from the floor versus drawdown from the peak, distribution days, pump-and-dump rejections, volume spikes, order-book depth and a 0-100 risk score.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Pair symbol like BTCUSDT or ETHUSDT (default BTCUSDT)." },
      },
    },
    annotations: { title: "Market Maker & True-Floor Risk", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_rocket_breakouts",
    description:
      "Pre-breakout rocket scanner over 500+ USDT pairs: real Bollinger squeeze percentile, RSI 42–71, ADX ≥ 35, MA score ≥ 2, quiet 0.70x–2.03x volume, consolidation days and 4H OI build-up, each with its breakout trigger, stop and target.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max candidates to return (Free: 5, Premium: 1-50)." },
        minScore: { type: "number", description: "Optional minimum rocket score (0-99)." },
      },
    },
    annotations: { title: "Crypto Rocket / Breakout Radar", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_fear_and_greed",
    description:
      "Returns official Alternative.me Crypto Fear & Greed Index (0-100 score, classification, exact countdown in seconds until next update, yesterday/week/month/year comparisons, historical series) plus wash-trading-filtered global crypto market cap, real 20-exchange 24h volume, and BTC dominance.",
    inputSchema: {
      type: "object",
      properties: {
        days: { type: "number", description: "Historical days to include (Free: up to 30, Premium: up to 365)." },
      },
    },
    annotations: { title: "Official Fear & Greed + Real Global Volume", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_24_7_rwa_perps",
    description:
      "Returns 24/7 USDC/USDT-margined tokenized FX, macro, commodity, index & Pre-IPO equity perpetual futures trading directly on primary crypto rails (Hyperliquid HIP-3 On-Chain DEXs for EUR/USD, USD/JPY, GBP/USD, Gold, Silver, WTI/Brent Oil, Copper, NatGas, Nasdaq 100, S&P 500, Nikkei 225, Anthropic, SpaceX, NVDA, TSLA + BitMart Futures v2).",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", description: "Optional filter: all, doviz (FX), emtia (commodities), endeks (indices), or hisse (equities)." },
      },
    },
    annotations: { title: "24/7 Crypto-Margined FX, RWA & Macro Perps", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_hyperliquid_ecosystem",
    description:
      "Returns deep Hyperliquid L1 & HyperEVM on-chain intelligence: live Arbitrum<->Hyperliquid USDC bridge netflow & whale deposits/withdrawals, 24h/7d/annualized protocol fee revenue (HYPE Assistance Fund buyback fuel), 7-day HYPE unstaking unlock queue, institutional algorithmic HYPE TWAP orders, 275k+ HYPE holder whale distribution, HIP-1/HIP-3 ticker auctions, and HyperEVM 24h chain activity.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Hyperliquid L1 & HyperEVM On-Chain Ecosystem", ...READONLY_ANNOTATIONS },
  },
  {
    name: "lint_pine_script",
    description:
      "Runs TraderTurks Catch-the-Cheat static honesty auditor on any Pine Script v5 source code. Flags lookahead_on, unshifted request.security() repaint, intrabar trailing stops, process_orders_on_close=true, calc_on_every_tick, Heikin Ashi/Renko synthetic fills, missing commission/slippage, and future offsets with a 0-100 honesty score.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "Pine Script v5 source code to audit." },
      },
      required: ["code"],
    },
    annotations: { title: "Pine Script Catch-the-Cheat Linter", ...READONLY_ANNOTATIONS },
  },
  {
    name: "attack_my_strategy",
    description:
      "Runs the 5-Attack Strategy Killer (2x fees, ±20% parameter jitter, unseen last-1/3 holdout, 2 other live crypto pairs untouched, best 5 trades removed — 2 fails = BIN IT) on live Binance daily candles plus RiskMetrics EWMA position sizing scalar.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Primary USDT pair (default: BTCUSDT)." },
      },
    },
    annotations: { title: "5-Attack Strategy Killer & EWMA Scalar", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_polymarket_deribit_arbitrage",
    description:
      "Compares live Polymarket crypto price contracts against Deribit Black-Scholes N(d2) option-implied probabilities, detects sub-$1.00 multi-outcome basket arbitrage, broken price ladders (P(High) > P(Low)), and ranks locked-capital opportunities by annualized APR% with Half/Quarter-Kelly sizing.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Polymarket × Deribit Implied-Prob Arbitrage", ...READONLY_ANNOTATIONS },
  },
];

async function callRemoteRpc(name, args = {}) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json",
    "user-agent": "traderturks-mcp/1.9.0",
    ...(API_KEY ? { authorization: `Bearer ${API_KEY}` } : {}),
  };
  const res = await fetch(`${API_BASE}/api/mcp`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args || {} },
    }),
    signal: AbortSignal.timeout(15000),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload?.error?.message || payload?.hata || `HTTP ${res.status}`);
  }
  if (payload?.error) {
    throw new Error(payload.error.message || "MCP RPC error");
  }
  if (payload?.result) {
    return payload.result;
  }
  return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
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
          protocolVersion: "2025-03-26",
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "traderturks-mcp", version: "1.9.0" },
        },
      });
    } else if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const result = await callRemoteRpc(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result });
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
