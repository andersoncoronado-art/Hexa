interface SkeletonProps {
  className?: string
  width?: string
  height?: string
  rounded?: boolean
  style?: React.CSSProperties
}

export function Skeleton({ className = '', width, height, rounded, style }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse ${rounded ? 'rounded-full' : 'rounded-lg'} ${className}`}
      style={{
        width,
        height,
        backgroundColor: 'rgb(var(--p-100) / 0.5)',
        ...style,
      }}
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton width="40px" height="40px" rounded />
        <div className="flex-1 space-y-2">
          <Skeleton height="14px" width="60%" />
          <Skeleton height="12px" width="40%" />
        </div>
      </div>
      <Skeleton height="12px" />
      <Skeleton height="12px" width="80%" />
      <Skeleton height="12px" width="60%" />
    </div>
  )
}

export function SkeletonTable({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex gap-4">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} height="14px" className="flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="px-4 py-3 border-b border-slate-50 flex gap-4" style={{ borderColor: 'rgb(var(--dark-border) / 0.3)' }}>
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton key={c} height="12px" className="flex-1" style={{ width: `${60 + ((r + c) % 3) * 15}%` }} />
          ))}
        </div>
      ))}
    </div>
  )
}
