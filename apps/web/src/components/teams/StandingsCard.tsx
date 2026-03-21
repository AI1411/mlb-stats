import Link from "next/link";
import type { Standing } from "@mlb-stats/types";
import { Card, CardHeader, CardTitle } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { formatPct } from "@/lib/utils/stats";

interface StandingsCardProps {
  teamRecords: Standing[];
  currentTeamId: number;
}

export function StandingsCard({ teamRecords, currentTeamId }: StandingsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>地区順位</CardTitle>
      </CardHeader>
      {teamRecords.length > 0 ? (
        <div className="space-y-1">
          {teamRecords.map((record) => {
            const isCurrent = record.team.id === currentTeamId;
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
  );
}
