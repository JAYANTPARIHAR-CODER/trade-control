'use client';
import { useEffect } from 'react';
import { usePortfolioStore } from '@/app/store/portfolio-store';


import TopNav from '@/components/aegis/TopNav';
import Sidebar from '@/components/aegis/Sidebar';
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
  useEffect(() => {
      const ws = new WebSocket('ws://localhost:8000/ws/portfolio'); // ← your Python server URL

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        usePortfolioStore.getState().setPortfolioValue(data.portfolioValue);
      };

      ws.onerror = (err) => console.error('WebSocket error:', err);
      ws.onclose = () => console.log('WebSocket closed');

      return () => ws.close();
    }, []);
  return (  
    <main className="min-h-screen bg-[#09090B] relative overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      <TopNav />
      <Sidebar />

      {/* Main content */}
      <div className="relative pt-16 pl-0 lg:pl-56">
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-[1600px] mx-auto">
          {/* Page title */}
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

          {/* Hero cards */}
          <HeroCards />

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <MarketChart />
            <PortfolioChart />
          </div>

          {/* Open positions */}
          <OpenPositions />

          {/* AI + Risk + Allocation + Activity grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <AIIntelligencePanel />
            <RiskEnginePanel />
            <PortfolioAllocation />
          </div>

          {/* Activity feed full width */}
          <ActivityFeed />

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </main>
  );
}
