'use client';

import { usePortfolioStore } from '@/app/store/portfolio-store';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Activity, Brain } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sparklineData } from '@/lib/dummyData';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const update = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(update);
      else setValue(target);
    };
    requestAnimationFrame(update);
  }, [target, duration]);
  return value;
}

interface SparklineProps {
  data: number[];
  color: string;
}

function Sparkline({ data, color }: SparklineProps) {
  const d = data.map((v, i) => ({ v }));
  return (
    <ResponsiveContainer width="100%" height={36}>
      <LineChart data={d}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={true}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

const cards = [
  {
    id: 'portfolio',
    title: 'PORTFOLIO VALUE',
    icon: DollarSign,
    value: 250480,
    displayValue: '$250,480',
    change: '+2.35%',
    changeRaw: 2.35,
    subtext: '+$5,780 today',
    color: 'emerald' as const,
    accentColor: '#22C55E',
    gradient: 'from-emerald-500/10 to-emerald-500/5',
    borderGlow: 'hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]',
    sparkline: sparklineData.portfolio,
  },
  {
    id: 'profit',
    title: 'DAILY PROFIT',
    icon: TrendingUp,
    value: 1240,
    displayValue: '+$1,240',
    change: '+0.49%',
    changeRaw: 0.49,
    subtext: 'Last 24 hours',
    color: 'blue' as const,
    accentColor: '#3B82F6',
    gradient: 'from-blue-500/10 to-blue-500/5',
    borderGlow: 'hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]',
    sparkline: sparklineData.dailyProfit,
  },
  {
    id: 'positions',
    title: 'ACTIVE POSITIONS',
    icon: Activity,
    value: 12,
    displayValue: '12',
    change: '8 Long',
    changeRaw: 1,
    subtext: '4 Short positions',
    color: 'purple' as const,
    accentColor: '#8B5CF6',
    gradient: 'from-purple-500/10 to-purple-500/5',
    borderGlow: 'hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]',
    sparkline: sparklineData.positions,
  },
  {
    id: 'confidence',
    title: 'BUY CONFIDENCE',
    icon: Brain,
    value: 82,
    displayValue: '82%',
    change: 'Optimal',
    changeRaw: 1,
    subtext: 'AI Model Score',
    color: 'emerald' as const,
    accentColor: '#22C55E',
    gradient: 'from-emerald-500/10 to-blue-500/5',
    borderGlow: 'hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]',
    sparkline: sparklineData.confidence,
  },
];

function HeroCard({ card, index }: { card: typeof cards[0]; index: number }) {
  const Icon = card.icon;
  const storeValue = usePortfolioStore((state) => state.portfolioValue);
  const liveValue = card.id === 'portfolio' ? storeValue : card.value;
  const count = useCountUp(liveValue, 1200);

  const displayVal =
    card.id === 'portfolio'
      ? `$${count.toLocaleString()}`
      : card.id === 'profit'
      ? `+$${count.toLocaleString()}`
      : card.id === 'confidence'
      ? `${count}%`
      : `${count}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: 'easeOut' }}
      className={`glass glass-hover rounded-2xl p-5 border border-white/[0.06] transition-all duration-300 ${card.borderGlow} cursor-default`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-white/30 mb-1">{card.title}</p>
          <p className="text-2xl font-black text-white tabular-nums">{displayVal}</p>
        </div>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${card.accentColor}18` }}
        >
          <Icon className="w-4 h-4" style={{ color: card.accentColor }} />
        </div>
      </div>

      <div className="h-9 mb-3 -mx-1">
        <Sparkline data={card.sparkline} color={card.accentColor} />
      </div>

      <div className="flex items-center justify-between">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ color: card.accentColor, background: `${card.accentColor}18` }}
        >
          {card.change}
        </span>
        <span className="text-xs text-white/25">{card.subtext}</span>
      </div>
    </motion.div>
  );
}

export default function HeroCards() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <HeroCard key={card.id} card={card} index={i} />
      ))}
    </div>
  );
}
