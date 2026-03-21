import teamMetaData from "@/data/team-meta.json";

export interface TeamMeta {
  abbr: string;
  name: string;
  nameJa: string;
  primary: string;
  secondary: string;
}

const teamMetaMap = new Map<number, TeamMeta>();
for (const [id, meta] of Object.entries(teamMetaData)) {
  teamMetaMap.set(Number(id), meta as TeamMeta);
}

export function getTeamMeta(teamId: number): TeamMeta | undefined {
  return teamMetaMap.get(teamId);
}

export function getTeamNameJa(teamId: number): string | undefined {
  return teamMetaMap.get(teamId)?.nameJa;
}

export function getAllTeamMeta(): Map<number, TeamMeta> {
  return teamMetaMap;
}

/** チームロゴURL */
export function getTeamLogoUrl(teamId: number): string {
  return `https://www.mlbstatic.com/team-logos/${teamId}.svg`;
}
