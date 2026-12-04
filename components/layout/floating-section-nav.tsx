"use client";

import { ChevronUp, Compass, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMotionCapabilities } from "@/components/motion/use-fine-pointer.ts";
import { formatSectionNumber } from "@/lib/landing-helpers.ts";

export { formatSectionNumber };

export interface FloatingNavSection {
  id: string;
  label: string;
}

interface FloatingSectionNavProps {
  heroSectionId: string;
  sections: FloatingNavSection[];
}

/**
 * Scroll-Triggered Floating Sidebar Navigation:
 * - Otomatis muncul dengan animasi slide-in + fade-in setelah melewati Hero section.
 * - Menggunakan Scroll Spy berbasis rAF untuk menandai section aktif (01, 02, 03, dst.).
 * - Desktop (>= 1024px): Rail vertikal mengambang dengan indikator aktif & tooltip hover/focus.
 * - Mobile & Tablet (< 1024px): Pill melayang ringkas dengan menu loncat cepat (bottom popover).
 */
export function FloatingSectionNav({
  heroSectionId,
  sections,
}: FloatingSectionNavProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [isVisible, setIsVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const mobileWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sections.length === 0) return;

    let rafId: number | null = null;

    function evaluateScroll() {
      rafId = null;
      const heroEl = document.getElementById(heroSectionId);
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        const pastHero = heroRect.bottom <= 108;
        setIsVisible(pastHero);
        if (!pastHero) {
          setMobileSheetOpen(false);
        }
      } else {
        setIsVisible(window.scrollY > 420);
      }

      // Garis pemicu Scroll Spy berada di ~35% tinggi viewport
      const spyLine = window.innerHeight * 0.35;
      let currentActive = sections[0]?.id ?? "";

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= spyLine) {
          currentActive = sec.id;
        }
      }

      setActiveId(currentActive);
    }

    function onScrollOrResize() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    }

    evaluateScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [heroSectionId, sections]);

  // Tutup popover mobile saat klik di luar atau tekan Escape
  useEffect(() => {
    if (!mobileSheetOpen) return;

    function onPointerDown(e: MouseEvent) {
      if (
        mobileWrapRef.current &&
        !mobileWrapRef.current.contains(e.target as Node)
      ) {
        setMobileSheetOpen(false);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileSheetOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileSheetOpen]);

  if (sections.length === 0) return null;

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId),
  );
  const activeSection = sections[activeIndex] ?? sections[0];

  function scrollToSection(sectionId: string) {
    const target = document.getElementById(sectionId);
    setMobileSheetOpen(false);
    if (!target) return;

    setActiveId(sectionId);
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <>
      {/* 1. DESKTOP FLOATING SIDEBAR NAVIGATION (>= 1024px) */}
      <aside
        aria-label="Navigasi cepat bagian beranda"
        className={`fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 transition-all duration-300 ease-[var(--ease-out-smooth)] motion-reduce:transition-none lg:block xl:right-5 ${
          isVisible
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none translate-x-6 opacity-0"
        }`}
      >
        <nav aria-label="Daftar bagian halaman">
          <ol className="flex flex-col items-center gap-1.5 rounded-2xl border border-border/90 bg-surface/92 p-2 shadow-[var(--shadow-hover)] backdrop-blur-md">
            {sections.map((sec, idx) => {
              const num = formatSectionNumber(idx);
              const isActive = sec.id === activeId;
              const isTooltipOpen = hoveredId === sec.id;
              const tooltipId = `floating-nav-tip-${sec.id}`;

              return (
                <li key={sec.id} className="relative flex items-center">
                  {/* Tooltip di sebelah kiri tombol */}
                  <div
                    id={tooltipId}
                    role="tooltip"
                    aria-hidden={!isTooltipOpen}
                    className={`pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-xl bg-deep px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition-all duration-150 motion-reduce:transition-none ${
                      isTooltipOpen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-2 opacity-0"
                    }`}
                  >
                    <span className="text-on-deep-accent">{num}</span>
                    <span className="mx-1.5 text-white/40">•</span>
                    <span>{sec.label}</span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Bagian ${num}: ${sec.label}`}
                    aria-describedby={tooltipId}
                    aria-current={isActive ? "location" : undefined}
                    onMouseEnter={() => setHoveredId(sec.id)}
                    onMouseLeave={() =>
                      setHoveredId((prev) => (prev === sec.id ? null : prev))
                    }
                    onFocus={() => setHoveredId(sec.id)}
                    onBlur={() =>
                      setHoveredId((prev) => (prev === sec.id ? null : prev))
                    }
                    onClick={() => scrollToSection(sec.id)}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-xl font-heading text-xs font-extrabold tracking-tight transition-all duration-200 ${
                      isActive
                        ? "scale-105 bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:-translate-y-0.5 hover:bg-surface-muted hover:text-primary"
                    }`}
                  >
                    <span>{num}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-1 h-4 w-1 rounded-full bg-decorative-mint"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </aside>

      {/* 2. MOBILE & TABLET FLOATING SECTION PILL (< 1024px) */}
      <div
        ref={mobileWrapRef}
        className={`fixed bottom-4 left-4 z-30 transition-all duration-300 ease-[var(--ease-out-smooth)] motion-reduce:transition-none lg:hidden ${
          isVisible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        {mobileSheetOpen && (
          <div
            role="dialog"
            aria-label="Pilih bagian halaman"
            className="mb-2.5 w-64 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl sm:w-72"
          >
            <div className="flex items-center justify-between border-b border-border bg-surface-muted/50 px-4 py-2.5">
              <span className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Lompat ke Bagian
              </span>
              <button
                type="button"
                aria-label="Tutup daftar bagian"
                onClick={() => setMobileSheetOpen(false)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ol className="max-h-72 divide-y divide-border/60 overflow-y-auto p-1.5">
              {sections.map((sec, idx) => {
                const num = formatSectionNumber(idx);
                const isActive = sec.id === activeId;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => scrollToSection(sec.id)}
                      className={`flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "bg-accent/75 text-primary"
                          : "text-foreground hover:bg-surface-muted"
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md font-heading text-[11px] font-extrabold ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-surface-muted text-muted-foreground"
                        }`}
                      >
                        {num}
                      </span>
                      <span className="truncate">{sec.label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        <button
          type="button"
          aria-expanded={mobileSheetOpen}
          aria-label={`Bagian aktif ${formatSectionNumber(activeIndex)} ${activeSection.label}. Ketuk untuk berpindah bagian.`}
          onClick={() => setMobileSheetOpen((prev) => !prev)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-deep/95 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition-transform active:scale-[0.98]"
        >
          <Compass className="h-4 w-4 text-on-deep-accent" aria-hidden="true" />
          <span className="font-heading font-extrabold text-on-deep-accent">
            {formatSectionNumber(activeIndex)}
          </span>
          <span className="max-w-[9.5rem] truncate">{activeSection.label}</span>
          <ChevronUp
            className={`h-4 w-4 text-white/80 transition-transform duration-200 ${
              mobileSheetOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>
    </>
  );
}
