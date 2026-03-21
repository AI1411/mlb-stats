import Link from "next/link";
import { getPlayer } from "@mlb-stats/mlb-api";
import { Badge } from "@/components/ui";
import { getAllJapanesePlayers } from "@/lib/japanese-players";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { positionLabel } from "@/lib/utils/stats";

export async function JapanesePlayerSection() {
  const jpPlayers = await getAllJapanesePlayers();

  const players = await Promise.all(
    jpPlayers.map(async (jp) => {
      try {
        const player = await getPlayer(jp.mlbPlayerId);
        return { jp, player };
      } catch {
        return null;
      }
    })
  );

  const validPlayers = players.filter(
    (p): p is NonNullable<typeof p> => p !== null && p.player.active
  );

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {validPlayers.map(({ jp, player }, i) => (
        <Link
          key={player.id}
          href={`/players/${player.id}`}
          className={`animate-(--animate-slide-up) stagger-${Math.min(i + 1, 6)} group flex items-center gap-3 rounded-(--radius-card) border border-(--color-jp-red)/10 bg-(--color-surface-elevated) p-3 opacity-0 transition-all hover:border-(--color-jp-red)/30 hover:bg-(--color-surface-hover) hover:shadow-(--shadow-glow-jp)`}
        >
          {/* Team Logo */}
          {player.currentTeam && (
            <img
              src={getTeamLogoUrl(player.currentTeam.id)}
              alt=""
              className="size-10 object-contain"
              loading="lazy"
            />
          )}

          {/* Info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-(family-name:--font-display) text-sm font-semibold tracking-tight">
                {jp.ja}
              </span>
              <span className="text-[10px] text-(--color-jp-red)">🇯🇵</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-(--color-text-muted)">
              <span>{player.currentTeam?.name ?? "FA"}</span>
              <span>·</span>
              <span>{positionLabel(player.primaryPosition.abbreviation)}</span>
            </div>
          </div>

          {/* Number */}
          {player.primaryNumber && (
            <Badge variant="amber">#{player.primaryNumber}</Badge>
          )}
        </Link>
      ))}
    </div>
  );
}
