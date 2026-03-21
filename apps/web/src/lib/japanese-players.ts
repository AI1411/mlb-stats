import { unstable_cache } from "next/cache";
import { db, japanesePlayers, eq, or, ilike } from "@mlb-stats/db";
import type { JapanesePlayerEntry } from "@mlb-stats/types";

function toEntry(row: typeof japanesePlayers.$inferSelect): JapanesePlayerEntry {
  return {
    mlbPlayerId: row.mlbPlayerId,
    ja: row.nameJa,
    en: row.nameEn,
    kana: row.nameKana ?? undefined,
    highlight: row.highlight,
  };
}

async function _getAllJapanesePlayers(): Promise<JapanesePlayerEntry[]> {
  const rows = await db.select().from(japanesePlayers);
  return rows.map(toEntry);
}

export const getAllJapanesePlayers = unstable_cache(
  _getAllJapanesePlayers,
  ["japanese-players-all"],
  { revalidate: 3600, tags: ["japanese-players"] }
);

async function _getJapaneseName(
  playerId: number
): Promise<JapanesePlayerEntry | undefined> {
  const rows = await db
    .select()
    .from(japanesePlayers)
    .where(eq(japanesePlayers.mlbPlayerId, playerId))
    .limit(1);
  return rows[0] ? toEntry(rows[0]) : undefined;
}

export const getJapaneseName = unstable_cache(
  _getJapaneseName,
  ["japanese-player"],
  { revalidate: 3600, tags: ["japanese-players"] }
);

export async function isJapanesePlayer(playerId: number): Promise<boolean> {
  const player = await getJapaneseName(playerId);
  return !!player;
}

export async function searchJapanesePlayers(
  query: string
): Promise<JapanesePlayerEntry[]> {
  const pattern = `%${query}%`;
  const rows = await db
    .select()
    .from(japanesePlayers)
    .where(
      or(
        ilike(japanesePlayers.nameJa, pattern),
        ilike(japanesePlayers.nameEn, pattern),
        ilike(japanesePlayers.nameKana, pattern)
      )
    );
  return rows.map(toEntry);
}
