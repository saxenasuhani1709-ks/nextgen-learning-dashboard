'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'courses', icon: BookOpen, label: 'Courses' },
  { id: 'stats', icon: BarChart2, label: 'Stats' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const [active, setActive] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)

  return (
    <nav
      className={`hidden md:flex flex-col bg-[#0d0d0d] border-r border-white/5 p-3 shrink-0
                  transition-all duration-300 ${collapsed ? 'w-16' : 'w-16 lg:w-56'}`}
    >
      {/* Logo */}
      <div className="hidden lg:flex items-center justify-between mb-8 px-2 pt-2">
        {!collapsed && (
          <span className="text-white font-bold text-lg tracking-tight hidden lg:block">
            Learn<span className="text-violet-400">.</span>
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-white/40 hover:text-white transition-colors ml-auto hidden lg:block"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Nav Items */}
      <div className="flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl
                       text-white/60 hover:text-white transition-colors"
          >
            {active === item.id && (
              <motion.div
                layoutId="sidebar-highlight"
                className="absolute inset-0 bg-violet-500/20 rounded-xl border border-violet-500/30"
              />
            )}
            <item.icon size={18} className="relative z-10 shrink-0" />
            {!collapsed && (
              <span className="relative z-10 text-sm font-medium hidden lg:inline">
                {item.label}
              </span>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}