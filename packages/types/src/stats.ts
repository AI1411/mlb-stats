export interface HittingStats {
  gamesPlayed: number;
  plateAppearances: number;
  atBats: number;
  runs: number;
  hits: number;
  doubles: number;
  triples: number;
  homeRuns: number;
  rbi: number;
  baseOnBalls: number;
  intentionalWalks: number;
  strikeOuts: number;
  stolenBases: number;
  caughtStealing: number;
  avg: string;
  obp: string;
  slg: string;
  ops: string;
  hitByPitch: number;
  sacBunts: number;
  sacFlies: number;
  groundIntoDoublePlay: number;
  totalBases: number;
}

export interface PitchingStats {
  gamesPlayed: number;
  gamesStarted: number;
  wins: number;
  losses: number;
  era: string;
  whip: string;
  inningsPitched: string;
  saves: number;
  saveOpportunities: number;
  holds: number;
  blownSaves: number;
  strikeOuts: number;
  baseOnBalls: number;
  hits: number;
  homeRuns: number;
  runs: number;
  earnedRuns: number;
  hitBatsmen: number;
  wildPitches: number;
  completeGames: number;
  shutouts: number;
  strikeoutWalkRatio: string;
  hitsPer9Inn: string;
  homeRunsPer9: string;
  strikeoutsPer9Inn: string;
  walksPer9Inn: string;
}

export interface SeasonStats<T extends HittingStats | PitchingStats> {
  season: string;
  stat: T;
  team: {
    id: number;
    name: string;
  };
  gameType: string;
  numTeams: number;
}
