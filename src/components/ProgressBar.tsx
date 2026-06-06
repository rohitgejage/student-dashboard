'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
  delay?: number;
}

export default function ProgressBar({ progress, delay = 0 }: ProgressBarProps) {
  const getGradient = (value: number): string => {
    if (value >= 80) return 'from-emerald-500 to-green-400';
    if (value >= 60) return 'from-violet-500 to-fuchsia-400';
    if (value >= 40) return 'from-amber-500 to-orange-400';
    return 'from-rose-500 to-pink-400';
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/40">Progress</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.5 }}
          className="text-xs font-semibold text-white/70"
        >
          {progress}%
        </motion.span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: 1.2,
            delay: delay + 0.3,
            type: 'spring',
            stiffness: 50,
            damping: 15,
          }}
          className={`h-full rounded-full bg-gradient-to-r ${getGradient(progress)}
                      shadow-[0_0_12px_rgba(139,92,246,0.3)]`}
        />
      </div>
    </div>
  );
}
