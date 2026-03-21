import type { RosterEntry, Team } from "@mlb-stats/types";
import { fetchJson } from "./client";

export async function getTeams(): Promise<Team[]> {
  const data = await fetchJson<{ teams: Team[] }>("/teams?sportId=1");
  return data.teams;
}

export async function getTeamRoster(teamId: number): Promise<RosterEntry[]> {
  const data = await fetchJson<{ roster: RosterEntry[] }>(
    `/teams/${teamId}/roster?rosterType=40Man`,
  );
  return data.roster ?? [];
}
