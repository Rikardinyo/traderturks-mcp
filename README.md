<div align="center">

# TraderTurks Crypto Intelligence MCP Server

**Real-time Crypto Market Intelligence for Claude, Cursor, Antigravity, Windsurf & AI Agents**

*Hyperliquid On-Chain Real Liquidation Whales · 8-Exchange Spot Arbitrage · Perpetual Funding Rates · 24h Forced Liquidations · 0–100 Technical Scores · Futures OI History*

[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18-3b82f6.svg)](https://nodejs.org)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-8b5cf6.svg)](./package.json)
[![MCP Protocol](https://img.shields.io/badge/MCP-JSON--RPC%202.0-f59e0b.svg)](https://modelcontextprotocol.io)
[![Live Portal](https://img.shields.io/badge/Live%20Portal-traderturks.com%2Fmcp-ef4444.svg)](https://traderturks.com/mcp/en)
[![Glama MCP](https://glama.ai/mcp/servers/Rikardinyo/traderturks-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Rikardinyo/traderturks-mcp)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Active-10b981.svg)](https://registry.modelcontextprotocol.io/v0/servers?search=traderturks)

---

### 🔍 Try Online & Inspect Before Installing

You can inspect **TraderTurks Crypto MCP** on [Glama MCP Directory](https://glama.ai/mcp/servers/Rikardinyo/traderturks-mcp) (or its [Remote Connector page](https://glama.ai/mcp/connectors/io.github.Rikardinyo/traderturks-mcp)) to browse all 6 tools, check the server quality score, and test live tool calls directly in your browser using the [Glama MCP Inspector](https://glama.ai/mcp/inspector) — or test directly on [traderturks.com/mcp/en](https://traderturks.com/mcp/en).

---

### 🌍 Read This Guide in 13 Languages

[**English**](./docs/README.en.md) · [**Türkçe**](./docs/README.tr.md) · [**Español**](./docs/README.es.md) · [**Português**](./docs/README.pt.md) · [**Français**](./docs/README.fr.md) · [**Deutsch**](./docs/README.de.md) · [**Русский**](./docs/README.ru.md) · [**简体中文**](./docs/README.zh-CN.md) · [**繁體中文 (台灣)**](./docs/README.zh-TW.md) · [**日本語**](./docs/README.ja.md) · [**한국어**](./docs/README.ko.md) · [**العربية**](./docs/README.ar.md) · [**हिन्दी**](./docs/README.hi.md)

**Interactive Browser Tester & API Key Dashboard:** [traderturks.com/mcp/en](https://traderturks.com/mcp/en)

</div>

---

## Why TraderTurks MCP?

Most crypto AI plugins only return basic spot prices. **TraderTurks MCP** gives your AI agent institutional-grade derivatives and cross-exchange intelligence directly from our live, sub-30ms crypto engine — with **zero npm dependencies** and **zero API key required to start**:

- **Real Hyperliquid On-Chain Liquidations (Not Models):** Exact whale size, leverage, entry price, and the real price at which the exchange liquidates each position.
- **8-Exchange Live Spot Arbitrage:** Live price spreads across **Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, and HTX**.
- **0–100 Composite Crypto Scores:** Technical trend, RSI(14), relative volume (RVOL), and perpetual funding rate across 600+ pairs.
- **Perpetual Funding Rates & Squeeze Radar:** Identify overcrowded longs/shorts before violent squeezes.
- **24h Forced Liquidations & Futures Open Interest History:** Track rekt cascades and OI build-ups across any USDT perpetual.

---

## Free vs. Premium Tiers

Start immediately on the **Free Tier** with zero signup. Upgrade to **TraderTurks Premium** to generate a personal `tt_live_...` API key at [traderturks.com/mcp/en](https://traderturks.com/mcp/en) and unlock 300 req/min + full market depth.

| Feature | Free Tier (No API Key) | Premium Tier (`TRADERTURKS_API_KEY`) |
|---|---|---|
| **Rate Limit** | **15 requests / hour** per IP | **300 requests / minute** |
| **`get_crypto_scores`** | Top 10 pairs | Up to **200 pairs** |
| **`get_hyperliquid_whales`** | Top 5 positions | Top **50 positions** + Wallet Address & Coin Filter |
| **`get_exchange_arbitrage`** | Top 5 spreads | Top **50 spreads** + Net Spread |
| **`get_funding_rates`** | Top 10 contracts | Top **100 contracts** + Squeeze Score |
| **`get_liquidations`** | Top 5 coins | Top **30 coins** |
| **`get_crypto_oi_history`** | 30 candles | **200 candles** |
| **Price** | **Free Forever** | Included with [TraderTurks Premium](https://traderturks.com/planlar) |

---

## Quick Installation

### 1. Run Directly from GitHub (Zero Dependencies, Node >= 18)

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### 2. Claude Desktop Configuration

Edit your Claude Desktop config file:
- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

#### Free Tier (Zero API Key)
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

#### Premium Tier (300 req/min + Full Depth)
```json
{
  "mcpServers": {
    "traderturks-crypto": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/traderturks-mcp/index.mjs"],
      "env": {
        "TRADERTURKS_API_KEY": "tt_live_YOUR_PERSONAL_KEY"
      }
    }
  }
}
```

*(If published via npm, replace `"command": "node", "args": [...]` with `"command": "npx", "args": ["-y", "traderturks-mcp"]`.)*

### 3. Cursor IDE / Windsurf / Google Antigravity

Add the same `mcpServers` block into `.cursor/mcp.json` (Cursor), `~/.codeium/windsurf/mcp_config.json` (Windsurf), or your Antigravity MCP configuration, then reload.

---

## Tool Reference (6 Live Tools)

### 1. `get_hyperliquid_whales`
Returns live Hyperliquid on-chain whale positions, market lean, and **real exchange liquidation prices**.
- **Parameters:** `coin` *(optional string, Premium tier — e.g. `"BTC"`, `"ETH"`, `"SOL"`)*
- **Example output:**
```json
{
  "tier": "free",
  "rateLimit": "15 req/hour",
  "positions": [
    {
      "coin": "BTC",
      "side": "LONG",
      "sizeUsd": 14820000,
      "leverage": 20,
      "entryPrice": 86410.5,
      "realLiquidationPrice": 82390.2,
      "unrealizedPnlUsd": 412500
    }
  ]
}
```

### 2. `get_exchange_arbitrage`
Returns the highest live spot crypto spreads across **Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, and HTX**.
- **Parameters:** None

### 3. `get_crypto_scores`
Returns 0–100 composite crypto technical scores combining trend alignment, RSI(14), relative volume (RVOL), 24h change, and 8h funding rate.
- **Parameters:** `limit` *(optional number — Free: 10, Premium: 1–200)*

### 4. `get_funding_rates`
Returns the most extreme 8-hour perpetual futures funding rates and long/short squeeze scores.
- **Parameters:** None

### 5. `get_liquidations`
Returns live 24-hour Binance Futures forced long/short liquidation totals and top liquidated coins.
- **Parameters:** None

### 6. `get_crypto_oi_history`
Returns Binance Futures Open Interest history series for any USDT perpetual contract.
- **Parameters:**
  - `symbol` *(string, default `"BTCUSDT"`)*
  - `interval` *(`"5m" | "15m" | "30m" | "1h" | "4h" | "1d"`, default `"1h"`)*

---

## Example Prompts to Ask Your AI Agent

- *"Where are the biggest Hyperliquid BTC and ETH whales getting liquidated right now?"*
- *"Scan the top live crypto arbitrage spreads across Binance, Bybit, OKX, and Gate."*
- *"Which altcoins have the highest technical score and negative funding short-squeeze setups today?"*
- *"Compare 24h long vs short liquidations and fetch 1h Open Interest history for SOLUSDT."*

---

## Security & Architecture

- **Zero External Dependencies:** Pure Node.js ESM (`node:readline` + native `fetch`). Zero third-party npm packages to audit.
- **Read-Only Market Data:** Never asks for exchange keys, wallet seed phrases, or trading permissions.
- **Hashed API Keys:** Personal Premium keys (`tt_live_...`) are stored exclusively as SHA-256 hashes on TraderTurks servers and can be revoked in 1 click at [traderturks.com/mcp/en](https://traderturks.com/mcp/en).

---

## Explore TraderTurks Platform

- **Pro Crypto Terminal (209 Indicators & 8 Exchanges):** [traderturks.com/en/chart/BTCUSDT](https://traderturks.com/en/chart/BTCUSDT)
- **Free 500-Coin Pine Script Screener:** [traderturks.com/en/pine-screener](https://traderturks.com/en/pine-screener)
- **Hyperliquid On-Chain Whales:** [traderturks.com/en/whales](https://traderturks.com/en/whales)
- **60-Second Daily Crypto Replay Arena:** [traderturks.com/en/arena](https://traderturks.com/en/arena)
- **Verified Immutable Trade Call Cards:** [traderturks.com/en/calls](https://traderturks.com/en/calls)
- **Free Embeddable Crypto Widgets:** [traderturks.com/en/widgets](https://traderturks.com/en/widgets)

## License

MIT © [TraderTurks](https://traderturks.com)
