# TraderTurks Kripto Zekâsı MCP Sunucusu

> **AÇIK KAYNAK MCP · ÜCRETSİZ + PREMİUM** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

AI ajanlarınıza gerçek zamanlı Hyperliquid zincir üstü likidasyon fiyatları, 8 borsa arbitrajı, vadeli fonlama oranları ve 0–100 kripto teknik puanları verin. API anahtarsız ücretsiz başlayın, Premium ile dakikada 300 istek ve tam piyasa derinliği açın.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/tr

---

## Ücretsiz vs. Premium MCP Limitleri

| Özellik | Ücretsiz | Premium |
|---|---|---|
| **Sorgu Limiti** | Saatte 15 istek | **Dakikada 300 istek** |
| **Kripto Teknik Puanlar** | İlk 10 parite | **200 pariteye kadar** |
| **Hyperliquid Balinaları** | İlk 5 pozisyon | **İlk 50 + Cüzdan Adresi & Coin Filtresi** |
| **8 Borsa Arbitraj** | İlk 5 fark | **İlk 50 fırsat + Net Fark** |
| **Vadeli Fonlama Oranları** | İlk 10 sözleşme | **İlk 100 sözleşme + Sıkışma Puanı** |
| **Vadeli OI Geçmişi** | 30 mum | **200 mum** |

---

## 1. MCP Ayarınıza Yapıştırın

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### Ücretsiz (Anahtarsız)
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

### Premium (API Anahtarlı)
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

## Örnek AI Komutları

- *"Şu an Hyperliquid'de en büyük BTC ve ETH balinaları hangi fiyatta likit oluyor?"*
- *"Binance, Bybit, OKX ve Gate arasındaki en yüksek canlı kripto arbitrajlarını listele."*
- *"Teknik puanı en yüksek ve fonlaması negatif short-squeeze adayı altcoinler hangileri?"*

---

## 3. Kişisel Premium MCP API Anahtarınız

Premium üyeler dakikada 300 istek ve tam piyasa derinliği için en fazla 3 kişisel MCP API anahtarı oluşturabilir.

- **MCP Dashboard:** https://traderturks.com/mcp/tr
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
