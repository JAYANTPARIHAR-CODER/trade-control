'use client';
import { useEffect, useState } from 'react';
import { usePortfolioStore, calculatePortfolioValue } from '@/app/store/portfolio-store';

export function useLivePrice() {
  const [prices, setPrices] = useState<
  Record<string,{price: number;buyConfidence: number;}> | null>(null);
  const [connected, setConnected] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ws = new WebSocket('ws://localhost:8000/ws/price');

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setPrices(data);

      const { positions, setPositions, setPortfolioValue } = usePortfolioStore.getState();
      const updated = positions.map((p) => {
      const live = data[p.symbol];

      if (!live) return p;

      return {
        ...p,
        currentPrice: live.price,
        buyConfidence: live.buyConfidence,
      };
    });
      setPositions(updated);
      setPortfolioValue(calculatePortfolioValue(updated));
    };

    return () => ws.close();
  }, []);

  return { prices, connected, mounted };
}