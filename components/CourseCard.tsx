'use client'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Course } from '@/lib/supabase'

export default function CourseCard({ course }: { course: Course }) {
  const Icon = (Icons as any)[course.icon_name] ?? Icons.BookOpen

  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl bg-[#111] border border-white/10 p-5 overflow-hidden
                 hover:border-violet-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]
                 transition-shadow"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/10 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20">
            <Icon className="text-violet-400" size={20} />
          </div>
          <h3 className="text-white font-semibold text-sm leading-tight">
            {course.title}
          </h3>
        </div>

        {/* Progress bar */}
        <div className="mb-2">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-white/40 text-xs">Progress</span>
            <span className="text-violet-400 text-xs font-semibold">
              {course.progress}%
            </span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-purple-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  )
}