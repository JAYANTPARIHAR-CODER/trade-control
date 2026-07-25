'use client';
import { useLivePrice } from '@/hooks/use-live-price';

import HeroCards from '@/components/aegis/HeroCards';
import MarketChart from '@/components/aegis/MarketChart';
import PortfolioChart from '@/components/aegis/PortfolioChart';
import OpenPositions from '@/components/aegis/OpenPositions';
import AIIntelligencePanel from '@/components/aegis/AIIntelligencePanel';
import RiskEnginePanel from '@/components/aegis/RiskEnginePanel';
import PortfolioAllocation from '@/components/aegis/PortfolioAllocation';
import ActivityFeed from '@/components/aegis/ActivityFeed';
import Footer from '@/components/aegis/Footer';

export default function Home() {
  const { price, connected, mounted } = useLivePrice(); // ✅ called directly in component body

  return (
    <>
      <header className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-white/40 mt-0.5">
            Welcome back, James · Your portfolio is performing well today
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/30">Last sync:</span>
          <span className="text-xs font-semibold text-white/60">just now</span>
        </div>
      </header>

      {/* Temporary live price test - remove once confirmed working */}
      <div className="text-white p-4 bg-white/5 rounded-xl">
      {mounted
      ? `Live Price: ${price ?? 'connecting...'} | Status: ${connected ? '🟢 connected' : '🔴 disconnected'}`
      : 'Loading...'}
      </div>

      <HeroCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <MarketChart />
        <PortfolioChart />
      </div>

      <OpenPositions />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <AIIntelligencePanel />
        <RiskEnginePanel />
        <PortfolioAllocation />
      </div>

      <ActivityFeed />
      <Footer />
    </>
  );
}