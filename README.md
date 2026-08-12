# AEGIS — AI Trading Intelligence Terminal

A full-stack, real-time algorithmic trading dashboard combining live market simulation, a machine-learning buy/sell confidence engine, and portfolio risk management — built to demonstrate production-grade real-time systems architecture.
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/c6c9e153-fbd6-4295-88fe-e4acd58631a9" />

![status](https://img.shields.io/badge/status-active--development-blue)
![frontend](https://img.shields.io/badge/frontend-Next.js%2013-black)
![backend](https://img.shields.io/badge/backend-FastAPI-009688)
![ml](https://img.shields.io/badge/ML-Random%20Forest-orange)
![language](https://img.shields.io/badge/TypeScript-98.5%25-3178c6)

---

## Overview

AEGIS streams simulated live market prices from a Python backend to a Next.js dashboard over WebSockets, running every position through a Random Forest model in real time to generate buy-confidence scores and BUY / HOLD / SELL recommendations — all reflected instantly across the UI without a page refresh.

This is a two-repository project:
- **Frontend** (this repo) — [trade-control](https://github.com/JAYANTPARIHAR-CODER/trade-control)
- **Backend** — [aegis-backend](https://github.com/JAYANTPARIHAR-CODER/aegis-backend)

---

## Screenshots

**Dashboard — live portfolio value, P&L, and AI confidence**
![Dashboard](./docs/screenshots/dashboard.png)

**Trading Signals — Random Forest confidence + BUY/HOLD/SELL recommendation**
![Trading Signals](./docs/screenshots/trading-signals.png)

**Portfolio — live per-position P&L and buy confidence**
![Portfolio](./docs/screenshots/portfolio.png)

**Risk Engine — risk/reward breakdown with Emergency Liquidate**
![Risk Engine](./docs/screenshots/risk-engine.png)

*(Add your screenshots to `docs/screenshots/` and update paths above.)*

---

## Architecture

```
                    ┌─────────────────────────┐
                    │   Price Simulator        │
                    │   (price_engine.py)      │
                    │   random walk per ticker │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │   Feature Engineering     │
                    │   Return · MA5 · MA10     │
                    │   MACD · RSI · Volatility │
                    │   Momentum                │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │   Random Forest Model     │
                    │   (buy_sell_model.pkl)    │
                    │   → Buy Confidence %      │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │   FastAPI + WebSocket     │
                    │   /ws/price (1s interval) │
                    │   /api/liquidate          │
                    │   /api/reset              │
                    └────────────┬─────────────┘
                                 │  ws://localhost:8000/ws/price
                    ┌────────────▼─────────────┐
                    │   useLivePrice() hook     │
                    │   Next.js WebSocket client│
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │   Zustand Store           │
                    │   positions · portfolio   │
                    │   value · buyConfidence   │
                    └────────────┬─────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                   ▼
        Dashboard          Trading Signals      Portfolio / Orders
        Hero Cards         AI Recommendation    Live P&L Table
```

---

## Features

### Live Data Pipeline
- Simulated multi-ticker price feed (AAPL, MSFT, NVDA, SPY, TSLA), updating every second via WebSocket
- Zero polling — all updates pushed from backend to frontend in real time
- Live portfolio value, computed as the true sum of `qty × currentPrice` across all positions

### Machine Learning
- Random Forest classifier trained on 7 engineered features: **return, MA5, MA10, MACD, RSI, volatility, momentum**
- Per-ticker live buy-confidence score, recalculated on every price tick
- Aggregate confidence displayed on Dashboard with dynamic **BUY / HOLD / SELL** badge

### Risk Management
- Risk Engine panel with per-ticker risk/reward breakdown (entry, take-profit levels, stop-loss, R:R ratio)
- **Emergency Liquidate** — real backend action (`POST /api/liquidate`) that freezes all live price updates
- **Reset Portfolio** — real backend action (`POST /api/reset`) that resumes trading

### Dashboard
- Portfolio Value, Daily Profit, Active Positions, Buy Confidence — all live
- Open Positions table with live Current Price, P&L, and per-ticker Buy Confidence
- Portfolio Allocation donut chart
- Multi-page routing: Dashboard, Portfolio, Analytics, Trading Signals, Risk Engine, Orders

### Design
- Dark glassmorphism theme, inspired by Bloomberg Terminal, Linear, and Apple visionOS
- Framer Motion micro-interactions throughout
- Fully responsive, built with Tailwind CSS + shadcn/ui

---

## Tech Stack

**Frontend**
- Next.js 13 (App Router) · TypeScript
- Tailwind CSS + shadcn/ui
- Zustand — global state management
- Recharts — live charts
- Framer Motion — animations

**Backend**
- FastAPI (Python) · Uvicorn
- WebSockets — real-time price + ML confidence streaming
- scikit-learn — Random Forest classifier

**ML Pipeline**
- Features: Return, MA5, MA10, MACD, RSI (14), Volatility, Momentum
- Model: `RandomForestClassifier(n_estimators=100, max_depth=5)`
- Output: per-ticker buy probability (0–100%)

---

## Project Structure

```
project/                          # frontend (this repo)
├── app/
│   ├── page.tsx                  # Dashboard
│   ├── portfolio/
│   ├── analytics/
│   ├── trading-signals/
│   ├── risk-engine/
│   ├── orders/
│   └── store/
│       └── portfolio-store.ts    # Zustand store
├── components/
│   └── aegis/                    # HeroCards, OpenPositions, RiskEnginePanel, etc.
├── hooks/
│   └── use-live-price.ts         # WebSocket client hook
└── lib/

aegis-backend/                    # backend (separate repo)
├── main.py                       # FastAPI app + WebSocket + REST endpoints
├── price_engine.py               # Price simulation + feature engineering
├── ml_service.py                 # Model loading + prediction
├── buy_sell_model.pkl            # Trained Random Forest model
└── requirements.txt
```

---

## Getting Started

### 1. Backend

```bash
cd aegis-backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS/Linux

pip install -r requirements.txt

uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Backend runs at `http://localhost:8000`. Interactive API docs at `http://localhost:8000/docs`.

### 2. Frontend

```bash
cd project
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Both servers must run simultaneously** for live data to flow.

---

## API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Health check |
| `/ws/price` | WebSocket | Streams `{ symbol: { price, buyConfidence } }` every second |
| `/api/liquidate` | POST | Locks the portfolio, freezes all price updates |
| `/api/reset` | POST | Unlocks the portfolio, resumes live updates |

---

## Roadmap

- [x] Real-time multi-ticker price simulation
- [x] WebSocket streaming (no polling)
- [x] Zustand global state
- [x] Random Forest ML model with 7 engineered features
- [x] Live per-position buy confidence
- [x] Emergency Liquidate / Reset backend actions
- [ ] Live progress-to-target indicator in Risk Engine
- [ ] Real market data integration (Yahoo Finance / Alpha Vantage)
- [ ] Trade history log
- [ ] Docker Compose for one-command startup
- [ ] Deployment: Vercel (frontend) + Railway/Render (backend)

---

## License

Private project — not currently licensed for reuse.
