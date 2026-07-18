export interface Position {
  id: string;
  ticker: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
}

export interface HeroCard {
  id: string;
  title: string;
  value: string;
  change: string;
  changePercent: number;
  icon: string;
  color: 'emerald' | 'blue' | 'red' | 'purple';
  sparkline: number[];
}

export interface AISignal {
  id: string;
  label: string;
  sublabel: string;
  value: string;
  status: 'positive' | 'negative' | 'neutral';
  color: string;
}

export interface ActivityEvent {
  id: string;
  type: 'buy' | 'sell' | 'update' | 'alert' | 'risk';
  message: string;
  ticker?: string;
  timestamp: string;
  amount?: string;
}

export interface ChartDataPoint {
  time: string;
  price?: number;
  portfolio?: number;
}

export interface AllocationSlice {
  name: string;
  value: number;
  color: string;
}
