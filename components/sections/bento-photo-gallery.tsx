"use client";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Reveal } from "@/components/motion/reveal.tsx";
import { useMotionCapabilities } from "@/components/motion/use-fine-pointer.ts";
import type { BentoGalleryAlbumItem } from "@/data/gallery-albums.ts";

interface BentoPhotoGalleryProps {
  albums: BentoGalleryAlbumItem[];
}

function getBentoSpanClass(idx: number): string {
  if (idx === 0) {
    return "sm:col-span-2 lg:col-span-2 lg:row-span-2";
  }
  if (idx === 1 || idx === 4 || idx === 5) {
    return "sm:col-span-2 lg:col-span-2 lg:row-span-1";
  }
  return "sm:col-span-1 lg:col-span-1 lg:row-span-1";
}

function BentoCardImage({
  src,
  alt,
  sizes,
}: {
  src: string | null;
  alt: string;
  sizes: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#6F1423] via-[#8B1A2B] to-[#3A0F17] p-6 text-center transition-transform duration-500 ease-[var(--ease-out-smooth)] group-hover:scale-[1.05]">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FBF0C9]/30 bg-white/10 text-[#FBF0C9]"
        >
          <Images className="h-6 w-6" />
        </div>
      </div>
    );
  }

  return (
    <>
      {!loaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#3A0F17]/40 via-[#8B1A2B]/25 to-[#FBF0C9]/20"
        />
      ) : null}
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`object-cover transition-all duration-500 ease-[var(--ease-out-smooth)] group-hover:scale-[1.06] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

export function BentoPhotoGallery({ albums }: BentoPhotoGalleryProps) {
  const { canTrackPointer: finePointer } = useMotionCapabilities();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [spotlight, setSpotlight] = useState<{
    idx: number;
    x: number;
    y: number;
  } | null>(null);

  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const swipeStartX = useRef<number | null>(null);

  const activeAlbum = activeIndex !== null ? albums[activeIndex] : null;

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
        setZoomLevel(1);
        triggerToFocus?.focus();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setZoomLevel(1);
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % albums.length,
        );
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setZoomLevel(1);
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + albums.length) % albums.length,
        );
        return;
      }

      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoomLevel((prev) => Math.min(2.5, Number((prev + 0.5).toFixed(2))));
        return;
      }

      if (event.key === "-") {
        event.preventDefault();
        setZoomLevel((prev) => Math.max(1, Number((prev - 0.5).toFixed(2))));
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

    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [activeIndex, albums.length]);

  function closeModal() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    const idx = activeIndex;
    setActiveIndex(null);
    setZoomLevel(1);
    if (idx !== null) {
      triggerRefs.current[idx]?.focus();
    }
  }

  function toggleFullscreen() {
    if (!dialogRef.current) return;
    if (!document.fullscreenElement) {
      dialogRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function goToNext() {
    setZoomLevel(1);
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % albums.length));
  }

  function goToPrev() {
    setZoomLevel(1);
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + albums.length) % albums.length,
    );
  }

  return (
    <>
      <div className="mt-7 grid auto-rows-[210px] grid-cols-1 gap-4 sm:auto-rows-[220px] sm:grid-cols-2 lg:auto-rows-[215px] lg:grid-cols-4">
        {albums.map((album, idx) => {
          const spanClass = getBentoSpanClass(idx);
          const isLarge = idx === 0;
          const sizes = isLarge
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw";

          return (
            <Reveal key={album.id} staggerIndex={idx} className={spanClass}>
              <article
                onMouseMove={(e) => {
                  if (!finePointer) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  setSpotlight({
                    idx,
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                  });
                }}
                onMouseLeave={() => {
                  setSpotlight((prev) => (prev?.idx === idx ? null : prev));
                }}
                className="group relative h-full w-full overflow-hidden rounded-[20px] border border-[#8B1A2B]/20 bg-[#2B1216] shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FBF0C9]/50 hover:shadow-[var(--shadow-hover)]"
              >
                {/* Foto Sampul / Fallback */}
                <BentoCardImage
                  src={album.coverUrl}
                  alt={album.matchedPostTitle ?? album.title}
                  sizes={sizes}
                />

                {/* Subtle Gradient Overlay agar judul & badge kontras >= 4.5:1 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D070C]/95 via-[#4A0D18]/45 to-transparent transition-opacity duration-300 group-hover:from-[#1D070C]/98"
                />

                {/* Mouse-Follow Spotlight */}
                {finePointer && spotlight?.idx === idx ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                    style={{
                      background: `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, rgba(251, 240, 201, 0.22), transparent 65%)`,
                    }}
                  />
                ) : null}

                {/* Klik Area Utama Membuka Lightbox */}
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Buka pratinjau album ${album.title}`}
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF0C9] focus-visible:ring-inset"
                />

                {/* Top Meta Badges */}
                <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 z-20 flex items-center justify-between gap-2">
                  {album.photoCount !== null ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBF0C9]/30 bg-[#2B0A10]/80 px-2.5 py-1 text-[11px] font-semibold text-[#FBF0C9] backdrop-blur-xs">
                      <Images className="h-3 w-3" aria-hidden="true" />
                      {album.photoCount} Dokumentasi
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-[#FBF0C9]/25 bg-[#2B0A10]/75 px-2.5 py-1 text-[11px] font-semibold text-[#FBF0C9] backdrop-blur-xs">
                      Album Sekolah
                    </span>
                  )}

                  <Link
                    href={album.href}
                    aria-label={`Buka halaman album ${album.title}`}
                    className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FBF0C9]/35 bg-[#8B1A2B]/85 text-[#FBF0C9] backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 hover:bg-[#FBF0C9] hover:text-[#6F1423]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Bottom Content Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5">
                  <h3
                    className={`font-heading font-bold leading-snug text-white transition-transform duration-300 group-hover:-translate-y-0.5 ${
                      isLarge ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                    }`}
                  >
                    {album.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FBF0C9]/90 opacity-90 transition-all duration-300 group-hover:opacity-100">
                    {album.subtitle}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Lightbox Modal (Fullscreen, Swipe, Zoom, Keyboard Navigation) */}
      {activeAlbum &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
            <div
              aria-hidden="true"
              onClick={closeModal}
              className="fixed inset-0 bg-[#16070A]/85 backdrop-blur-sm"
            />

            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Galeri foto: ${activeAlbum.title}`}
              className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-[22px] border border-[#FBF0C9]/20 bg-[#1E0B10] text-white shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#8B1A2B] px-2.5 py-0.5 text-xs font-bold text-[#FBF0C9]">
                    {activeIndex + 1} / {albums.length}
                  </span>
                  <h4 className="font-heading text-sm font-bold sm:text-base">
                    {activeAlbum.title}
                  </h4>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Perkecil gambar"
                    disabled={zoomLevel <= 1}
                    onClick={() =>
                      setZoomLevel((z) =>
                        Math.max(1, Number((z - 0.5).toFixed(2))),
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/85 hover:bg-white/10 disabled:opacity-40"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-10 text-center text-xs font-mono text-[#FBF0C9]">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Perbesar gambar"
                    disabled={zoomLevel >= 2.5}
                    onClick={() =>
                      setZoomLevel((z) =>
                        Math.min(2.5, Number((z + 0.5).toFixed(2))),
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/85 hover:bg-white/10 disabled:opacity-40"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={
                      isFullscreen ? "Keluar layar penuh" : "Layar penuh"
                    }
                    onClick={toggleFullscreen}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/85 hover:bg-white/10"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Tutup pratinjau galeri"
                    onClick={closeModal}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white hover:bg-[#8B1A2B]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Lightbox Media Stage with Swipe */}
              <div
                onPointerDown={(e) => {
                  swipeStartX.current = e.clientX;
                }}
                onPointerUp={(e) => {
                  if (swipeStartX.current === null) return;
                  const delta = e.clientX - swipeStartX.current;
                  swipeStartX.current = null;
                  if (Math.abs(delta) >= 48) {
                    if (delta < 0) goToNext();
                    else goToPrev();
                  }
                }}
                className="relative flex aspect-video w-full touch-pan-y items-center justify-center overflow-hidden bg-[#120508]"
              >
                {activeAlbum.coverUrl ? (
                  <div
                    className="relative h-full w-full transition-transform duration-200 ease-out"
                    style={{ transform: `scale(${zoomLevel})` }}
                  >
                    <Image
                      src={activeAlbum.coverUrl}
                      alt={activeAlbum.matchedPostTitle ?? activeAlbum.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <Images className="h-12 w-12 text-[#FBF0C9]" />
                    <p className="mt-3 font-heading text-lg font-bold">
                      {activeAlbum.title}
                    </p>
                    <p className="mt-1 text-sm text-white/80">
                      {activeAlbum.subtitle}
                    </p>
                  </div>
                )}
              </div>

              {/* Lightbox Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#1E0B10] px-4 py-3.5 sm:px-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goToPrev}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15"
                  >
                    Berikutnya
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  {activeAlbum.matchedPostHref ? (
                    <Link
                      href={activeAlbum.matchedPostHref}
                      onClick={closeModal}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FBF0C9] hover:underline"
                    >
                      Baca Artikel Terkait
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                  <Link
                    href={activeAlbum.href}
                    onClick={closeModal}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBF0C9] px-3.5 py-2 text-xs font-bold text-[#6F1423] hover:opacity-95"
                  >
                    Buka Halaman Album
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
