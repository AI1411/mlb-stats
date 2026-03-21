import { NextRequest, NextResponse } from "next/server";
import { searchPlayers } from "@mlb-stats/mlb-api";
import { searchJapanesePlayers, getJapaneseName } from "@/lib/japanese-players";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim();
  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  // Check if query contains Japanese characters
  const isJapanese = /[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/.test(
    query
  );

  if (isJapanese) {
    const jpResults = searchJapanesePlayers(query);
    const results = jpResults.map((jp) => ({
      id: jp.mlbPlayerId,
      fullName: jp.en,
      japaneseName: jp.ja,
      isJapanese: true,
    }));
    return NextResponse.json({ results });
  }

  // English search via MLB Stats API
  const players = await searchPlayers(query);
  const results = players.slice(0, 20).map((p) => {
    const jp = getJapaneseName(p.id);
    return {
      id: p.id,
      fullName: p.fullName,
      japaneseName: jp?.ja ?? null,
      isJapanese: !!jp,
      position: p.primaryPosition.abbreviation,
      team: p.currentTeam?.name ?? null,
      teamId: p.currentTeam?.id ?? null,
      active: p.active,
    };
  });

  return NextResponse.json({ results });
}
