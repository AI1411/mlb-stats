import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-(--color-border) bg-(--color-surface)">
      <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-(family-name:--font-display) text-lg font-bold text-(--color-amber-glow)">
              MLB
            </span>
            <span className="font-(family-name:--font-display) text-lg font-bold text-(--color-text-primary)">
              Stats JP
            </span>
          </div>

          <nav className="flex gap-4 text-sm" aria-label="フッターナビゲーション">
            <Link
              href="/teams"
              className="text-(--color-text-muted) transition-colors hover:text-(--color-text-secondary)"
            >
              チーム
            </Link>
            <Link
              href="/players"
              className="text-(--color-text-muted) transition-colors hover:text-(--color-text-secondary)"
            >
              選手検索
            </Link>
            <Link
              href="/compare"
              className="text-(--color-text-muted) transition-colors hover:text-(--color-text-secondary)"
            >
              選手比較
            </Link>
          </nav>
        </div>

        <div className="mt-6 border-t border-(--color-border-subtle) pt-4 text-center text-xs text-(--color-text-muted)">
          <p>
            データ提供:{" "}
            <a
              href="https://statsapi.mlb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-text-secondary) hover:text-(--color-amber-glow)"
            >
              MLB Stats API
            </a>
          </p>
          <p className="mt-1">
            MLB Stats JP はMLBの公式サービスではありません
          </p>
        </div>
      </div>
    </footer>
  );
}
