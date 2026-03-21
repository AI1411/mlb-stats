import type { Player, Team } from "@mlb-stats/types";

export const MLB_API_BASE_URL = "https://statsapi.mlb.com/api/v1";

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${MLB_API_BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`MLB API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const mlbApi = {
  async getTeams(): Promise<Team[]> {
    const data = await fetchJson<{ teams: Team[] }>("/teams?sportId=1");
    return data.teams;
  },

  async getTeam(id: number): Promise<Team> {
    const data = await fetchJson<{ teams: Team[] }>(`/teams/${id}`);
    return data.teams[0];
  },

  async getPlayer(id: number): Promise<Player> {
    const data = await fetchJson<{ people: Player[] }>(`/people/${id}`);
    return data.people[0];
  },

  async searchPlayers(query: string): Promise<Player[]> {
    const data = await fetchJson<{ people: Player[] }>(
      `/people/search?names=${encodeURIComponent(query)}&sportId=1`,
    );
    return data.people ?? [];
  },

  async getPlayerStats(
    id: number,
    season: number,
    group: "hitting" | "pitching" | "fielding" = "hitting",
  ) {
    const data = await fetchJson<{ stats: Array<{ splits: unknown[] }> }>(
      `/people/${id}/stats?stats=season&season=${season}&group=${group}`,
    );
    return data.stats[0]?.splits ?? [];
  },

  async getTeamRoster(teamId: number, season?: number) {
    const seasonParam = season ? `&season=${season}` : "";
    const data = await fetchJson<{ roster: Array<{ person: Player }> }>(
      `/teams/${teamId}/roster?rosterType=fullRoster${seasonParam}`,
    );
    return data.roster;
  },
};
