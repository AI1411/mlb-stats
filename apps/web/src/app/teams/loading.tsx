export default function TeamsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      <div className="animate-(--animate-skeleton) mb-8 h-8 w-36 rounded-md bg-(--color-surface-active)" />

      {/* League sections */}
      {Array.from({ length: 2 }).map((_, li) => (
        <div key={li} className="mb-10">
          <div className="animate-(--animate-skeleton) mb-4 h-6 w-48 rounded-md bg-(--color-surface-active)" />
          {Array.from({ length: 3 }).map((_, di) => (
            <div key={di} className="mb-6">
              <div className="animate-(--animate-skeleton) mb-3 h-4 w-24 rounded-md bg-(--color-surface-active)" />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {Array.from({ length: 5 }).map((_, ti) => (
                  <div
                    key={ti}
                    className="animate-(--animate-skeleton) h-16 rounded-(--radius-card) bg-(--color-surface-elevated)"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
