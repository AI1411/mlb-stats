export interface Team {
  id: number;
  name: string;
  teamName: string;
  abbreviation: string;
  locationName: string;
  league: {
    id: number;
    name: string;
  };
  division: {
    id: number;
    name: string;
  };
  venue: {
    id: number;
    name: string;
  };
}
