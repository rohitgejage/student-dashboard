'use client';

import { motion } from 'framer-motion';

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <motion.div
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`rounded-lg bg-white/[0.06] ${className}`}
    />
  );
}

export function SkeletonHero() {
  return (
    <div className="col-span-full rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-3 flex-1">
          <SkeletonPulse className="w-24 h-6" />
          <SkeletonPulse className="w-64 h-8" />
          <SkeletonPulse className="w-80 h-4" />
        </div>
        <SkeletonPulse className="w-40 h-24 rounded-2xl" />
      </div>
    </div>
  );
}

export function SkeletonCourseCard() {
  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
      <SkeletonPulse className="w-12 h-12 rounded-xl mb-4" />
      <SkeletonPulse className="w-3/4 h-5 mb-2" />
      <SkeletonPulse className="w-1/2 h-3 mb-4" />
      <div className="space-y-2">
        <div className="flex justify-between">
          <SkeletonPulse className="w-16 h-3" />
          <SkeletonPulse className="w-8 h-3" />
        </div>
        <SkeletonPulse className="w-full h-2 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonActivity() {
  return (
    <div className="col-span-full rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 md:p-6">
      <div className="flex items-center gap-3 mb-5">
        <SkeletonPulse className="w-10 h-10 rounded-xl" />
        <div className="space-y-2">
          <SkeletonPulse className="w-32 h-4" />
          <SkeletonPulse className="w-48 h-3" />
        </div>
      </div>
      <SkeletonPulse className="w-full h-24 rounded-xl" />
    </div>
  );
}

export default function SkeletonCard() {
  return <SkeletonCourseCard />;
}
