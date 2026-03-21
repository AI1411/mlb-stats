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
  primaryPosition: {
    code: string;
    name: string;
    type: string;
    abbreviation: string;
  };
  batSide: { code: string; description: string };
  pitchHand: { code: string; description: string };
  currentTeam?: {
    id: number;
    name: string;
  };
  active: boolean;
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
