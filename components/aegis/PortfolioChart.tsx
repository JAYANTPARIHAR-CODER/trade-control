'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { portfolioChartData } from '@/lib/dummyData';

const ranges = ['1M', '3M', '1Y', 'ALL'];

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-3 py-2 border border-white/10 text-xs">
        <p className="text-white/50 mb-0.5">{label}</p>
        <p className="text-blue-400 font-bold">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

export default function PortfolioChart() {
  const [activeRange, setActiveRange] = useState('1Y');

  const lastValue = portfolioChartData[portfolioChartData.length - 1]?.portfolio ?? 0;
  const firstValue = portfolioChartData[0]?.portfolio ?? 0;
  const change = firstValue ? ((lastValue - firstValue) / firstValue) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 }}
      className="glass rounded-2xl p-5 border border-white/[0.06] h-full"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-white/30 mb-1">PORTFOLIO GROWTH</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">${lastValue.toLocaleString()}</span>
            <span className="text-sm font-semibold text-emerald-400">+{change.toFixed(2)}%</span>
          </div>
          <p className="text-xs text-white/25 mt-0.5">Trailing 12 months</p>
        </div>
        <div className="flex gap-1">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setActiveRange(r)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeRange === r
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'text-white/30 hover:text-white/60 hover:bg-white/[0.04]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={portfolioChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              domain={['dataMin - 20000', 'dataMax + 5000']}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="portfolio"
              stroke="#8B5CF6"
              strokeWidth={2}
              fill="url(#areaGradient)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
