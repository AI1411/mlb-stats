"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-(--spacing-page-x) text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-(--color-stat-negative)/10">
        <svg
          className="size-8 text-(--color-stat-negative)"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>
      <h1 className="font-(family-name:--font-display) text-xl font-semibold tracking-tight sm:text-2xl">
        エラーが発生しました
      </h1>
      <p className="mt-2 max-w-md text-sm text-(--color-text-muted)">
        データの取得中に問題が発生しました。しばらくしてからもう一度お試しください。
      </p>
      {error.digest && (
        <p className="mt-2 font-(family-name:--font-stat) text-xs text-(--color-text-muted)/60">
          Error ID: {error.digest}
        </p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-(--radius-card) bg-(--color-amber-glow) px-5 py-2.5 text-sm font-medium text-(--color-text-inverse) transition-colors hover:bg-(--color-amber-dim)"
      >
        もう一度試す
      </button>
    </div>
  );
}
