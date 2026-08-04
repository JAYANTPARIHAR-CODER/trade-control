'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, Search, Settings, ChevronDown,
  User, KeyRound, Plug, Sun, Moon, LifeBuoy, LogOut
} from 'lucide-react';

export default function TopNav() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="profile-dropdown-trigger"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-xl glass glass-hover"
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-xs font-bold text-white">JD</span>
            </div>
            <motion.span
              animate={{ rotate: dropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              <ChevronDown className="w-3 h-3 text-white/40" />
            </motion.span>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                id="profile-dropdown-menu"
                role="menu"
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute right-0 mt-2 w-60 rounded-2xl border border-white/[0.08] bg-[#0d0d12]/90 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden z-50"
              >
                {/* Profile Header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07]">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-white">JD</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">James D.</p>
                    <p className="text-xs text-white/40 truncate">james@aegis.demo</p>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-1.5">
                  <MenuItem icon={<User className="w-4 h-4" />} label="Account Settings" />
                  <MenuItem icon={<Plug className="w-4 h-4" />} label="API Connections" />

                  {/* Theme Toggle */}
                  <button
                    id="theme-toggle"
                    role="menuitem"
                    onClick={() => setDarkMode((d) => !d)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-all group"
                  >
                    <span className="flex items-center gap-3">
                      {darkMode
                        ? <Moon className="w-4 h-4 text-blue-400" />
                        : <Sun className="w-4 h-4 text-yellow-400" />}
                      <span>Theme</span>
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/[0.07] text-white/40 group-hover:text-white/60">
                      {darkMode ? 'Dark' : 'Light'}
                    </span>
                  </button>

                  <MenuItem icon={<LifeBuoy className="w-4 h-4" />} label="Help & Docs" />
                </div>

                {/* Sign Out */}
                <div className="border-t border-white/[0.07] py-1.5">
                  <button
                    id="sign-out-btn"
                    role="menuitem"
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/[0.08] transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}

function MenuItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      role="menuitem"
      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-all"
    >
      <span className="text-white/40 group-hover:text-white/70">{icon}</span>
      {label}
    </button>
  );
}
