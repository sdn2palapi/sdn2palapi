import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatDateWita,
  getPrototypePostById,
} from "../../data/mock-prototype.ts";
import { getActiveNavigation } from "../../data/navigation.ts";

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("WCAG 2.2 AA Contrast Verification (Tema Merah Hati & Kuning Telur)", () => {
  it("mode terang: memenuhi rasio kontras minimum 4.5:1 untuk pasangan teks utama & badge", () => {
    assert.ok(contrastRatio("#2B1216", "#FFFBF2") >= 4.5);
    assert.ok(contrastRatio("#2B1216", "#FFFFFF") >= 4.5);
    assert.ok(contrastRatio("#6A5457", "#FFFBF2") >= 4.5);
    assert.ok(contrastRatio("#6A5457", "#FFFFFF") >= 4.5);
    assert.ok(contrastRatio("#6A5457", "#F8EFD9") >= 4.5);
    // Tombol primary merah hati dengan teks putih
    assert.ok(contrastRatio("#FFFFFF", "#8B1A2B") >= 4.5);
    assert.ok(contrastRatio("#FFFFFF", "#6F1423") >= 4.5);
    // Badge accent kuning telur dengan teks primary
    assert.ok(contrastRatio("#8B1A2B", "#FBF0C9") >= 4.5);
    assert.ok(contrastRatio("#8B1A2B", "#FFFFFF") >= 4.5);
    // Badge gold dengan warning-text
    assert.ok(contrastRatio("#854D0E", "#FEF3CF") >= 4.5);
    // Panel gelap (footer) dengan teks terang
    assert.ok(contrastRatio("#E6D3C3", "#3A0F17") >= 4.5);
    assert.ok(contrastRatio("#F6D77A", "#3A0F17") >= 4.5);
    assert.ok(contrastRatio("#FBF0C9", "#3A0F17") >= 4.5);
  });

  it("mode gelap: memenuhi rasio kontras minimum 4.5:1", () => {
    assert.ok(contrastRatio("#F7EBE4", "#160B0E") >= 4.5);
    assert.ok(contrastRatio("#F7EBE4", "#22131A") >= 4.5);
    assert.ok(contrastRatio("#C9B0AD", "#160B0E") >= 4.5);
    assert.ok(contrastRatio("#C9B0AD", "#22131A") >= 4.5);
    assert.ok(contrastRatio("#C9B0AD", "#2E1B22") >= 4.5);
    // Tombol primary (pink terang) dengan teks gelap
    assert.ok(contrastRatio("#2B0A10", "#F09AA9") >= 4.5);
    // Teks primary pada accent, surface, dan background gelap
    assert.ok(contrastRatio("#F09AA9", "#3B2E14") >= 4.5);
    assert.ok(contrastRatio("#F09AA9", "#22131A") >= 4.5);
    assert.ok(contrastRatio("#F09AA9", "#160B0E") >= 4.5);
    assert.ok(contrastRatio("#F6D77A", "#3A2C0E") >= 4.5);
    assert.ok(contrastRatio("#FCA5A5", "#3D1519") >= 4.5);
    // Panel dengan teks putih (hero card & pill)
    assert.ok(contrastRatio("#FFFFFF", "#7A1626") >= 4.5);
  });
});

describe("Navigation & WITA Timezone Formatting", () => {
  it("memuat tujuh menu utama termasuk Pelayanan Publik", () => {
    const nav = getActiveNavigation();
    assert.equal(nav.length, 7);
    assert.deepEqual(
      nav.map((item) => item.label),
      [
        "Beranda",
        "Profil",
        "Informasi",
        "Galeri",
        "Layanan Digital",
        "Pelayanan Publik",
        "Kontak",
      ],
    );
  });

  it("memformat tanggal ISO ke Bahasa Indonesia zona waktu Asia/Makassar & menjaga ID string", () => {
    const formatted = formatDateWita("2026-09-02T17:48:33.468+08:00");
    assert.equal(formatted.includes("2026"), true);

    const post = getPrototypePostById("2272529838626729369");
    assert.ok(post);
    assert.equal(post.id, "2272529838626729369");
  });
});
