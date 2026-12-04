"use client";

import { type ReactNode, useEffect, useRef } from "react";
import {
  computeCardTiltAngles,
  lerpDamped,
  normalizePointerInRect,
  type RectBounds,
  shouldEnablePointerMotion,
} from "@/lib/motion/pointer-math.ts";
import { useMotionCapabilities } from "./use-fine-pointer.ts";

interface TiltCardDecorProps {
  children: ReactNode;
  className?: string;
}

/**
 * TiltCardDecor (MASTER_PROMPT.md Section 6 & DESIGN_SYSTEM.md Section 7):
 * - Perspektif 900px, rotasi inner layer maksimal 3 derajat.
 * - Area tangkap pointer berada pada kontainer luar yang diam sehingga hitbox tidak bergeser.
 * - Otomatis nonaktif pada touch/coarse pointer dan `prefers-reduced-motion`.
 */
export function TiltCardDecor({
  children,
  className = "",
}: TiltCardDecorProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const { hasFineHoverPointer, prefersReducedMotion, canTrackPointer } =
    useMotionCapabilities();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    if (!canTrackPointer) {
      inner.style.transform = "rotateX(0deg) rotateY(0deg)";
      return;
    }

    let rect: RectBounds | null = null;
    let rafId: number | null = null;
    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;

    function updateRect() {
      if (!outer) return;
      const r = outer.getBoundingClientRect();
      rect = { left: r.left, top: r.top, width: r.width, height: r.height };
    }

    function step() {
      rafId = null;
      if (!inner) return;

      currentRx = lerpDamped(currentRx, targetRx, 0.2);
      currentRy = lerpDamped(currentRy, targetRy, 0.2);
      inner.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;

      if (
        Math.abs(currentRx - targetRx) > 0.01 ||
        Math.abs(currentRy - targetRy) > 0.01
      ) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    function schedule() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    function onEnter(event: PointerEvent) {
      if (
        !shouldEnablePointerMotion({
          hasFineHoverPointer,
          prefersReducedMotion,
          pointerType: event.pointerType,
        })
      ) {
        return;
      }
      updateRect();
    }

    function onMove(event: PointerEvent) {
      if (
        !shouldEnablePointerMotion({
          hasFineHoverPointer,
          prefersReducedMotion,
          pointerType: event.pointerType,
        })
      ) {
        return;
      }
      if (!rect) updateRect();
      if (!rect) return;

      const norm = normalizePointerInRect(event.clientX, event.clientY, rect);
      const angles = computeCardTiltAngles(norm.nx, norm.ny);
      targetRx = angles.rotateX;
      targetRy = angles.rotateY;
      schedule();
    }

    function onReset() {
      targetRx = 0;
      targetRy = 0;
      schedule();
    }

    function invalidateRect() {
      rect = null;
    }

    outer.addEventListener("pointerenter", onEnter);
    outer.addEventListener("pointermove", onMove);
    outer.addEventListener("pointerleave", onReset);
    outer.addEventListener("pointercancel", onReset);
    window.addEventListener("blur", onReset);
    window.addEventListener("scroll", invalidateRect, { passive: true });
    window.addEventListener("resize", invalidateRect, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      outer.removeEventListener("pointerenter", onEnter);
      outer.removeEventListener("pointermove", onMove);
      outer.removeEventListener("pointerleave", onReset);
      outer.removeEventListener("pointercancel", onReset);
      window.removeEventListener("blur", onReset);
      window.removeEventListener("scroll", invalidateRect);
      window.removeEventListener("resize", invalidateRect);
    };
  }, [canTrackPointer, hasFineHoverPointer, prefersReducedMotion]);

  return (
    <div
      ref={outerRef}
      style={{ perspective: "900px" }}
      className={`h-full ${className}`.trim()}
    >
      <div
        ref={innerRef}
        className="h-full transform-gpu motion-reduce:transform-none"
      >
        {children}
      </div>
    </div>
  );
}
