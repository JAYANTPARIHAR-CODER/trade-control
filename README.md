AEGIS — AI Algorithmic Trading Dashboard

A premium, full-stack trading intelligence terminal combining real-time portfolio analytics, AI-driven trade signals, and risk management — built to look and feel like a production fintech product (Bloomberg Terminal × Linear × Apple visionOS aesthetic).

Show Image
Show Image
Show Image


Overview

AEGIS is being built feature-by-feature as a portfolio project demonstrating real-time systems, modern frontend architecture, and (upcoming) AI/ML-driven trading signals with a Python backend.

Current state: Frontend dashboard UI complete with mock data. Backend, WebSocket live pricing, and ML model integration are in progress.


Features

✅ Done


Full dashboard UI — portfolio value, daily P&L, active positions, AI confidence cards
Live market price chart & portfolio growth chart (Recharts)
Portfolio allocation donut chart
Open positions table (symbol, side, qty, entry/current price, P&L)
AI Intelligence panel (buy confidence, sentiment, volatility index)
Risk Engine panel (emergency liquidate, risk meter, exposure gauge)
Activity timeline feed
Multi-page routing: Dashboard, Portfolio, Analytics, Trading Signals, Risk Engine, Orders
Dark glassmorphism theme, fully responsive layout


🚧 In Progress


Zustand global state management
FastAPI backend (Python)
Simulated live price engine via WebSocket
Real-time price updates without refresh


📋 Planned


ML-based buy/sell signal prediction (Logistic Regression → Random Forest → XGBoost)
Portfolio P&L calculation engine
Emergency Liquidate action (backend-triggered)
Deployment: Frontend → Vercel/Netlify, Backend → Railway/Render



Tech Stack

Frontend


Next.js 13 (App Router)
TypeScript
Tailwind CSS + shadcn/ui
Recharts (charts)
Framer Motion (animations)
Zustand (state management)


Backend (planned)


FastAPI (Python)
WebSockets (real-time price streaming)
Scikit-learn / XGBoost (ML trade signal prediction)


Deployment


Netlify (frontend, see netlify.toml)



Project Structure

aegis/
├── app/                      # Next.js App Router pages
│   ├── page.tsx              # Dashboard
│   ├── portfolio/
│   ├── analytics/
│   ├── trading-signals/
│   ├── risk-engine/
│   └── orders/
├── components/
│   ├── aegis/                # Feature components (charts, panels, nav)
│   └── ui/                   # shadcn/ui primitives
├── store/                    # Zustand stores (in progress)
├── lib/
├── hooks/
└── backend/                  # FastAPI service (planned)
    ├── main.py
    ├── routes.py
    ├── models.py
    └── ml/


Getting Started

bash# Install dependencies
npm install

# Run the dev server
npm run dev

Open http://localhost:3000.


Roadmap


Build dashboard UI with mock data
Wire up multi-page routing
Add Zustand for centralized state
Build FastAPI backend + simulated price feed
Connect frontend to backend via WebSocket for live prices
Add portfolio P&L calculation from live prices
Train and integrate ML buy/sell signal model
Build Risk Engine backend logic (emergency liquidate)
Deploy frontend + backend


