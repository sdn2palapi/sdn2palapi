import type { ReactNode } from "react";

interface ParallaxDecorProps {
  /** Faktor pengali relatif pada rentang [0, 1] terhadap batas maksimum 8px */
  factor?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Layer visual dekoratif di dalam `MotionSpotlight` yang bergerak maksimal 8px.
 * Tetap dapat dirender oleh Server Component tanpa mengubah teks atau hit area.
 */
export function ParallaxDecor({
  factor = 1,
  className = "",
  children,
}: ParallaxDecorProps) {
  const safeFactor = Math.min(1, Math.max(-1, factor));
  return (
    <div
      data-parallax-layer=""
      data-parallax-factor={String(safeFactor)}
      className={`transition-transform duration-150 ease-out motion-reduce:transform-none ${className}`.trim()}
    >
      {children}
    </div>
  );
}
