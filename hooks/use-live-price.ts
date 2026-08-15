'use client';

import { useEffect, useState } from 'react';
import {
  usePortfolioStore,
  calculatePortfolioValue,
} from '@/app/store/portfolio-store';

export function useLivePrice() {
  const [prices, setPrices] = useState<Record<string, number> | null>(null);
  const [connected, setConnected] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    console.log('🚀 useLivePrice started');

    setMounted(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      console.error('❌ NEXT_PUBLIC_API_URL is not defined');
      return;
    }

    const wsUrl = `${apiUrl.replace(/^https:\/\//, 'wss://')}/ws/price`;

    console.log('🔌 Connecting WebSocket to:', wsUrl);

    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log('✅ WebSocket connected:', ws.url);
      setConnected(true);
    };

    ws.onerror = (error) => {
      console.error('❌ WebSocket error:', error);
      setConnected(false);
    };

    ws.onclose = (event) => {
      console.log(
        '🔴 WebSocket closed:',
        event.code,
        event.reason || 'No reason provided'
      );
      setConnected(false);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        console.log('📡 WebSocket data received:', data);

        if (data.locked) {
          return;
        }

        const priceMap: Record<string, number> = {};
        const confidenceMap: Record<string, number> = {};
        const confidences: number[] = [];

        Object.keys(data).forEach((symbol) => {
          if (symbol === 'locked') return;

          if (
            data[symbol] &&
            typeof data[symbol].price === 'number'
          ) {
            priceMap[symbol] = data[symbol].price;
          }

          if (
            data[symbol] &&
            typeof data[symbol].buyConfidence === 'number'
          ) {
            confidenceMap[symbol] = data[symbol].buyConfidence;
            confidences.push(data[symbol].buyConfidence);
          }
        });

        setPrices(priceMap);

        const {
          positions,
          setPositions,
          setPortfolioValue,
          setBuyConfidence,
        } = usePortfolioStore.getState();

        const updated = positions.map((p) =>
          priceMap[p.symbol] !== undefined
            ? {
                ...p,
                currentPrice: priceMap[p.symbol],
                buyConfidence:
                  confidenceMap[p.symbol] ?? p.buyConfidence,
              }
            : p
        );

        setPositions(updated);
        setPortfolioValue(calculatePortfolioValue(updated));

        if (confidences.length > 0) {
          const avg =
            confidences.reduce((a, b) => a + b, 0) /
            confidences.length;

          setBuyConfidence(Math.round(avg * 10) / 10);
        }
      } catch (error) {
        console.error(
          '❌ Failed to process WebSocket message:',
          error
        );
      }
    };

    return () => {
      console.log('🧹 Closing WebSocket');
      ws.close();
    };
  }, []);

  return {
    prices,
    connected,
    mounted,
  };
}