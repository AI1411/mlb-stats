"use client";

import { useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import useSWR from "swr";
import { Card, CardHeader, CardTitle, Badge, StatValue } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { formatAvg, formatEra, formatInt } from "@/lib/utils/stats";

const CURRENT_SEASON = 2025;

interface SearchResult {
  id: number;
  fullName: string;
  japaneseName: string | null;
  isJapanese: boolean;
  team?: string | null;
  teamId?: number | null;
}

interface PlayerData {
  player: {
    id: number;
    fullName: string;
    primaryPosition: { abbreviation: string };
    currentTeam?: { id: number; name: string };
  };
  hitting: Record<string, string | number> | null;
  pitching: Record<string, string | number> | null;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function CompareClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [player1Id, setPlayer1Id] = useState<number | null>(
    searchParams.get("p1") ? Number(searchParams.get("p1")) : null
  );
  const [player2Id, setPlayer2Id] = useState<number | null>(
    searchParams.get("p2") ? Number(searchParams.get("p2")) : null
  );

  const { data: p1Data } = useSWR<PlayerData>(
    player1Id ? `/api/players/${player1Id}/compare?season=${CURRENT_SEASON}` : null,
    fetcher
  );
  const { data: p2Data } = useSWR<PlayerData>(
    player2Id ? `/api/players/${player2Id}/compare?season=${CURRENT_SEASON}` : null,
    fetcher
  );

  const selectPlayer = useCallback(
    (slot: 1 | 2, id: number) => {
      if (slot === 1) setPlayer1Id(id);
      else setPlayer2Id(id);

      const params = new URLSearchParams(searchParams.toString());
      params.set(slot === 1 ? "p1" : "p2", String(id));
      router.replace(`/compare?${params.toString()}`);
    },
    [searchParams, router]
  );

  return (
    <div className="space-y-6">
      {/* Player Selectors */}
      <div className="grid gap-4 sm:grid-cols-2">
        <PlayerSelector
          slot={1}
          selectedId={player1Id}
          onSelect={(id) => selectPlayer(1, id)}
        />
        <PlayerSelector
          slot={2}
          selectedId={player2Id}
          onSelect={(id) => selectPlayer(2, id)}
        />
      </div>

      {/* Comparison Table */}
      {p1Data && p2Data && (
        <CompareTable player1={p1Data} player2={p2Data} />
      )}

      {/* Empty State */}
      {(!player1Id || !player2Id) && (
        <Card className="py-12 text-center">
          <p className="text-sm text-(--color-text-muted)">
            2名の選手を選択してスタッツを比較
          </p>
          <p className="mt-1 text-xs text-(--color-text-muted)/60">
            URLをシェアして比較結果を共有できます
          </p>
        </Card>
      )}
    </div>
  );
}

function PlayerSelector({
  slot,
  selectedId,
  onSelect,
}: {
  slot: 1 | 2;
  selectedId: number | null;
  onSelect: (id: number) => void;
}) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const { data } = useSWR<{ results: SearchResult[] }>(
    debouncedQuery.length >= 2
      ? `/api/players/search?q=${encodeURIComponent(debouncedQuery)}`
      : null,
    fetcher
  );

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setShowResults(true);
    const timer = setTimeout(() => setDebouncedQuery(value), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card padding="sm">
      <CardHeader>
        <CardTitle className="text-sm">
          選手{slot}
        </CardTitle>
        {selectedId && <Badge variant="amber">ID: {selectedId}</Badge>}
      </CardHeader>

      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={handleChange}
          onFocus={() => setShowResults(true)}
          onBlur={() => setTimeout(() => setShowResults(false), 200)}
          placeholder="選手名を入力"
          className="w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:border-(--color-amber-glow)/50 focus:outline-none"
        />

        {showResults && data?.results && data.results.length > 0 && (
          <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-(--color-border) bg-(--color-surface-elevated) shadow-lg">
            {data.results.map((r) => (
              <button
                key={r.id}
                type="button"
                onMouseDown={() => {
                  onSelect(r.id);
                  setQuery(r.japaneseName ?? r.fullName);
                  setShowResults(false);
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-(--color-surface-hover)"
              >
                {r.teamId && (
                  <img
                    src={getTeamLogoUrl(r.teamId)}
                    alt=""
                    className="size-5 object-contain"
                  />
                )}
                <span>
                  {r.japaneseName && (
                    <span className="font-medium">{r.japaneseName} </span>
                  )}
                  <span className="text-(--color-text-muted)">{r.fullName}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

type CompareTab = "hitting" | "pitching";

function CompareTable({
  player1,
  player2,
}: {
  player1: PlayerData;
  player2: PlayerData;
}) {
  const hasHitting = !!(player1.hitting || player2.hitting);
  const hasPitching = !!(player1.pitching || player2.pitching);
  const bothHitting = !!(player1.hitting && player2.hitting);
  const bothPitching = !!(player1.pitching && player2.pitching);

  const p1DualThreat = !!(player1.hitting && player1.pitching);
  const p2DualThreat = !!(player2.hitting && player2.pitching);
  const anyDualThreat = p1DualThreat || p2DualThreat;

  const defaultTab: CompareTab = hasHitting ? "hitting" : "pitching";
  const [activeTab, setActiveTab] = useState<CompareTab>(defaultTab);

  const hittingStats = [
    { label: "打率", key: "avg", format: formatAvg, lowerIsBetter: false },
    { label: "本塁打", key: "homeRuns", format: formatInt, lowerIsBetter: false },
    { label: "打点", key: "rbi", format: formatInt, lowerIsBetter: false },
    { label: "安打", key: "hits", format: formatInt, lowerIsBetter: false },
    { label: "OPS", key: "ops", format: formatAvg, lowerIsBetter: false },
    { label: "出塁率", key: "obp", format: formatAvg, lowerIsBetter: false },
    { label: "長打率", key: "slg", format: formatAvg, lowerIsBetter: false },
    { label: "盗塁", key: "stolenBases", format: formatInt, lowerIsBetter: false },
  ];

  const pitchingStats = [
    { label: "防御率", key: "era", format: formatEra, lowerIsBetter: true },
    { label: "WHIP", key: "whip", format: formatEra, lowerIsBetter: true },
    { label: "勝利", key: "wins", format: formatInt, lowerIsBetter: false },
    { label: "敗北", key: "losses", format: formatInt, lowerIsBetter: true },
    { label: "奪三振", key: "strikeOuts", format: formatInt, lowerIsBetter: false },
    { label: "セーブ", key: "saves", format: formatInt, lowerIsBetter: false },
    { label: "投球回", key: "inningsPitched", format: (v: string | number) => String(v), lowerIsBetter: false },
  ];

  return (
    <div className="space-y-6 animate-(--animate-fade-in)">
      {/* Player Headers */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <PlayerHeader player={player1.player} isDualThreat={p1DualThreat} />
        <span className="font-(family-name:--font-display) text-lg font-bold text-(--color-text-muted)">
          VS
        </span>
        <PlayerHeader player={player2.player} align="right" isDualThreat={p2DualThreat} />
      </div>

      {/* Tab Switcher */}
      {hasHitting && hasPitching && (
        <div className="flex gap-1 rounded-lg bg-(--color-surface) p-1">
          <button
            type="button"
            onClick={() => setActiveTab("hitting")}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-all ${
              activeTab === "hitting"
                ? "bg-(--color-amber-muted) text-(--color-amber-bright) shadow-sm"
                : "text-(--color-text-muted) hover:text-(--color-text-secondary)"
            }`}
          >
            打撃比較
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("pitching")}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-all ${
              activeTab === "pitching"
                ? "bg-(--color-amber-muted) text-(--color-amber-bright) shadow-sm"
                : "text-(--color-text-muted) hover:text-(--color-text-secondary)"
            }`}
          >
            投手比較
          </button>
        </div>
      )}

      {/* Dual Threat Notice */}
      {anyDualThreat && (
        <div className="flex items-center gap-2 rounded-lg bg-(--color-amber-muted) px-3 py-2 text-xs text-(--color-amber-bright)">
          <Badge variant="amber">二刀流</Badge>
          <span>
            {p1DualThreat && p2DualThreat
              ? "両選手とも二刀流 — 打撃・投手両方のスタッツを比較できます"
              : `${p1DualThreat ? player1.player.fullName : player2.player.fullName}は二刀流選手です`}
          </span>
        </div>
      )}

      {/* Hitting Comparison */}
      {activeTab === "hitting" && (
        <Card className="animate-(--animate-fade-in)">
          <CardHeader>
            <CardTitle>打撃比較</CardTitle>
          </CardHeader>
          {bothHitting ? (
            <div className="space-y-2">
              {hittingStats.map(({ label, key, format, lowerIsBetter }) => (
                <CompareRow
                  key={key}
                  label={label}
                  value1={format(player1.hitting![key] as string | number)}
                  value2={format(player2.hitting![key] as string | number)}
                  raw1={Number(player1.hitting![key])}
                  raw2={Number(player2.hitting![key])}
                  higherIsBetter={!lowerIsBetter}
                />
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-(--color-text-muted)">
              {!player1.hitting
                ? `${player1.player.fullName}の打撃データがありません`
                : `${player2.player.fullName}の打撃データがありません`}
            </p>
          )}
        </Card>
      )}

      {/* Pitching Comparison */}
      {activeTab === "pitching" && (
        <Card className="animate-(--animate-fade-in)">
          <CardHeader>
            <CardTitle>投手比較</CardTitle>
          </CardHeader>
          {bothPitching ? (
            <div className="space-y-2">
              {pitchingStats.map(({ label, key, format, lowerIsBetter }) => (
                <CompareRow
                  key={key}
                  label={label}
                  value1={format(player1.pitching![key] as string | number)}
                  value2={format(player2.pitching![key] as string | number)}
                  raw1={Number(player1.pitching![key])}
                  raw2={Number(player2.pitching![key])}
                  higherIsBetter={!lowerIsBetter}
                />
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-(--color-text-muted)">
              {!player1.pitching
                ? `${player1.player.fullName}の投手データがありません`
                : `${player2.player.fullName}の投手データがありません`}
            </p>
          )}
        </Card>
      )}
    </div>
  );
}

function PlayerHeader({
  player,
  align = "left",
  isDualThreat = false,
}: {
  player: PlayerData["player"];
  align?: "left" | "right";
  isDualThreat?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${align === "right" ? "flex-row-reverse text-right" : ""}`}>
      {player.currentTeam && (
        <img
          src={getTeamLogoUrl(player.currentTeam.id)}
          alt=""
          className="size-10 object-contain"
        />
      )}
      <div>
        <div className={`flex items-center gap-1.5 ${align === "right" ? "flex-row-reverse" : ""}`}>
          <p className="font-(family-name:--font-display) text-sm font-semibold">
            {player.fullName}
          </p>
          {isDualThreat && (
            <Badge variant="amber" className="text-[10px]">二刀流</Badge>
          )}
        </div>
        <p className="text-xs text-(--color-text-muted)">
          {player.currentTeam?.name}
        </p>
      </div>
    </div>
  );
}

function CompareRow({
  label,
  value1,
  value2,
  raw1,
  raw2,
  higherIsBetter,
}: {
  label: string;
  value1: string;
  value2: string;
  raw1: number;
  raw2: number;
  higherIsBetter: boolean;
}) {
  const winner =
    isNaN(raw1) || isNaN(raw2)
      ? 0
      : higherIsBetter
        ? raw1 > raw2
          ? 1
          : raw2 > raw1
            ? 2
            : 0
        : raw1 < raw2
          ? 1
          : raw2 < raw1
            ? 2
            : 0;

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-lg px-2 py-1.5 hover:bg-(--color-surface-hover)">
      <span
        className={`tabular-nums text-right text-sm font-medium ${
          winner === 1 ? "text-(--color-amber-bright)" : "text-(--color-text-secondary)"
        }`}
      >
        {value1}
      </span>
      <span className="w-16 text-center text-xs text-(--color-text-muted)">
        {label}
      </span>
      <span
        className={`tabular-nums text-sm font-medium ${
          winner === 2 ? "text-(--color-amber-bright)" : "text-(--color-text-secondary)"
        }`}
      >
        {value2}
      </span>
    </div>
  );
}
