"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ChartDataPoint {
  season: string;
  [key: string]: string | number;
}

interface StatOption {
  key: string;
  label: string;
  color: string;
}

interface StatsChartProps {
  hittingData: ChartDataPoint[];
  pitchingData: ChartDataPoint[];
  isDualThreat: boolean;
}

const HITTING_STATS: StatOption[] = [
  { key: "avg", label: "打率", color: "#f59e0b" },
  { key: "homeRuns", label: "本塁打", color: "#ef4444" },
  { key: "rbi", label: "打点", color: "#10b981" },
  { key: "ops", label: "OPS", color: "#8b5cf6" },
  { key: "hits", label: "安打", color: "#3b82f6" },
  { key: "stolenBases", label: "盗塁", color: "#06b6d4" },
];

const PITCHING_STATS: StatOption[] = [
  { key: "era", label: "防御率", color: "#f59e0b" },
  { key: "strikeOuts", label: "奪三振", color: "#ef4444" },
  { key: "wins", label: "勝利", color: "#10b981" },
  { key: "whip", label: "WHIP", color: "#8b5cf6" },
  { key: "inningsPitched", label: "投球回", color: "#3b82f6" },
];

type Group = "hitting" | "pitching";

export function StatsChart({
  hittingData,
  pitchingData,
  isDualThreat,
}: StatsChartProps) {
  const hasHitting = hittingData.length > 1;
  const hasPitching = pitchingData.length > 1;

  const defaultGroup: Group = hasHitting ? "hitting" : "pitching";
  const [group, setGroup] = useState<Group>(defaultGroup);
  const [selectedStat, setSelectedStat] = useState(
    defaultGroup === "hitting" ? "avg" : "era"
  );

  if (!hasHitting && !hasPitching) return null;

  const stats = group === "hitting" ? HITTING_STATS : PITCHING_STATS;
  const data = group === "hitting" ? hittingData : pitchingData;
  const currentStat = stats.find((s) => s.key === selectedStat) ?? stats[0];

  const handleGroupChange = (newGroup: Group) => {
    setGroup(newGroup);
    setSelectedStat(newGroup === "hitting" ? "avg" : "era");
  };

  return (
    <div>
      {/* Group Tabs (if dual threat or both available) */}
      {isDualThreat && hasHitting && hasPitching && (
        <div className="mb-3 flex gap-1 rounded-lg bg-(--color-surface) p-1">
          <button
            type="button"
            onClick={() => handleGroupChange("hitting")}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              group === "hitting"
                ? "bg-(--color-amber-muted) text-(--color-amber-bright)"
                : "text-(--color-text-muted)"
            }`}
          >
            打撃推移
          </button>
          <button
            type="button"
            onClick={() => handleGroupChange("pitching")}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              group === "pitching"
                ? "bg-(--color-amber-muted) text-(--color-amber-bright)"
                : "text-(--color-text-muted)"
            }`}
          >
            投手推移
          </button>
        </div>
      )}

      {/* Stat Selector */}
      <div className="mb-4 flex flex-wrap gap-1">
        {stats.map((stat) => (
          <button
            key={stat.key}
            type="button"
            onClick={() => setSelectedStat(stat.key)}
            className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              selectedStat === stat.key
                ? "text-white"
                : "text-(--color-text-muted) hover:bg-(--color-surface-hover)"
            }`}
            style={
              selectedStat === stat.key
                ? { backgroundColor: stat.color + "30", color: stat.color }
                : undefined
            }
          >
            {stat.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-56 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="season"
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={{ stroke: "#1e293b" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a2332",
                border: "1px solid #1e293b",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#f1f5f9",
              }}
              labelStyle={{ color: "#94a3b8" }}
              formatter={(value: number) => [value, currentStat.label]}
            />
            <Line
              type="monotone"
              dataKey={currentStat.key}
              stroke={currentStat.color}
              strokeWidth={2}
              dot={{ r: 4, fill: currentStat.color }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
