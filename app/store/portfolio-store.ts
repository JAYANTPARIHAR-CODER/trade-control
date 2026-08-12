import { create } from 'zustand';

export interface Position {
  symbol: string;
  side: 'BUY' | 'SELL';
  qty: number;
  entryPrice: number;
  currentPrice: number;
  buyConfidence: number;
}

interface PortfolioState {
  portfolioValue: number;
  dailyProfit: number;
  dailyProfitPercent: number;
  activePositionsCount: number;

  // Overall ML confidence
  buyConfidence: number;

  positions: Position[];

  setPortfolioValue: (v: number) => void;
  setDailyProfit: (v: number, percent: number) => void;
  setBuyConfidence: (v: number) => void;
  setPositions: (positions: Position[]) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolioValue: 250480,
  dailyProfit: 1240,
  dailyProfitPercent: 0.49,
  activePositionsCount: 5,

  // Initial confidence before WebSocket data arrives
  buyConfidence: 50,

  positions: [
    {
      symbol: 'AAPL',
      side: 'BUY',
      qty: 150,
      entryPrice: 172.34,
      currentPrice: 189.56,
      buyConfidence: 50,
    },
    {
      symbol: 'MSFT',
      side: 'BUY',
      qty: 80,
      entryPrice: 378.12,
      currentPrice: 415.82,
      buyConfidence: 50,
    },
    {
      symbol: 'NVDA',
      side: 'BUY',
      qty: 45,
      entryPrice: 612.44,
      currentPrice: 875.35,
      buyConfidence: 50,
    },
    {
      symbol: 'SPY',
      side: 'BUY',
      qty: 200,
      entryPrice: 498.20,
      currentPrice: 521.34,
      buyConfidence: 50,
    },
    {
      symbol: 'TSLA',
      side: 'SELL',
      qty: 60,
      entryPrice: 248.50,
      currentPrice: 218.32,
      buyConfidence: 50,
    },
  ],

  setPortfolioValue: (v) =>
    set({
      portfolioValue: v,
    }),

  setDailyProfit: (v, percent) =>
    set({
      dailyProfit: v,
      dailyProfitPercent: percent,
    }),

  // Update overall ML confidence
  setBuyConfidence: (v) =>
    set({
      buyConfidence: v,
    }),

  setPositions: (positions) =>
    set({
      positions,
    }),
}));

export function calculatePortfolioValue(
  positions: Position[],
  cash: number = 12500
): number {
  const positionsValue = positions.reduce(
    (sum, p) => sum + p.qty * p.currentPrice,
    0
  );

  return positionsValue + cash;
}