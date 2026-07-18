'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, RefreshCw, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import { activityFeed } from '@/lib/dummyData';
import type { ActivityEvent } from '@/lib/types';

const iconMap = {
  buy: { icon: TrendingUp, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
  sell: { icon: TrendingDown, color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
  update: { icon: RefreshCw, color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' },
  alert: { icon: ShieldCheck, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
  risk: { icon: AlertTriangle, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
};

function ActivityItem({ event, index }: { event: ActivityEvent; index: number }) {
  const cfg = iconMap[event.type];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.7 + index * 0.06 }}
      className="flex items-center gap-3 py-2.5 group hover:bg-white/[0.02] -mx-2 px-2 rounded-lg transition-colors"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: cfg.bg }}
      >
        <Icon className="w-3.5 h-3.5" style={{ color: cfg.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white/80 font-medium truncate">{event.message}</p>
        <p className="text-[10px] text-white/30">{event.timestamp}</p>
      </div>
      {event.amount && (
        <span
          className="text-xs font-semibold tabular-nums"
          style={{ color: event.type === 'buy' ? '#22C55E' : '#EF4444' }}
        >
          {event.amount}
        </span>
      )}
    </motion.div>
  );
}

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.75 }}
      className="glass rounded-2xl p-5 border border-white/[0.06] h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-emerald-500/20 flex items-center justify-center">
            <Activity className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-widest text-white/30">ACTIVITY FEED</p>
            <p className="text-sm font-semibold text-white">Recent Trading Events</p>
          </div>
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin -mr-2 pr-2">
        {activityFeed.map((e, i) => (
          <ActivityItem key={e.id} event={e} index={i} />
        ))}
      </div>
    </motion.div>
  );
}
