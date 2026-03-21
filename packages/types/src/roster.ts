import type { Position } from "./player";

export interface RosterEntry {
  person: {
    id: number;
    fullName: string;
  };
  jerseyNumber?: string;
  position: Position;
  status: {
    code: string;
    description: string;
  };
  parentTeamId: number;
}
