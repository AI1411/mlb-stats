import type { Metadata } from "next";
import type { HittingStats, PitchingStats, SeasonStats } from "@mlb-stats/types";
import Link from "next/link";
import { getPlayer, getPlayerStats, getPlayerCareerHitting, getPlayerCareerPitching } from "@mlb-stats/mlb-api";
import { Card, CardHeader, CardTitle, Badge, JapanesePlayerBadge, StatValue, StatRow, StatDivider } from "@/components/ui";
import { getTeamLogoUrl } from "@/lib/constants/teams";
import { getJapaneseName, isJapanesePlayer, getAllJapanesePlayers } from "@/lib/japanese-players";
import {
  heightToCm,
  weightToKg,
  formatAvg,
  formatEra,
  formatInt,
  positionLabel,
} from "@/lib/utils/stats";
import { StatsTabSwitcher } from "@/components/players/StatsTabSwitcher";
import { StatsChart } from "@/components/players/StatsChart";
import { SabermetricsCard } from "@/components/players/SabermetricsCard";
import { getPlayerBattingSabermetrics, getPlayerPitchingSabermetrics } from "@/lib/sabermetrics";

const CURRENT_SEASON = 2025;

interface Props {
  params: Promise<{ playerId: string }>;
}

export async function generateStaticParams() {
  const jpPlayers = await getAllJapanesePlayers();
  return jpPlayers.map((p) => ({ playerId: String(p.mlbPlayerId) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { playerId } = await params;
  const player = await getPlayer(Number(playerId));
  const jp = await getJapaneseName(Number(playerId));
  return {
    title: jp ? `${jp.ja} (${player.fullName})` : player.fullName,
  };
}

export default async function PlayerDetailPage({ params }: Props) {
  const { playerId } = await params;
  const id = Number(playerId);

  const [player, stats, careerHitting, careerPitching, saberBatting, saberPitching] = await Promise.all([
    getPlayer(id),
    getPlayerStats(id, CURRENT_SEASON),
    getPlayerCareerHitting(id),
    getPlayerCareerPitching(id),
    getPlayerBattingSabermetrics(id),
    getPlayerPitchingSabermetrics(id),
  ]);

  const jp = await getJapaneseName(id);
  const isJP = await isJapanesePlayer(id);

  const hittingSeason = stats.hitting[0];
  const pitchingSeason = stats.pitching[0];

  return (
    <div className="mx-auto max-w-7xl px-(--spacing-page-x) py-6 sm:py-8">
      {/* Player Header */}
      <div className={`mb-8 rounded-(--radius-card) border p-5 sm:p-6 ${
        isJP
          ? "border-(--color-jp-red)/20 bg-(--color-jp-red-muted)/30"
          : "border-(--color-border) bg-(--color-surface-elevated)"
      }`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          {/* Team Logo */}
          {player.currentTeam && (
            <Link href={`/teams/${player.currentTeam.id}`}>
              <img
                src={getTeamLogoUrl(player.currentTeam.id)}
                alt={player.currentTeam.name}
                className="size-16 object-contain transition-transform hover:scale-110 sm:size-20"
              />
            </Link>
          )}

          {/* Name & Info */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {jp && (
                <h1 className="font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:text-3xl">
                  {jp.ja}
                </h1>
              )}
              <span className={`${jp ? "text-lg text-(--color-text-secondary)" : "font-(family-name:--font-display) text-2xl font-bold tracking-tight sm:text-3xl"}`}>
                {player.fullName}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              {isJP && <JapanesePlayerBadge />}
              {stats.isDualThreat && <Badge variant="amber">二刀流</Badge>}
              <Badge variant="outline">
                {positionLabel(player.primaryPosition.abbreviation)}
              </Badge>
              {player.primaryNumber && (
                <Badge variant="default">#{player.primaryNumber}</Badge>
              )}
            </div>
          </div>
        </div>

        {/* Profile Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-(--color-border)/50 pt-4 text-sm sm:grid-cols-4 lg:grid-cols-6">
          <ProfileItem label="チーム" value={player.currentTeam?.name ?? "FA"} />
          <ProfileItem label="年齢" value={`${player.currentAge}歳`} />
          <ProfileItem label="身長" value={heightToCm(player.height)} />
          <ProfileItem label="体重" value={weightToKg(player.weight)} />
          <ProfileItem label="打席" value={player.batSide.description} />
          <ProfileItem label="投球" value={player.pitchHand.description} />
          <ProfileItem label="出身" value={player.birthCountry} />
          {player.mlbDebutDate && (
            <ProfileItem label="MLB初出場" value={player.mlbDebutDate} />
          )}
        </div>
      </div>

      {/* Stats Section */}
      {stats.isDualThreat ? (
        <StatsTabSwitcher
          hitting={hittingSeason}
          pitching={pitchingSeason}
          season={CURRENT_SEASON}
        />
      ) : (
        <div className="space-y-6">
          {hittingSeason && (
            <Card>
              <CardHeader>
                <CardTitle>打撃成績</CardTitle>
                <Badge variant="amber">{CURRENT_SEASON}</Badge>
              </CardHeader>
              <HittingStatsDisplay stats={hittingSeason.stat} />
            </Card>
          )}
          {pitchingSeason && (
            <Card>
              <CardHeader>
                <CardTitle>投手成績</CardTitle>
                <Badge variant="amber">{CURRENT_SEASON}</Badge>
              </CardHeader>
              <PitchingStatsDisplay stats={pitchingSeason.stat} />
            </Card>
          )}
          {!hittingSeason && !pitchingSeason && (
            <Card>
              <p className="text-center text-sm text-(--color-text-muted)">
                {CURRENT_SEASON}シーズンの成績データがありません
              </p>
            </Card>
          )}
        </div>
      )}

      {/* Sabermetrics */}
      {(saberBatting.length > 0 || saberPitching.length > 0) && (
        <div className="mt-6">
          <SabermetricsCard batting={saberBatting} pitching={saberPitching} />
        </div>
      )}

      {/* Career Stats Chart */}
      {(careerHitting.length > 1 || careerPitching.length > 1) && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>年度別成績推移</CardTitle>
            <div className="flex items-center gap-1.5">
              {careerHitting.length > 0 && (
                <a
                  href={`/api/players/${id}/career-csv?type=hitting`}
                  download
                  className="rounded-md border border-(--color-border) px-2.5 py-1 text-xs text-(--color-text-secondary) transition-colors hover:bg-(--color-surface-hover)"
                >
                  打撃CSV
                </a>
              )}
              {careerPitching.length > 0 && (
                <a
                  href={`/api/players/${id}/career-csv?type=pitching`}
                  download
                  className="rounded-md border border-(--color-border) px-2.5 py-1 text-xs text-(--color-text-secondary) transition-colors hover:bg-(--color-surface-hover)"
                >
                  投手CSV
                </a>
              )}
            </div>
          </CardHeader>
          <StatsChart
            hittingData={toChartData(careerHitting)}
            pitchingData={toChartData(careerPitching)}
            isDualThreat={stats.isDualThreat}
          />
        </Card>
      )}
    </div>
  );
}

function toChartData(
  seasons: SeasonStats<HittingStats>[] | SeasonStats<PitchingStats>[]
): Array<{ season: string; [key: string]: string | number }> {
  return seasons
    .filter((s) => s.gameType === "R")
    .map((s) => ({
      season: s.season,
      ...(s.stat as unknown as Record<string, string | number>),
    }));
}

function ProfileItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs text-(--color-text-muted)">{label}</span>
      <p className="font-medium">{value}</p>
    </div>
  );
}

function HittingStatsDisplay({ stats }: { stats: HittingStats }) {
  const s = stats as unknown as Record<string, string | number>;
  return (
    <div className="space-y-4">
      {/* Primary Stats */}
      <StatRow>
        <StatValue label="打率" value={formatAvg(s.avg)} size="lg" />
        <StatDivider />
        <StatValue label="本塁打" value={formatInt(s.homeRuns)} size="lg" />
        <StatDivider />
        <StatValue label="打点" value={formatInt(s.rbi)} size="lg" />
        <StatDivider />
        <StatValue label="OPS" value={formatAvg(s.ops)} size="lg" />
      </StatRow>

      {/* Secondary Stats */}
      <div className="border-t border-(--color-border)/50 pt-3">
        <StatRow>
          <StatValue label="安打" value={formatInt(s.hits)} />
          <StatValue label="出塁率" value={formatAvg(s.obp)} />
          <StatValue label="長打率" value={formatAvg(s.slg)} />
          <StatValue label="三振" value={formatInt(s.strikeOuts)} />
          <StatValue label="四球" value={formatInt(s.baseOnBalls)} />
          <StatValue label="盗塁" value={formatInt(s.stolenBases)} />
        </StatRow>
      </div>
    </div>
  );
}

function PitchingStatsDisplay({ stats }: { stats: PitchingStats }) {
  const s = stats as unknown as Record<string, string | number>;
  return (
    <div className="space-y-4">
      {/* Primary Stats */}
      <StatRow>
        <StatValue label="防御率" value={formatEra(s.era)} size="lg" />
        <StatDivider />
        <StatValue label="WHIP" value={formatEra(s.whip)} size="lg" />
        <StatDivider />
        <StatValue label="勝-敗" value={`${s.wins}-${s.losses}`} size="lg" />
        <StatDivider />
        <StatValue label="奪三振" value={formatInt(s.strikeOuts)} size="lg" />
      </StatRow>

      {/* Secondary Stats */}
      <div className="border-t border-(--color-border)/50 pt-3">
        <StatRow>
          <StatValue label="投球回" value={String(s.inningsPitched)} />
          <StatValue label="セーブ" value={formatInt(s.saves)} />
          <StatValue label="与四球" value={formatInt(s.baseOnBalls)} />
          <StatValue label="被安打" value={formatInt(s.hits)} />
          <StatValue label="被本塁打" value={formatInt(s.homeRuns)} />
        </StatRow>
      </div>
    </div>
  );
}
