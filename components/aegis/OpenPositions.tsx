'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { usePortfolioStore, Position } from '@/app/store/portfolio-store';

function PositionRow({ position, index }: { position: Position; index: number }) {
  const isBuy = position.side === 'BUY';

  const pnl =
    position.side === 'BUY'
      ? position.qty * (position.currentPrice - position.entryPrice)
      : position.qty * (position.entryPrice - position.currentPrice);

  const pnlPercent = (pnl / (position.entryPrice * position.qty)) * 100;
  const isProfit = pnl >= 0;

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
            {position.symbol.slice(0, 2)}
          </div>

          <span className="font-bold text-white text-sm">
            {position.symbol}
          </span>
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

      <td className="py-3 px-4 text-sm text-white/60">
        {position.qty}
      </td>

      <td className="py-3 px-4 text-sm text-white/60">
        ${position.entryPrice.toFixed(2)}
      </td>

      <td className="py-3 px-4 text-sm font-medium text-white">
        ${position.currentPrice.toFixed(2)}
      </td>

      {/* NEW BUY CONFIDENCE COLUMN */}

      <td className="py-3 px-4">
        <div className="flex flex-col">
          <span className="text-blue-400 font-semibold">
            {position.buyConfidence.toFixed(1)}%
          </span>

          <span className="text-[10px] text-white/40">
            Buy Confidence
          </span>
        </div>
      </td>

      {/* P/L */}

      <td className="py-3 px-4">
        <div className="flex items-center gap-1.5">
          {isProfit ? (
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
          )}

          <div className="flex flex-col">
            <span
              className={`text-sm font-semibold ${
                isProfit
                  ? 'text-emerald-400'
                  : 'text-red-400'
              }`}
            >
              {isProfit ? '+' : '-'}$
              {Math.abs(pnl).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>

            <span
              className={`text-[10px] ${
                isProfit
                  ? 'text-emerald-400/60'
                  : 'text-red-400/60'
              }`}
            >
              {isProfit ? '+' : ''}
              {pnlPercent.toFixed(2)}%
            </span>
          </div>
        </div>
      </td>
    </motion.tr>
  );
}

export default function OpenPositions() {
  const positions = usePortfolioStore((state) => state.positions);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55 }}
      className="glass rounded-2xl p-5 border border-white/[0.06]"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-white/30">
            OPEN POSITIONS
          </p>

          <p className="text-sm text-white/60">
            {positions.length} active trades
          </p>
        </div>

        <button className="text-xs font-semibold text-blue-400 hover:text-blue-300">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px]">
          <thead>
            <tr className="text-left">
              <th className="px-4 pb-2 text-[10px] text-white/30">
                TICKER
              </th>

              <th className="px-4 pb-2 text-[10px] text-white/30">
                SIDE
              </th>

              <th className="px-4 pb-2 text-[10px] text-white/30">
                QTY
              </th>

              <th className="px-4 pb-2 text-[10px] text-white/30">
                ENTRY
              </th>

              <th className="px-4 pb-2 text-[10px] text-white/30">
                CURRENT
              </th>

              <th className="px-4 pb-2 text-[10px] text-white/30">
                BUY CONF.
              </th>

              <th className="px-4 pb-2 text-[10px] text-white/30">
                P/L
              </th>
            </tr>
          </thead>

          <tbody>
            {positions.map((position, index) => (
              <PositionRow
                key={position.symbol}
                position={position}
                index={index}
              />
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}