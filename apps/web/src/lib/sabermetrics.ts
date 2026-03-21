import { unstable_cache } from "next/cache";
import { db, battingSabermetrics, pitchingSabermetrics, eq, desc } from "@mlb-stats/db";

export type BattingSabermetricsRow = typeof battingSabermetrics.$inferSelect;
export type PitchingSabermetricsRow = typeof pitchingSabermetrics.$inferSelect;

async function _getPlayerBattingSabermetrics(
  playerId: number
): Promise<BattingSabermetricsRow[]> {
  return db
    .select()
    .from(battingSabermetrics)
    .where(eq(battingSabermetrics.mlbPlayerId, playerId))
    .orderBy(desc(battingSabermetrics.season));
}

export const getPlayerBattingSabermetrics = unstable_cache(
  _getPlayerBattingSabermetrics,
  ["saber-batting"],
  { revalidate: 86400, tags: ["sabermetrics"] }
);

async function _getPlayerPitchingSabermetrics(
  playerId: number
): Promise<PitchingSabermetricsRow[]> {
  return db
    .select()
    .from(pitchingSabermetrics)
    .where(eq(pitchingSabermetrics.mlbPlayerId, playerId))
    .orderBy(desc(pitchingSabermetrics.season));
}

export const getPlayerPitchingSabermetrics = unstable_cache(
  _getPlayerPitchingSabermetrics,
  ["saber-pitching"],
  { revalidate: 86400, tags: ["sabermetrics"] }
);
