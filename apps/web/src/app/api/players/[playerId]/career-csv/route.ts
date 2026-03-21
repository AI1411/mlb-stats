import { NextRequest, NextResponse } from "next/server";
import { getPlayerCareerHitting, getPlayerCareerPitching } from "@mlb-stats/mlb-api";
import { getPlayerBattingSabermetrics, getPlayerPitchingSabermetrics } from "@/lib/sabermetrics";
import { generateCsv, csvResponse } from "@/lib/utils/csv";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ playerId: string }> }
) {
  const { playerId } = await params;
  const id = Number(playerId);
  const type = request.nextUrl.searchParams.get("type") ?? "hitting";

  if (type !== "hitting" && type !== "pitching") {
    return NextResponse.json({ error: "type must be hitting or pitching" }, { status: 400 });
  }

  try {
    if (type === "hitting") {
      const [career, saber] = await Promise.all([
        getPlayerCareerHitting(id),
        getPlayerBattingSabermetrics(id),
      ]);

      const saberMap = new Map(saber.map((s) => [s.season, s]));
      const rows = career
        .filter((s) => s.gameType === "R")
        .map((s) => {
          const sb = saberMap.get(Number(s.season));
          return [
            s.season,
            s.team.name,
            s.stat.gamesPlayed,
            s.stat.plateAppearances,
            s.stat.atBats,
            s.stat.hits,
            s.stat.doubles,
            s.stat.triples,
            s.stat.homeRuns,
            s.stat.rbi,
            s.stat.baseOnBalls,
            s.stat.strikeOuts,
            s.stat.stolenBases,
            s.stat.avg,
            s.stat.obp,
            s.stat.slg,
            s.stat.ops,
            sb?.wrcPlus,
            sb?.woba,
            sb?.war,
            sb?.babip,
            sb?.iso,
            sb?.hardHitPct,
            sb?.barrelPct,
          ];
        });

      const headers = [
        "シーズン", "チーム", "試合数", "打席", "打数", "安打",
        "二塁打", "三塁打", "本塁打", "打点", "四球", "三振", "盗塁",
        "打率", "出塁率", "長打率", "OPS",
        "wRC+", "wOBA", "WAR", "BABIP", "ISO", "Hard Hit%", "Barrel%",
      ];

      const csv = generateCsv(headers, rows);
      return csvResponse(csv, `player_${id}_career_hitting.csv`);
    }

    // pitching
    const [career, saber] = await Promise.all([
      getPlayerCareerPitching(id),
      getPlayerPitchingSabermetrics(id),
    ]);

    const saberMap = new Map(saber.map((s) => [s.season, s]));
    const rows = career
      .filter((s) => s.gameType === "R")
      .map((s) => {
        const sb = saberMap.get(Number(s.season));
        return [
          s.season,
          s.team.name,
          s.stat.gamesPlayed,
          s.stat.gamesStarted,
          s.stat.wins,
          s.stat.losses,
          s.stat.era,
          s.stat.whip,
          s.stat.inningsPitched,
          s.stat.saves,
          s.stat.strikeOuts,
          s.stat.baseOnBalls,
          s.stat.hits,
          s.stat.homeRuns,
          s.stat.earnedRuns,
          sb?.fip,
          sb?.xFip,
          sb?.war,
          sb?.kPct,
          sb?.bbPct,
          sb?.cswPct,
          sb?.hardHitPct,
        ];
      });

    const headers = [
      "シーズン", "チーム", "試合数", "先発", "勝", "敗",
      "防御率", "WHIP", "投球回", "セーブ", "奪三振", "与四球",
      "被安打", "被本塁打", "自責点",
      "FIP", "xFIP", "WAR", "K%", "BB%", "CSW%", "Hard Hit%",
    ];

    const csv = generateCsv(headers, rows);
    return csvResponse(csv, `player_${id}_career_pitching.csv`);
  } catch {
    return NextResponse.json({ error: "Failed to generate CSV" }, { status: 500 });
  }
}
