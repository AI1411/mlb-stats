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

export async function getJapaneseName(
  playerId: number
): Promise<JapanesePlayerEntry | undefined> {
  const rows = await db
    .select()
    .from(japanesePlayers)
    .where(eq(japanesePlayers.mlbPlayerId, playerId))
    .limit(1);
  return rows[0] ? toEntry(rows[0]) : undefined;
}

export async function isJapanesePlayer(playerId: number): Promise<boolean> {
  const rows = await db
    .select({ mlbPlayerId: japanesePlayers.mlbPlayerId })
    .from(japanesePlayers)
    .where(eq(japanesePlayers.mlbPlayerId, playerId))
    .limit(1);
  return rows.length > 0;
}

export async function getAllJapanesePlayers(): Promise<JapanesePlayerEntry[]> {
  const rows = await db.select().from(japanesePlayers);
  return rows.map(toEntry);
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
