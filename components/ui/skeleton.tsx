interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-surface-muted motion-reduce:animate-none ${className}`.trim()}
    />
  );
}

export function ArticleCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat ringkasan konten..."
      className="overflow-hidden rounded-[20px] border border-border bg-surface p-4 shadow-[var(--shadow-soft)]"
    >
      <Skeleton className="aspect-video w-full rounded-xl" />
      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton className="h-6 w-11/12" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <span className="sr-only">Memuat konten...</span>
    </div>
  );
}
