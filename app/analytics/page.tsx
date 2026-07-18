import MarketChart from '@/components/aegis/MarketChart';
import PortfolioChart from '@/components/aegis/PortfolioChart';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MarketChart />
        <PortfolioChart />
      </div>
    </div>
  );
}   