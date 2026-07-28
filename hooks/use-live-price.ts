'use client';
import { useEffect, useState } from 'react';
import { usePortfolioStore } from '@/app/store/portfolio-store';

export function useLivePrice() {
  const [price, setPrice] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ws = new WebSocket('ws://localhost:8000/ws/price');

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setPrice(data.price);

      const { positions, setPositions } = usePortfolioStore.getState();
      const updated = positions.map((p) =>
        p.symbol === 'SPY' ? { ...p, currentPrice: data.price } : p
      );
      setPositions(updated);
    };

    return () => ws.close();
  }, []);

  return { price, connected, mounted };
}   