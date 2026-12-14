# TraderTurks 加密货币情报 MCP 服务器

> **开源 MCP · 免费版 + 专业版** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

为 AI 智能体提供实时 Hyperliquid 链上巨鲸真实清算价格、8大交易所现货套利、永续合约资金费率及 0–100 技术评分。无需 API 密钥即可免费试用，升级 Premium 解锁每分钟 300 次请求与完整市场深度。

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/zh

---

## 免费版 vs. Premium 额度对比

| 功能 | 免费版 | Premium 专业版 |
|---|---|---|
| **请求速率限制** | 每小时 15 次 | **每分钟 300 次** |
| **技术综合评分** | 前 10 交易对 | **最多 200 交易对** |
| **Hyperliquid 链上巨鲸** | 前 5 大仓位 | **前 50 仓位 + 钱包地址与币种筛选** |
| **8 大交易所套利** | 前 5 价差 | **前 50 机会 + 净收益率** |
| **永续合约资金费率** | 前 10 合约 | **前 100 合约 + 轧空评分** |
| **合约持仓量 OI 历史** | 30 根 K 线 | **200 根 K 线** |

---

## 1. 复制到你的 MCP 配置文件

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### 免费版（无需密钥）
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

### Premium（API 密钥）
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

## AI 提示词示例

- *"现在 Hyperliquid 上最大的 BTC 和 ETH 巨鲸真实清算价格在哪里？"*
- *"列出 Binance、Bybit、OKX 和 Gate 之间实时价差最高的加密货币套利机会。"*
- *"哪些山寨币今天技术评分最高且具备负资金费率轧空形态？"*

---

## 3. 个人 Premium MCP API 密钥

Premium 会员可生成最多 3 个个人 API 密钥，享受每分钟 300 次高频查询与完整深度数据。

- **MCP Dashboard:** https://traderturks.com/mcp/zh
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
