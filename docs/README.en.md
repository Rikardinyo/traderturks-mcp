# TraderTurks Crypto Intelligence MCP Server (v2.5.0 — 50 Live Tools)

> **OPEN SOURCE MCP · FREE + PREMIUM + B2B TIERS** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Give any AI agent 50 live crypto quant tools: Footprint & TPO Market Profile (`get_footprint_tpo_profile`), -100..+100 Order Flow Radar & Stop-Hunt Clock (`get_flow_radar_session_clock`), Prompt-to-Pine v6 Compiler & Validator (`build_pine_v6_strategy`), Google TimesFM 3.0 12-bar cones, 5-Year 500-Coin AI Arena, Hyperliquid real liquidation whales, and 9-exchange arbitrage. Start free with zero API key (15 req/hr), upgrade to Personal Premium (60 req/min) or Startup/Enterprise B2B (300–1,000 req/min).

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/en

---

## Free vs. Premium MCP Limits

| Feature | Free (No Key) | Premium (API Key) |
|---|---|---|
| **Rate Limit** | 15 requests / hour | **300 requests / minute** |
| **Crypto Technical Scores** | Top 10 pairs | **Up to 200 pairs** |
| **Hyperliquid Whales & Real Liq.** | Top 5 positions | **Top 50 + Wallet Address & Coin Filter** |
| **8-Exchange Arbitrage** | Top 5 spreads | **Top 50 spreads + Net Spread** |
| **Perpetual Funding Rates** | Top 10 contracts | **Top 100 contracts + Squeeze Score** |
| **Futures OI History** | 30 candles | **200 candles** |

---

## 1. Copy into Your MCP Config

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Free Tier (No Key)
```json
{
  "mcpServers": {
    "traderturks-crypto": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/traderturks-mcp/index.mjs"]
    }
  }
}
```

### Premium Tier (API Key)
```json
{
  "mcpServers": {
    "traderturks-crypto": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/traderturks-mcp/index.mjs"],
      "env": {
        "TRADERTURKS_API_KEY": "tt_live_YOUR_PREMIUM_KEY"
      }
    }
  }
}
```

---

## Tools (16 Live Crypto Intelligence Endpoints)

1. `get_hyperliquid_whales` — Hyperliquid on-chain whale positions & real liquidation prices
2. `get_exchange_arbitrage` — Live spot spreads across 8 exchanges (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX)
3. `get_crypto_scores` — 0–100 technical trend, RSI(14), RVOL & funding scores
4. `get_funding_rates` — Extreme 8h perpetual funding rates & squeeze scores
5. `get_liquidations_24h` — Live 24h Binance Futures forced long & short liquidations
6. `get_futures_oi_history` — Binance Futures Open Interest history series

7. `get_btc_cycle_signals` — 12 Bitcoin bull-peak cycle indicators & monthly/quarterly returns
8. `get_coinbase_premium` — Coinbase institutional premium, futures basis & stablecoin liquidity
9. `get_altcoin_season` — Altcoin Season Index, 500+ pair breadth & sector rotation
10. `get_funding_arbitrage` — Delta-neutral cross-exchange funding spreads & cash-and-carry APR
11. `get_unusual_oi_radar` — Unusual OI explosion radar & whale vs retail long/short delta

12. `get_news_sentiment` — Clean crypto-only news sentiment and verified headlines
13. `get_ai_consensus` — 3-brain AI consensus (news + ML + orderflow)
14. `get_smart_money_ict` — ICT/SMC X-Ray: BOS/CHoCH, FVG, order blocks, OTE, liquidity sweeps
15. `get_market_maker_risk` — Market-maker distribution and true-floor risk
16. `get_rocket_breakouts` — Pre-breakout Bollinger squeeze and volume scanner

---

## Example AI Prompts

- *"Where are the biggest Hyperliquid BTC and ETH whales getting liquidated right now?"*
- *"Show me the top live crypto arbitrage spreads across Binance, Bybit, OKX, and Gate."*
- *"Which altcoins have the highest technical score and negative funding short-squeeze setup?"*

---

## 3. Personal Premium MCP API Key

Premium members can generate up to 3 personal API keys to unlock 300 req/min and full market depth inside Claude, Cursor, or custom bots.

- **MCP Dashboard:** https://traderturks.com/mcp/en
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
