import OpenPositions from '@/components/aegis/OpenPositions';
import PortfolioAllocation from '@/components/aegis/PortfolioAllocation';

export default function PortfolioPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Portfolio</h1>
      <PortfolioAllocation />
      <OpenPositions />
    </div>
  );
}