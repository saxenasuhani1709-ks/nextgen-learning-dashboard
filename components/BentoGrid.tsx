'use client'
import { motion } from 'framer-motion'
import HeroTile from './HeroTile'
import CourseCard from './CourseCard'
import ActivityTile from './ActivityTile'
import { Course } from '@/lib/supabase'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
  },
}

export default function BentoGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
    >
      {/* Row 1: Hero + Activity side by side */}
      <motion.div variants={item} className="col-span-1 min-w-0">
        <HeroTile />
      </motion.div>

      <motion.div variants={item} className="col-span-1 min-w-0">
        <ActivityTile />
      </motion.div>

      {/* Row 2+: Course Cards */}
      {courses.map((course) => (
        <motion.div key={course.id} variants={item} className="col-span-1 min-w-0">
          <CourseCard course={course} />
        </motion.div>
      ))}
    </motion.div>
  )
}