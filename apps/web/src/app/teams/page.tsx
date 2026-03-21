import type { Metadata } from "next";
import { getTeams } from "@mlb-stats/mlb-api";
import { TeamGrid } from "@/components/teams";

export const metadata: Metadata = {
  title: "チーム一覧",
  description: "MLB全30球団をリーグ・地区別に一覧表示",
};

export default async function TeamsPage() {
  const teams = await getTeams();

  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      <h1 className="mb-6 font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:mb-8 sm:text-3xl">
        チーム一覧
      </h1>
      <TeamGrid teams={teams} />
    </div>
  );
}
