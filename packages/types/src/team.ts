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

export interface TeamDetail extends Team {
  shortName: string;
  franchiseName: string;
  clubName: string;
  firstYearOfPlay: string;
  season: number;
  league: {
    id: number;
    name: string;
    link: string;
  };
  division: {
    id: number;
    name: string;
    link: string;
  };
  venue: {
    id: number;
    name: string;
    link: string;
  };
  springLeague?: {
    id: number;
    name: string;
  };
  active: boolean;
}
