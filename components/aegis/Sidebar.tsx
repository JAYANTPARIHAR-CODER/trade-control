'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  BarChart3,
  Zap,
  Shield,
  ClipboardList,
  Settings,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Briefcase, label: 'Portfolio', href: '/portfolio' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Zap, label: 'Trading Signals', href: '/trading-signals' },
  { icon: Shield, label: 'Risk Engine', href: '/risk-engine' },
  { icon: ClipboardList, label: 'Orders', href: '/orders' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
      className="fixed left-0 top-16 bottom-0 w-56 glass border-r border-white/[0.06] flex flex-col py-6 z-40"
    >
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item, i) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group cursor-pointer ${
                  isActive
                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25'
                    : 'text-white/40 hover:text-white/80 hover:bg-white/[0.04]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-colors ${
                    isActive ? 'text-blue-400' : 'text-white/30 group-hover:text-white/60'
                  }`}
                />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1 h-4 rounded-full bg-blue-400"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pt-4 border-t border-white/[0.06] space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-white/80 hover:bg-white/[0.04] transition-all">
          <Settings className="w-4 h-4 text-white/30" />
          <span>Settings</span>
        </button>
        <div className="mt-3 mx-3 p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/[0.06]">
          <div className="text-xs text-white/40 mb-1">Portfolio Health</div>
          <div className="text-sm font-bold text-emerald-400">Excellent</div>
          <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '82%' }}
              transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
            />
          </div>
        </div>
      </div>
    </motion.aside>
  );
}