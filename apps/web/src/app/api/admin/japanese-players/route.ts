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

export async function GET() {
  try {
    const rows = await db.select().from(japanesePlayers);
    return NextResponse.json({ players: rows.map(toEntry) });
  } catch {
    return NextResponse.json({ error: "Failed to fetch players" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mlbPlayerId, nameJa, nameEn, nameKana, highlight } = body;

    // Validation
    if (typeof mlbPlayerId !== "number" || !Number.isInteger(mlbPlayerId) || mlbPlayerId <= 0) {
      return NextResponse.json(
        { error: "mlbPlayerId must be a positive integer" },
        { status: 400 }
      );
    }
    if (typeof nameJa !== "string" || nameJa.trim() === "") {
      return NextResponse.json(
        { error: "nameJa is required and must not be empty" },
        { status: 400 }
      );
    }
    if (typeof nameEn !== "string" || nameEn.trim() === "") {
      return NextResponse.json(
        { error: "nameEn is required and must not be empty" },
        { status: 400 }
      );
    }

    // Check for existing player
    const existing = await db
      .select()
      .from(japanesePlayers)
      .where(eq(japanesePlayers.mlbPlayerId, mlbPlayerId));

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Player with this mlbPlayerId already exists" },
        { status: 409 }
      );
    }

    const [inserted] = await db
      .insert(japanesePlayers)
      .values({
        mlbPlayerId,
        nameJa: nameJa.trim(),
        nameEn: nameEn.trim(),
        ...(nameKana != null ? { nameKana: String(nameKana).trim() } : {}),
        ...(highlight != null ? { highlight: Boolean(highlight) } : {}),
      })
      .returning();

    revalidateTag("japanese-players");
    return NextResponse.json({ player: toEntry(inserted) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create player" }, { status: 500 });
  }
}
