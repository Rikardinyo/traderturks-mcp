# TraderTurks 크립토 인텔리전스 MCP 서버

> **오픈소스 MCP · 무료 + 프리미엄** · **CLAUDE · CURSOR · ANTIGRAVITY · WINDSURF**

AI 에이전트에 실시간 Hyperliquid 온체인 고래 실제 청산가, 8대 거래소 아비트라지, 펀딩비, 0–100 기술 점수를 연결하세요. API 키 없이 무료로 시작하고 Premium으로 분당 300회 호출과 전체 데이터를 이용하세요.

---

### 🌍 13 Languages
[English](./README.en.md) · [Türkçe](./README.tr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-CN.md) · [繁體中文 (台灣)](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [العربية](./README.ar.md) · [हिन्दी](./README.hi.md)

**Live Interactive Page & API Key Dashboard:** https://traderturks.com/mcp/ko

---

## 무료 vs. Premium 한도 비교

| 기능 | 무료 | Premium |
|---|---|---|
| **호출 한도** | 시간당 15회 | **분당 300회** |
| **크립토 기술 점수** | 상위 10개 페어 | **최대 200개 페어** |
| **Hyperliquid 고래** | 상위 5개 포지션 | **상위 50개 + 지갑/코인 필터** |
| **8대 거래소 차익거래** | 상위 5개 스프레드 | **상위 50개 + 순수익률** |
| **선물 펀딩비** | 상위 10개 계약 | **상위 100개 + 스퀴즈 점수** |
| **선물 OI 히스토리** | 30 캔들 | **200 캔들** |

---

## 1. MCP 설정에 붙여넣기

```bash
git clone https://github.com/Rikardinyo/traderturks-mcp.git
cd traderturks-mcp
node index.mjs
```

### 무료 (API 키 불필요)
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

### Premium (API 키)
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

## AI 프롬프트 예시

- *"지금 Hyperliquid에서 가장 큰 BTC 및 ETH 고래들의 실제 청산 가격은 어디인가요?"*
- *"Binance, Bybit, OKX, Gate 간 실시간 암호화폐 차익거래 상위 기회를 보여줘."*
- *"오늘 기술 점수가 가장 높고 음수 펀딩비 숏스퀴즈 가능성이 큰 알트코인은?"*

---

## 3. 개인 Premium MCP API 키

Premium 회원은 분당 300회 요청과 전체 시장 깊이를 여는 개인 API 키를 최대 3개 발급받을 수 있습니다.

- **MCP Dashboard:** https://traderturks.com/mcp/ko
- **Premium:** https://traderturks.com/planlar
- **Pro Crypto Terminal (209 Indicators):** https://traderturks.com/en/chart/BTCUSDT

## License
MIT © [TraderTurks](https://traderturks.com)
