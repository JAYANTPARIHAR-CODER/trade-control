'use client';

import { motion } from 'framer-motion';
import { Shield, AlertTriangle, RotateCcw, Activity } from 'lucide-react';
import { useState } from 'react';

const riskLevels = [
  { label: 'Safe', value: 25, color: '#22C55E' },
  { label: 'Moderate', value: 60, color: '#F59E0B' },
  { label: 'High', value: 90, color: '#EF4444' },
];

export default function RiskEnginePanel() {
  const [riskValue, setRiskValue] = useState(35);
  const [liquidating, setLiquidating] = useState(false);
  const [resetting, setResetting] = useState(false);

  const currentLevel = riskValue < 40 ? riskLevels[0] : riskValue < 75 ? riskLevels[1] : riskLevels[2];

  const handleLiquidate = async () => {
    setLiquidating(true);
    try {
      const res = await fetch('http://localhost:8000/api/liquidate', { method: 'POST' });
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
      const res = await fetch('http://localhost:8000/api/reset', { method: 'POST' });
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
          <div className="absolute inset-0 flex justify-between px-0">
            {[25, 50, 75].map((m) => (
              <div key={m} className="w-px h-full bg-white/10" style={{ marginLeft: `${m}%` }} />
            ))}
          </div>
        </div>
        <div className="flex justify-between mt-2">
          {riskLevels.map((l) => (
            <span key={l.label} className="text-[10px] font-semibold" style={{ color: l.color }}>
              {l.label}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="glass rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <Activity className="w-3 h-3 text-blue-400" />
            <span className="text-[10px] text-white/30 tracking-wider">DRAWDOWN</span>
          </div>
          <p className="text-sm font-bold text-white">-2.4%</p>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span className="text-[10px] text-white/30 tracking-wider">VAR (95%)</span>
          </div>
          <p className="text-sm font-bold text-white">$4,820</p>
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
