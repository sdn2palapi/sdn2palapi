"use client";

import { useSyncExternalStore } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMediaQuery(query: string, callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMediaSnapshot(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(query).matches;
}

/**
 * Mendeteksi dukungan pointer halus + hover serta preferensi reduced-motion secara reaktif
 * tanpa memicu hydration mismatch (server snapshot selalu aman/nonaktif).
 */
export function useMotionCapabilities() {
  const hasFineHoverPointer = useSyncExternalStore(
    (cb) => subscribeMediaQuery(FINE_POINTER_QUERY, cb),
    () => getMediaSnapshot(FINE_POINTER_QUERY),
    () => false,
  );

  const prefersReducedMotion = useSyncExternalStore(
    (cb) => subscribeMediaQuery(REDUCED_MOTION_QUERY, cb),
    () => getMediaSnapshot(REDUCED_MOTION_QUERY),
    () => true,
  );

  return {
    hasFineHoverPointer,
    prefersReducedMotion,
    canTrackPointer: hasFineHoverPointer && !prefersReducedMotion,
  };
}
