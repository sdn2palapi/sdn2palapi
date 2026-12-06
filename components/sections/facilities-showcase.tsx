"use client";

import {
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  HeartPulse,
  Images,
  Library,
  Trophy,
  X,
} from "lucide-react";
import Image from "next/image";
import {
  type ComponentType,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { useMotionCapabilities } from "@/components/motion/use-fine-pointer.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Card } from "@/components/ui/card.tsx";

export interface FacilityImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface FacilityRecord {
  id: string;
  name: string;
  category: string;
  icon: string;
  quantity: number | null;
  unitLabel: string;
  availabilityLabel: string;
  description: string;
  images: FacilityImage[];
}

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

const FACILITY_ICON_MAP: Record<string, IconComponent> = {
  "book-open": BookOpen,
  library: Library,
  "heart-pulse": HeartPulse,
  trophy: Trophy,
  droplets: Droplets,
  building: Building2,
};

function AnimatedCounter({ target }: { target: number }) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [display, setDisplay] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || hasAnimated.current) return;
    const node = elRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        hasAnimated.current = true;
        const start = performance.now();
        const duration = 650;

        function tick(now: number) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.max(1, Math.round(target * eased)));
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          } else {
            setDisplay(target);
          }
        }
        window.requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, target]);

  return <span ref={elRef}>{display}</span>;
}

export function FacilitiesShowcase({
  facilities,
}: {
  facilities: FacilityRecord[];
}) {
  const [lightbox, setLightbox] = useState<{
    facilityName: string;
    images: FacilityImage[];
    index: number;
  } | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepImage = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev || prev.images.length === 0) return prev;
      const nextIdx =
        (prev.index + delta + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIdx };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepImage(-1);
      else if (e.key === "ArrowRight") stepImage(1);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, closeLightbox, stepImage]);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {facilities.map((facility, idx) => {
          const Icon = FACILITY_ICON_MAP[facility.icon] ?? Building2;
          const hasQuantity =
            typeof facility.quantity === "number" && facility.quantity > 0;
          const hasImages = facility.images.length > 0;

          return (
            <Reveal key={facility.id} staggerIndex={idx % 3} className="h-full">
              <InteractiveGlow className="h-full">
                <Card
                  interactive
                  className="group flex h-full flex-col justify-between overflow-hidden"
                >
                  {/* Galeri hanya tampil bila foto asli tersedia */}
                  {hasImages && facility.images[0] && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          facilityName: facility.name,
                          images: facility.images,
                          index: 0,
                        })
                      }
                      aria-label={`Lihat galeri foto ${facility.name}`}
                      className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-muted text-left"
                    >
                      <Image
                        src={facility.images[0].src}
                        alt={facility.images[0].alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
                      />
                      {facility.images.length > 1 && (
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-deep/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                          <Images className="h-3.5 w-3.5" aria-hidden="true" />
                          {facility.images.length} Foto
                        </span>
                      )}
                    </button>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-105">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>

                        {hasQuantity ? (
                          <div className="text-right">
                            <p className="font-heading text-2xl leading-none font-extrabold text-primary">
                              <AnimatedCounter target={facility.quantity as number} />
                            </p>
                            <p className="mt-0.5 text-[11px] font-semibold text-muted-foreground uppercase">
                              {facility.unitLabel}
                            </p>
                          </div>
                        ) : (
                          <Badge variant="gold">
                            {facility.availabilityLabel}
                          </Badge>
                        )}
                      </div>

                      <p className="mt-4 text-xs font-bold tracking-wider text-primary uppercase">
                        {facility.category}
                      </p>
                      <h2 className="mt-1 font-heading text-xl font-extrabold text-foreground">
                        {facility.name}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>
          );
        })}
      </div>

      {/* Lightbox Foto Fasilitas */}
      {lightbox &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <div
              aria-hidden="true"
              onClick={closeLightbox}
              className="fixed inset-0 bg-deep/80 backdrop-blur-sm"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Galeri ${lightbox.facilityName}`}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <div>
                  <p className="font-heading text-base font-bold text-foreground">
                    {lightbox.facilityName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Foto {lightbox.index + 1} dari {lightbox.images.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Tutup galeri foto"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-muted text-foreground hover:bg-accent hover:text-primary"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-surface-muted">
                {lightbox.images[lightbox.index] && (
                  <Image
                    src={lightbox.images[lightbox.index].src}
                    alt={lightbox.images[lightbox.index].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain"
                  />
                )}
              </div>

              {lightbox.images.length > 1 && (
                <div className="flex items-center justify-between border-t border-border px-5 py-3">
                  <button
                    type="button"
                    onClick={() => stepImage(-1)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border px-3.5 text-xs font-semibold hover:bg-surface-muted"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => stepImage(1)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border px-3.5 text-xs font-semibold hover:bg-surface-muted"
                  >
                    Berikutnya
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
