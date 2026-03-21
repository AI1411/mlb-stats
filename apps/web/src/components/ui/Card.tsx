import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
  hover?: boolean;
  glow?: "amber" | "jp";
  padding?: "sm" | "md" | "lg";
}

const paddingMap = {
  sm: "p-3",
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-6",
} as const;

export function Card({
  children,
  className = "",
  href,
  hover = false,
  glow,
  padding = "md",
}: CardProps) {
  const base = [
    "rounded-(--radius-card)",
    "bg-(--color-surface-elevated)",
    "border border-(--color-border)",
    paddingMap[padding],
    "shadow-(--shadow-card)",
    "transition-all duration-(--transition-normal)",
  ];

  if (hover || href) {
    base.push(
      "hover:bg-(--color-surface-hover)",
      "hover:shadow-(--shadow-card-hover)",
      "hover:border-(--color-border)/60"
    );
  }

  if (glow === "amber") {
    base.push("shadow-(--shadow-glow-amber)", "border-(--color-amber-glow)/20");
  } else if (glow === "jp") {
    base.push("shadow-(--shadow-glow-jp)", "border-(--color-jp-red)/20");
  }

  const cls = [...base, className].join(" ");

  if (href) {
    return (
      <a href={href} className={`block ${cls}`}>
        {children}
      </a>
    );
  }

  return <div className={cls}>{children}</div>;
}

export function CardHeader({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-3 flex items-center justify-between ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={`font-(family-name:--font-display) text-lg font-semibold tracking-tight text-(--color-text-primary) ${className}`}
    >
      {children}
    </h3>
  );
}
