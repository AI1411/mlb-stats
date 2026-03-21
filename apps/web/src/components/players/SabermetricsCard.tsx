"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, Badge, StatValue, StatRow, StatDivider } from "@/components/ui";

interface BattingSabermetrics {
  season: number;
  wrcPlus: number | null;
  woba: number | null;
  war: number | null;
  babip: number | null;
  iso: number | null;
  hardHitPct: number | null;
  barrelPct: number | null;
}

interface PitchingSabermetrics {
  season: number;
  fip: number | null;
  xFip: number | null;
  war: number | null;
  kPct: number | null;
  bbPct: number | null;
  cswPct: number | null;
  hardHitPct: number | null;
}

interface Props {
  batting: BattingSabermetrics[];
  pitching: PitchingSabermetrics[];
}

function fmt(val: number | null | undefined, decimals = 3): string {
  if (val == null) return "—";
  return val.toFixed(decimals);
}

function pct(val: number | null | undefined): string {
  if (val == null) return "—";
  return `${(val * 100).toFixed(1)}%`;
}

function intFmt(val: number | null | undefined): string {
  if (val == null) return "—";
  return Math.round(val).toString();
}

export function SabermetricsCard({ batting, pitching }: Props) {
  const allSeasons = [
    ...new Set([
      ...batting.map((b) => b.season),
      ...pitching.map((p) => p.season),
    ]),
  ].sort((a, b) => b - a);

  const [selectedSeason, setSelectedSeason] = useState<number>(
    allSeasons[0] ?? 2024
  );

  if (allSeasons.length === 0) return null;

  const battingData = batting.find((b) => b.season === selectedSeason);
  const pitchingData = pitching.find((p) => p.season === selectedSeason);

  return (
    <Card>
      <CardHeader>
        <CardTitle>セイバーメトリクス</CardTitle>
        <SeasonSelector
          seasons={allSeasons}
          selected={selectedSeason}
          onChange={setSelectedSeason}
        />
      </CardHeader>

      <div className="space-y-5 animate-(--animate-fade-in)" key={selectedSeason}>
        {battingData && (
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
              打撃指標
            </h4>
            <StatRow>
              <StatValue label="wRC+" value={intFmt(battingData.wrcPlus)} size="lg" />
              <StatDivider />
              <StatValue label="wOBA" value={fmt(battingData.woba)} size="lg" />
              <StatDivider />
              <StatValue label="WAR" value={fmt(battingData.war, 1)} size="lg" />
            </StatRow>
            <div className="mt-3 border-t border-(--color-border)/50 pt-3">
              <StatRow>
                <StatValue label="BABIP" value={fmt(battingData.babip)} />
                <StatValue label="ISO" value={fmt(battingData.iso)} />
                <StatValue label="Hard Hit%" value={pct(battingData.hardHitPct)} />
                <StatValue label="Barrel%" value={pct(battingData.barrelPct)} />
              </StatRow>
            </div>
          </div>
        )}

        {pitchingData && (
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
              投球指標
            </h4>
            <StatRow>
              <StatValue label="FIP" value={fmt(pitchingData.fip, 2)} size="lg" />
              <StatDivider />
              <StatValue label="xFIP" value={fmt(pitchingData.xFip, 2)} size="lg" />
              <StatDivider />
              <StatValue label="WAR" value={fmt(pitchingData.war, 1)} size="lg" />
            </StatRow>
            <div className="mt-3 border-t border-(--color-border)/50 pt-3">
              <StatRow>
                <StatValue label="K%" value={pct(pitchingData.kPct)} />
                <StatValue label="BB%" value={pct(pitchingData.bbPct)} />
                <StatValue label="CSW%" value={pct(pitchingData.cswPct)} />
                <StatValue label="Hard Hit%" value={pct(pitchingData.hardHitPct)} />
              </StatRow>
            </div>
          </div>
        )}

        {!battingData && !pitchingData && (
          <p className="text-center text-sm text-(--color-text-muted)">
            {selectedSeason}シーズンのセイバーメトリクスデータがありません
          </p>
        )}
      </div>
    </Card>
  );
}

function SeasonSelector({
  seasons,
  selected,
  onChange,
}: {
  seasons: number[];
  selected: number;
  onChange: (s: number) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {seasons.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
            s === selected
              ? "bg-(--color-amber-muted) text-(--color-amber-bright) shadow-sm"
              : "text-(--color-text-muted) hover:bg-(--color-surface-hover) hover:text-(--color-text-secondary)"
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
