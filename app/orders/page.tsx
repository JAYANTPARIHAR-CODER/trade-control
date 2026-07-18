import OpenPositions from '@/components/aegis/OpenPositions';

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Orders</h1>
      <OpenPositions />
    </div>
  );
}