import type { Metadata } from "next";
import { getTeams, getTeamRoster, getStandings } from "@mlb-stats/mlb-api";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { getAllJapanesePlayers } from "@/lib/japanese-players";
import { RosterTable, StandingsCard } from "@/components/teams";

const CURRENT_SEASON = 2025;

interface Props {
  params: Promise<{ teamId: string }>;
}

export async function generateStaticParams() {
  const teams = await getTeams();
  return teams.map((team) => ({ teamId: String(team.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { teamId } = await params;
  const teams = await getTeams();
  const team = teams.find((t) => t.id === Number(teamId));
  return {
    title: team?.name ?? "チーム詳細",
  };
}

export default async function TeamDetailPage({ params }: Props) {
  const { teamId } = await params;
  const id = Number(teamId);

  const [teams, roster, standings, jpPlayers] = await Promise.all([
    getTeams(),
    getTeamRoster(id),
    getStandings(CURRENT_SEASON),
    getAllJapanesePlayers(),
  ]);

  const japanesePlayerMap = new Map(jpPlayers.map((p) => [p.mlbPlayerId, p]));

  const team = teams.find((t) => t.id === id);
  if (!team) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-(--color-text-muted)">チームが見つかりません</p>
      </div>
    );
  }

  const divisionStanding = standings.find((s) =>
    s.teamRecords.some((r) => r.team.id === id)
  );

  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      {/* Team Header */}
      <div className="mb-8 flex items-center gap-4 sm:gap-6">
        <img
          src={getTeamLogoUrl(team.id)}
          alt={team.name}
          className="size-16 object-contain sm:size-20"
        />
        <div>
          <h1 className="font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:text-3xl">
            {team.name}
          </h1>
          <p className="text-sm text-(--color-text-muted)">
            {team.venue.name} · {team.division.name}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <StandingsCard
            teamRecords={divisionStanding?.teamRecords ?? []}
            currentTeamId={id}
          />
        </div>
        <div className="lg:col-span-2">
          <RosterTable roster={roster} japanesePlayerMap={japanesePlayerMap} teamId={id} />
        </div>
      </div>
    </div>
  );
}
