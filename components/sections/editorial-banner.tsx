import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { ParallaxDecor } from "@/components/motion/parallax-decor.tsx";

export interface EditorialHighlight {
  label: string;
  value: string;
}

interface EditorialBannerProps {
  eyebrow: string;
  title: string;
  tagline: string;
  description?: string;
  highlights?: EditorialHighlight[];
  icon?: ReactNode;
}

/**
 * EditorialBanner: kartu pengantar editorial 12-kolom dengan latar gradasi Maroon-Deep,
 * efek MotionSpotlight + ParallaxDecor, serta kartu ringkasan kaca di sisi kanan.
 * Menggunakan <h2> agar hierarki tepat satu <h1> per halaman tetap terjaga.
 */
export function EditorialBanner({
  eyebrow,
  title,
  tagline,
  description,
  highlights,
  icon,
}: EditorialBannerProps) {
  const hasHighlights = Boolean(highlights && highlights.length > 0);

  return (
    <MotionSpotlight className="rounded-[24px]">
      <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-panel-from via-panel-via to-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-8 lg:p-10">
        <ParallaxDecor
          factor={-0.65}
          className="pointer-events-none absolute -top-20 -right-16 h-60 w-60"
        >
          <div
            aria-hidden="true"
            className="h-full w-full rounded-full bg-on-deep-accent/20 blur-3xl"
          />
        </ParallaxDecor>
        <ParallaxDecor
          factor={0.45}
          className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48"
        >
          <div
            aria-hidden="true"
            className="h-full w-full rounded-full bg-white/10 blur-3xl"
          />
        </ParallaxDecor>

        <div
          className={`relative z-10 grid grid-cols-1 items-center gap-6 ${
            hasHighlights ? "lg:grid-cols-12 lg:gap-10" : ""
          }`}
        >
          <div className={hasHighlights ? "lg:col-span-7" : ""}>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-on-deep-accent uppercase">
              {icon ?? <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{eyebrow}</span>
            </div>

            <h2 className="mt-2.5 font-heading text-2xl leading-tight font-extrabold text-white sm:text-3xl">
              {title}
            </h2>

            <p className="mt-2 text-sm font-semibold text-on-deep-accent italic sm:text-base">
              {tagline}
            </p>

            {description && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-deep sm:text-base">
                {description}
              </p>
            )}
          </div>

          {hasHighlights && highlights && (
            <div className="lg:col-span-5">
              <ParallaxDecor factor={0.7}>
                <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-2">
                  {highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/8 px-3.5 py-2.5 transition-colors duration-200 hover:bg-white/15"
                    >
                      <dt className="text-[11px] font-semibold tracking-wider text-on-deep-muted uppercase">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 font-heading text-lg font-extrabold text-white">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </ParallaxDecor>
            </div>
          )}
        </div>
      </div>
    </MotionSpotlight>
  );
}
