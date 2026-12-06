"use client";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import type { GalleryPhotoItem } from "@/types/portal.ts";

interface GalleryLightboxProps {
  items: GalleryPhotoItem[];
}

export function GalleryLightbox({ items }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        const triggerToFocus = triggerRefs.current[activeIndex ?? 0];
        setActiveIndex(null);
        triggerToFocus?.focus();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % items.length,
        );
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length,
        );
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length]);

  function closeModal() {
    const idx = activeIndex;
    setActiveIndex(null);
    if (idx !== null) {
      triggerRefs.current[idx]?.focus();
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-[20px] border border-border bg-surface shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-hover)]"
          >
            <button
              ref={(el) => {
                triggerRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Perbesar dokumentasi: ${item.title}`}
              className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-surface-muted text-left"
            >
              {item.thumbnailUrl ? (
                <Image
                  src={item.thumbnailUrl}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-accent via-surface-muted to-surface-muted p-6 text-center transition-transform duration-300 group-hover:scale-[1.035]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-primary shadow-xs">
                    <Images className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-3 text-xs font-medium text-muted-foreground">
                    Klik untuk membuka pratinjau penuh
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
                <Badge variant="emerald">{item.categoryLabel}</Badge>
                {item.isMockFixture && (
                  <Badge variant="prototype">Fixture</Badge>
                )}
              </div>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-medium text-muted-foreground">
                {item.dateLabel}
              </p>
              <h2 className="mt-1.5 text-base font-bold text-foreground">
                {item.title}
              </h2>
              <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {activeItem &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div
              aria-hidden="true"
              onClick={closeModal}
              className="fixed inset-0 bg-foreground/65 backdrop-blur-xs"
            />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Dokumentasi foto: ${activeItem.title}`}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[24px] border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Badge variant="mint">{activeItem.categoryLabel}</Badge>
                <span className="text-xs text-muted-foreground">
                  Foto {activeIndex + 1} dari {items.length}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Tutup pratinjau foto"
                onClick={closeModal}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg text-foreground hover:bg-surface-muted"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeItem.thumbnailUrl ? (
              <div className="relative aspect-video w-full bg-surface-muted">
                <Image
                  src={activeItem.thumbnailUrl}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center bg-gradient-to-br from-panel-from via-panel-via to-deep p-8 text-center text-white">
                <Images
                  className="h-14 w-14 text-on-deep-accent"
                  aria-hidden="true"
                />
                <p className="mt-4 font-heading text-xl font-bold">
                  {activeItem.title}
                </p>
                <p className="mt-2 max-w-lg text-sm text-on-deep">
                  {activeItem.caption}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 bg-surface px-5 py-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + items.length) % items.length,
                    )
                  }
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label="Foto berikutnya"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              {activeItem.postHref && (
                <Link
                  href={activeItem.postHref}
                  onClick={closeModal}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Baca Artikel Terkait</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
