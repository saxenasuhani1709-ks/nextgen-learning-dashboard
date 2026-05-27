'use client'

export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-full">
      {/* HeroTile Skeleton - spans 2 columns */}
      <div className="col-span-1 md:col-span-2 h-[180px] rounded-2xl bg-[#111] border border-white/5 p-8 relative overflow-hidden animate-pulse flex flex-col justify-between">
        <div>
          {/* Subtitle */}
          <div className="h-4 w-24 bg-white/5 rounded mb-3" />
          {/* Main Title */}
          <div className="h-8 w-64 bg-white/5 rounded" />
        </div>
        {/* Streak Pill */}
        <div className="h-9 w-32 bg-white/5 rounded-full" />
      </div>

      {/* ActivityTile Skeleton - spans 1 column */}
      <div className="col-span-1 h-[180px] md:h-full min-h-[180px] rounded-2xl bg-[#111] border border-white/5 p-6 relative overflow-hidden animate-pulse flex flex-col justify-between">
        <div>
          <div className="h-5 w-20 bg-white/5 rounded mb-4" />
          {/* Weeks layout simulation */}
          <div className="flex gap-1 overflow-hidden">
            {[...Array(18)].map((_, wi) => (
              <div key={wi} className="flex flex-col gap-1 shrink-0">
                {[...Array(7)].map((_, di) => (
                  <div key={di} className="w-2.5 h-2.5 rounded-sm bg-white/5" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CourseCard Skeletons */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="col-span-1 h-[140px] rounded-2xl bg-[#111] border border-white/5 p-5 relative overflow-hidden animate-pulse flex flex-col justify-between"
        >
          {/* Header Row */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5" />
            <div className="h-5 w-32 bg-white/5 rounded" />
          </div>

          {/* Progress Section */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <div className="h-3 w-12 bg-white/5 rounded" />
              <div className="h-3 w-8 bg-white/5 rounded" />
            </div>
            <div className="h-1.5 bg-white/5 rounded-full w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}
