"use client";

import { useState } from "react";
import Link from "next/link";
import type { LeaderCategory } from "@mlb-stats/types";
import { Card, CardHeader, CardTitle, Badge } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { leaderCategoryLabel } from "@/lib/utils/stats";

interface LeaderBoardProps {
  hittingCategories: LeaderCategory[];
  pitchingCategories: LeaderCategory[];
  japanesePlayerIds: Set<number>;
}

type Tab = "hitting" | "pitching";

export function LeaderBoard({
  hittingCategories,
  pitchingCategories,
  japanesePlayerIds,
}: LeaderBoardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("hitting");
  const categories = activeTab === "hitting" ? hittingCategories : pitchingCategories;

  return (
    <div>
      {/* Tabs */}
      <div className="mb-4 flex gap-1 rounded-lg bg-(--color-surface) p-1">
        <TabButton
          active={activeTab === "hitting"}
          onClick={() => setActiveTab("hitting")}
          label="打撃ランキング"
        />
        <TabButton
          active={activeTab === "pitching"}
          onClick={() => setActiveTab("pitching")}
          label="投手ランキング"
        />
      </div>

      {/* Leaders Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-(--animate-fade-in)">
        {categories.map((category) => (
          <Card key={category.leaderCategory} padding="sm">
            <CardHeader>
              <CardTitle className="text-sm">
                {leaderCategoryLabel(category.leaderCategory)}
              </CardTitle>
              <Badge variant="outline">{category.statGroup}</Badge>
            </CardHeader>
            <div className="space-y-1">
              {category.leaders.slice(0, 10).map((leader) => {
                const isJP = japanesePlayerIds.has(leader.person.id);
                return (
                  <Link
                    key={`${leader.person.id}-${leader.rank}`}
                    href={`/players/${leader.person.id}`}
                    className={`flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-(--color-surface-hover) ${
                      isJP ? "bg-(--color-jp-red-muted)/50" : ""
                    }`}
                  >
                    <span className="tabular-nums w-5 text-xs text-(--color-text-muted)">
                      {leader.rank}
                    </span>
                    <img
                      src={getTeamLogoUrl(leader.team.id)}
                      alt=""
                      className="size-5 object-contain"
                      loading="lazy"
                    />
                    <span className="flex-1 truncate text-sm">
                      {leader.person.fullName}
                      {isJP && (
                        <span className="ml-1 text-[10px] text-(--color-jp-red)">🇯🇵</span>
                      )}
                    </span>
                    <Link
                      href={`/teams/${leader.team.id}`}
                      className="hidden text-xs text-(--color-text-muted) hover:text-(--color-text-secondary) sm:block"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {leader.team.name.split(" ").pop()}
                    </Link>
                    <span className="tabular-nums text-sm font-semibold text-(--color-amber-bright)">
                      {leader.value}
                    </span>
                  </Link>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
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
