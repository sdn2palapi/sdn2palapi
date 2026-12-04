import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  shouldPreventContextMenu,
  shouldPreventDevToolsShortcut,
} from "../../lib/security/content-protection-rules.ts";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildSchoolJsonLd,
  serializeSafeJsonLd,
} from "../../lib/seo.ts";

describe("ContentProtection Rules & Accessibility Exceptions (M6)", () => {
  it("tidak memblokir apa pun ketika feature flag NEXT_PUBLIC_CONTENT_PROTECTION=false", () => {
    assert.equal(
      shouldPreventContextMenu({
        enabled: false,
        isFineHoverPointer: true,
        pointerType: "mouse",
        button: 2,
        clientX: 120,
        clientY: 240,
        isInteractiveOrEditableTarget: false,
      }),
      false,
    );

    assert.equal(
      shouldPreventDevToolsShortcut({
        enabled: false,
        key: "F12",
        ctrlKey: false,
        shiftKey: false,
        altKey: false,
        metaKey: false,
        isEditableTarget: false,
      }),
      false,
    );
  });

  it("membatasi klik kanan mouse pada teks biasa saat aktif, namun mengecualikan touch, keyboard Shift+F10, link, dan input", () => {
    // Klik kanan mouse biasa pada teks non-interaktif -> dibatasi
    assert.equal(
      shouldPreventContextMenu({
        enabled: true,
        isFineHoverPointer: true,
        pointerType: "mouse",
        button: 2,
        clientX: 200,
        clientY: 300,
        isInteractiveOrEditableTarget: false,
      }),
      true,
    );

    // Long-press pada ponsel/layar sentuh -> DIIZINKAN
    assert.equal(
      shouldPreventContextMenu({
        enabled: true,
        isFineHoverPointer: false,
        pointerType: "touch",
        button: 0,
        clientX: 150,
        clientY: 180,
        isInteractiveOrEditableTarget: false,
      }),
      false,
    );

    // Context menu via keyboard (Shift+F10 / tombol Menu) -> DIIZINKAN
    assert.equal(
      shouldPreventContextMenu({
        enabled: true,
        isFineHoverPointer: true,
        pointerType: "",
        button: 0,
        clientX: 0,
        clientY: 0,
        isInteractiveOrEditableTarget: false,
      }),
      false,
    );

    // Klik kanan pada input atau link <a href> -> DIIZINKAN
    assert.equal(
      shouldPreventContextMenu({
        enabled: true,
        isFineHoverPointer: true,
        pointerType: "mouse",
        button: 2,
        clientX: 200,
        clientY: 300,
        isInteractiveOrEditableTarget: true,
      }),
      false,
    );
  });

  it("membatasi F12, Ctrl+Shift+I/J/C, Ctrl+U, Cmd+Option+I, Cmd+U tanpa mengganggu Ctrl+C/V/P/Tab atau input", () => {
    assert.equal(
      shouldPreventDevToolsShortcut({
        enabled: true,
        key: "F12",
        ctrlKey: false,
        shiftKey: false,
        altKey: false,
        metaKey: false,
        isEditableTarget: false,
      }),
      true,
    );

    assert.equal(
      shouldPreventDevToolsShortcut({
        enabled: true,
        key: "I",
        ctrlKey: true,
        shiftKey: true,
        altKey: false,
        metaKey: false,
        isEditableTarget: false,
      }),
      true,
    );

    assert.equal(
      shouldPreventDevToolsShortcut({
        enabled: true,
        key: "u",
        ctrlKey: true,
        shiftKey: false,
        altKey: false,
        metaKey: false,
        isEditableTarget: false,
      }),
      true,
    );

    // macOS Cmd+Option+I
    assert.equal(
      shouldPreventDevToolsShortcut({
        enabled: true,
        key: "i",
        ctrlKey: false,
        shiftKey: false,
        altKey: true,
        metaKey: true,
        isEditableTarget: false,
      }),
      true,
    );

    // Copy (Ctrl+C), Paste (Ctrl+V), Print (Ctrl+P), Tab TIDAK BOLEH diblokir
    for (const safeKey of ["c", "v", "p", "a", "+", "-"]) {
      assert.equal(
        shouldPreventDevToolsShortcut({
          enabled: true,
          key: safeKey,
          ctrlKey: true,
          shiftKey: false,
          altKey: false,
          metaKey: false,
          isEditableTarget: false,
        }),
        false,
      );
    }

    // Di dalam elemen input editable, Ctrl+U tidak diblokir
    assert.equal(
      shouldPreventDevToolsShortcut({
        enabled: true,
        key: "u",
        ctrlKey: true,
        shiftKey: false,
        altKey: false,
        metaKey: false,
        isEditableTarget: true,
      }),
      false,
    );
  });
});

describe("SEO & Safe JSON-LD Structured Data", () => {
  it("menyanitasi karakter < pada JSON-LD agar bebas dari injeksi penutup </script>", () => {
    const schoolLd = buildSchoolJsonLd("https://www.sdn2palapi.sch.id/");
    assert.equal(schoolLd["@type"], "School");

    const bcLd = buildBreadcrumbJsonLd("https://www.sdn2palapi.sch.id", [
      { label: "Beranda", href: "/" },
      { label: "Profil" },
    ]);
    assert.equal(bcLd["@type"], "BreadcrumbList");

    const articleLd = buildArticleJsonLd("https://www.sdn2palapi.sch.id", {
      id: "2272529838626729369",
      slug: "uji-json-ld",
      title: "Judul </script><script>alert(1)</script>",
      excerpt: "Ringkasan artikel",
      publishedAt: "2026-09-02T17:48:33+08:00",
      labels: ["Pengumuman"],
      primaryCategory: {
        slug: "pengumuman",
        label: "Pengumuman",
        href: "/pengumuman",
      },
      thumbnailUrl: null,
      legacyUrl: "https://www.sdn2palapi.sch.id/2026/09/uji-json-ld.html",
    });

    const serialized = serializeSafeJsonLd(articleLd);
    assert.equal(serialized.includes("</script>"), false);
    assert.equal(serialized.includes("\\u003c/script>"), true);
  });
});
