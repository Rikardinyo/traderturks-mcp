# TraderTurks Krypto-Intelligenz MCP-Server

> **OPEN SOURCE MCP · FREE + PREMIUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Verbinde KI-Agenten direkt mit echten Hyperliquid-Liquidationspreisen, 8-Börsen-Arbitrage, Funding Rates und 0–100 Krypto-Scores. Kostenlos ohne API-Key starten oder mit Premium 300 Req/Min freischalten.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/de

---

## Free vs. Premium MCP Limits

| Funktion | Kostenlos | Premium |
|---|---|---|
| **Anfragelimit** | 15 Anfragen / Stunde | **300 Anfragen / Minute** |
| **Krypto-Scores** | Top 10 Paare | **Bis zu 200 Paare** |
| **Hyperliquid-Wale** | Top 5 Positionen | **Top 50 + Wallet & Filter** |
| **8-Börsen-Arbitrage** | Top 5 Spreads | **Top 50 + Netto-Spread** |
| **Funding Rates** | Top 10 Kontrakte | **Top 100 + Squeeze-Score** |
| **Futures OI-Verlauf** | 30 Kerzen | **200 Kerzen** |

---

## 1. In deine MCP-Konfiguration einfügen

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Kostenlos (Ohne Key)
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

### Premium (API-Key)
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

## Beispiel-Prompts für KI

- *"Wo liegen die echten Liquidationspreise der größten BTC- und ETH-Wale auf Hyperliquid?"*
- *"Zeige die höchsten Live-Arbitrage-Spreads zwischen Binance, Bybit, OKX und Gate."*
- *"Welche Altcoins haben den höchsten Score und ein negatives Funding-Short-Squeeze-Setup?"*

---

## 3. Persönlicher Premium MCP API-Key

Premium-Mitglieder können persönliche API-Keys für 300 Anfragen/Min und volle Markttiefe erstellen.

- **MCP Dashboard:** https://traderturks.com/mcp/de
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
