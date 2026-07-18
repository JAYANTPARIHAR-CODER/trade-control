'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { allocationData } from '@/lib/dummyData';
import type { AllocationSlice } from '@/lib/types';

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const item: AllocationSlice = payload[0].payload;
    return (
      <div className="glass rounded-xl px-3 py-2 border border-white/10 text-xs">
        <p className="text-white/70">{item.name}</p>
        <p className="font-bold" style={{ color: item.color }}>
          {item.value}%
        </p>
      </div>
    );
  }
  return null;
}

export default function PortfolioAllocation() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="glass rounded-2xl p-5 border border-white/[0.06]"
    >
      <div className="mb-4">
        <p className="text-[10px] font-semibold tracking-widest text-white/30 mb-1">PORTFOLIO ALLOCATION</p>
        <p className="text-sm font-semibold text-white">Asset Distribution</p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4">
        {/* Doughnut */}
        <div className="relative w-44 h-44 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocationData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                stroke="none"
                animationDuration={1200}
              >
                {allocationData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] text-white/30 tracking-wider">TOTAL</span>
            <span className="text-lg font-black text-white">$250K</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 w-full space-y-2">
          {allocationData.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.06 }}
              className="flex items-center justify-between group"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: item.color }}
                />
                <span className="text-sm text-white/70 font-medium">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ delay: 0.9 + i * 0.06, duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ background: item.color }}
                  />
                </div>
                <span className="text-xs font-bold text-white tabular-nums w-8 text-right">{item.value}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
