import { create } from 'zustand';

export interface Position {
  symbol: string;
  side: 'BUY' | 'SELL';
  qty: number;
  entryPrice: number;
  currentPrice: number;
}

interface PortfolioState {
  portfolioValue: number;
  dailyProfit: number;
  dailyProfitPercent: number;
  activePositionsCount: number;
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
  activePositionsCount: 12,
  buyConfidence: 82,
  positions: [
    { symbol: 'AAPL', side: 'BUY', qty: 150, entryPrice: 172.34, currentPrice: 189.56 },
    { symbol: 'MSFT', side: 'BUY', qty: 80, entryPrice: 378.12, currentPrice: 415.82 },
    { symbol: 'NVDA', side: 'BUY', qty: 45, entryPrice: 612.44, currentPrice: 875.35 },
    { symbol: 'SPY', side: 'BUY', qty: 200, entryPrice: 498.20, currentPrice: 521.34 },
    { symbol: 'TSLA', side: 'SELL', qty: 60, entryPrice: 248.50, currentPrice: 218.32 },
  ],

  setPortfolioValue: (v) => set({ portfolioValue: v }),
  setDailyProfit: (v, percent) => set({ dailyProfit: v, dailyProfitPercent: percent }),
  setBuyConfidence: (v) => set({ buyConfidence: v }),
  setPositions: (positions) => set({ positions }),
}));
export function calculatePortfolioValue(positions: Position[], cash: number = 12500): number {
  const positionsValue = positions.reduce((sum, p) => {
    return sum + p.qty * p.currentPrice;
  }, 0);
  return positionsValue + cash;
}