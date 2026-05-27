import { supabase } from '@/lib/supabase'
import { Course } from '@/lib/supabase'
import { Suspense } from 'react'
import BentoGrid from '@/components/BentoGrid'
import Sidebar from '@/components/Sidebar'
import BottomNav from '@/components/BottomNav'
import SkeletonCard from '@/components/SkeletonCard'

export default async function Page() {
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*')

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <p className="text-red-400 text-sm">
          Failed to load courses. Please try again.
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] overflow-hidden flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 p-6 pb-24 md:pb-6 overflow-y-auto overflow-x-hidden min-w-0">
        <Suspense fallback={<SkeletonCard />}>
          <BentoGrid courses={courses as Course[]} />
        </Suspense>
      </main>
      <BottomNav />
    </div>
  )
}