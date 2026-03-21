import { NextRequest, NextResponse } from "next/server";
import { getPlayer, getPlayerStats } from "@mlb-stats/mlb-api";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ playerId: string }> }
) {
  const { playerId } = await params;
  const id = Number(playerId);
  const season = 2025;

  const [player, stats] = await Promise.all([
    getPlayer(id),
    getPlayerStats(id, season),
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
  });
}
