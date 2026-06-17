/**
 * LoadingSkeleton — shimmer placeholder boxes used while data loads.
 * Props:
 *   rows    — number of skeleton rows (default 3)
 *   height  — height of each row (default 'h-4')
 */
export default function LoadingSkeleton({ rows = 3, height = 'h-4', className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className={`${height} rounded-md shimmer`}
          style={{ width: `${75 + Math.random() * 25}%` }}
        />
      ))}
    </div>
  )
}

/** Full-card skeleton used as page loading placeholder */
export function CardSkeleton({ className = '' }) {
  return (
    <div className={`glass-card p-6 ${className}`}>
      <div className="h-4 w-1/3 rounded shimmer mb-4" />
      <div className="h-8 w-1/2 rounded shimmer mb-6" />
      <div className="space-y-2">
        {[100, 80, 90, 70].map((w, i) => (
          <div key={i} className={`h-3 rounded shimmer`} style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  )
}
