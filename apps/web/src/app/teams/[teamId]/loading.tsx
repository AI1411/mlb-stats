import { SkeletonCard, SkeletonStatRow } from "@/components/ui";

export default function TeamDetailLoading() {
  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      {/* Header skeleton */}
      <div className="mb-8 flex items-center gap-4 sm:gap-6">
        <div className="animate-(--animate-skeleton) size-16 rounded-full bg-(--color-surface-active) sm:size-20" />
        <div>
          <div className="animate-(--animate-skeleton) mb-2 h-8 w-48 rounded-md bg-(--color-surface-active)" />
          <div className="animate-(--animate-skeleton) h-4 w-36 rounded-md bg-(--color-surface-active)" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <SkeletonCard lines={5} />
        </div>
        <div className="lg:col-span-2">
          <div className="rounded-(--radius-card) border border-(--color-border) bg-(--color-surface-elevated) p-4 sm:p-5">
            <div className="animate-(--animate-skeleton) mb-4 h-5 w-32 rounded-md bg-(--color-surface-active)" />
            <div className="space-y-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <SkeletonStatRow key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
