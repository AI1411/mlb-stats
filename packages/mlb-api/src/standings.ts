import type { DivisionStanding, Standing } from "@mlb-stats/types";
import { fetchJson } from "./client";

interface StandingsApiResponse {
  records: Array<{
    division: { id: number; name: string };
    league: { id: number; name: string };
    teamRecords: Array<{
      season: number;
      team: { id: number; name: string };
      wins: number;
      losses: number;
      winningPercentage: string;
      gamesBack: string;
      wildCardGamesBack: string;
      streak: { streakCode: string };
      runsScored: number;
      runsAllowed: number;
      runDifferential: number;
      divisionRank: string;
      leagueRank: string;
      clinched: boolean;
      eliminationNumber: string;
      records: {
        splitRecords: Array<{
          type: string;
          wins: number;
          losses: number;
        }>;
      };
    }>;
  }>;
}

function mapStanding(
  raw: StandingsApiResponse["records"][number]["teamRecords"][number],
): Standing {
  const lastTen = raw.records.splitRecords.find((r) => r.type === "lastTen");
  return {
    season: raw.season,
    teamId: raw.team.id,
    teamName: raw.team.name,
    wins: raw.wins,
    losses: raw.losses,
    winningPercentage: raw.winningPercentage,
    gamesBack: raw.gamesBack,
    wildCardGamesBack: raw.wildCardGamesBack,
    streak: raw.streak.streakCode,
    runsScored: raw.runsScored,
    runsAllowed: raw.runsAllowed,
    runDifferential: raw.runDifferential,
    divisionRank: raw.divisionRank,
    leagueRank: raw.leagueRank,
    clinched: raw.clinched,
    eliminationNumber: raw.eliminationNumber,
    lastTenWins: lastTen?.wins ?? 0,
    lastTenLosses: lastTen?.losses ?? 0,
    team: raw.team,
  };
}

export async function getStandings(season: number): Promise<DivisionStanding[]> {
  const data = await fetchJson<StandingsApiResponse>(
    `/standings?leagueId=103,104&season=${season}`,
  );

  return data.records.map((record) => ({
    division: record.division,
    league: record.league,
    season,
    teamRecords: record.teamRecords.map(mapStanding),
  }));
}
