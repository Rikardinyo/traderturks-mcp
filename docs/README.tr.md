# TraderTurks Kripto Zekâsı MCP Sunucusu (v2.3.0 — 46 Canlı Araç)

> **AÇIK KAYNAK MCP · ÜCRETSİZ + PREMİUM + B2B** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

AI ajanlarınıza 46 canlı kripto ve Order Flow aracı bağlayın: Footprint & TPO Piyasa Profili (`get_footprint_tpo_profile`), -100..+100 İbreli Akış Radarı & Stop-Avı Saati (`get_flow_radar_session_clock`), Doğal Dilden Pine v6 Strateji Derleyicisi (`build_pine_v6_strategy`), Google TimesFM 3.0 olasılık konileri, 5 Yıllık 500 Coin AI Arena, Hyperliquid gerçek balina likidasyonları ve 9 borsa arbitrajı. API anahtarsız ücretsiz başlayın (15/saat), Bireysel Premium (60/dk) veya B2B (300–1.000/dk) ile ölçekleyin.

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

## Tools (16 Live Crypto Intelligence Endpoints)

1. `get_hyperliquid_whales` — Hyperliquid on-chain whale positions & real liquidation prices
2. `get_exchange_arbitrage` — Live spot spreads across 8 exchanges (Binance, Bybit, OKX, Gate, KuCoin, Bitget, MEXC, HTX)
3. `get_crypto_scores` — 0–100 technical trend, RSI(14), RVOL & funding scores
4. `get_funding_rates` — Extreme 8h perpetual funding rates & squeeze scores
5. `get_liquidations_24h` — Live 24h Binance Futures forced long & short liquidations
6. `get_futures_oi_history` — Binance Futures Open Interest history series

7. `get_btc_cycle_signals` — 12 Bitcoin bull-peak cycle indicators & monthly/quarterly returns
8. `get_coinbase_premium` — Coinbase institutional premium, futures basis & stablecoin liquidity
9. `get_altcoin_season` — Altcoin Season Index, 500+ pair breadth & sector rotation
10. `get_funding_arbitrage` — Delta-neutral cross-exchange funding spreads & cash-and-carry APR
11. `get_unusual_oi_radar` — Unusual OI explosion radar & whale vs retail long/short delta

12. `get_news_sentiment` — Clean crypto-only news sentiment and verified headlines
13. `get_ai_consensus` — 3-brain AI consensus (news + ML + orderflow)
14. `get_smart_money_ict` — ICT/SMC X-Ray: BOS/CHoCH, FVG, order blocks, OTE, liquidity sweeps
15. `get_market_maker_risk` — Market-maker distribution and true-floor risk
16. `get_rocket_breakouts` — Pre-breakout Bollinger squeeze and volume scanner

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
