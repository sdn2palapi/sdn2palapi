"use client";

import { type ReactNode, useEffect, useRef } from "react";
import {
  computeParallaxOffset,
  lerpDamped,
  MOTION_LIMITS,
  normalizePointerInRect,
  type RectBounds,
  shouldEnablePointerMotion,
} from "@/lib/motion/pointer-math.ts";
import { useMotionCapabilities } from "./use-fine-pointer.ts";

interface MotionSpotlightProps {
  children: ReactNode;
  className?: string;
}

/**
 * MotionSpotlight + konteks koordinat lokal untuk Hero (MASTER_PROMPT.md Section 6):
 * - Gradien radial dekoratif mengikuti posisi pointer lokal (radius 300px, opacity maks 0.16).
 * - Menggerakkan elemen anak bertanda `[data-parallax-layer]` maksimal 8px sementara teks tetap diam.
 * - Tanpa React setState per mousemove; menggunakan rAF + CSS variables/transform langsung.
 * - Otomatis nonaktif pada touch/coarse pointer dan `prefers-reduced-motion`.
 */
export function MotionSpotlight({
  children,
  className = "",
}: MotionSpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { hasFineHoverPointer, prefersReducedMotion, canTrackPointer } =
    useMotionCapabilities();

  useEffect(() => {
    const container = containerRef.current;
    const spotlight = spotlightRef.current;
    if (!container || !spotlight) return;

    const parallaxLayers = Array.from(
      container.querySelectorAll<HTMLElement>("[data-parallax-layer]"),
    );

    if (!canTrackPointer) {
      spotlight.style.opacity = "0";
      for (const layer of parallaxLayers) {
        layer.style.transform = "translate3d(0px, 0px, 0px)";
      }
      return;
    }

    let cachedRect: RectBounds | null = null;
    let rafId: number | null = null;
    let isPointerInside = false;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let spotX = 0;
    let spotY = 0;

    function refreshRect() {
      if (!container) return;
      const r = container.getBoundingClientRect();
      cachedRect = {
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
      };
    }

    function animateFrame() {
      rafId = null;
      if (!spotlight) return;

      currentX = lerpDamped(currentX, targetX, 0.16);
      currentY = lerpDamped(currentY, targetY, 0.16);

      spotlight.style.setProperty("--spot-x", `${spotX.toFixed(1)}px`);
      spotlight.style.setProperty("--spot-y", `${spotY.toFixed(1)}px`);
      spotlight.style.opacity = isPointerInside
        ? String(MOTION_LIMITS.spotlightMaxOpacity)
        : "0";

      for (const layer of parallaxLayers) {
        const factorAttr = Number.parseFloat(
          layer.dataset.parallaxFactor ?? "1",
        );
        const factor = Number.isFinite(factorAttr) ? factorAttr : 1;
        const px = currentX * factor;
        const py = currentY * factor;
        layer.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0px)`;
      }

      if (
        isPointerInside ||
        Math.abs(currentX - targetX) > 0.02 ||
        Math.abs(currentY - targetY) > 0.02
      ) {
        rafId = window.requestAnimationFrame(animateFrame);
      }
    }

    function scheduleFrame() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animateFrame);
      }
    }

    function handlePointerEnter(event: PointerEvent) {
      if (
        !shouldEnablePointerMotion({
          hasFineHoverPointer,
          prefersReducedMotion,
          pointerType: event.pointerType,
        })
      ) {
        return;
      }
      refreshRect();
      isPointerInside = true;
      scheduleFrame();
    }

    function handlePointerMove(event: PointerEvent) {
      if (
        !shouldEnablePointerMotion({
          hasFineHoverPointer,
          prefersReducedMotion,
          pointerType: event.pointerType,
        })
      ) {
        return;
      }
      if (!cachedRect) refreshRect();
      if (!cachedRect) return;

      isPointerInside = true;
      const norm = normalizePointerInRect(
        event.clientX,
        event.clientY,
        cachedRect,
      );
      spotX = norm.localX;
      spotY = norm.localY;

      const offset = computeParallaxOffset(norm.nx, norm.ny);
      targetX = offset.x;
      targetY = offset.y;
      scheduleFrame();
    }

    function resetToNeutral() {
      isPointerInside = false;
      targetX = 0;
      targetY = 0;
      scheduleFrame();
    }

    function invalidateRect() {
      cachedRect = null;
    }

    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", resetToNeutral);
    container.addEventListener("pointercancel", resetToNeutral);
    window.addEventListener("blur", resetToNeutral);
    window.addEventListener("resize", invalidateRect, { passive: true });
    window.addEventListener("scroll", invalidateRect, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", resetToNeutral);
      container.removeEventListener("pointercancel", resetToNeutral);
      window.removeEventListener("blur", resetToNeutral);
      window.removeEventListener("resize", invalidateRect);
      window.removeEventListener("scroll", invalidateRect);
    };
  }, [canTrackPointer, hasFineHoverPointer, prefersReducedMotion]);

  return (
    <div ref={containerRef} className={`relative ${className}`.trim()}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
      >
        <div
          ref={spotlightRef}
          style={{
            opacity: 0,
            background: `radial-gradient(${MOTION_LIMITS.spotlightRadiusPx}px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(var(--spot-core-rgb), 0.9), rgba(var(--glow-rgb), 0.28) 45%, transparent 75%)`,
          }}
          className="h-full w-full transition-opacity duration-300"
        />
      </div>
      {children}
    </div>
  );
}
