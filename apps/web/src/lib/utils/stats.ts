/** フィート・インチ → cm */
export function heightToCm(height: string): string {
  const match = height.match(/(\d+)'(\d+)"/);
  if (!match) return height;
  const feet = parseInt(match[1], 10);
  const inches = parseInt(match[2], 10);
  return `${Math.round(feet * 30.48 + inches * 2.54)}cm`;
}

/** ポンド → kg */
export function weightToKg(weight: number): string {
  return `${Math.round(weight * 0.453592)}kg`;
}

/** 打率等のフォーマット（.000形式） */
export function formatAvg(value: string | number): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "---";
  return num.toFixed(3).replace(/^0/, "");
}

/** ERA等のフォーマット（0.00形式） */
export function formatEra(value: string | number): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "---";
  return num.toFixed(2);
}

/** 整数スタッツ */
export function formatInt(value: string | number): string {
  const num = typeof value === "string" ? parseInt(value, 10) : value;
  if (isNaN(num)) return "---";
  return num.toLocaleString();
}

/** 勝率 */
export function formatPct(value: string | number): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "---";
  return num.toFixed(3).replace(/^0/, "");
}

/** リーグIDから日本語名 */
export function leagueName(leagueId: number): string {
  return leagueId === 103 ? "アメリカン・リーグ" : "ナショナル・リーグ";
}

/** 地区IDから日本語名 */
export function divisionName(divisionId: number): string {
  const map: Record<number, string> = {
    200: "AL 西地区",
    201: "AL 東地区",
    202: "AL 中地区",
    203: "NL 西地区",
    204: "NL 東地区",
    205: "NL 中地区",
  };
  return map[divisionId] ?? "不明";
}

/** ポジション略称の日本語 */
export function positionLabel(abbr: string): string {
  const map: Record<string, string> = {
    P: "投手",
    SP: "先発",
    RP: "救援",
    C: "捕手",
    "1B": "一塁",
    "2B": "二塁",
    "3B": "三塁",
    SS: "遊撃",
    LF: "左翼",
    CF: "中堅",
    RF: "右翼",
    OF: "外野",
    DH: "指名打者",
    IF: "内野",
  };
  return map[abbr] ?? abbr;
}

/** リーダーカテゴリの日本語ラベル */
export function leaderCategoryLabel(category: string): string {
  const map: Record<string, string> = {
    homeRuns: "本塁打",
    battingAverage: "打率",
    earnedRunAverage: "防御率",
    strikeouts: "奪三振",
    wins: "勝利",
    saves: "セーブ",
    rbi: "打点",
    stolenBases: "盗塁",
    onBasePlusSlugging: "OPS",
    whip: "WHIP",
    hits: "安打",
    runs: "得点",
  };
  return map[category] ?? category;
}
