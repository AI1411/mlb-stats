"use client";

import { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import useSWR from "swr";
import { Badge } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";

interface SearchResult {
  id: number;
  fullName: string;
  japaneseName: string | null;
  isJapanese: boolean;
  position?: string;
  team?: string | null;
  teamId?: number | null;
  active?: boolean;
}

const POSITIONS = ["SP", "RP", "C", "1B", "2B", "3B", "SS", "OF", "DH"] as const;

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface PlayerSearchProps {
  teams?: Array<{ id: number; name: string }>;
}

export function PlayerSearch({ teams = [] }: PlayerSearchProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [positionFilter, setPositionFilter] = useState<string>("");
  const [teamFilter, setTeamFilter] = useState<string>("");

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    const timer = setTimeout(() => setDebouncedQuery(value), 300);
    return () => clearTimeout(timer);
  }, []);

  const searchUrl = useMemo(() => {
    if (debouncedQuery.length < 2) return null;
    const params = new URLSearchParams({ q: debouncedQuery });
    if (positionFilter) params.set("position", positionFilter);
    if (teamFilter) params.set("teamId", teamFilter);
    return `/api/players/search?${params.toString()}`;
  }, [debouncedQuery, positionFilter, teamFilter]);

  const { data, isLoading } = useSWR<{ results: SearchResult[] }>(
    searchUrl,
    fetcher,
    { keepPreviousData: true }
  );

  const results = data?.results ?? [];

  return (
    <div>
      {/* Search Input */}
      <div className="relative mb-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <svg
            className="size-5 text-(--color-text-muted)"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </div>
        <input
          type="search"
          value={query}
          onChange={handleChange}
          placeholder="選手名を入力（日本語・英語対応）"
          className="w-full rounded-(--radius-card) border border-(--color-border) bg-(--color-surface-elevated) py-3 pl-12 pr-4 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) transition-colors focus:border-(--color-amber-glow)/50 focus:outline-none focus:ring-1 focus:ring-(--color-amber-glow)/30"
          autoFocus
        />
        {isLoading && (
          <div className="absolute inset-y-0 right-4 flex items-center">
            <div className="size-4 animate-spin rounded-full border-2 border-(--color-amber-glow)/30 border-t-(--color-amber-glow)" />
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {/* Position Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-(--color-text-muted)">ポジション:</span>
          <button
            type="button"
            onClick={() => setPositionFilter("")}
            className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              positionFilter === ""
                ? "bg-(--color-amber-muted) text-(--color-amber-bright)"
                : "text-(--color-text-muted) hover:bg-(--color-surface-hover)"
            }`}
          >
            全て
          </button>
          {POSITIONS.map((pos) => (
            <button
              key={pos}
              type="button"
              onClick={() => setPositionFilter(positionFilter === pos ? "" : pos)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                positionFilter === pos
                  ? "bg-(--color-amber-muted) text-(--color-amber-bright)"
                  : "text-(--color-text-muted) hover:bg-(--color-surface-hover)"
              }`}
            >
              {pos}
            </button>
          ))}
        </div>

        {/* Team Filter */}
        {teams.length > 0 && (
          <select
            value={teamFilter}
            onChange={(e) => setTeamFilter(e.target.value)}
            className="rounded-md border border-(--color-border) bg-(--color-surface-elevated) px-2 py-1 text-xs text-(--color-text-secondary) focus:border-(--color-amber-glow)/50 focus:outline-none"
          >
            <option value="">全チーム</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Hint */}
      {query.length === 0 && (
        <div className="rounded-(--radius-card) border border-(--color-border-subtle) bg-(--color-surface) p-6 text-center">
          <p className="text-sm text-(--color-text-muted)">
            日本語名（例：大谷翔平）または英語名（例：Ohtani）で検索
          </p>
          <p className="mt-1 text-xs text-(--color-text-muted)/60">
            2文字以上入力すると検索が開始されます
          </p>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-1">
          {results.map((player) => (
            <Link
              key={player.id}
              href={`/players/${player.id}`}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-(--color-surface-hover)"
            >
              {player.teamId && (
                <img
                  src={getTeamLogoUrl(player.teamId)}
                  alt=""
                  className="size-8 object-contain"
                  loading="lazy"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {player.japaneseName && (
                    <span className="font-(family-name:--font-display) text-sm font-semibold">
                      {player.japaneseName}
                    </span>
                  )}
                  <span
                    className={`text-sm ${player.japaneseName ? "text-(--color-text-muted)" : ""}`}
                  >
                    {player.fullName}
                  </span>
                  {player.isJapanese && (
                    <span className="text-[10px] text-(--color-jp-red)">🇯🇵</span>
                  )}
                </div>
                {player.team && (
                  <span className="text-xs text-(--color-text-muted)">
                    {player.team}
                  </span>
                )}
              </div>
              {player.position && (
                <Badge variant="default">{player.position}</Badge>
              )}
            </Link>
          ))}
        </div>
      )}

      {/* No results */}
      {debouncedQuery.length >= 2 && !isLoading && results.length === 0 && (
        <div className="rounded-(--radius-card) border border-(--color-border-subtle) bg-(--color-surface) p-6 text-center">
          <p className="text-sm text-(--color-text-muted)">
            「{debouncedQuery}」に一致する選手が見つかりませんでした
          </p>
        </div>
      )}
    </div>
  );
}
