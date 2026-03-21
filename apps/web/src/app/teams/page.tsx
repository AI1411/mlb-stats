import type { Metadata } from "next";
import Link from "next/link";
import { getTeams } from "@mlb-stats/mlb-api";
import type { Team } from "@mlb-stats/types";
import { Card, CardTitle } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { divisionName, leagueName } from "@/lib/utils/stats";

export const metadata: Metadata = {
  title: "チーム一覧",
  description: "MLB全30球団をリーグ・地区別に一覧表示",
};

export default async function TeamsPage() {
  const teams = await getTeams();

  const grouped = groupByLeagueAndDivision(teams);

  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      <h1 className="mb-6 font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:mb-8 sm:text-3xl">
        チーム一覧
      </h1>

      <div className="space-y-10">
        {grouped.map(({ leagueId, leagueLabel, divisions }) => (
          <section key={leagueId}>
            <h2 className="mb-4 font-(family-name:--font-display) text-lg font-semibold text-(--color-amber-glow)">
              {leagueLabel}
            </h2>

            <div className="space-y-6">
              {divisions.map(({ divisionId, divisionLabel, teams: divTeams }) => (
                <div key={divisionId}>
                  <h3 className="mb-3 text-sm font-medium text-(--color-text-muted)">
                    {divisionLabel}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {divTeams.map((team, i) => (
                      <Link
                        key={team.id}
                        href={`/teams/${team.id}`}
                        className={`animate-(--animate-slide-up) stagger-${Math.min(i + 1, 6)} opacity-0`}
                      >
                        <Card hover padding="sm" className="flex items-center gap-3">
                          <img
                            src={getTeamLogoUrl(team.id)}
                            alt={team.name}
                            className="size-10 object-contain"
                            loading="lazy"
                          />
                          <div className="min-w-0 flex-1">
                            <CardTitle className="truncate text-sm">
                              {team.teamName}
                            </CardTitle>
                            <p className="text-xs text-(--color-text-muted)">
                              {team.locationName}
                            </p>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function groupByLeagueAndDivision(teams: Team[]) {
  const leagueOrder = [103, 104]; // AL, NL
  const divisionOrder: Record<number, number[]> = {
    103: [201, 202, 200], // AL East, Central, West
    104: [204, 205, 203], // NL East, Central, West
  };

  return leagueOrder.map((leagueId) => ({
    leagueId,
    leagueLabel: leagueName(leagueId),
    divisions: (divisionOrder[leagueId] ?? []).map((divisionId) => ({
      divisionId,
      divisionLabel: divisionName(divisionId),
      teams: teams
        .filter((t) => t.league.id === leagueId && t.division.id === divisionId)
        .sort((a, b) => a.teamName.localeCompare(b.teamName)),
    })),
  }));
}
