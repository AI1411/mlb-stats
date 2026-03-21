import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { db, japanesePlayers, eq } from "@mlb-stats/db";

interface JapanesePlayerEntry {
  mlbPlayerId: number;
  ja: string;
  en: string;
  kana?: string;
  highlight: boolean;
}

function toEntry(row: typeof japanesePlayers.$inferSelect): JapanesePlayerEntry {
  return {
    mlbPlayerId: row.mlbPlayerId,
    ja: row.nameJa,
    en: row.nameEn,
    ...(row.nameKana != null ? { kana: row.nameKana } : {}),
    highlight: row.highlight,
  };
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ playerId: string }> }
) {
  try {
    const { playerId: playerIdStr } = await params;
    const playerId = Number(playerIdStr);

    if (!Number.isInteger(playerId) || playerId <= 0) {
      return NextResponse.json(
        { error: "Invalid playerId" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { nameJa, nameEn, nameKana, highlight } = body;

    // Build update object with only provided fields
    const updateData: Record<string, unknown> = {};

    if (nameJa !== undefined) {
      if (typeof nameJa !== "string" || nameJa.trim() === "") {
        return NextResponse.json(
          { error: "nameJa must not be empty" },
          { status: 400 }
        );
      }
      updateData.nameJa = nameJa.trim();
    }

    if (nameEn !== undefined) {
      if (typeof nameEn !== "string" || nameEn.trim() === "") {
        return NextResponse.json(
          { error: "nameEn must not be empty" },
          { status: 400 }
        );
      }
      updateData.nameEn = nameEn.trim();
    }

    if (nameKana !== undefined) {
      updateData.nameKana = nameKana != null ? String(nameKana).trim() : null;
    }

    if (highlight !== undefined) {
      updateData.highlight = Boolean(highlight);
    }

    // Check existence
    const existing = await db
      .select()
      .from(japanesePlayers)
      .where(eq(japanesePlayers.mlbPlayerId, playerId));

    if (existing.length === 0) {
      return NextResponse.json(
        { error: "Player not found" },
        { status: 404 }
      );
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ player: toEntry(existing[0]) });
    }

    const [updated] = await db
      .update(japanesePlayers)
      .set(updateData)
      .where(eq(japanesePlayers.mlbPlayerId, playerId))
      .returning();

    revalidateTag("japanese-players");
    return NextResponse.json({ player: toEntry(updated) });
  } catch {
    return NextResponse.json({ error: "Failed to update player" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ playerId: string }> }
) {
  try {
    const { playerId: playerIdStr } = await params;
    const playerId = Number(playerIdStr);

    if (!Number.isInteger(playerId) || playerId <= 0) {
      return NextResponse.json(
        { error: "Invalid playerId" },
        { status: 400 }
      );
    }

    const existing = await db
      .select()
      .from(japanesePlayers)
      .where(eq(japanesePlayers.mlbPlayerId, playerId));

    if (existing.length === 0) {
      return NextResponse.json(
        { error: "Player not found" },
        { status: 404 }
      );
    }

    await db
      .delete(japanesePlayers)
      .where(eq(japanesePlayers.mlbPlayerId, playerId));

    revalidateTag("japanese-players");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete player" }, { status: 500 });
  }
}
