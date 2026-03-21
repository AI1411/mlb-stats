/** チームカラーマッピング（Tailwindクラスに対応） */
export const teamColors: Record<number, { primary: string; secondary: string }> = {
  108: { primary: "#A71930", secondary: "#13274F" }, // LAA
  109: { primary: "#A71930", secondary: "#E3D4AD" }, // ARI
  110: { primary: "#CE1141", secondary: "#13274F" }, // BAL
  111: { primary: "#BD3039", secondary: "#0C2340" }, // BOS
  112: { primary: "#CC3433", secondary: "#0E3386" }, // CHC
  113: { primary: "#C6011F", secondary: "#27251F" }, // CIN
  114: { primary: "#00385D", secondary: "#E50022" }, // CLE
  115: { primary: "#333366", secondary: "#131413" }, // COL
  116: { primary: "#0C2340", secondary: "#FA4616" }, // DET
  117: { primary: "#002D62", secondary: "#EB6E1F" }, // HOU
  118: { primary: "#004687", secondary: "#C09A5B" }, // KC
  119: { primary: "#005A9C", secondary: "#EF3E42" }, // LAD
  120: { primary: "#00A3E0", secondary: "#EF3340" }, // WSH
  121: { primary: "#002D72", secondary: "#FF5910" }, // NYM
  133: { primary: "#003831", secondary: "#EFB21E" }, // OAK
  134: { primary: "#E81828", secondary: "#002D72" }, // PIT
  135: { primary: "#FD5A1E", secondary: "#27251F" }, // SD
  136: { primary: "#005C5C", secondary: "#0C2C56" }, // SEA
  137: { primary: "#FD5A1E", secondary: "#27251F" }, // SF
  138: { primary: "#C41E3A", secondary: "#0C2340" }, // STL
  139: { primary: "#092C5C", secondary: "#8FBCE6" }, // TB
  140: { primary: "#003278", secondary: "#C0111F" }, // TEX
  141: { primary: "#134A8E", secondary: "#1D2D5C" }, // TOR
  142: { primary: "#AB0003", secondary: "#14225A" }, // MIN
  143: { primary: "#E8052F", secondary: "#002D72" }, // PHI
  144: { primary: "#27251F", secondary: "#FFC72C" }, // ATL
  145: { primary: "#27251F", secondary: "#C4CED4" }, // CWS
  146: { primary: "#00A3E0", secondary: "#002D62" }, // MIA
  147: { primary: "#0C2340", secondary: "#C4CED4" }, // NYY
  158: { primary: "#12284B", secondary: "#FFC72C" }, // MIL
};

/** チームロゴURL */
export function getTeamLogoUrl(teamId: number): string {
  return `https://www.mlbstatic.com/team-logos/${teamId}.svg`;
}
