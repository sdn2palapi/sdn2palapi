import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  computeCardTiltAngles,
  computeMagneticOffset,
  computeParallaxOffset,
  computeStaggerDelayMs,
  lerpDamped,
  MOTION_LIMITS,
  normalizePointerInRect,
  shouldEnablePointerMotion,
} from "../../lib/motion/pointer-math.ts";

describe("Motion Mathematical Bounds (DESIGN_SYSTEM.md & MASTER_PROMPT.md)", () => {
  it("menormalisasi koordinat pointer lokal ke rentang [-1, 1] secara aman", () => {
    const rect = { left: 100, top: 200, width: 400, height: 200 };
    const center = normalizePointerInRect(300, 300, rect);
    assert.equal(center.nx, 0);
    assert.equal(center.ny, 0);

    const outOfBounds = normalizePointerInRect(-500, 9999, rect);
    assert.equal(outOfBounds.nx, -1);
    assert.equal(outOfBounds.ny, 1);

    const zeroRect = normalizePointerInRect(50, 50, {
      left: 0,
      top: 0,
      width: 0,
      height: 0,
    });
    assert.equal(zeroRect.nx, 0);
    assert.equal(zeroRect.ny, 0);
  });

  it("membatasi parallax dekoratif maksimal 8px, tilt maksimal 3 derajat, dan magnetic icon maksimal 3px", () => {
    const parallax = computeParallaxOffset(2.5, -2.5, 50);
    assert.equal(Math.abs(parallax.x) <= MOTION_LIMITS.maxParallaxPx, true);
    assert.equal(Math.abs(parallax.y) <= MOTION_LIMITS.maxParallaxPx, true);
    assert.equal(parallax.x, 8);
    assert.equal(parallax.y, -8);

    const tilt = computeCardTiltAngles(1.8, -1.8, 25);
    assert.equal(Math.abs(tilt.rotateX) <= MOTION_LIMITS.maxTiltDeg, true);
    assert.equal(Math.abs(tilt.rotateY) <= MOTION_LIMITS.maxTiltDeg, true);
    assert.equal(tilt.rotateX, 3);
    assert.equal(tilt.rotateY, 3);

    const magnetic = computeMagneticOffset(-2, 2, 20);
    assert.equal(Math.abs(magnetic.x) <= MOTION_LIMITS.maxMagneticPx, true);
    assert.equal(Math.abs(magnetic.y) <= MOTION_LIMITS.maxMagneticPx, true);
    assert.equal(magnetic.x, -3);
    assert.equal(magnetic.y, 3);
  });

  it("membatasi stagger sequence delay maksimal 200ms dan lerp tanpa overshoot", () => {
    assert.equal(computeStaggerDelayMs(0), 0);
    assert.equal(computeStaggerDelayMs(2), 100);
    assert.equal(computeStaggerDelayMs(10), 200);

    const stepped = lerpDamped(0, 8, 0.25);
    assert.equal(stepped > 0 && stepped <= 8, true);
  });
});

describe("Touch, Coarse Pointer & Reduced Motion Fallbacks", () => {
  it("menonaktifkan efek pointer pada touch, pen, coarse pointer, atau prefers-reduced-motion", () => {
    assert.equal(
      shouldEnablePointerMotion({
        hasFineHoverPointer: true,
        prefersReducedMotion: true,
        pointerType: "mouse",
      }),
      false,
    );

    assert.equal(
      shouldEnablePointerMotion({
        hasFineHoverPointer: false,
        prefersReducedMotion: false,
        pointerType: "mouse",
      }),
      false,
    );

    assert.equal(
      shouldEnablePointerMotion({
        hasFineHoverPointer: true,
        prefersReducedMotion: false,
        pointerType: "touch",
      }),
      false,
    );

    assert.equal(
      shouldEnablePointerMotion({
        hasFineHoverPointer: true,
        prefersReducedMotion: false,
        pointerType: "mouse",
      }),
      true,
    );
  });

  it("menjaga halaman baca detail artikel bebas dari pointer tracking / tilt pada paragraf isi", () => {
    const postDetailSource = fs.readFileSync(
      path.resolve(process.cwd(), "app/post/[id]/[slug]/page.tsx"),
      "utf-8",
    );
    assert.equal(postDetailSource.includes("TiltCardDecor"), false);
    assert.equal(postDetailSource.includes("MotionSpotlight"), false);
  });
});
