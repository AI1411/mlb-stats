import type { Metadata } from "next";
import Link from "next/link";
import { getTeams, getTeamRoster, getStandings } from "@mlb-stats/mlb-api";
import { Card, CardHeader, CardTitle, Badge, PositionBadge } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { isJapanesePlayer, getJapaneseName } from "@/lib/japanese-players";
import { positionLabel, formatPct } from "@/lib/utils/stats";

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

  const [teams, roster, standings] = await Promise.all([
    getTeams(),
    getTeamRoster(id),
    getStandings(CURRENT_SEASON),
  ]);

  const team = teams.find((t) => t.id === id);
  if (!team) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-(--color-text-muted)">チームが見つかりません</p>
      </div>
    );
  }

  // Find division standing for this team
  const divisionStanding = standings.find((s) =>
    s.teamRecords.some((r) => r.team.id === id)
  );
  const teamStanding = divisionStanding?.teamRecords;

  // Group roster by position type
  const pitchers = roster.filter(
    (r) => r.position.type === "Pitcher"
  );
  const catchers = roster.filter((r) => r.position.abbreviation === "C");
  const infielders = roster.filter((r) =>
    ["1B", "2B", "3B", "SS"].includes(r.position.abbreviation)
  );
  const outfielders = roster.filter((r) =>
    ["LF", "CF", "RF", "OF"].includes(r.position.abbreviation)
  );
  const designated = roster.filter(
    (r) => r.position.abbreviation === "DH" || r.position.abbreviation === "TWP"
  );

  const rosterGroups = [
    { label: "投手", players: pitchers },
    { label: "捕手", players: catchers },
    { label: "内野手", players: infielders },
    { label: "外野手", players: outfielders },
    { label: "指名打者", players: designated },
  ].filter((g) => g.players.length > 0);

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
        {/* Division Standings */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>地区順位</CardTitle>
            </CardHeader>
            {teamStanding && teamStanding.length > 0 ? (
              <div className="space-y-1">
                {teamStanding.map((record) => {
                  const isCurrent = record.team.id === id;
                  return (
                    <Link
                      key={record.team.id}
                      href={`/teams/${record.team.id}`}
                      className={`flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors ${
                        isCurrent
                          ? "bg-(--color-amber-muted) text-(--color-amber-bright)"
                          : "hover:bg-(--color-surface-hover)"
                      }`}
                    >
                      <span className="tabular-nums w-4 text-xs text-(--color-text-muted)">
                        {record.divisionRank}
                      </span>
                      <img
                        src={getTeamLogoUrl(record.team.id)}
                        alt=""
                        className="size-5 object-contain"
                      />
                      <span className="flex-1 truncate">{record.teamName}</span>
                      <span className="tabular-nums text-xs">
                        {record.wins}-{record.losses}
                      </span>
                      <span className="tabular-nums w-10 text-right text-xs text-(--color-text-muted)">
                        {formatPct(record.winningPercentage)}
                      </span>
                      <span className="tabular-nums w-8 text-right text-xs text-(--color-text-muted)">
                        {record.gamesBack === "-" ? "—" : record.gamesBack}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-(--color-text-muted)">順位データなし</p>
            )}
          </Card>
        </div>

        {/* Roster */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>40人ロスター</CardTitle>
              <Badge variant="outline">{roster.length}名</Badge>
            </CardHeader>

            <div className="space-y-6">
              {rosterGroups.map(({ label, players }) => (
                <div key={label}>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
                    {label}
                    <span className="ml-1 text-(--color-text-muted)/60">
                      ({players.length})
                    </span>
                  </h3>
                  <div className="space-y-0.5">
                    {players.map((entry) => {
                      const jpPlayer = getJapaneseName(entry.person.id);
                      const isJP = isJapanesePlayer(entry.person.id);
                      return (
                        <Link
                          key={entry.person.id}
                          href={`/players/${entry.person.id}`}
                          className={`flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-(--color-surface-hover) ${
                            isJP ? "bg-(--color-jp-red-muted)/50" : ""
                          }`}
                        >
                          <span className="tabular-nums w-7 text-xs text-(--color-text-muted)">
                            {entry.jerseyNumber ? `#${entry.jerseyNumber}` : "—"}
                          </span>
                          <span className="flex-1">
                            {jpPlayer ? (
                              <span className="flex items-center gap-1.5">
                                <span className="font-medium">{jpPlayer.ja}</span>
                                <span className="text-[10px] text-(--color-jp-red)">🇯🇵</span>
                                <span className="text-xs text-(--color-text-muted)">
                                  {entry.person.fullName}
                                </span>
                              </span>
                            ) : (
                              entry.person.fullName
                            )}
                          </span>
                          <PositionBadge position={entry.position.abbreviation} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
