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
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(eased * target);

      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }, [target, duration]);

  return value;
}

function Sparkline({
  data,
  color,
}: {
  data: number[];
  color: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={36}>
      <LineChart data={data.map((v) => ({ v }))}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function HeroCard({
  title,
  icon: Icon,
  value,
  display,
  change,
  subtext,
  accentColor,
  sparkline,
  index,
}: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
      }}
      className="glass rounded-2xl p-5 border border-white/[0.06]"
    >
      <div className="flex justify-between mb-3">
        <div>
          <p className="text-[10px] tracking-widest text-white/30 mb-1">
            {title}
          </p>

          <p className="text-2xl font-black text-white">
            {display}
          </p>
        </div>

        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `${accentColor}20`,
          }}
        >
          <Icon
            className="w-5 h-5"
            style={{ color: accentColor }}
          />
        </div>
      </div>

      <div className="h-9 mb-3">
        <Sparkline
          data={sparkline}
          color={accentColor}
        />
      </div>

      <div className="flex justify-between">
        <span
          className="text-xs px-2 py-1 rounded-full"
          style={{
            color: accentColor,
            background: `${accentColor}20`,
          }}
        >
          {change}
        </span>

        <span className="text-xs text-white/30">
          {subtext}
        </span>
      </div>
    </motion.div>
  );
}

export default function HeroCards() {
  const {
    portfolioValue,
    dailyProfit,
    positions,
  } = usePortfolioStore();

  const avgConfidence =
    positions.length > 0
      ? positions.reduce(
          (sum: number, p: any) =>
            sum + (p.buyConfidence ?? 50),
          0
        ) / positions.length
      : 50;

  const cards = [
    {
      title: 'PORTFOLIO VALUE',
      icon: DollarSign,
      value: portfolioValue,
      display: `$${Math.round(portfolioValue).toLocaleString()}`,
      change: '+2.35%',
      subtext: 'Live Portfolio',
      accentColor: '#22C55E',
      sparkline: sparklineData.portfolio,
    },
    {
      title: 'DAILY PROFIT',
      icon: TrendingUp,
      value: dailyProfit,
      display: `+$${Math.round(dailyProfit).toLocaleString()}`,
      change: '+0.49%',
      subtext: 'Live P&L',
      accentColor: '#3B82F6',
      sparkline: sparklineData.dailyProfit,
    },
    {
      title: 'ACTIVE POSITIONS',
      icon: Activity,
      value: positions.length,
      display: positions.length.toString(),
      change: `${positions.filter(p => p.side === 'BUY').length} Long`,
      subtext: `${positions.filter(p => p.side === 'SELL').length} Short`,
      accentColor: '#8B5CF6',
      sparkline: sparklineData.positions,
    },
    {
      title: 'BUY CONFIDENCE',
      icon: Brain,
      value: avgConfidence,
      display: `${avgConfidence.toFixed(1)}%`,
      change:
        avgConfidence >= 70
          ? 'Strong Buy'
          : avgConfidence >= 50
          ? 'Neutral'
          : 'Weak',
      subtext: 'Live ML Model',
      accentColor: '#22C55E',
      sparkline: sparklineData.confidence,
    },
  ];

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <HeroCard
          key={card.title}
          {...card}
          index={i}
        />
      ))}
    </div>
  );
}