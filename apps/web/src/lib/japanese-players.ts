import type { JapanesePlayerEntry } from "@mlb-stats/types";
import namesData from "@/data/japanese-names.json";

const playerMap = new Map<number, JapanesePlayerEntry>();

for (const [id, entry] of Object.entries(namesData)) {
  const raw = entry as { ja: string; en: string; kana?: string; highlight: boolean };
  playerMap.set(Number(id), {
    mlbPlayerId: Number(id),
    ja: raw.ja,
    en: raw.en,
    kana: raw.kana,
    highlight: raw.highlight,
  });
}

export function getJapaneseName(playerId: number): JapanesePlayerEntry | undefined {
  return playerMap.get(playerId);
}

export function isJapanesePlayer(playerId: number): boolean {
  return playerMap.has(playerId);
}

export function getAllJapanesePlayers(): JapanesePlayerEntry[] {
  return Array.from(playerMap.values());
}

export function searchJapanesePlayers(query: string): JapanesePlayerEntry[] {
  const q = query.toLowerCase();
  return getAllJapanesePlayers().filter(
    (p) =>
      p.ja.includes(q) ||
      p.en.toLowerCase().includes(q) ||
      (p.kana && p.kana.includes(q))
  );
}
