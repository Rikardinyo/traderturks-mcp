# TraderTurks 加密貨幣情報 MCP 伺服器

> **開源 MCP · 免費版 + PREMIUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

讓你的 AI 代理即時讀取 Hyperliquid 鏈上巨鯨真實清算價格、8大交易所價差套利、永續資金費率與 0–100 技術評分。免 API 金鑰立即免費體驗，升級 Premium 解鎖每分鐘 300 次查詢。

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/zh-TW

---

## 免費版 vs. Premium 額度比較

| 功能 | 免費版 | Premium 專業版 |
|---|---|---|
| **查詢頻率限制** | 每小時 15 次 | **每分鐘 300 次** |
| **技術綜合評分** | 前 10 交易對 | **最多 200 交易對** |
| **Hyperliquid 鏈上巨鯨** | 前 5 大倉位 | **前 50 倉位 + 錢包地址與幣種篩選** |
| **8 大交易所套利** | 前 5 價差 | **前 50 機會 + 淨價差** |
| **永續合約資金費率** | 前 10 合約 | **前 100 合約 + 軋空分數** |
| **期貨 OI 歷史資料** | 30 根 K 線 | **200 根 K 線** |

---

## 1. 貼上至你的 MCP 設定檔

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### 免費版（免金鑰）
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

### Premium（API 金鑰）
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

## AI 提問範例

- *"目前 Hyperliquid 上最大的 BTC 和 ETH 巨鯨真實清算價格在哪裡？"*
- *"顯示 Binance、Bybit、OKX 與 Gate 之間即時價差最大的套利機會。"*
- *"今天哪些山寨幣技術評分最高且有負資金費率軋空機會？"*

---

## 3. 個人 Premium MCP API 金鑰

Premium 會員可建立個人 API 金鑰，解鎖每分鐘 300 次高頻查詢與完整市場深度。

- **MCP Dashboard:** https://traderturks.com/mcp/zh-TW
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
