"use client";

import { type ReactNode, useEffect, useRef } from "react";
import {
  computeMagneticOffset,
  normalizePointerInRect,
  shouldEnablePointerMotion,
} from "@/lib/motion/pointer-math.ts";
import { useMotionCapabilities } from "./use-fine-pointer.ts";

interface MagneticIconProps {
  children: ReactNode;
  className?: string;
}

/**
 * MagneticIcon (MASTER_PROMPT.md Section 6 & PRD.md Section 11):
 * Hanya menggeser ikon dekoratif di dalam CTA maksimal 3px saat pointer berada
 * pada tombol induk, sementara tombol & area klik (hitbox) tetap diam 100%.
 */
export function MagneticIcon({ children, className = "" }: MagneticIconProps) {
  const iconWrapRef = useRef<HTMLSpanElement>(null);
  const { hasFineHoverPointer, prefersReducedMotion, canTrackPointer } =
    useMotionCapabilities();

  useEffect(() => {
    const iconEl = iconWrapRef.current;
    if (!iconEl) return;

    const hostControl =
      iconEl.closest("a, button") ?? iconEl.parentElement;
    if (!hostControl) return;

    if (!canTrackPointer) {
      iconEl.style.transform = "translate3d(0px, 0px, 0px)";
      return;
    }

    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    function flush() {
      rafId = null;
      if (!iconEl) return;
      iconEl.style.transform = `translate3d(${nextX.toFixed(2)}px, ${nextY.toFixed(2)}px, 0px)`;
    }

    function onPointerMove(e: Event) {
      const event = e as PointerEvent;
      if (
        !shouldEnablePointerMotion({
          hasFineHoverPointer,
          prefersReducedMotion,
          pointerType: event.pointerType,
        })
      ) {
        return;
      }
      if (!hostControl) return;
      const rect = hostControl.getBoundingClientRect();
      const norm = normalizePointerInRect(event.clientX, event.clientY, rect);
      const offset = computeMagneticOffset(norm.nx, norm.ny);
      nextX = offset.x;
      nextY = offset.y;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    }

    function onReset() {
      nextX = 0;
      nextY = 0;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    }

    hostControl.addEventListener("pointermove", onPointerMove);
    hostControl.addEventListener("pointerleave", onReset);
    hostControl.addEventListener("pointercancel", onReset);
    window.addEventListener("blur", onReset);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      hostControl.removeEventListener("pointermove", onPointerMove);
      hostControl.removeEventListener("pointerleave", onReset);
      hostControl.removeEventListener("pointercancel", onReset);
      window.removeEventListener("blur", onReset);
    };
  }, [canTrackPointer, hasFineHoverPointer, prefersReducedMotion]);

  return (
    <span
      ref={iconWrapRef}
      aria-hidden="true"
      className={`inline-flex items-center justify-center transition-transform duration-150 ease-out motion-reduce:transform-none ${className}`.trim()}
    >
      {children}
    </span>
  );
}
