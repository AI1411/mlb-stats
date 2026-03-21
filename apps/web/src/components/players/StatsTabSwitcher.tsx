"use client";

import { useState } from "react";
import type { HittingStats, PitchingStats, SeasonStats } from "@mlb-stats/types";
import { Card, CardHeader, CardTitle, Badge, StatValue, StatRow, StatDivider } from "@/components/ui";
import { formatAvg, formatEra, formatInt } from "@/lib/utils/stats";

interface Props {
  hitting: SeasonStats<HittingStats> | undefined;
  pitching: SeasonStats<PitchingStats> | undefined;
  season: number;
}

type Tab = "hitting" | "pitching";

export function StatsTabSwitcher({ hitting, pitching, season }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("hitting");

  return (
    <div>
      {/* Tabs */}
      <div className="mb-4 flex gap-1 rounded-lg bg-(--color-surface) p-1">
        <TabButton
          active={activeTab === "hitting"}
          onClick={() => setActiveTab("hitting")}
          label="打撃成績"
        />
        <TabButton
          active={activeTab === "pitching"}
          onClick={() => setActiveTab("pitching")}
          label="投手成績"
        />
      </div>

      {/* Content */}
      {activeTab === "hitting" && hitting ? (
        <Card className="animate-(--animate-fade-in)">
          <CardHeader>
            <CardTitle>打撃成績</CardTitle>
            <Badge variant="amber">{season}</Badge>
          </CardHeader>
          <div className="space-y-4">
            <StatRow>
              <StatValue label="打率" value={formatAvg(hitting.stat.avg)} size="lg" />
              <StatDivider />
              <StatValue label="本塁打" value={formatInt(hitting.stat.homeRuns)} size="lg" />
              <StatDivider />
              <StatValue label="打点" value={formatInt(hitting.stat.rbi)} size="lg" />
              <StatDivider />
              <StatValue label="OPS" value={formatAvg(hitting.stat.ops)} size="lg" />
            </StatRow>
            <div className="border-t border-(--color-border)/50 pt-3">
              <StatRow>
                <StatValue label="安打" value={formatInt(hitting.stat.hits)} />
                <StatValue label="出塁率" value={formatAvg(hitting.stat.obp)} />
                <StatValue label="長打率" value={formatAvg(hitting.stat.slg)} />
                <StatValue label="三振" value={formatInt(hitting.stat.strikeOuts)} />
                <StatValue label="四球" value={formatInt(hitting.stat.baseOnBalls)} />
                <StatValue label="盗塁" value={formatInt(hitting.stat.stolenBases)} />
              </StatRow>
            </div>
          </div>
        </Card>
      ) : activeTab === "hitting" ? (
        <Card>
          <p className="text-center text-sm text-(--color-text-muted)">
            {season}シーズンの打撃データがありません
          </p>
        </Card>
      ) : null}

      {activeTab === "pitching" && pitching ? (
        <Card className="animate-(--animate-fade-in)">
          <CardHeader>
            <CardTitle>投手成績</CardTitle>
            <Badge variant="amber">{season}</Badge>
          </CardHeader>
          <div className="space-y-4">
            <StatRow>
              <StatValue label="防御率" value={formatEra(pitching.stat.era)} size="lg" />
              <StatDivider />
              <StatValue label="WHIP" value={formatEra(pitching.stat.whip)} size="lg" />
              <StatDivider />
              <StatValue label="勝-敗" value={`${pitching.stat.wins}-${pitching.stat.losses}`} size="lg" />
              <StatDivider />
              <StatValue label="奪三振" value={formatInt(pitching.stat.strikeOuts)} size="lg" />
            </StatRow>
            <div className="border-t border-(--color-border)/50 pt-3">
              <StatRow>
                <StatValue label="投球回" value={pitching.stat.inningsPitched} />
                <StatValue label="セーブ" value={formatInt(pitching.stat.saves)} />
                <StatValue label="与四球" value={formatInt(pitching.stat.baseOnBalls)} />
                <StatValue label="被安打" value={formatInt(pitching.stat.hits)} />
                <StatValue label="被本塁打" value={formatInt(pitching.stat.homeRuns)} />
              </StatRow>
            </div>
          </div>
        </Card>
      ) : activeTab === "pitching" ? (
        <Card>
          <p className="text-center text-sm text-(--color-text-muted)">
            {season}シーズンの投手データがありません
          </p>
        </Card>
      ) : null}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-all ${
        active
          ? "bg-(--color-amber-muted) text-(--color-amber-bright) shadow-sm"
          : "text-(--color-text-muted) hover:text-(--color-text-secondary)"
      }`}
    >
      {label}
    </button>
  );
}
