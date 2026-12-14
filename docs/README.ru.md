# Крипто-аналитический MCP-сервер TraderTurks

> **OPEN SOURCE MCP · FREE + PREMIUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

Подключите ИИ-агента к реальным ценам ликвидации китов Hyperliquid, арбитражу на 8 биржах, ставкам фандинга и техническим скорам 0–100. Начните бесплатно без API-ключа или перейдите на Premium (300 запр./мин).

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/ru

---

## Сравнение Free и Premium

| Функция | Бесплатно | Premium |
|---|---|---|
| **Лимит запросов** | 15 запросов / час | **300 запросов / минуту** |
| **Технические скоры** | Топ 10 пар | **До 200 пар** |
| **Киты Hyperliquid** | Топ 5 позиций | **Топ 50 + Кошелек и Фильтр** |
| **Арбитраж 8 бирж** | Топ 5 спредов | **Топ 50 + Чистый спред** |
| **Ставки фандинга** | Топ 10 контрактов | **Топ 100 + Squeeze Score** |
| **История OI** | 30 свечей | **200 свечей** |

---

## 1. Вставьте в конфигурацию MCP

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Бесплатно (Без ключа)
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

### Premium (API-ключ)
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

## Примеры запросов для ИИ

- *"На каких ценах сейчас ликвидируются крупнейшие киты BTC и ETH на Hyperliquid?"*
- *"Покажи лучшие спреды крипто-арбитража между Binance, Bybit, OKX и Gate."*
- *"Какие альткоины имеют самый высокий технический скор и отрицательный фандинг?"*

---

## 3. Персональный Premium MCP API-ключ

Участники Premium могут создать персональные API-ключи для 300 запросов/мин и полной глубины рынка.

- **MCP Dashboard:** https://traderturks.com/mcp/ru
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
