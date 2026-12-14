<div dir="rtl">

# خادم TraderTurks للذكاء الاصطناعي والعملات الرقمية (MCP)

> **MCP مفتوح المصدر · مجاني + بريميوم** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

امنح وكلاء الذكاء الاصطناعي وصولاً فورياً لأسعار التصفية الحقيقية لحيتان Hyperliquid، والمراجحة بين 8 منصات، ومعدلات التمويل، وتقييمات التحليل الفني من 0 إلى 100. ابدأ مجاناً بدون مفتاح API أو ترقَّ إلى بريميوم.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/ar

---

## مقارنة المجاني مقابل بريميوم

| الميزة | مجاني | بريميوم |
|---|---|---|
| **حد الطلبات** | 15 طلباً / ساعة | **300 طلب / دقيقة** |
| **التقييمات الفنية** | أفضل 10 أزواج | **حتى 200 زوج** |
| **حيتان Hyperliquid** | أكبر 5 صفقات | **أكبر 50 + عنوان المحفظة والفلترة** |
| **مراجحة 8 منصات** | أفضل 5 فروقات | **أفضل 50 + الفارق الصافي** |
| **معدلات التمويل** | أهم 10 عقود | **أهم 100 عقد + مؤشر الضغط** |
| **تاريخ العقود المفتوحة OI** | 30 شمعة | **200 شمعة** |

---

## 1. الصق الإعداد في ملف MCP

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### مجاني (بدون مفتاح)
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

### بريميوم (مفتاح API)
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

## أمثلة أوامر للذكاء الاصطناعي

- *"أين توجد أسعار التصفية الحقيقية لأكبر حيتان BTC و ETH على Hyperliquid الآن؟"*
- *"أعرض لي أعلى فرص المراجحة الحية بين Binance و Bybit و OKX و Gate."*
- *"ما هي العملات البديلة ذات أعلى تقييم فني ومعدل تمويل سلبي اليوم؟"*

---

## 3. مفتاح API الشخصي لبريميوم

يمكن لأعضاء بريميوم إنشاء حتى 3 مفاتيح API شخصية لفتح 300 طلب في الدقيقة وبيانات السوق الكاملة.

- **MCP Dashboard:** https://traderturks.com/mcp/ar
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)

</div>
