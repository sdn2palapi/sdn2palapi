"use client";

import { type ReactNode, useEffect, useRef } from "react";
import {
  computeStaggerDelayMs,
  MOTION_LIMITS,
} from "@/lib/motion/pointer-math.ts";
import { useMotionCapabilities } from "./use-fine-pointer.ts";

interface RevealProps {
  children: ReactNode;
  /** Urutan indeks stagger opsional (otomatis dibatasi <= 200ms total) */
  staggerIndex?: number;
  className?: string;
}

/**
 * Reveal (MASTER_PROMPT.md Section 6 & DESIGN_SYSTEM.md Section 7):
 * - Konten 100% terlihat pada SSR / saat JavaScript nonaktif (tanpa opacity:0 bawaan).
 * - Saat mount di client (jika reduced-motion tidak aktif dan elemen masih berada
 *   di bawah lipatan layar), elemen masuk halus sekali (opacity + translateY 12px, 350ms).
 * - Elemen di atas lipatan layar (above-the-fold) tidak pernah disembunyikan agar LCP terjaga.
 */
export function Reveal({
  children,
  staggerIndex = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionCapabilities();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === "undefined"
    ) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.transition = "";
      return;
    }

    const rect = el.getBoundingClientRect();
    // Jika elemen sudah terlihat di layar awal, jangan animasikan ulang
    if (rect.top <= window.innerHeight * 0.94) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    const delayMs = computeStaggerDelayMs(staggerIndex);
    el.style.opacity = "0";
    el.style.transform = "translate3d(0, 12px, 0)";
    el.style.transition = `opacity ${MOTION_LIMITS.revealDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform ${MOTION_LIMITS.revealDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.style.opacity = "1";
            el.style.transform = "translate3d(0, 0, 0)";
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.style.opacity = "1";
      el.style.transform = "none";
    };
  }, [prefersReducedMotion, staggerIndex]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
