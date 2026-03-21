import type { Metadata } from "next";
import { getTeams } from "@mlb-stats/mlb-api";
import { PlayerSearch } from "@/components/players/PlayerSearch";

export const metadata: Metadata = {
  title: "選手検索",
  description: "MLB選手を日本語名・英語名でインクリメンタルサーチ",
};

export default async function PlayersPage() {
  const teams = await getTeams();
  const teamOptions = teams
    .map((t) => ({ id: t.id, name: t.name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      <h1 className="mb-6 font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:text-3xl">
        選手検索
      </h1>
      <PlayerSearch teams={teamOptions} />
    </div>
  );
}
