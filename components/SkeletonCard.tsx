export default function SkeletonCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="h-40 rounded-2xl bg-white/5 animate-pulse"
        />
      ))}
    </div>
  )
}