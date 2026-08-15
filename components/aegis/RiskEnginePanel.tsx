'use client';

import { motion } from 'framer-motion';
import { Shield, AlertTriangle, RotateCcw, Activity, Target } from 'lucide-react';
import { useState } from 'react';
import { usePortfolioStore } from '@/app/store/portfolio-store';

const riskLevels = [
  { label: 'Safe', value: 25, color: '#22C55E' },
  { label: 'Moderate', value: 60, color: '#F59E0B' },
  { label: 'High', value: 90, color: '#EF4444' },
];

export default function RiskEnginePanel() {
  const positions = usePortfolioStore((s) => s.positions);
  const [selectedSymbol, setSelectedSymbol] = useState('SPY');
  const [riskValue, setRiskValue] = useState(35);
  const [liquidating, setLiquidating] = useState(false);
  const [resetting, setResetting] = useState(false);

  const currentLevel = riskValue < 40 ? riskLevels[0] : riskValue < 75 ? riskLevels[1] : riskLevels[2];
  const selected = positions.find((p) => p.symbol === selectedSymbol) ?? positions[0];

  // Fake TP/SL levels derived from real entry price
  const tp1 = selected.entryPrice * 1.05;
  const tp2 = selected.entryPrice * 1.1;
  const tp3 = selected.entryPrice * 1.15;
  const sl = selected.entryPrice * 0.92;

  const riskAmount = selected.qty * (selected.entryPrice - sl);
  const rewardAmount = selected.qty * (tp2 - selected.entryPrice);
  const rrRatio = riskAmount > 0 ? (rewardAmount / riskAmount).toFixed(1) : '—';

  const handleLiquidate = async () => {
    setLiquidating(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/liquidate`, {method: 'POST'
      })
      const data = await res.json();
      console.log(data.message);
    } catch (err) {
      console.error('Liquidate failed:', err);
    } finally {
      setLiquidating(false);
    }
  };

  const handleReset = async () => {
    setResetting(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reset`, {
        method: 'POST'})
      const data = await res.json();
      console.log(data.message);
      setRiskValue(35);
    } catch (err) {
      console.error('Reset failed:', err);
    } finally {
      setResetting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.65 }}
      className="glass rounded-2xl p-5 border border-white/[0.06] h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center">
            <Shield className="w-4 h-4 text-red-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-widest text-white/30">RISK ENGINE</p>
            <p className="text-sm font-semibold text-white">Portfolio Protection</p>
          </div>
        </div>
        <span
          className="text-[10px] font-semibold px-2 py-1 rounded-md border"
          style={{ color: currentLevel.color, background: `${currentLevel.color}10`, borderColor: `${currentLevel.color}30` }}
        >
          {currentLevel.label.toUpperCase()}
        </span>
      </div>

      {/* Risk Meter */}
      <div className="mb-5">
        <div className="flex justify-between mb-2">
          <span className="text-xs text-white/40">Risk Exposure</span>
          <span className="text-xs font-bold tabular-nums" style={{ color: currentLevel.color }}>
            {riskValue}%
          </span>
        </div>
        <div className="relative h-3 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: `linear-gradient(90deg, #22C55E 0%, #F59E0B 50%, #EF4444 100%)` }}
            initial={{ width: 0 }}
            animate={{ width: `${riskValue}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between mt-2">
          {riskLevels.map((l) => (
            <span key={l.label} className="text-[10px] font-semibold" style={{ color: l.color }}>
              {l.label}
            </span>
          ))}
        </div>
      </div>

      {/* Ticker Tabs */}
      <div className="flex gap-1.5 mb-4 flex-wrap">
        {positions.map((p) => (
          <button
            key={p.symbol}
            onClick={() => setSelectedSymbol(p.symbol)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              selectedSymbol === p.symbol
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'text-white/40 border border-white/10 hover:text-white/70 hover:bg-white/[0.04]'
            }`}
          >
            {p.symbol}
          </button>
        ))}
      </div>

      {/* Risk/Reward Panel */}
      <div className="glass rounded-xl p-3.5 mb-4 border border-white/[0.06]">
        <div className="flex items-center gap-1.5 mb-3">
          <Target className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-[10px] font-semibold tracking-wider text-white/40">
            {selected.symbol} · RISK / REWARD
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs mb-3">
          <div className="flex justify-between col-span-2">
            <span className="text-white/40">Entry</span>
            <span className="text-white font-semibold tabular-nums">${selected.entryPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-400/70">TP1</span>
            <span className="text-emerald-400 font-semibold tabular-nums">${tp1.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-400/70">TP2</span>
            <span className="text-emerald-400 font-semibold tabular-nums">${tp2.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-400/70">TP3</span>
            <span className="text-emerald-400 font-semibold tabular-nums">${tp3.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-red-400/70">Stop Loss</span>
            <span className="text-red-400 font-semibold tabular-nums">${sl.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-white/[0.06] mb-2">
          <span className="text-[10px] text-white/40">R:R Ratio</span>
          <span className="text-sm font-bold text-white">1 : {rrRatio}</span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px]">
            <span className="text-red-400/70">Risk</span>
            <span className="text-red-400 font-semibold">${riskAmount.toFixed(0)}</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-red-500/60 rounded-full" style={{ width: '25%' }} />
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-emerald-400/70">Potential</span>
            <span className="text-emerald-400 font-semibold">${rewardAmount.toFixed(0)}</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-emerald-500/60 rounded-full" style={{ width: '75%' }} />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-auto space-y-2">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleLiquidate}
          disabled={liquidating}
          className="w-full py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold hover:bg-red-500/20 hover:border-red-500/50 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <AlertTriangle className="w-4 h-4" />
          {liquidating ? 'Liquidating...' : 'Emergency Liquidate'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleReset}
          disabled={resetting}
          className="w-full py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/70 text-sm font-semibold hover:bg-white/[0.08] hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <RotateCcw className="w-4 h-4" />
          {resetting ? 'Resetting...' : 'Reset Portfolio'}
        </motion.button>
      </div>
    </motion.div>
  );
} 