'use client'
import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'

export default function HeroTile() {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl bg-[#111] border border-white/10 p-8 overflow-hidden
                 hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]
                 transition-shadow h-full min-h-[180px]"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-transparent to-purple-900/10 pointer-events-none" />

      <div className="relative z-10">
        <p className="text-white/40 text-sm mb-2">Good morning 👋</p>
        <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold text-white mb-6">
          Welcome back, <span className="text-violet-400">Student</span>
        </h1>

        {/* Streak indicator */}
        <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 
                        rounded-full px-4 py-2 w-fit">
          <Flame className="text-orange-400" size={18} />
          <span className="text-orange-300 text-sm font-semibold">7 Day Streak</span>
        </div>
      </div>
    </motion.article>
  )
}
