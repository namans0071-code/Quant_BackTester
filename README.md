# QuantSim v2.0 — Quantitative Stock Market Strategy Backtester

A full-stack desktop & web quantitative stock market strategy backtester built with **Python 3**, **FastAPI**, **NumPy**, **pandas**, **yfinance**, **PySide6**, **React + TypeScript**, **ShadCN UI**, and **TradingView Lightweight Charts v5**.

---

## 📦 Architecture & Modules

| Module | Folder | Responsibility | Documentation |
| :--- | :--- | :--- | :--- |
| **Frontend UI** | [`frontend/`](./frontend) | **ShadCN UI Workstation** (React + Tailwind + Radix primitives, `Ctrl+K` Command Palette, Theme Switcher, KPI Cards, Trade Log & Leaderboard) | [frontend/README.md](./frontend/README.md) |
| **Strategies** | [`strategies/`](./strategies) | **5 Quantitative Trading Strategies** & `BaseStrategy` ABC | [strategies/README.md](./strategies/README.md) |
| **Market Data & Charts** | [`market_data/`](./market_data) | **Finance API & Charts Integration** (`yfinance`, Yahoo Search, CSV Cache, JSON Serializer & TradingView Lightweight Charts v5 React components) | [market_data/README.md](./market_data/README.md) |
| **Backend & App Bridge** | [`backend/`](./backend) | **Backend Engine & API Server** (Metrics math, `BacktestEngine`, FastAPI REST server & PySide6 native desktop shell) | [backend/README.md](./backend/README.md) |

---

## 🚀 How to Run

1. Install Python dependencies (use `requirements-desktop.txt` for the PySide6 desktop app, or `requirements.txt` for the web/API server only):
   ```bash
   pip install -r requirements-desktop.txt
   ```
2. Launch the native desktop app (starts FastAPI locally + opens PySide6 window):
   ```bash
   python main.py
   ```
   Or open directly in your default web browser:
   ```bash
   python main.py --browser
   ```
3. *(Optional, only if editing `frontend/src/` or `market_data/charts/`)* Rebuild the ShadCN frontend bundle:
   ```bash
   cd frontend && npm install && npm run build
   ```
4. Run full automated verification (API endpoints, all 5 strategies, and desktop shell):
   ```bash
   python -m pytest -v
   ```
