#!/usr/bin/env node
/* TraderTurks Crypto, TradFi, On-Chain & Quant Intelligence MCP Server v2.5.0 (Zero-dependency JSON-RPC 2.0 over stdio — 50 Live Built-in & B2B Isolated Custom Tools).
   - Free tier (no API key): 15 req/hour preview data.
   - Personal Premium (TRADERTURKS_API_KEY=tt_live_...): 60 req/min personal depth.
   - Startup ($99/mo, 300 req/min, 1 Domain Lock, 3 isolated custom MCP tools) & Institutional White-Label ($299/mo, 1,000 req/min, 5 Domain Locks, 10 isolated custom MCP tools).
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
      "Returns 24-hour forced long and short crypto futures liquidation totals and top liquidated coins across 10 public futures venues.",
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
      "Returns bilingual (Turkish + English) clean crypto-only news sentiment score (-100 to +100), market impact score (-100 to +100), positive/negative/neutral breakdown, phrase-level sentiment & event impact evidence, X/Twitter source URLs, and verified crypto headlines with ticker tags.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional coin ticker like BTC, ETH, SOL." },
        sentiment: { type: "string", description: "Optional sentiment filter: POZITIF, NEGATIF, or NOTR." },
        limit: { type: "number", description: "Max headlines to return (Free: 8, Premium: 1-150, default 50)." },
      },
    },
    annotations: { title: "Bilingual Crypto News & Sentiment Evidence", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_crypto_news_archive",
    description:
      "Returns the live 5,000-headline bilingual (Turkish + English) crypto news feed with coin tags, source name, source URL, and cursor pagination (beforeId) for newspapers and media portals.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional coin filter (e.g. BTC, ETH, SOL, or BTCUSDT)." },
        beforeId: { type: "number", description: "Optional cursor id (`nextCursorId`) to fetch the next older page." },
        limit: { type: "number", description: "Headlines per page (Free: 10, Premium: 1-60, default 40)." },
      },
    },
    annotations: { title: "5,000-Headline Bilingual Crypto News Feed", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_ai_consensus",
    description:
      "Returns the 4-Brain Crypto AI Market Consensus combining Clean News Sentiment (-100..+100), ML upside probability (%), Spot/Perp CVD + Whale positioning, and Google Research TimesFM 3.0 multivariate cone bias into 4/4 alignment verdicts.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional coin ticker like BTC, ETH, SOL." },
      },
    },
    annotations: { title: "4-Brain Crypto AI Consensus", ...READONLY_ANNOTATIONS },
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
  {
    name: "get_orderbook_xray",
    description:
      "Returns live Orderbook X-Ray & microstructure forensics for any USDT pair: Stoikov microprice, bid/ask wall clusters, spoofing/iceberg alerts, toxic flow skew, and USD slippage impact.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "USDT pair symbol, e.g. BTCUSDT, ETHUSDT, SOLUSDT (default BTCUSDT)." },
      },
    },
    annotations: { title: "Orderbook X-Ray & Stoikov Microprice", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_crypto_doctor",
    description:
      "Returns Crypto Doctor full coin health diagnostics from historical price action: volatility & risk grade, trend health, composite score breakdown, historical similar-regime forward outcomes, and monthly/weekday/hourly seasonality.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Pair code like BTCUSDT, ETHUSDT, SOLUSDT (default BTCUSDT)." },
      },
    },
    annotations: { title: "Crypto Doctor Coin Diagnostics", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_options_max_pain_gex",
    description:
      "Returns live BTC or ETH crypto options market structure: Max Pain strike, net Gamma Exposure (GEX) flip & walls, major Call/Put open interest walls, put/call ratio, and implied volatility term structure.",
    inputSchema: {
      type: "object",
      properties: {
        coin: { type: "string", description: "BTC or ETH (default BTC)." },
      },
    },
    annotations: { title: "Crypto Options Max Pain & GEX", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_turkish_exchanges",
    description:
      "Returns live Turkish crypto exchange Lira markets (BTCTurk, Paribu, Binance TR, etc.): USDT/TRY rate vs official Central Bank USD/TRY spread %, and cross-exchange TRY coin price comparison table.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max TRY pairs to return (Free: 10, Premium: 1-150, default 40)." },
      },
    },
    annotations: { title: "Turkish Crypto Exchanges & USDT/TRY Spread", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_orderflow_cvd",
    description:
      "Returns live Spot vs Perpetual Futures Cumulative Volume Delta (CVD) divergence across top crypto pairs, flagging spot whale accumulation vs perp shorting and leveraged perp-only rallies.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max pairs to return (Free: 8, Premium: 1-100, default 30)." },
      },
    },
    annotations: { title: "Spot vs Perp Orderflow & CVD", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_chart_pattern_signals",
    description:
      "Returns live automated technical chart pattern detections across 4H crypto pairs (Triangles, Bull/Bear Flags, Double Bottoms/Tops, Head & Shoulders) with breakout status and structural targets.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max signals to return (Free: 8, Premium: 1-100, default 30)." },
      },
    },
    annotations: { title: "Automated Chart Pattern Signals", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_ml_price_forecast",
    description:
      "Returns calibrated out-of-sample Machine Learning directional probability forecast, feature importance weights, and accuracy scorecard for a crypto symbol and timeframe (1h, 4h, 1d).",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Pair symbol like BTCUSDT or ETHUSDT (default BTCUSDT)." },
        interval: { type: "string", description: "Timeframe: 1h, 4h, or 1d (default 4h)." },
      },
    },
    annotations: { title: "ML Lab Out-of-Sample Forecast", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_market_pulse_calendar",
    description:
      "Returns the live Crypto Market Pulse: macro economic calendar events, upcoming coin catalysts, DeFi TVL overview, and Fear & Greed summary.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Market Pulse, Macro Calendar & Catalysts", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_cross_pair_cointegration",
    description:
      "Returns statistical arbitrage & cross-pair cointegration scan over the top 100 liquid pairs: spread Z-scores, correlation, half-life, and out-of-whack laggard pairs.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max cointegrated pairs to return (Free: 8, Premium: 1-100, default 30)." },
      },
    },
    annotations: { title: "Cross-Pair Cointegration & Laggards", ...READONLY_ANNOTATIONS },
  },
  {
    name: "list_site_mcp_sources",
    description:
      "Lists all 30+ live TraderTurks site modules (pages & data engines) and any custom-built MCP tools so authorized builders can inspect or combine them into new MCP tools.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "List All Site MCP Data Sources", ...READONLY_ANNOTATIONS },
  },
  {
    name: "create_custom_mcp_tool",
    description:
      "Creates or updates a new custom MCP tool from any 1 to 6 TraderTurks site modules and AUTOMATICALLY adds it to the global TraderTurks MCP Server (`tools/list`, `tools/call`, and REST `?arac=<name>`). Requires Admin or Moderator API key.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Unique snake_case MCP tool name (e.g. get_oyuncu_morning_brief)." },
        title: { type: "string", description: "Human-readable title of the new MCP tool." },
        description: { type: "string", description: "Clear description of what data this MCP tool returns." },
        sources: { type: "array", items: { type: "string" }, description: "1 to 6 site source codes from list_site_mcp_sources." },
        defaultSymbol: { type: "string" },
        defaultSentiment: { type: "string" },
        defaultLimit: { type: "number" },
        pickFields: { type: "array", items: { type: "string" } },
      },
      required: ["name", "title", "description", "sources"],
    },
    annotations: { title: "Create & Auto-Register Custom MCP Tool", readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "get_timesfm_v3_forecast",
    description:
      "Returns Google Research TimesFM 3.0 (330M) native multivariate 12-bar candlestick forecast, P10/P50/P90 probability cone, breakout anomalies, BTC-relative 12-bar rotation alpha, dynamic safe-leverage shield & A+/A/B/C AI predictability grades. Free tier: BTCUSDT & ETHUSDT 1h + summary preview; Premium API key: full 15m (Top 10), 1h (Top 50), 1d (Top 500).",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional USDT pair (e.g. BTCUSDT, ETHUSDT, SOLUSDT). Omit for full market anomaly/rotation/grade summary." },
        interval: { type: "string", description: "Timeframe: 15m, 1h, or 1d (default: 1h; Free tier unlocks BTCUSDT/ETHUSDT 1h)." },
      },
    },
    annotations: { title: "TimesFM 3.0 Multivariate Forecast & Cone", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_hourly_market_agenda",
    description:
      "Returns the TraderTurks Hourly Crypto Agenda (/gundem & /en/agenda): #BTC 1-Hour technical support/resistance structure, top 1-hour liquid gainers & losers, 1H liquidation & CVD pulse, Turkish USDT/TRY spread, last-1H sentimental news score (-100..+100), TimesFM 3.0 12H cone & 48-hour historical timeline. Free tier: live preview; Premium: full 5+5 movers, all sentimental headlines & 48H archive.",
    inputSchema: {
      type: "object",
      properties: {
        hourTimestamp: { type: "number", description: "Optional Unix ms hour timestamp from the 48-hour archive (Premium)." },
      },
    },
    annotations: { title: "Hourly Crypto Agenda & 1H Technical Outlook", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_global_macro_liquidity",
    description:
      "Returns official US macro liquidity and volatility stress metrics (US Treasury TGA, NY Fed SOFR/EFFR/ON RRP, CBOE VIX/VIX3M term structure, Crypto Arms TRIN) alongside the live 6-Rule Global Desk IN/OUT regime switch.",
    inputSchema: { type: "object", properties: {} },
    annotations: { title: "Global Macro Liquidity & 6-Rule Desk", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_verified_calls_leaderboard",
    description:
      "Returns immutable verified crypto trade calls (entry, stop-loss, TP1/TP2, live PnL & outcome status) and top verified analysts ranked by live performance.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max calls to return (Free: 6, Premium: 1-60, default 24)." },
      },
    },
    annotations: { title: "Verified Crypto Trade Calls & Leaderboard", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_liquidation_scanner",
    description:
      "Returns the live 5-timeframe (1m, 5m, 15m, 1h, 4h) multi-venue forced liquidation scanner showing exact USD wiped per contract and dominant liquidated side.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max contracts to return (Free: 8, Premium: 1-100, default 30)." },
      },
    },
    annotations: { title: "5-Timeframe Live Liquidation Scanner", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_timesfm_5y_research",
    description:
      "Returns the 5-Year x 7-Timeframe x 500-Coin TimesFM 3.0 zero-leakage research atlas: per-coin AI grades (A+/A/B/C), BTC -5% crash beta (Fortress/Spring/Glass), breakout fakeout criminal record, and 3-sigma shock continuation memory.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional USDT pair (e.g. BTCUSDT, SOLUSDT) for full 5-year coin autopsy." },
        interval: { type: "string", description: "1m, 5m, 15m, 30m, 1h, 4h, or 1d (default: 1h)." },
        limit: { type: "number", description: "Max coins for leaderboard (Free: 10, Premium/B2B: up to 500)." },
      },
    },
    annotations: { title: "5-Year 500-Coin TimesFM 3.0 Research Atlas", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_25_strategy_benchmark",
    description:
      "Returns the fee-adjusted (0.24% round-trip) $10,000 bankroll benchmark comparing 25 competing trading strategies (RSI, MACD, SuperTrend, Ichimoku, ICT FVG, SMC BOS, ORB, 23-Voting, Buy-Hold) against Google Research TimesFM 3.0.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional USDT pair for coin-specific 25-strategy ranking." },
        interval: { type: "string", description: "1m, 5m, 15m, 30m, 1h, 4h, or 1d (default: 1h)." },
      },
    },
    annotations: { title: "25 Strategies vs. TimesFM 3.0 Fee-Adjusted Arena", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_stop_hunt_matrix",
    description:
      "Returns Asia/London/New York session stop-hunt adverse excursion risk, 10x leverage liquidation probability (even when right on direction), volatility-implied leverage ceiling, and 7x24 weekday/hour heatmap across 500 crypto pairs.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Optional USDT pair (e.g. BTCUSDT, SOLUSDT) for full 7x24 matrix." },
        interval: { type: "string", description: "1m, 5m, 15m, 30m, 1h, 4h, or 1d (default: 1h)." },
      },
    },
    annotations: { title: "Session Stop-Hunt, 10x Rekt & 7x24 Heatmap", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_footprint_tpo_profile",
    description:
      "Returns live institutional Footprint (Bid x Ask volume clusters, bar delta, POC, stacked directional imbalances) and TPO Market Profile (A-Z session letters, 70% Value Area VAH/VAL/POC, Initial Balance IB High/Low, Rotation Factor, and untouched Naked POC magnet rays) for any USDT crypto pair.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "USDT pair symbol, e.g. BTCUSDT, ETHUSDT, SOLUSDT (default: BTCUSDT)." },
        interval: { type: "string", description: "Candle timeframe: 5m, 15m, 30m, 1h, or 4h (default: 15m)." },
      },
    },
    annotations: { title: "Footprint Clusters & TPO Market Profile", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_flow_radar_session_clock",
    description:
      "Returns the live -100..+100 Order Flow Momentum Gauge (combining aggressive trade delta, L2 DOM book skew, Session VWAP & Value Area), top L2 DOM bid/ask liquidity walls, and the 5-Year Stop-Hunt Session Clock flagging active Asia/London/NY session progress and 14:00 UTC / 00:00 UTC institutional wick-trap windows.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "USDT pair symbol, e.g. BTCUSDT, ETHUSDT, SOLUSDT (default: BTCUSDT)." },
      },
    },
    annotations: { title: "Flow Radar (-100..+100), DOM Walls & Stop-Hunt Clock", ...READONLY_ANNOTATIONS },
  },
  {
    name: "build_pine_v6_strategy",
    description:
      "Compiles a plain English or Turkish trading strategy prompt into clean, executable TradingView / TraderTurks //@version=6 Pine Script code, immediately backtests it on live Binance candles with realistic fees, and returns an 8-rule institutional validation scorecard (sample size, profit factor cushion, split-half consistency, outlier concentration, overfitting risk, max drawdown, and weakest UTC hour).",
    inputSchema: {
      type: "object",
      properties: {
        prompt: {
          type: "string",
          description:
            "Natural-language strategy specification in English or Turkish (e.g. 'Long in New York session above VWAP when EMA 9/21 crosses up, skip 14:00 UTC stop-hunt hour, 1.5% stop, 3R target, breakeven').",
        },
        symbol: { type: "string", description: "USDT pair to run live validation backtest on (default: BTCUSDT)." },
        interval: { type: "string", description: "Backtest candle interval: 15m, 1h, 4h, or 1d (default: 1h)." },
      },
    },
    annotations: { title: "No-Code Prompt -> Pine Script v6 Compiler & Validator", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_tradfi_stocks_commodities",
    description:
      "Returns live 24/7 USDT-margined global equities (NVDA, TSLA, AAPL, MSFT, GOOGL, AMZN, META, PLTR, COIN, MSTR, OPENAI Pre-IPO), global indices (SPY S&P 500, QQQ Nasdaq 100, IWM, EWJ, EWY), precious metals (XAU Gold, XAG Silver, XPT, XPD, COPPER), and energy (BZ Brent Oil, CL WTI Oil, NATGAS) prices, 24h changes, 24h volumes, and optional OHLCV candles.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Optional TradFi ticker or symbol (e.g. XAUUSDT, NVDAUSDT, SPYUSDT, QQQUSDT, TSLAUSDT, BZUSDT, OPENAIUSDT) to include recent OHLCV candles.",
        },
        interval: { type: "string", description: "Optional candle timeframe when symbol is passed: 5m, 15m, 1h, 4h, or 1d (default: 1h)." },
        limit: { type: "number", description: "Max contracts to list (Free: 15, Premium/B2B: up to 258)." },
      },
    },
    annotations: { title: "24/7 Stocks, Indices, Gold, Oil & Pre-IPO (258+ Assets)", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_options_vol_surface_blocks",
    description:
      "Returns the institutional crypto Options Volatility Surface across expiries (ATM IV, 25-Delta Call/Put IV, 25-Delta Risk Reversal skew RR25, 25-Delta Butterfly BF25), official Deribit DVOL 30d implied volatility vs 30d realized volatility (Volatility Risk Premium VRP), and live institutional option block prints / tape.",
    inputSchema: {
      type: "object",
      properties: {
        coin: { type: "string", description: "BTC or ETH (default: BTC)." },
      },
    },
    annotations: { title: "Options Volatility Surface (RR25/BF25), VRP & Block Tape", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_multi_exchange_oi_profile",
    description:
      "Returns aggregated global perpetual Open Interest, 24h volume and funding bias across the 19 chart futures venues that publish open interest, plus LBank volume, a 7-day price-bucket Trapped Long/Short OI and Taker Volume Delta profile, historical probability percentile histogram P(x <= current), and real-time breaking market news wire.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "USDT pair for the 7-day price-bucket OI & Taker Delta profile (default: BTCUSDT; also supports ETHUSDT, SOLUSDT, XAUUSDT, NVDAUSDT, SPYUSDT)." },
      },
    },
    annotations: { title: "5-Venue Global OI, Price OI Profile, P(x) Histogram & Wire", ...READONLY_ANNOTATIONS },
  },
  {
    name: "get_onchain_reserves_etf_flows",
    description:
      "Returns live L1 On-Chain CEX Proof-of-Reserves 1D/7D shifts (DefiLlama), global stablecoin mint/burn supply (USDT, USDC, USDe, DAI), BTC & ETH daily active addresses/transactions (CoinMetrics), Bitcoin network hashrate/difficulty/mempool fees (Mempool.space), and US Spot BTC & ETH ETF market prices & dollar trading volumes (IBIT, FBTC, BITB, ARKB, GBTC, ETHA, FETH, ETHE).",
    inputSchema: {
      type: "object",
      properties: {},
    },
    annotations: { title: "L1 On-Chain Reserves, Stablecoins, Hashrate & US Spot ETFs", ...READONLY_ANNOTATIONS },
  },
];

const ORIGIN_HEADER = (process.env.TRADERTURKS_ORIGIN || "").trim();

async function fetchRemoteToolsList() {
  try {
    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      "user-agent": "traderturks-mcp/2.5.0",
      ...(API_KEY ? { authorization: `Bearer ${API_KEY}` } : {}),
      ...(ORIGIN_HEADER ? { origin: ORIGIN_HEADER } : {}),
    };
    const res = await fetch(`${API_BASE}/api/mcp`, {
      method: "POST",
      headers,
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
      signal: AbortSignal.timeout(8000),
    });
    const payload = await res.json().catch(() => null);
    if (Array.isArray(payload?.result?.tools) && payload.result.tools.length > 0) {
      return payload.result.tools;
    }
  } catch {
    /* fallback to bundled TOOLS when offline */
  }
  return TOOLS;
}

async function callRemoteRpc(name, args = {}) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json",
    "user-agent": "traderturks-mcp/2.4.0",
    ...(API_KEY ? { authorization: `Bearer ${API_KEY}` } : {}),
    ...(ORIGIN_HEADER ? { origin: ORIGIN_HEADER } : {}),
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
          capabilities: { tools: { listChanged: true } },
          serverInfo: { name: "traderturks-mcp", version: "2.5.0" },
        },
      });
    } else if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
    } else if (method === "tools/list") {
      const liveTools = await fetchRemoteToolsList();
      send({ jsonrpc: "2.0", id, result: { tools: liveTools } });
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
