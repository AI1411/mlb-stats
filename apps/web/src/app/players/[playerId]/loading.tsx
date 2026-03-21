import { Skeleton, SkeletonCard } from "@/components/ui";

export default function PlayerDetailLoading() {
  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      {/* Player header skeleton */}
      <div className="mb-8 rounded-(--radius-card) border border-(--color-border) bg-(--color-surface-elevated) p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Skeleton className="size-16 rounded-full sm:size-20" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-8 w-48" />
            <div className="flex gap-2">
              <Skeleton className="h-5 w-20 rounded-(--radius-badge)" />
              <Skeleton className="h-5 w-16 rounded-(--radius-badge)" />
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-(--color-border)/50 pt-4 sm:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <Skeleton className="h-3 w-10" />
              <Skeleton className="h-5 w-16" />
            </div>
          ))}
        </div>
      </div>

      {/* Stats skeleton */}
      <SkeletonCard lines={4} />
    </div>
  );
}
