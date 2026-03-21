import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-(--spacing-page-x) text-center">
      <p className="font-(family-name:--font-display) text-7xl font-bold text-(--color-amber-glow) sm:text-9xl">
        404
      </p>
      <h1 className="mt-4 font-(family-name:--font-display) text-xl font-semibold tracking-tight sm:text-2xl">
        ページが見つかりません
      </h1>
      <p className="mt-2 max-w-md text-sm text-(--color-text-muted)">
        お探しのページは移動または削除された可能性があります。
        URLをご確認のうえ、もう一度お試しください。
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-(--radius-card) bg-(--color-amber-glow) px-5 py-2.5 text-sm font-medium text-(--color-text-inverse) transition-colors hover:bg-(--color-amber-dim)"
        >
          ホームへ戻る
        </Link>
        <Link
          href="/teams"
          className="rounded-(--radius-card) border border-(--color-border) px-5 py-2.5 text-sm font-medium text-(--color-text-secondary) transition-colors hover:bg-(--color-surface-hover)"
        >
          チーム一覧
        </Link>
      </div>
    </div>
  );
}
