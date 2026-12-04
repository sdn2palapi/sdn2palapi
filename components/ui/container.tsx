import type { ElementType, ReactNode } from "react";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/**
 * Container standar sesuai DESIGN_SYSTEM.md Section 4:
 * Lebar maks 1280px (max-w-7xl), gutter 16px mobile, 24px tablet, 32px desktop.
 */
export function Container({
  as: Component = "div",
  className = "",
  children,
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
