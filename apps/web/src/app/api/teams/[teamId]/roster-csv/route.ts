import { NextRequest, NextResponse } from "next/server";
import { getTeamRoster, getTeams } from "@mlb-stats/mlb-api";
import { getAllJapanesePlayers } from "@/lib/japanese-players";
import { generateCsv, csvResponse } from "@/lib/utils/csv";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ teamId: string }> }
) {
  const { teamId } = await params;
  const id = Number(teamId);

  try {
    const [roster, jpPlayers, teams] = await Promise.all([
      getTeamRoster(id),
      getAllJapanesePlayers(),
      getTeams(),
    ]);

    const jpMap = new Map(jpPlayers.map((p) => [p.mlbPlayerId, p]));
    const team = teams.find((t) => t.id === id);

    const headers = ["背番号", "選手名", "日本語名", "ポジション", "ポジション区分", "ステータス"];

    const rows = roster.map((entry) => {
      const jp = jpMap.get(entry.person.id);
      return [
        entry.jerseyNumber ?? "",
        entry.person.fullName,
        jp?.ja ?? "",
        entry.position.abbreviation,
        entry.position.type,
        entry.status.description,
      ];
    });

    const filename = team
      ? `team_${id}_${team.abbreviation}_roster.csv`
      : `team_${id}_roster.csv`;

    const csv = generateCsv(headers, rows);
    return csvResponse(csv, filename);
  } catch {
    return NextResponse.json({ error: "Failed to generate CSV" }, { status: 500 });
  }
}
