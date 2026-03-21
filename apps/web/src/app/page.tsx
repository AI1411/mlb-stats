import Link from "next/link";
import { getLeaders } from "@mlb-stats/mlb-api";
import { Card, CardHeader, CardTitle, Badge } from "@/components/ui";
import { getAllJapanesePlayers } from "@/lib/japanese-players";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { leaderCategoryLabel } from "@/lib/utils/stats";
import { JapanesePlayerSection } from "@/components/home/JapanesePlayerSection";

const CURRENT_SEASON = 2025;

export default async function HomePage() {
  const leaders = await getLeaders(
    "homeRuns,battingAverage,earnedRunAverage,strikeouts",
    CURRENT_SEASON
  );

  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      {/* Hero */}
      <section className="mb-8 sm:mb-10">
        <h1 className="font-(family-name:--font-display) text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-(--color-amber-glow)">MLB</span> Stats JP
        </h1>
        <p className="mt-2 max-w-xl text-sm text-(--color-text-secondary) sm:text-base">
          MLB選手・チーム情報を日本語で快適に検索・閲覧・比較
        </p>
      </section>

      {/* Quick Navigation */}
      <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <QuickNavCard href="/teams" label="チーム一覧" sub="30球団" icon="🏟️" />
        <QuickNavCard href="/players" label="選手検索" sub="日本語対応" icon="🔍" />
        <QuickNavCard href="/compare" label="選手比較" sub="スタッツ比較" icon="⚡" />
        <QuickNavCard
          href="/players"
          label="日本人選手"
          sub={`${getAllJapanesePlayers().length}名`}
          icon="🇯🇵"
          variant="jp"
        />
      </section>

      {/* Japanese Players Quick Access */}
      <section className="mb-8 sm:mb-10">
        <SectionHeading title="🇯🇵 日本人選手" href="/players" />
        <JapanesePlayerSection />
      </section>

      {/* League Leaders */}
      <section>
        <SectionHeading title="リーグリーダー" sub={`${CURRENT_SEASON}シーズン`} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((category) => (
            <Card key={category.leaderCategory} padding="sm">
              <CardHeader>
                <CardTitle className="text-sm">
                  {leaderCategoryLabel(category.leaderCategory)}
                </CardTitle>
                <Badge variant="outline">{category.statGroup}</Badge>
              </CardHeader>
              <div className="space-y-2">
                {category.leaders.slice(0, 5).map((leader) => (
                  <Link
                    key={`${leader.person.id}-${leader.rank}`}
                    href={`/players/${leader.person.id}`}
                    className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-(--color-surface-hover)"
                  >
                    <span className="tabular-nums w-5 text-xs text-(--color-text-muted)">
                      {leader.rank}
                    </span>
                    <img
                      src={getTeamLogoUrl(leader.team.id)}
                      alt=""
                      className="size-5 object-contain"
                      loading="lazy"
                    />
                    <span className="flex-1 truncate text-sm">
                      {leader.person.fullName}
                    </span>
                    <span className="tabular-nums text-sm font-semibold text-(--color-amber-bright)">
                      {leader.value}
                    </span>
                  </Link>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function QuickNavCard({
  href,
  label,
  sub,
  icon,
  variant,
}: {
  href: string;
  label: string;
  sub: string;
  icon: string;
  variant?: "jp";
}) {
  return (
    <Link
      href={href}
      className={`group flex flex-col gap-1 rounded-(--radius-card) border p-4 transition-all duration-(--transition-normal) hover:shadow-(--shadow-card-hover) ${
        variant === "jp"
          ? "border-(--color-jp-red)/20 bg-(--color-jp-red-muted) hover:border-(--color-jp-red)/40"
          : "border-(--color-border) bg-(--color-surface-elevated) hover:bg-(--color-surface-hover)"
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="font-(family-name:--font-display) text-sm font-semibold tracking-tight">
        {label}
      </span>
      <span className="text-xs text-(--color-text-muted)">{sub}</span>
    </Link>
  );
}

function SectionHeading({
  title,
  sub,
  href,
}: {
  title: string;
  sub?: string;
  href?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between">
      <div>
        <h2 className="font-(family-name:--font-display) text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h2>
        {sub && (
          <span className="text-xs text-(--color-text-muted)">{sub}</span>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="text-xs text-(--color-amber-glow) transition-colors hover:text-(--color-amber-bright)"
        >
          すべて見る →
        </Link>
      )}
    </div>
  );
}
