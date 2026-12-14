# TraderTurks 暗号資産インテリジェンス MCP サーバー

> **オープンソース MCP · 無料 + プレミアム** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

AIエージェントにHyperliquidのオンチェーン実清算価格、8取引所アービトラージ、資金調達率、0〜100テクニカルスコアをリアルタイム供給。APIキー不要で無料開始、Premiumで毎分300リクエスト＆全市場データを解放。

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/ja

---

## 無料版 vs. Premium 比較

| 機能 | 無料版 | Premium |
|---|---|---|
| **レート制限** | 15 回 / 時間 | **300 回 / 分** |
| **テクニカルスコア** | 上位 10 ペア | **最大 200 ペア** |
| **Hyperliquid クジラ** | 上位 5 ポジション | **上位 50 + ウォレット＆銘柄フィルタ** |
| **8取引所アービトラージ** | 上位 5 スプレッド | **上位 50 + 純スプレッド** |
| **資金調達率** | 上位 10 銘柄 | **上位 100 + スクイーズスコア** |
| **先物 OI 履歴** | 30 本 | **200 本** |

---

## 1. MCP設定ファイルに貼り付け

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### 無料プラン（キー不要）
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

### Premium（APIキー）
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

## AIプロンプト例

- *"現在Hyperliquidで最大のBTCとETHのクジラはどこで清算されますか？"*
- *"Binance・Bybit・OKX・Gate間で最大の暗号資産アービトラージ差を表示して。"*
- *"テクニカルスコアが最も高く、マイナス資金調達率のショートスクイーズ候補は？"*

---

## 3. 個人用 Premium MCP APIキー

Premium会員は毎分300リクエストと全市場データを利用できる専用APIキーを発行できます。

- **MCP Dashboard:** https://traderturks.com/mcp/ja
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
