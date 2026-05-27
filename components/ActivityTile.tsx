'use client'
import { motion } from 'framer-motion'
import { useMemo } from 'react'

const colorMap: Record<number, string> = {
  0: 'bg-white/5',
  1: 'bg-violet-900/50',
  2: 'bg-violet-600/60',
  3: 'bg-violet-400',
}

// Fixed seed data — no random, no hydration error
const ACTIVITY_DATA = [
  [0,1,2,3,1,0,2],[1,2,3,2,1,2,3],[0,0,1,2,3,2,1],
  [2,3,2,1,0,1,2],[1,1,2,3,2,1,0],[0,1,2,1,3,2,1],
  [3,2,1,0,1,2,3],[1,2,3,2,1,0,1],[2,1,0,1,2,3,2],
  [0,1,2,3,1,2,1],[1,0,1,2,3,2,1],[2,3,2,1,0,1,2],
  [1,2,1,0,1,2,3],[0,1,2,3,2,1,0],[3,2,1,2,3,2,1],
  [1,2,3,2,1,0,1],[2,1,2,3,2,1,2],[0,0,1,2,1,2,3],
  [1,2,3,1,0,1,2],[2,3,2,1,2,3,2],[1,0,1,2,3,2,1],
  [0,1,2,3,2,1,0],[3,2,1,0,1,2,3],[1,2,3,2,1,2,1],
  [2,1,0,1,2,3,2],[0,1,2,1,3,2,1],
]

export default function ActivityTile() {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl bg-[#111] border border-white/10 p-6 overflow-hidden
                 hover:border-violet-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]
                 transition-shadow h-full"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/10 to-transparent pointer-events-none" />
      <h3 className="text-white font-semibold mb-4 relative z-10">Activity</h3>
      <div className="overflow-x-auto w-full relative z-10 no-scrollbar">
        <div className="flex gap-1 pb-1 w-max">
          {ACTIVITY_DATA.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((day, di) => (
                <div
                  key={di}
                  className={`w-2.5 h-2.5 rounded-sm ${colorMap[day]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  )
}