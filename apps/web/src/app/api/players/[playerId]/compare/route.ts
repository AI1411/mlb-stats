import { NextRequest, NextResponse } from "next/server";
import { getPlayer, getPlayerStats } from "@mlb-stats/mlb-api";
import {
  getPlayerBattingSabermetrics,
  getPlayerPitchingSabermetrics,
} from "@/lib/sabermetrics";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ playerId: string }> }
) {
  const { playerId } = await params;
  const id = Number(playerId);
  const season = Number(
    request.nextUrl.searchParams.get("season") ?? new Date().getFullYear()
  );

  const [player, stats, saberBatting, saberPitching] = await Promise.all([
    getPlayer(id),
    getPlayerStats(id, season),
    getPlayerBattingSabermetrics(id),
    getPlayerPitchingSabermetrics(id),
  ]);

  const hittingSeason = stats.hitting[0];
  const pitchingSeason = stats.pitching[0];

  return NextResponse.json({
    player: {
      id: player.id,
      fullName: player.fullName,
      primaryPosition: player.primaryPosition,
      currentTeam: player.currentTeam,
    },
    hitting: hittingSeason?.stat ?? null,
    pitching: pitchingSeason?.stat ?? null,
    saberBatting: saberBatting.map((row) => ({
      season: row.season,
      wrcPlus: row.wrcPlus,
      woba: row.woba,
      war: row.war,
      babip: row.babip,
      iso: row.iso,
      hardHitPct: row.hardHitPct,
      barrelPct: row.barrelPct,
    })),
    saberPitching: saberPitching.map((row) => ({
      season: row.season,
      fip: row.fip,
      xFip: row.xFip,
      war: row.war,
      kPct: row.kPct,
      bbPct: row.bbPct,
      cswPct: row.cswPct,
      hardHitPct: row.hardHitPct,
    })),
  });
}
