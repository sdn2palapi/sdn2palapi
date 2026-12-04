import type { ElementType, ReactNode } from "react";

interface CardProps {
  as?: ElementType;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Kartu standar radius 20px dan shadow lembut sesuai DESIGN_SYSTEM.md Section 4.
 */
export function Card({
  as: Component = "div",
  interactive = false,
  className = "",
  children,
}: CardProps) {
  const hoverStyles = interactive
    ? "transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-hover)]"
    : "";

  return (
    <Component
      className={`rounded-[20px] border border-border bg-surface shadow-[var(--shadow-soft)] ${hoverStyles} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
