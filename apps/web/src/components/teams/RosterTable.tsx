import Link from "next/link";
import type { RosterEntry } from "@mlb-stats/types";
import type { JapanesePlayerEntry } from "@mlb-stats/types";
import { Card, CardHeader, CardTitle, Badge, PositionBadge } from "@/components/ui";

interface RosterTableProps {
  roster: RosterEntry[];
  japanesePlayerMap: Map<number, JapanesePlayerEntry>;
  teamId: number;
}

interface RosterGroup {
  label: string;
  players: RosterEntry[];
}

function groupRoster(roster: RosterEntry[]): RosterGroup[] {
  const pitchers = roster.filter((r) => r.position.type === "Pitcher");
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

  return [
    { label: "投手", players: pitchers },
    { label: "捕手", players: catchers },
    { label: "内野手", players: infielders },
    { label: "外野手", players: outfielders },
    { label: "指名打者", players: designated },
  ].filter((g) => g.players.length > 0);
}

export function RosterTable({ roster, japanesePlayerMap, teamId }: RosterTableProps) {
  const groups = groupRoster(roster);

  return (
    <Card>
      <CardHeader>
        <CardTitle>40人ロスター</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{roster.length}名</Badge>
          <a
            href={`/api/teams/${teamId}/roster-csv`}
            download
            className="rounded-md border border-(--color-border) px-2.5 py-1 text-xs text-(--color-text-secondary) transition-colors hover:bg-(--color-surface-hover)"
          >
            CSV
          </a>
        </div>
      </CardHeader>

      <div className="space-y-6">
        {groups.map(({ label, players }) => (
          <div key={label}>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
              {label}
              <span className="ml-1 text-(--color-text-muted)/60">
                ({players.length})
              </span>
            </h3>
            <div className="space-y-0.5">
              {players.map((entry) => {
                const jpPlayer = japanesePlayerMap.get(entry.person.id);
                const isJP = !!jpPlayer;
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
  );
}
