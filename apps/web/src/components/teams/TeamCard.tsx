import Link from "next/link";
import type { Team } from "@mlb-stats/types";
import { Card, CardTitle } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";

interface TeamCardProps {
  team: Team;
  className?: string;
}

export function TeamCard({ team, className = "" }: TeamCardProps) {
  return (
    <Link href={`/teams/${team.id}`} className={className}>
      <Card hover padding="sm" className="flex items-center gap-3">
        <img
          src={getTeamLogoUrl(team.id)}
          alt={team.name}
          className="size-10 object-contain"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <CardTitle className="truncate text-sm">{team.teamName}</CardTitle>
          <p className="text-xs text-(--color-text-muted)">{team.locationName}</p>
        </div>
      </Card>
    </Link>
  );
}
