'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import type { ActivityData } from '@/types/course';

function generateActivityData(): ActivityData[] {
  const data: ActivityData[] = [];
  const today = new Date();

  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const count = Math.floor(Math.random() * 10);
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (count > 7) level = 4;
    else if (count > 5) level = 3;
    else if (count > 3) level = 2;
    else if (count > 0) level = 1;

    data.push({
      date: date.toISOString().split('T')[0],
      count,
      level,
    });
  }
  return data;
}

const levelColors: Record<number, string> = {
  0: 'bg-white/[0.04]',
  1: 'bg-violet-900/60',
  2: 'bg-violet-700/70',
  3: 'bg-violet-500/80',
  4: 'bg-violet-400',
};

export default function ActivityCard() {
  const activityData = generateActivityData();
  // Group into weeks (columns of 7)
  const weeks: ActivityData[][] = [];
  for (let i = 0; i < activityData.length; i += 7) {
    weeks.push(activityData.slice(i, i + 7));
  }

  const totalContributions = activityData.reduce((sum, d) => sum + d.count, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.6 }}
      className="col-span-full rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 md:p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/20
                         border border-emerald-500/10 flex items-center justify-center">
            <Activity size={20} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Learning Activity</h3>
            <p className="text-white/40 text-xs">{totalContributions} sessions this year</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-white/30">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`w-2.5 h-2.5 rounded-[3px] ${levelColors[level]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Activity Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-[3px] min-w-[700px]">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-[3px]">
              {week.map((day, dayIndex) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.8 + weekIndex * 0.008 + dayIndex * 0.01,
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}
                  className={`w-[11px] h-[11px] rounded-[3px] ${levelColors[day.level]}
                             hover:ring-1 hover:ring-white/20 transition-all cursor-pointer`}
                  title={`${day.date}: ${day.count} sessions`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
