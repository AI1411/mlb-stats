import type { ReactNode } from "react";

interface StatValueProps {
  label: string;
  value: string | number;
  size?: "sm" | "md" | "lg";
  trend?: "up" | "down" | "neutral";
  tooltip?: string;
  className?: string;
}

const sizeStyles = {
  sm: { value: "text-sm", label: "text-[10px]" },
  md: { value: "stat-secondary", label: "text-xs" },
  lg: { value: "stat-primary", label: "text-xs" },
} as const;

export function StatValue({
  label,
  value,
  size = "md",
  trend,
  tooltip,
  className = "",
}: StatValueProps) {
  const trendColor =
    trend === "up"
      ? "text-(--color-stat-positive)"
      : trend === "down"
        ? "text-(--color-stat-negative)"
        : "text-(--color-text-primary)";

  return (
    <div className={`flex flex-col gap-0.5 ${className}`} title={tooltip}>
      <span
        className={`${sizeStyles[size].label} font-medium uppercase tracking-wider text-(--color-text-muted)`}
      >
        {label}
      </span>
      <span className={`tabular-nums ${sizeStyles[size].value} ${trendColor}`}>
        {value}
      </span>
    </div>
  );
}

export function StatRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-4 sm:gap-6 ${className}`}>
      {children}
    </div>
  );
}

export function StatDivider() {
  return <div className="hidden h-8 w-px bg-(--color-border) sm:block" />;
}
