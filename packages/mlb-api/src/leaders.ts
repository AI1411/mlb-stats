import type { LeaderCategory } from "@mlb-stats/types";
import { fetchJson } from "./client";

export async function getLeaders(categories: string, season: number): Promise<LeaderCategory[]> {
  const data = await fetchJson<{ leagueLeaders: LeaderCategory[] }>(
    `/stats/leaders?leaderCategories=${encodeURIComponent(categories)}&season=${season}&sportId=1`,
  );
  return data.leagueLeaders ?? [];
}
