import type { ReactNode } from "react";

type BadgeVariant = "default" | "amber" | "jp" | "positive" | "negative" | "outline";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-(--color-surface-active) text-(--color-text-secondary) border-transparent",
  amber:
    "bg-(--color-amber-muted) text-(--color-amber-bright) border-(--color-amber-glow)/20",
  jp: "bg-(--color-jp-red-muted) text-(--color-jp-red) border-(--color-jp-red)/20",
  positive:
    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  negative:
    "bg-rose-500/10 text-rose-400 border-rose-500/20",
  outline:
    "bg-transparent text-(--color-text-secondary) border-(--color-border)",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-(--radius-badge) border px-2 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function PositionBadge({ position }: { position: string }) {
  const isPitcher = position === "SP" || position === "RP" || position === "P";
  return (
    <Badge variant={isPitcher ? "amber" : "default"}>
      {position}
    </Badge>
  );
}

export function JapanesePlayerBadge() {
  return (
    <Badge variant="jp">
      🇯🇵 日本人選手
    </Badge>
  );
}
