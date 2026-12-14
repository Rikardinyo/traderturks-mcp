# Servidor MCP de Inteligência Cripto TraderTurks

> **MCP OPEN SOURCE · GRÁTIS + PREMIUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Dê ao seu agente de IA acesso ao vivo às liquidações reais da Hyperliquid, arbitragem entre 8 exchanges, taxas de funding e pontuação técnica 0–100. Comece grátis sem chave de API ou faça upgrade para Premium.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/pt

---

## Limites Grátis vs. Premium

| Recurso | Grátis | Premium |
|---|---|---|
| **Limite de Requisições** | 15 req / hora | **300 req / minuto** |
| **Pontuação Técnica** | Top 10 pares | **Até 200 pares** |
| **Baleias Hyperliquid** | Top 5 posições | **Top 50 + Carteira e Filtro** |
| **Arbitragem 8 Exchanges** | Top 5 spreads | **Top 50 + Spread Líquido** |
| **Funding Rates** | Top 10 contratos | **Top 100 + Squeeze Score** |
| **Histórico de OI** | 30 candles | **200 candles** |

---

## 1. Cole na sua Configuração MCP

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Grátis (Sem Chave)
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

### Premium (Chave API)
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

## Exemplos de Prompts IA

- *"Onde as maiores baleias de BTC e ETH na Hyperliquid estão sendo liquidadas agora?"*
- *"Mostre os maiores spreads de arbitragem cripto entre Binance, Bybit, OKX e Gate."*
- *"Quais altcoins têm maior pontuação técnica e potencial de short squeeze hoje?"*

---

## 3. Chave API MCP Premium

Membros Premium podem gerar chaves pessoais para 300 req/min e profundidade completa do mercado.

- **MCP Dashboard:** https://traderturks.com/mcp/pt
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
