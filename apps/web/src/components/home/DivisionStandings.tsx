"use client";

import { useState } from "react";
import Link from "next/link";
import type { DivisionStanding } from "@mlb-stats/types";
import { Card, CardHeader, CardTitle } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { divisionName, formatPct } from "@/lib/utils/stats";

interface DivisionStandingsProps {
  standings: DivisionStanding[];
}

const DIVISION_ORDER = [201, 202, 200, 204, 205, 203];

export function DivisionStandings({ standings }: DivisionStandingsProps) {
  const [activeDivision, setActiveDivision] = useState(DIVISION_ORDER[0]);

  const orderedStandings = DIVISION_ORDER.map((divId) =>
    standings.find((s) => s.division.id === divId)
  ).filter((s): s is DivisionStanding => s !== undefined);

  const currentStanding = orderedStandings.find(
    (s) => s.division.id === activeDivision
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>地区順位表</CardTitle>
      </CardHeader>

      {/* Division Tabs */}
      <div className="mb-4 flex flex-wrap gap-1">
        {orderedStandings.map((standing) => (
          <button
            key={standing.division.id}
            type="button"
            onClick={() => setActiveDivision(standing.division.id)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-all ${
              activeDivision === standing.division.id
                ? "bg-(--color-amber-muted) text-(--color-amber-bright)"
                : "text-(--color-text-muted) hover:text-(--color-text-secondary) hover:bg-(--color-surface-hover)"
            }`}
          >
            {divisionName(standing.division.id)}
          </button>
        ))}
      </div>

      {/* Standings Table */}
      {currentStanding && (
        <div className="animate-(--animate-fade-in)">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-(--color-border)/50 px-2 pb-2 text-xs font-medium text-(--color-text-muted)">
            <span className="w-4">#</span>
            <span className="w-5" />
            <span className="flex-1">チーム</span>
            <span className="w-10 text-right">勝</span>
            <span className="w-10 text-right">敗</span>
            <span className="w-12 text-right">勝率</span>
            <span className="w-10 text-right">差</span>
            <span className="hidden w-12 text-right sm:block">連勝敗</span>
          </div>

          {/* Rows */}
          <div className="space-y-0.5 pt-1">
            {currentStanding.teamRecords.map((record) => (
              <Link
                key={record.team.id}
                href={`/teams/${record.team.id}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-(--color-surface-hover)"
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
                <span className="tabular-nums w-10 text-right">{record.wins}</span>
                <span className="tabular-nums w-10 text-right">{record.losses}</span>
                <span className="tabular-nums w-12 text-right text-(--color-text-muted)">
                  {formatPct(record.winningPercentage)}
                </span>
                <span className="tabular-nums w-10 text-right text-(--color-text-muted)">
                  {record.gamesBack === "-" ? "—" : record.gamesBack}
                </span>
                <span className="hidden w-12 text-right text-xs sm:block">
                  <span
                    className={
                      record.streak.startsWith("W")
                        ? "text-(--color-stat-positive)"
                        : record.streak.startsWith("L")
                          ? "text-(--color-stat-negative)"
                          : "text-(--color-text-muted)"
                    }
                  >
                    {record.streak}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
