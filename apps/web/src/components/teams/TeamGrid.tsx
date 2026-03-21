import type { Team } from "@mlb-stats/types";
import { TeamCard } from "./TeamCard";
import { divisionName, leagueName } from "@/lib/utils/stats";

interface TeamGridProps {
  teams: Team[];
}

interface DivisionGroup {
  divisionId: number;
  divisionLabel: string;
  teams: Team[];
}

interface LeagueGroup {
  leagueId: number;
  leagueLabel: string;
  divisions: DivisionGroup[];
}

function groupByLeagueAndDivision(teams: Team[]): LeagueGroup[] {
  const leagueOrder = [103, 104];
  const divisionOrder: Record<number, number[]> = {
    103: [201, 202, 200],
    104: [204, 205, 203],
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

export function TeamGrid({ teams }: TeamGridProps) {
  const grouped = groupByLeagueAndDivision(teams);

  return (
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
                    <TeamCard
                      key={team.id}
                      team={team}
                      className={`animate-(--animate-slide-up) stagger-${Math.min(i + 1, 6)} opacity-0`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
