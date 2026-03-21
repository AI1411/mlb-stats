export interface Position {
  code: string;
  name: string;
  type: string;
  abbreviation: string;
}

export interface HandSide {
  code: string;
  description: string;
}

export interface Player {
  id: number;
  fullName: string;
  firstName: string;
  lastName: string;
  primaryNumber?: string;
  birthDate: string;
  currentAge: number;
  birthCity?: string;
  birthCountry: string;
  height: string;
  weight: number;
  primaryPosition: Position;
  batSide: HandSide;
  pitchHand: HandSide;
  currentTeam?: {
    id: number;
    name: string;
  };
  active: boolean;
}

export interface PlayerDetail extends Player {
  nameFirstLast: string;
  nameSlug: string;
  birthStateProvince?: string;
  deathDate?: string;
  mlbDebutDate?: string;
  lastPlayedDate?: string;
  draftYear?: number;
  strikeZoneTop?: number;
  strikeZoneBottom?: number;
  pronunciation?: string;
  nickName?: string;
  isPlayer: boolean;
  isVerified: boolean;
  gender: string;
  useName: string;
  useLastName: string;
}

export interface PlayerProfile {
  player: PlayerDetail;
  isDualThreat: boolean;
  japaneseNameJa?: string;
  japaneseNameKana?: string;
}

export interface PlayerStats {
  season: string;
  stat: Record<string, number | string>;
  team: {
    id: number;
    name: string;
  };
  gameType: string;
}
