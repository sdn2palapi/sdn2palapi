import type { ReactNode } from "react";

export type BadgeVariant =
  | "emerald"
  | "mint"
  | "gold"
  | "neutral"
  | "prototype";

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  emerald: "bg-primary text-primary-foreground",
  mint: "border border-primary/20 bg-accent text-primary",
  gold: "border border-decorative-gold/60 bg-gold-surface text-warning-text",
  neutral: "border border-border bg-surface-muted text-muted-foreground",
  prototype:
    "border border-dashed border-warning-text/40 bg-gold-surface text-warning-text",
};

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

/**
 * Badge semantik dengan rasio kontras aman WCAG 2.2 AA
 * (tidak memakai teks putih di atas warna mint atau gold sesuai DESIGN_SYSTEM.md).
 */
export function Badge({
  variant = "mint",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${BADGE_VARIANTS[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
