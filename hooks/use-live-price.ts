'use client';
import { useEffect, useState } from 'react';
import { usePortfolioStore, calculatePortfolioValue } from '@/app/store/portfolio-store';

export function useLivePrice() {
  const [prices, setPrices] = useState<Record<string, number> | null>(null);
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
      const updated = positions.map((p) =>
        data[p.symbol] !== undefined ? { ...p, currentPrice: data[p.symbol] } : p
      );
      setPositions(updated);
      setPortfolioValue(calculatePortfolioValue(updated));
    };

    return () => ws.close();
  }, []);

  return { prices, connected, mounted };
}