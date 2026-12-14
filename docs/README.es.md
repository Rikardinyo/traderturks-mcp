# Servidor MCP de Inteligencia Cripto TraderTurks

> **MCP CÓDIGO ABIERTO · GRATIS + PREMIUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Conecta cualquier agente IA en tiempo real a ballenas de Hyperliquid con liquidaciones reales, arbitraje entre 8 exchanges, tasas de funding y puntuaciones técnicas 0–100. Empieza gratis sin clave API o sube a Premium.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/es

---

## Límites Gratis vs. Premium

| Función | Gratis | Premium |
|---|---|---|
| **Límite de Consultas** | 15 peticiones / hora | **300 peticiones / minuto** |
| **Puntuaciones Técnicas** | Top 10 pares | **Hasta 200 pares** |
| **Ballenas Hyperliquid** | Top 5 posiciones | **Top 50 + Wallet y Filtro por Coin** |
| **Arbitraje 8 Exchanges** | Top 5 spreads | **Top 50 + Spread Neto** |
| **Tasas de Funding** | Top 10 contratos | **Top 100 + Índice Squeeze** |
| **Historial OI Futuros** | 30 velas | **200 velas** |

---

## 1. Pega en tu Configuración MCP

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Gratis (Sin Clave)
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

### Premium (Clave API)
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

## Ejemplos de Prompts IA

- *"¿Dónde se liquidan las mayores ballenas de BTC y ETH en Hyperliquid ahora mismo?"*
- *"Muéstrame los mayores spreads de arbitraje cripto entre Binance, Bybit, OKX y Gate."*
- *"¿Qué altcoins tienen mayor puntuación técnica y funding negativo hoy?"*

---

## 3. Clave API MCP Premium

Los miembros Premium pueden generar claves API personales para 300 peticiones/min y profundidad total del mercado.

- **MCP Dashboard:** https://traderturks.com/mcp/es
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
