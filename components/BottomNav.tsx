'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'courses', icon: BookOpen, label: 'Courses' },
  { id: 'stats', icon: BarChart2, label: 'Stats' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

export default function BottomNav() {
  const [active, setActive] = useState('dashboard')

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-[#0d0d0d]/80 backdrop-blur-lg border-t border-white/5 flex items-center justify-around px-6 pb-2 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className="relative flex flex-col items-center justify-center py-2 px-4 rounded-xl text-white/60 hover:text-white transition-colors"
        >
          {active === item.id && (
            <motion.div
              layoutId="bottom-nav-highlight"
              className="absolute inset-0 bg-violet-500/15 rounded-xl border border-violet-500/20"
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
              }}
            />
          )}
          <item.icon
            size={20}
            className={`relative z-10 shrink-0 transition-colors ${
              active === item.id ? 'text-violet-400' : 'text-white/60'
            }`}
          />
          <span
            className={`relative z-10 text-[10px] font-medium mt-1 transition-colors ${
              active === item.id ? 'text-violet-300' : 'text-white/40'
            }`}
          >
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  )
}
