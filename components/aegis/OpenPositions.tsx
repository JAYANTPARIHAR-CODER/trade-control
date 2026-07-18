'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { positions } from '@/lib/dummyData';
import type { Position } from '@/lib/types';

function PositionRow({ position, index }: { position: Position; index: number }) {
  const isBuy = position.side === 'BUY';
  const isProfit = position.pnl >= 0;

  return (
    <motion.tr
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.05 * index }}
      className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group"
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg glass flex items-center justify-center text-[10px] font-bold text-white/70">
            {position.ticker.slice(0, 2)}
          </div>
          <span className="font-bold text-white text-sm">{position.ticker}</span>
        </div>
      </td>
      <td className="py-3 px-4">
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-md ${
            isBuy
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-red-500/10 text-red-400'
          }`}
        >
          {position.side}
        </span>
      </td>
      <td className="py-3 px-4 text-sm text-white/60 tabular-nums">{position.quantity}</td>
      <td className="py-3 px-4 text-sm text-white/60 tabular-nums">${position.entryPrice.toFixed(2)}</td>
      <td className="py-3 px-4 text-sm text-white/80 tabular-nums font-medium">${position.currentPrice.toFixed(2)}</td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-1.5">
          {isProfit ? (
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
          )}
          <div className="flex flex-col">
            <span
              className={`text-sm font-semibold tabular-nums ${
                isProfit ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {isProfit ? '+' : ''}${Math.abs(position.pnl).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span
              className={`text-[10px] tabular-nums ${
                isProfit ? 'text-emerald-400/60' : 'text-red-400/60'
              }`}
            >
              {isProfit ? '+' : ''}{position.pnlPercent.toFixed(2)}%
            </span>
          </div>
        </div>
      </td>
    </motion.tr>
  );
}

export default function OpenPositions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55 }}
      className="glass rounded-2xl p-5 border border-white/[0.06]"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-white/30 mb-1">OPEN POSITIONS</p>
          <p className="text-sm text-white/60">5 active trades · 4 long · 1 short</p>
        </div>
        <button className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors px-3 py-1.5 rounded-lg hover:bg-blue-500/10">
          View All
        </button>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="text-left">
              <th className="text-[10px] font-semibold tracking-wider text-white/30 px-4 pb-2">TICKER</th>
              <th className="text-[10px] font-semibold tracking-wider text-white/30 px-4 pb-2">SIDE</th>
              <th className="text-[10px] font-semibold tracking-wider text-white/30 px-4 pb-2">QTY</th>
              <th className="text-[10px] font-semibold tracking-wider text-white/30 px-4 pb-2">ENTRY</th>
              <th className="text-[10px] font-semibold tracking-wider text-white/30 px-4 pb-2">CURRENT</th>
              <th className="text-[10px] font-semibold tracking-wider text-white/30 px-4 pb-2">P/L</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((p, i) => (
              <PositionRow key={p.id} position={p} index={i} />
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
