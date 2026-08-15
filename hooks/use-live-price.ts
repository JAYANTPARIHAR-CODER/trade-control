'use client';
import { useEffect, useState } from 'react';
import { usePortfolioStore, calculatePortfolioValue } from '@/app/store/portfolio-store';

export function useLivePrice() {
  const [prices, setPrices] = useState<Record<string, number> | null>(null);
  const [connected, setConnected] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ws = new WebSocket(
      `${process.env.NEXT_PUBLIC_API_URL!.replace('https://', 'wss://')}/ws/price`
    );

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.locked) return;

      const priceMap: Record<string, number> = {};
      const confidenceMap: Record<string, number> = {};
      const confidences: number[] = [];

      Object.keys(data).forEach((symbol) => {
        if (symbol === 'locked') return;
        priceMap[symbol] = data[symbol].price;
        confidenceMap[symbol] = data[symbol].buyConfidence;
        confidences.push(data[symbol].buyConfidence);
      });

      setPrices(priceMap);

      const { positions, setPositions, setPortfolioValue, setBuyConfidence } = usePortfolioStore.getState();
      const updated = positions.map((p) =>
        priceMap[p.symbol] !== undefined
          ? { ...p, currentPrice: priceMap[p.symbol], buyConfidence: confidenceMap[p.symbol] }
          : p
      );
      setPositions(updated);
      setPortfolioValue(calculatePortfolioValue(updated));

      if (confidences.length > 0) {
        const avg = confidences.reduce((a, b) => a + b, 0) / confidences.length;
        setBuyConfidence(Math.round(avg * 10) / 10);
      }
    };

    return () => ws.close();
  }, []);

  return { prices, connected, mounted };
}