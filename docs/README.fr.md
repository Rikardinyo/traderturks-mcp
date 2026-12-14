# Serveur MCP d'Intelligence Crypto TraderTurks

> **MCP OPEN SOURCE · GRATUIT + PREMIUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Connectez vos agents IA en direct aux prix de liquidation réels Hyperliquid, à l'arbitrage sur 8 exchanges, aux taux de funding et aux scores techniques 0–100. Gratuit sans clé API, ou Premium à 300 req/min.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/fr

---

## Limites Gratuit vs. Premium

| Fonctionnalité | Gratuit | Premium |
|---|---|---|
| **Limite de Requêtes** | 15 req / heure | **300 req / minute** |
| **Scores Techniques** | Top 10 paires | **Jusqu'à 200 paires** |
| **Baleines Hyperliquid** | Top 5 positions | **Top 50 + Adresse & Filtre** |
| **Arbitrage 8 Exchanges** | Top 5 écarts | **Top 50 + Écart Net** |
| **Taux de Funding** | Top 10 contrats | **Top 100 + Score Squeeze** |
| **Historique OI** | 30 bougies | **200 bougies** |

---

## 1. Collez dans votre Configuration MCP

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Gratuit (Sans Clé)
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

### Premium (Clé API)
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

## Exemples de Prompts IA

- *"Où les plus grosses baleines BTC et ETH sur Hyperliquid risquent-elles d'être liquidées ?"*
- *"Quels sont les plus grands écarts d'arbitrage entre Binance, Bybit, OKX et Gate ?"*
- *"Quels altcoins ont le meilleur score technique avec un funding négatif ?"*

---

## 3. Clé API MCP Premium

Les membres Premium génèrent leurs clés API personnelles pour 300 req/min et toute la profondeur du marché.

- **MCP Dashboard:** https://traderturks.com/mcp/fr
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
