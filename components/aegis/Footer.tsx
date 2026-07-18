'use client';

import { motion } from 'framer-motion';
import { Wifi, Server, Brain } from 'lucide-react';

const statuses = [
  { icon: Wifi, label: 'WebSocket', value: 'Connected', color: '#22C55E' },
  { icon: Server, label: 'Backend', value: 'Online', color: '#22C55E' },
  { icon: Brain, label: 'AI Engine', value: 'Ready', color: '#22C55E' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="glass rounded-2xl px-5 py-4 border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2">
        <span className="text-xs font-black tracking-widest text-white/40">AEGIS</span>
        <span className="text-[10px] text-white/20">·</span>
        <span className="text-[10px] text-white/30">v2.4.1 · Build 2026.07</span>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        {statuses.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="flex items-center gap-2">
              <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
              <span className="text-[10px] text-white/40 font-medium">{s.label}</span>
              <span className="text-[10px] font-semibold" style={{ color: s.color }}>
                {s.value}
              </span>
              <span className="w-1 h-1 rounded-full animate-pulse-soft" style={{ background: s.color }} />
            </div>
          );
        })}
      </div>
    </motion.footer>
  );
}
