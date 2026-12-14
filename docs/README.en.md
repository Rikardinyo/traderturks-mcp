# TraderTurks Crypto Intelligence MCP Server

> **OPEN SOURCE MCP · FREE + PREMIUM TIERS** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Give any AI agent real-time Hyperliquid on-chain liquidation prices, 8-exchange arbitrage spreads, perpetual funding rates, and 0–100 crypto scores. Start free with zero API key, upgrade to Premium for 300 req/min & full market depth.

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

## Tools (6 Live Crypto Intelligence Endpoints)

1. `get_hyperliquid_whales` — Hyperliquid on-chain whale positions & real liquidation prices
2. `get_exchange_arbitrage` — Live spot spreads across 8 exchanges (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX)
3. `get_crypto_scores` — 0–100 technical trend, RSI(14), RVOL & funding scores
4. `get_funding_rates` — Extreme 8h perpetual funding rates & squeeze scores
5. `get_liquidations` — Live 24h Binance Futures forced long & short liquidations
6. `get_crypto_oi_history` — Binance Futures Open Interest history series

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
