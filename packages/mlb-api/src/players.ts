import type {
  HittingStats,
  PitchingStats,
  Player,
  PlayerDetail,
  SeasonStats,
} from "@mlb-stats/types";
import { fetchJson } from "./client";

export async function getPlayer(playerId: number): Promise<PlayerDetail> {
  const data = await fetchJson<{ people: PlayerDetail[] }>(`/people/${playerId}`);
  return data.people[0];
}

export async function searchPlayers(query: string): Promise<Player[]> {
  const data = await fetchJson<{ people: Player[] }>(
    `/people/search?names=${encodeURIComponent(query)}&sportIds=1`,
  );
  return data.people ?? [];
}

export async function getPlayerHittingStats(
  playerId: number,
  season: number,
): Promise<SeasonStats<HittingStats>[]> {
  const data = await fetchJson<{
    stats: Array<{ splits: SeasonStats<HittingStats>[] }>;
  }>(`/people/${playerId}/stats?stats=season&season=${season}&group=hitting`);
  return data.stats[0]?.splits ?? [];
}

export async function getPlayerPitchingStats(
  playerId: number,
  season: number,
): Promise<SeasonStats<PitchingStats>[]> {
  const data = await fetchJson<{
    stats: Array<{ splits: SeasonStats<PitchingStats>[] }>;
  }>(`/people/${playerId}/stats?stats=season&season=${season}&group=pitching`);
  return data.stats[0]?.splits ?? [];
}

export async function getPlayerCareerHitting(
  playerId: number,
): Promise<SeasonStats<HittingStats>[]> {
  const data = await fetchJson<{
    stats: Array<{ splits: SeasonStats<HittingStats>[] }>;
  }>(`/people/${playerId}/stats?stats=yearByYear&group=hitting`);
  return data.stats[0]?.splits ?? [];
}

export async function getPlayerCareerPitching(
  playerId: number,
): Promise<SeasonStats<PitchingStats>[]> {
  const data = await fetchJson<{
    stats: Array<{ splits: SeasonStats<PitchingStats>[] }>;
  }>(`/people/${playerId}/stats?stats=yearByYear&group=pitching`);
  return data.stats[0]?.splits ?? [];
}

export async function getPlayerStats(
  playerId: number,
  season: number,
): Promise<{
  hitting: SeasonStats<HittingStats>[];
  pitching: SeasonStats<PitchingStats>[];
  isDualThreat: boolean;
}> {
  const [hitting, pitching] = await Promise.all([
    getPlayerHittingStats(playerId, season),
    getPlayerPitchingStats(playerId, season),
  ]);

  return {
    hitting,
    pitching,
    isDualThreat: hitting.length > 0 && pitching.length > 0,
  };
}
