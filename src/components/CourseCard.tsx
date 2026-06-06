'use client';

import { motion } from 'framer-motion';
import type { Course } from '@/types/course';
import { getIcon } from '@/lib/icon-map';
import ProgressBar from './ProgressBar';

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const IconComponent = getIcon(course.icon_name);
  const delay = index * 0.1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: 0.2 + delay,
      }}
      whileHover={{
        scale: 1.02,
        transition: { type: 'spring', stiffness: 400, damping: 25 },
      }}
      className="group relative rounded-2xl bg-white/[0.03] border border-white/[0.06]
                 p-5 cursor-pointer overflow-hidden"
    >
      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                   transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.06), transparent 40%)',
        }}
      />
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                   transition-opacity duration-500 border border-violet-500/20"
      />

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: -10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20
                     border border-violet-500/10 flex items-center justify-center mb-4"
        >
          <IconComponent size={22} className="text-violet-400" />
        </motion.div>

        {/* Title */}
        <h3 className="text-white font-semibold text-base mb-1">{course.title}</h3>
        <p className="text-white/30 text-xs mb-4">
          {course.progress >= 80
            ? 'Almost complete!'
            : course.progress >= 50
            ? 'Good progress'
            : 'Keep going!'}
        </p>

        {/* Progress */}
        <ProgressBar progress={course.progress} delay={delay} />
      </div>
    </motion.div>
  );
}
