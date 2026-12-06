import { Building2 } from "lucide-react";
import type { Metadata } from "next";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import {
  FacilitiesShowcase,
  type FacilityRecord,
} from "@/components/sections/facilities-showcase.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Container } from "@/components/ui/container.tsx";
import facilitiesData from "@/data/facilities.json" with { type: "json" };
import { SCHOOL_PROFILE } from "@/data/school.ts";

interface FacilitiesSchema {
  hero: {
    badge: string;
    title: string;
    tagline: string;
    paragraphs: string[];
  };
  facilities: FacilityRecord[];
}

const data = facilitiesData as FacilitiesSchema;

export const metadata: Metadata = {
  title: "Sarana dan Prasarana",
  description: `Fasilitas belajar dan sarana penunjang pendidikan di ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/sarana-prasarana" },
};

export default function SaranaPrasaranaPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Sarana dan Prasarana" },
        ]}
        badgeLabel={data.hero.badge}
        title="Sarana dan Prasarana"
        description={`${data.hero.title} — ${data.hero.tagline}`}
      />

      <Container className="py-10 sm:py-14">
        <div className="space-y-10">
          {/* Editorial Hero Card */}
          <Reveal>
            <MotionSpotlight className="rounded-[24px]">
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-panel-from via-panel-via to-deep p-7 text-white shadow-[var(--shadow-soft)] sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-on-deep-accent/15 blur-2xl"
                />
                <div className="relative max-w-3xl">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-on-deep-accent uppercase">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>{SCHOOL_PROFILE.name}</span>
                  </div>
                  <h2 className="mt-3 font-heading text-2xl leading-snug font-extrabold text-white sm:text-3xl">
                    {data.hero.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-on-deep-accent italic">
                    {data.hero.tagline}
                  </p>
                  <div className="mt-5 space-y-3 text-sm leading-relaxed text-on-deep sm:text-base">
                    {data.hero.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </MotionSpotlight>
          </Reveal>

          <FacilitiesShowcase facilities={data.facilities} />

          <div>
            <ButtonLink href="/profil" variant="secondary">
              ← Kembali ke Ringkasan Profil
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
