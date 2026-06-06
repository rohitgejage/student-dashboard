'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  Trophy,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import type { NavItem } from '@/types/course';

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: 'LayoutDashboard', href: '/', isActive: true },
  { label: 'Courses', icon: 'BookOpen', href: '/courses' },
  { label: 'Analytics', icon: 'BarChart3', href: '/analytics' },
  { label: 'Achievements', icon: 'Trophy', href: '/achievements' },
  { label: 'Settings', icon: 'Settings', href: '/settings' },
];

const iconComponents: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
};

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden md:flex flex-col fixed left-0 top-0 h-screen z-40
                   bg-[#0a0a1a]/80 backdrop-blur-xl border-r border-white/[0.06]"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-white/[0.06]">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500
                       flex items-center justify-center flex-shrink-0 shadow-lg shadow-violet-500/25"
          >
            <GraduationCap size={22} className="text-white" />
          </motion.div>
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <h1 className="text-lg font-bold text-white whitespace-nowrap">
                  Learn<span className="text-violet-400">Hub</span>
                </h1>
                <p className="text-[11px] text-white/40 whitespace-nowrap">Student Dashboard</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item, index) => {
            const IconComp = iconComponents[item.icon];
            const isActive = index === activeIndex;

            return (
              <motion.button
                key={item.label}
                onClick={() => setActiveIndex(index)}
                className={`relative w-full flex items-center gap-3 px-3 py-3 rounded-xl
                           text-sm font-medium transition-colors duration-200
                           ${isActive ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-xl bg-white/[0.08]
                               border border-white/[0.08]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex-shrink-0">
                  {IconComp && <IconComp size={20} />}
                </span>
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10 whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && !isCollapsed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto relative z-10"
                  >
                    <Sparkles size={14} className="text-violet-400" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="px-3 py-4 border-t border-white/[0.06]">
          <motion.button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5
                       rounded-xl text-white/40 hover:text-white/80
                       hover:bg-white/[0.05] transition-colors text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="whitespace-nowrap"
                >
                  Collapse
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50
                      bg-[#0a0a1a]/90 backdrop-blur-xl border-t border-white/[0.08]
                      px-2 py-2 flex items-center justify-around">
        {navItems.map((item, index) => {
          const IconComp = iconComponents[item.icon];
          const isActive = index === activeIndex;

          return (
            <motion.button
              key={item.label}
              onClick={() => setActiveIndex(index)}
              className={`relative flex flex-col items-center gap-1 px-3 py-2 rounded-xl
                         text-[10px] font-medium
                         ${isActive ? 'text-violet-400' : 'text-white/40'}`}
              whileTap={{ scale: 0.9 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeMobileNav"
                  className="absolute inset-0 rounded-xl bg-violet-500/10"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {IconComp && <IconComp size={20} />}
              </span>
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>
    </>
  );
}
