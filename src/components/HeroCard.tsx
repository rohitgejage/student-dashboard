'use client';

import { motion } from 'framer-motion';
import { Flame, TrendingUp, Zap } from 'lucide-react';

interface HeroCardProps {
  studentName: string;
  streak: number;
}

export default function HeroCard({ studentName, streak }: HeroCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
      className="col-span-full relative overflow-hidden rounded-2xl
                 bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-transparent
                 border border-white/[0.08] p-6 md:p-8"
    >
      {/* Animated background orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-fuchsia-500/10 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
            className="flex items-center gap-2 mb-3"
          >
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300
                           text-xs font-semibold border border-violet-500/20">
              <Zap size={12} className="inline mr-1" />
              Pro Learner
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 20 }}
            className="text-2xl md:text-3xl font-bold text-white mb-2"
          >
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">{studentName}</span> 👋
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 300, damping: 20 }}
            className="text-white/50 text-sm md:text-base max-w-md"
          >
            You&apos;re making incredible progress. Keep the momentum going!
          </motion.p>
        </div>

        {/* Streak Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
          className="flex items-center gap-4 px-6 py-4 rounded-2xl
                     bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm"
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500
                         flex items-center justify-center shadow-lg shadow-orange-500/25"
            >
              <Flame size={28} className="text-white" />
            </motion.div>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">{streak}</p>
            <p className="text-xs text-white/50 flex items-center gap-1">
              <TrendingUp size={12} className="text-emerald-400" />
              Day Streak
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
