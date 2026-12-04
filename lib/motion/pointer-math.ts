export const MOTION_LIMITS = {
  maxParallaxPx: 8,
  maxTiltDeg: 3,
  maxMagneticPx: 3,
  maxStaggerMs: 200,
  staggerStepMs: 50,
  revealDurationMs: 350,
  spotlightRadiusPx: 300,
  spotlightMaxOpacity: 0.16,
} as const;

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface NormalizedPointer {
  /** Nilai ter-clamp pada rentang [-1, 1] dari tengah elemen */
  nx: number;
  /** Nilai ter-clamp pada rentang [-1, 1] dari tengah elemen */
  ny: number;
  /** Posisi lokal piksel X ter-clamp di dalam elemen */
  localX: number;
  /** Posisi lokal piksel Y ter-clamp di dalam elemen */
  localY: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

/**
 * Menghitung koordinat pointer lokal & ternormalisasi [-1, 1] terhadap elemen.
 */
export function normalizePointerInRect(
  clientX: number,
  clientY: number,
  rect: RectBounds,
): NormalizedPointer {
  if (rect.width <= 0 || rect.height <= 0) {
    return { nx: 0, ny: 0, localX: 0, localY: 0 };
  }

  const localX = clamp(clientX - rect.left, 0, rect.width);
  const localY = clamp(clientY - rect.top, 0, rect.height);

  const rawNx = (localX / rect.width) * 2 - 1;
  const rawNy = (localY / rect.height) * 2 - 1;

  return {
    nx: clamp(rawNx, -1, 1),
    ny: clamp(rawNy, -1, 1),
    localX,
    localY,
  };
}

/**
 * Menghitung translasi parallax dekoratif (maksimal 8px sesuai DESIGN_SYSTEM.md).
 */
export function computeParallaxOffset(
  nx: number,
  ny: number,
  maxOffsetPx: number = MOTION_LIMITS.maxParallaxPx,
): { x: number; y: number } {
  const safeMax = clamp(maxOffsetPx, 0, MOTION_LIMITS.maxParallaxPx);
  return {
    x: clamp(nx * safeMax, -MOTION_LIMITS.maxParallaxPx, MOTION_LIMITS.maxParallaxPx),
    y: clamp(ny * safeMax, -MOTION_LIMITS.maxParallaxPx, MOTION_LIMITS.maxParallaxPx),
  };
}

/**
 * Menghitung sudut 3D tilt (maksimal 3 derajat sesuai DESIGN_SYSTEM.md).
 */
export function computeCardTiltAngles(
  nx: number,
  ny: number,
  maxDeg: number = MOTION_LIMITS.maxTiltDeg,
): { rotateX: number; rotateY: number } {
  const safeMax = clamp(maxDeg, 0, MOTION_LIMITS.maxTiltDeg);
  return {
    rotateX: clamp(-ny * safeMax, -MOTION_LIMITS.maxTiltDeg, MOTION_LIMITS.maxTiltDeg),
    rotateY: clamp(nx * safeMax, -MOTION_LIMITS.maxTiltDeg, MOTION_LIMITS.maxTiltDeg),
  };
}

/**
 * Menghitung pergeseran ikon magnetik dekoratif (maksimal 3px, hitbox tetap).
 */
export function computeMagneticOffset(
  nx: number,
  ny: number,
  maxPx: number = MOTION_LIMITS.maxMagneticPx,
): { x: number; y: number } {
  const safeMax = clamp(maxPx, 0, MOTION_LIMITS.maxMagneticPx);
  return {
    x: clamp(nx * safeMax, -MOTION_LIMITS.maxMagneticPx, MOTION_LIMITS.maxMagneticPx),
    y: clamp(ny * safeMax, -MOTION_LIMITS.maxMagneticPx, MOTION_LIMITS.maxMagneticPx),
  };
}

/**
 * Menghitung jeda stagger berurutan dengan batas total maksimum 200ms.
 */
export function computeStaggerDelayMs(index: number): number {
  if (index <= 0) return 0;
  return clamp(
    index * MOTION_LIMITS.staggerStepMs,
    0,
    MOTION_LIMITS.maxStaggerMs,
  );
}

/**
 * Interpolasi linear teredam tanpa overshoot (damped smoothing).
 */
export function lerpDamped(
  current: number,
  target: number,
  factor: number = 0.18,
): number {
  const safeFactor = clamp(factor, 0.01, 1);
  const next = current + (target - current) * safeFactor;
  return Math.abs(target - next) < 0.005 ? target : next;
}

export function shouldEnablePointerMotion(params: {
  hasFineHoverPointer: boolean;
  prefersReducedMotion: boolean;
  pointerType?: string;
}): boolean {
  if (params.prefersReducedMotion) return false;
  if (!params.hasFineHoverPointer) return false;
  if (params.pointerType && params.pointerType !== "mouse") return false;
  return true;
}
