import { SkeletonCard } from "@/components/ui";

export default function HomeLoading() {
  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      {/* Hero skeleton */}
      <div className="mb-8">
        <div className="animate-(--animate-skeleton) mb-2 h-9 w-48 rounded-md bg-(--color-surface-active)" />
        <div className="animate-(--animate-skeleton) h-5 w-72 rounded-md bg-(--color-surface-active)" />
      </div>

      {/* Quick nav skeleton */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="animate-(--animate-skeleton) h-24 rounded-(--radius-card) bg-(--color-surface-elevated)"
          />
        ))}
      </div>

      {/* Japanese players skeleton */}
      <div className="mb-8">
        <div className="animate-(--animate-skeleton) mb-4 h-7 w-36 rounded-md bg-(--color-surface-active)" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="animate-(--animate-skeleton) h-16 rounded-(--radius-card) bg-(--color-surface-elevated)"
            />
          ))}
        </div>
      </div>

      {/* Leaders skeleton */}
      <div>
        <div className="animate-(--animate-skeleton) mb-4 h-7 w-40 rounded-md bg-(--color-surface-active)" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} lines={5} />
          ))}
        </div>
      </div>
    </div>
  );
}
