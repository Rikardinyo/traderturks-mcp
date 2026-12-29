<div align="center">

# TraderTurks Crypto & Quant Intelligence MCP Server (v2.0.0 — 34+ Built-in & Auto-Synced Custom Tools)

**Real-time Crypto, Derivatives, On-Chain, Prediction Market, Microstructure & Custom Auto-Synced MCP Builder for Claude, Cursor, Antigravity, Windsurf, Codex & AI Agents**

*Auto-Syncing Custom MCP Factory (`create_custom_mcp_tool`) · Orderbook X-Ray & Stoikov Microprice · Crypto Doctor · Options Max Pain & GEX · Turkish Exchanges USDT/TRY Spread · Spot vs Perp CVD · Chart Pattern Signals · ML Lab · Cross-Pair Cointegration · Bilingual 5,000-Headline News & Sentiment · Polymarket × Deribit N(d2) Arbitrage · Catch-the-Cheat Pine Linter · 5-Attack Strategy Killer · ICT/SMC Smart Money X-Ray · Hyperliquid Whales & L1/HyperEVM Ecosystem · 24/7 FX/RWA/Macro Perps · 9-Exchange Spot Arbitrage · 7-Venue Funding Arbitrage · 12 BTC Cycle Peak Signals · Coinbase Premium · Altcoin Season · Unusual OI Radar · 3-Brain AI Consensus · Official Fear & Greed*

[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18-3b82f6.svg)](https://nodejs.org)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-8b5cf6.svg)](./package.json)
[![MCP Protocol](https://img.shields.io/badge/MCP-JSON--RPC%202.0-f59e0b.svg)](https://modelcontextprotocol.io)
[![Live Portal](https://img.shields.io/badge/Live%20Portal-traderturks.com%2Fen%2Fmcp-ef4444.svg)](https://traderturks.com/en/mcp)
[![Glama MCP](https://glama.ai/mcp/servers/Rikardinyo/traderturks-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Rikardinyo/traderturks-mcp)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Active-10b981.svg)](https://registry.modelcontextprotocol.io/v0/servers?search=traderturks)

---

### 🔍 Try Online & Connect via Remote Streamable HTTP (`0` Local Install)

- **Remote Streamable HTTP Endpoint:** `https://traderturks.com/api/mcp`
- **Glama MCP Directory & Live Browser Inspector:** [glama.ai/mcp/servers/Rikardinyo/traderturks-mcp](https://glama.ai/mcp/servers/Rikardinyo/traderturks-mcp)
- **Interactive Portal, 24/7 Quant Desk Blueprints & API Key Dashboard:** [traderturks.com/en/mcp](https://traderturks.com/en/mcp)

---

### 🌍 Read This Guide in 13 Languages

[**English**](./docs/README.en.md) · [**Türkçe**](./docs/README.tr.md) · [**Español**](./docs/README.es.md) · [**Português**](./docs/README.pt.md) · [**Français**](./docs/README.fr.md) · [**Deutsch**](./docs/README.de.md) · [**Русский**](./docs/README.ru.md) · [**简体中文**](./docs/README.zh-CN.md) · [**繁體中文 (台灣)**](./docs/README.zh-TW.md) · [**日本語**](./docs/README.ja.md) · [**한국어**](./docs/README.ko.md) · [**العربية**](./docs/README.ar.md) · [**हिन्दी**](./docs/README.hi.md)

</div>

---

## Why TraderTurks MCP v2.0.0?

Most crypto AI plugins only return basic spot prices. **TraderTurks MCP v2.0.0** gives your AI agent **34+ institutional-grade market, microstructure, derivatives, prediction-market, and quantitative auditing tools** — plus a **Dynamic Custom MCP Factory** where authorized builders combine any 1–6 site modules into new tools that **auto-sync live into the global TraderTurks MCP catalog** with zero rebuild and zero npm dependencies:

- **Polymarket × Deribit Implied-Probability Arbitrage (`get_polymarket_deribit_arbitrage`):** Compares live Polymarket crypto contracts against institutional Deribit Black-Scholes `N(d2)` option probabilities, detects sub-\$1.00 outcome baskets, broken strike ladders, and ranks opportunities by annualized locked-capital APR% with Half/Quarter-Kelly sizing.
- **Pine Script Catch-the-Cheat Honesty Auditor (`lint_pine_script`):** Static 10-rule honesty linter catching `lookahead_on`, unshifted `request.security()` repaint, intrabar trailing stops, synthetic Heikin Ashi/Renko fills, and zero-fee curve fitting (0–100 honesty score).
- **5-Attack Strategy Killer & EWMA Volatility Scalar (`attack_my_strategy`):** Runs 2x fee torture, ±20% parameter jitter, unseen last-1/3 holdout, 2 untouched peer crypto markets, and top-5 outlier removal on live Binance daily candles + RiskMetrics EWMA sizing scalar.
- **Hyperliquid On-Chain Whales & L1/HyperEVM Ecosystem (`get_hyperliquid_whales`, `get_hyperliquid_ecosystem`):** Exact whale positions, real exchange liquidation prices, Arbitrum↔Hyperliquid USDC bridge netflows, 24h/annualized protocol fee buyback revenue, 7-day HYPE unstaking unlock queue, institutional TWAP orders, and top holder distribution.
- **24/7 Crypto-Margined FX, Commodities, Indices & Pre-IPO Perps (`get_24_7_rwa_perps`):** Live EUR/USD, USD/JPY, Gold, Silver, WTI/Brent Oil, Nasdaq 100, S&P 500, SpaceX, Anthropic, NVDA & TSLA perpetuals on Hyperliquid HIP-3 + BitMart Futures v2.
- **ICT / Smart Money X-Ray, Market Maker True-Floor Risk & Rocket Breakout Scanner (`get_smart_money_ict`, `get_market_maker_risk`, `get_rocket_breakouts`):** 400-point structural BOS/CHoCH/FVG/OB/OTE scorecard, distribution/pump-and-dump risk, and 500+ pair Bollinger squeeze breakouts.
- **9-Exchange Spot Arbitrage & 7-Venue Delta-Neutral Funding Arbitrage (`get_exchange_arbitrage`, `get_funding_arbitrage`):** Live cross-exchange spot spreads and 8h-normalized perpetual funding / cash-and-carry APR%.
- **Macro Cycle, Institutional Flow & 3-Brain AI Consensus (`get_btc_cycle_signals`, `get_coinbase_premium`, `get_altcoin_season`, `get_fear_and_greed`, `get_ai_consensus`, `get_news_sentiment`).**

---

## Complete Tool Catalog (34 Built-in Tools + Unlimited Auto-Synced Custom Tools)

| # | Tool Name | Key Parameters | What It Returns |
|---|---|---|---|
| 1 | `get_crypto_scores` | `limit` (1–200) | 0–100 technical score, RSI(14), RVOL, 24h change & 8h funding |
| 2 | `get_hyperliquid_whales` | `coin` (optional) | Hyperliquid whale positions, leverage, uPnL & **real liquidation prices** |
| 3 | `get_exchange_arbitrage` | — | 9-exchange live spot arbitrage spreads (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX, Crypto.com) |
| 4 | `get_funding_rates` | — | Extreme 8h perpetual funding rates & short/long squeeze scores |
| 5 | `get_liquidations_24h` | — | 24h forced long/short futures liquidations & top rekt symbols |
| 6 | `get_futures_oi_history` | `symbol`, `interval` | Perpetual Open Interest history (`5m`, `15m`, `30m`, `1h`, `4h`, `1d`) |
| 7 | `get_btc_cycle_signals` | — | 12 Bitcoin Bull Peak indicators (Pi Cycle, Mayer, 200WMA, AHR999, Rainbow) + BTC/ETH monthly returns |
| 8 | `get_coinbase_premium` | — | US institutional Coinbase vs Binance BTC/ETH premium, basis APR & stablecoin liquidity |
| 9 | `get_altcoin_season` | — | Altcoin Season Index (0–100), 500+ pair EMA breadth & 8-sector rotation |
| 10 | `get_funding_arbitrage` | — | 7-venue delta-neutral perpetual funding spreads & Spot+Perp Cash & Carry APR |
| 11 | `get_unusual_oi_radar` | — | Unusual OI explosion anomalies & Top Whale vs Global Retail L/S positioning delta |
| 12 | `get_news_sentiment` | `symbol` (optional) | Clean crypto-only news sentiment (-100..+100) & verified ticker-tagged headlines |
| 13 | `get_ai_consensus` | `symbol` (optional) | 3-Brain AI Consensus (News Sentiment + ML Probability + CVD/Whale Orderflow) |
| 14 | `get_smart_money_ict` | `symbol`, `timeframe` | ICT/SMC BOS/CHoCH, liquidity sweeps, FVGs, Order Blocks, OTE & 400-pt scorecard |
| 15 | `get_market_maker_risk` | `symbol` | All-history true floor, distribution days, pump-and-dump rejections & 0–100 MM risk |
| 16 | `get_rocket_breakouts` | `limit`, `minScore` | Pre-breakout Bollinger squeeze + ADX + quiet RVOL + 4H OI scanner with trigger/stop/target |
| 17 | `get_fear_and_greed` | `days` (1–365) | Official Alternative.me Fear & Greed Index + wash-filtered 20-exchange real global volume |
| 18 | `get_24_7_rwa_perps` | `category` (optional) | 24/7 Hyperliquid HIP-3 & BitMart FX, Gold, Oil, Nasdaq 100, S&P 500 & Pre-IPO perps |
| 19 | `get_hyperliquid_ecosystem` | — | Arbitrum↔HL USDC bridge netflows, HYPE fee buybacks, 7d unstaking queue & TWAP orders |
| 20 | `lint_pine_script` | `code` (required) | Catch-the-Cheat Pine Script v5 static repaint/lookahead/intrabar honesty auditor |
| 21 | `attack_my_strategy` | `symbol` | 5-Attack Strategy Killer torture test on live candles + RiskMetrics EWMA sizing scalar |
| 22 | `get_polymarket_deribit_arbitrage` | — | Polymarket vs Deribit Black-Scholes `N(d2)` mismatches, `<$1` baskets, broken ladders & APR% |
| 23 | `get_crypto_news_archive` | `symbol`, `beforeId`, `limit` | Live 5,000-headline bilingual (TR+EN) crypto news archive with cursor pagination |
| 24 | `get_orderbook_xray` | `symbol` | Orderbook X-Ray: Stoikov microprice, depth walls, spoofing/iceberg alerts & slippage impact |
| 25 | `get_crypto_doctor` | `symbol` | Crypto Doctor full health report, regime analogs & monthly/weekday/hourly seasonality |
| 26 | `get_options_max_pain_gex` | `coin` (`BTC`/`ETH`) | Crypto options Max Pain strike, net Gamma Exposure (GEX), Call/Put OI walls & IV structure |
| 27 | `get_turkish_exchanges` | `limit` | Turkish exchanges (BTCTurk, Paribu, Binance TR) USDT/TRY vs Central Bank USD/TRY spread |
| 28 | `get_orderflow_cvd` | `limit` | Spot vs Perpetual Cumulative Volume Delta (CVD) divergence & whale absorption radar |
| 29 | `get_chart_pattern_signals` | `limit` | Automated 4H technical chart pattern detections (Triangles, Flags, Double Bottoms, H&S) |
| 30 | `get_ml_price_forecast` | `symbol`, `interval` | Out-of-sample Machine Learning directional probability forecast (`1h`, `4h`, `1d`) |
| 31 | `get_market_pulse_calendar` | — | Macro economic calendar, upcoming coin catalysts, DeFi TVL & Fear & Greed pulse |
| 32 | `get_cross_pair_cointegration` | `limit` | Cross-pair cointegration Z-scores, statistical twins, half-life & laggard opportunities |
| 33 | `list_site_mcp_sources` | — | Lists all 30+ live TraderTurks site modules & registered custom auto-synced MCP tools |
| 34 | `create_custom_mcp_tool` | `name`, `title`, `description`, `sources` | Composes any 1–6 site modules into a new custom MCP tool & auto-registers it globally |

---

## Quick Installation

### Option A — Remote Streamable HTTP (Claude Code, Cursor, Claude Connectors — Zero Install)

```bash
claude mcp add --transport http traderturks https://traderturks.com/api/mcp
```

### Option B — Local Zero-Dependency Node.js (`stdio`, Node >= 18)

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

#### Claude Desktop / Cursor / Windsurf / Antigravity (`mcpServers` JSON)

```json
{
  "mcpServers": {
    "traderturks-crypto": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/traderturks-mcp/index.mjs"],
      "env": {
        "TRADERTURKS_API_KEY": "tt_live_OPTIONAL_PREMIUM_KEY"
      }
    }
  }
}
```

*(Omit `TRADERTURKS_API_KEY` for instant Free Tier: 15 requests/hour with zero signup. Add a personal `tt_live_...` key from [traderturks.com/en/mcp](https://traderturks.com/en/mcp) for 300 requests/minute and full 600+ coin depth.)*

---

## Security & Architecture

- **Zero External Dependencies:** Pure Node.js ESM (`node:readline` + native `fetch`). Zero third-party npm packages to audit.
- **Read-Only & Deterministic:** Never asks for exchange API keys, wallet seed phrases, or trading permissions.
- **Hashed API Keys:** Personal Premium keys (`tt_live_...`) are stored exclusively as SHA-256 hashes and can be revoked in 1 click at [traderturks.com/en/mcp](https://traderturks.com/en/mcp).

## License

MIT © [TraderTurks](https://traderturks.com)
