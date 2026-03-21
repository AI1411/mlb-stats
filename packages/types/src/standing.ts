export interface Standing {
  season: number;
  teamId: number;
  teamName: string;
  wins: number;
  losses: number;
  winningPercentage: string;
  gamesBack: string;
  wildCardGamesBack: string;
  streak: string;
  runsScored: number;
  runsAllowed: number;
  runDifferential: number;
  divisionRank: string;
  leagueRank: string;
  clinched: boolean;
  eliminationNumber: string;
  lastTenWins: number;
  lastTenLosses: number;
  team: {
    id: number;
    name: string;
  };
}

export interface DivisionStanding {
  division: {
    id: number;
    name: string;
  };
  league: {
    id: number;
    name: string;
  };
  season: number;
  teamRecords: Standing[];
}
