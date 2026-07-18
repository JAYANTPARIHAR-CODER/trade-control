'use client';

import { motion } from 'framer-motion';
import { Bell, Search, Settings, ChevronDown } from 'lucide-react';

export default function TopNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 h-16 glass border-b border-white/[0.06] flex items-center px-6 gap-4"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 min-w-[140px]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
          <span className="text-xs font-black text-white">A</span>
        </div>
        <div>
          <span className="text-lg font-black tracking-widest text-white">AEGIS</span>
        </div>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Search markets or assets..."
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2 text-sm text-white/70 placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:bg-white/[0.06] transition-all"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Market Status */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
          <span className="text-xs font-semibold text-emerald-400 tracking-wider">MARKET OPEN</span>
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl glass glass-hover flex items-center justify-center">
          <Bell className="w-4 h-4 text-white/60" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border border-[#09090B]" />
        </button>

        {/* Settings */}
        <button className="w-9 h-9 rounded-xl glass glass-hover flex items-center justify-center">
          <Settings className="w-4 h-4 text-white/60" />
        </button>

        {/* Avatar */}
        <button className="flex items-center gap-2 px-2 py-1.5 rounded-xl glass glass-hover">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-xs font-bold text-white">JD</span>
          </div>
          <ChevronDown className="w-3 h-3 text-white/40" />
        </button>
      </div>
    </motion.header>
  );
}
