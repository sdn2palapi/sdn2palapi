"use client";

import { type ReactNode, useEffect, useRef } from "react";
import {
  normalizePointerInRect,
  type RectBounds,
  shouldEnablePointerMotion,
} from "@/lib/motion/pointer-math.ts";
import { useMotionCapabilities } from "./use-fine-pointer.ts";

interface InteractiveGlowProps {
  children: ReactNode;
  className?: string;
}

/**
 * InteractiveGlow (MASTER_PROMPT.md Section 6):
 * Cahaya radial lokal yang terpotong rapi di batas kartu tanpa menggeser elemen
 * atau menutupi teks/indikator fokus.
 */
export function InteractiveGlow({
  children,
  className = "",
}: InteractiveGlowProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { hasFineHoverPointer, prefersReducedMotion, canTrackPointer } =
    useMotionCapabilities();

  useEffect(() => {
    const host = hostRef.current;
    const glow = glowRef.current;
    if (!host || !glow) return;

    if (!canTrackPointer) {
      glow.style.opacity = "0";
      return;
    }

    let rect: RectBounds | null = null;
    let rafId: number | null = null;
    let gx = 0;
    let gy = 0;
    let active = false;

    function updateRect() {
      if (!host) return;
      const r = host.getBoundingClientRect();
      rect = { left: r.left, top: r.top, width: r.width, height: r.height };
    }

    function flush() {
      rafId = null;
      if (!glow) return;
      glow.style.setProperty("--glow-x", `${gx.toFixed(1)}px`);
      glow.style.setProperty("--glow-y", `${gy.toFixed(1)}px`);
      glow.style.opacity = active ? "1" : "0";
    }

    function schedule() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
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
      active = true;
      schedule();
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

      active = true;
      const norm = normalizePointerInRect(event.clientX, event.clientY, rect);
      gx = norm.localX;
      gy = norm.localY;
      schedule();
    }

    function onReset() {
      active = false;
      schedule();
    }

    function invalidateRect() {
      rect = null;
    }

    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onReset);
    host.addEventListener("pointercancel", onReset);
    window.addEventListener("blur", onReset);
    window.addEventListener("scroll", invalidateRect, { passive: true });
    window.addEventListener("resize", invalidateRect, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onReset);
      host.removeEventListener("pointercancel", onReset);
      window.removeEventListener("blur", onReset);
      window.removeEventListener("scroll", invalidateRect);
      window.removeEventListener("resize", invalidateRect);
    };
  }, [canTrackPointer, hasFineHoverPointer, prefersReducedMotion]);

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden rounded-[20px] ${className}`.trim()}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          background:
            "radial-gradient(240px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(var(--glow-rgb), 0.16), transparent 72%)",
        }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
