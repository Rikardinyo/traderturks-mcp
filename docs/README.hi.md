# TraderTurks क्रिप्टो इंटेलिजेंस MCP सर्वर

> **ओपन सोर्स MCP · फ्री + प्रीमियम** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

अपने AI एजेंट को रियल-टाइम Hyperliquid ऑन-चेन लिक्विडेशन प्राइस, 8-एक्सचेंज आर्बिट्राज, फंडिंग रेट और 0–100 टेक्निकल स्कोर से जोड़ें। बिना API की के फ्री शुरू करें या 300 req/min के लिए प्रीमियम लें।

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/hi

---

## फ्री बनाम प्रीमियम MCP सीमाएँ

| फ़ीचर | फ्री | प्रीमियम |
|---|---|---|
| **रेट लिमिट** | 15 अनुरोध / घंटा | **300 अनुरोध / मिनट** |
| **क्रिप्टो टेक्निकल स्कोर** | टॉप 10 पेयर | **200 पेयर तक** |
| **Hyperliquid व्हेल** | टॉप 5 पोज़िशन | **टॉप 50 + वॉलेट और कॉइन फ़िल्टर** |
| **8-एक्सचेंज आर्बिट्राज** | टॉप 5 स्प्रेड | **टॉप 50 + नेट स्प्रेड** |
| **फंडिंग रेट्स** | टॉप 10 कॉन्ट्रैक्ट | **टॉप 100 + स्क्वीज़ स्कोर** |
| **फ़्यूचर्स OI हिस्ट्री** | 30 कैंडल | **200 कैंडल** |

---

## 1. अपनी MCP कॉन्फ़िग में पेस्ट करें

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### फ्री टियर (बिना Key)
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

### प्रीमियम (API Key)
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

## AI प्रॉम्प्ट उदाहरण

- *"अभी Hyperliquid पर सबसे बड़े BTC और ETH व्हेल किस कीमत पर लिक्विडेट हो रहे हैं?"*
- *"Binance, Bybit, OKX और Gate के बीच लाइव सबसे बड़ा क्रिप्टो आर्बिट्राज दिखाओ।"*
- *"आज किन ऑल्टकॉइन का टेक्निकल स्कोर सबसे अधिक और फंडिंग नेगेटिव है?"*

---

## 3. व्यक्तिगत प्रीमियम MCP API Key

प्रीमियम सदस्य 300 अनुरोध/मिनट और पूर्ण मार्केट डेटा के लिए 3 व्यक्तिगत API Key बना सकते हैं।

- **MCP Dashboard:** https://traderturks.com/mcp/hi
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
