'use client';

import { motion } from 'framer-motion';
import { Brain, Cpu, Activity, Gauge } from 'lucide-react';
import { aiSignals } from '@/lib/dummyData';
import type { AISignal } from '@/lib/types';

const iconMap: Record<string, any> = {
  '1': Brain,
  '2': Cpu,
  '3': Activity,
  '4': Gauge,
};

function SignalCard({ signal, index }: { signal: AISignal; index: number }) {
  const Icon = iconMap[signal.id] || Brain;
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 + index * 0.08 }}
      className="glass glass-hover rounded-2xl p-4 border border-white/[0.06] relative overflow-hidden"
    >
      <div
        className="absolute -top-6 -right-6 w-16 h-16 rounded-full opacity-10 blur-xl"
        style={{ background: signal.color }}
      />
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${signal.color}18` }}
        >
          <Icon className="w-4 h-4" style={{ color: signal.color }} />
        </div>
        <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft" style={{ background: signal.color }} />
      </div>
      <p className="text-[10px] font-semibold tracking-widest text-white/30 mb-1">{signal.label}</p>
      <p className="text-xs text-white/40 mb-2">{signal.sublabel}</p>
      <p className="text-xl font-black" style={{ color: signal.color }}>
        {signal.value}
      </p>
    </motion.div>
  );
}

export default function AIIntelligencePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass rounded-2xl p-5 border border-white/[0.06]"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
            <Brain className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-widest text-white/30">AI INTELLIGENCE</p>
            <p className="text-sm font-semibold text-white">Neural Network Analysis</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold text-emerald-400 px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
          ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {aiSignals.map((s, i) => (
          <SignalCard key={s.id} signal={s} index={i} />
        ))}
      </div>
    </motion.div>
  );
}
