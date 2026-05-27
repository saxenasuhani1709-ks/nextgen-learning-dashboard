'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center rounded-2xl bg-[#111] border border-white/10 p-8 text-center">
      <div className="mb-4 rounded-full bg-red-500/10 p-3 border border-red-500/20">
        <AlertCircle className="h-8 w-8 text-red-400" />
      </div>
      <h2 className="mb-2 text-xl font-bold text-white">Something went wrong</h2>
      <p className="mb-6 max-w-md text-sm text-white/40">
        An error occurred while loading your student dashboard. Please try reloading the dashboard.
      </p>
      <button
        onClick={() => reset()}
        className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors shadow-lg shadow-violet-500/25 active:scale-95"
      >
        <RefreshCw className="h-4 w-4" />
        Try Again
      </button>
    </div>
  )
}
