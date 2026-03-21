export interface LeaderEntry {
  rank: number;
  value: string;
  person: {
    id: number;
    fullName: string;
  };
  team: {
    id: number;
    name: string;
  };
  season: number;
  numTeams: number;
}

export interface LeaderCategory {
  leaderCategory: string;
  season: number;
  gameType: string;
  statGroup: string;
  totalReturn: number;
  leaders: LeaderEntry[];
}
