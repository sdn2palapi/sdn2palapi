import { CheckCircle2, Clock, Compass, Target } from "lucide-react";
import type { Metadata } from "next";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";
import visionMissionData from "@/data/vision-mission.json" with { type: "json" };

interface VisionMissionSchema {
  approved: boolean;
  hero: {
    badge: string;
    title: string;
    tagline: string;
    taglineEn: string;
    description: string;
  };
  pendingNotice: {
    title: string;
    description: string;
  };
  vision: string | null;
  missions: string[];
  objectives: string[];
}

const data = visionMissionData as VisionMissionSchema;

export const metadata: Metadata = {
  title: "Visi dan Misi",
  description: `Visi, misi, dan arah pendidikan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/visi-misi" },
};

export default function VisiMisiPage() {
  const hasOfficialVision =
    data.approved && typeof data.vision === "string" && data.vision.trim().length > 0;
  const hasOfficialMissions = data.approved && data.missions.length > 0;
  const hasOfficialObjectives = data.approved && data.objectives.length > 0;
  const showOfficialContent = hasOfficialVision || hasOfficialMissions;

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Visi dan Misi" },
        ]}
        badgeLabel={data.hero.badge}
        title={data.hero.title}
        description={data.hero.description}
      />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Editorial Hero Card */}
          <Reveal>
            <MotionSpotlight className="rounded-[24px]">
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-panel-from via-panel-via to-deep p-7 text-white shadow-[var(--shadow-soft)] sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-on-deep-accent/15 blur-2xl"
                />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-on-deep-accent uppercase">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{SCHOOL_PROFILE.name}</span>
                  </div>
                  <p className="mt-4 font-heading text-2xl leading-snug font-extrabold text-white sm:text-3xl">
                    {data.hero.tagline}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-on-deep-accent italic">
                    {data.hero.taglineEn}
                  </p>
                </div>
              </div>
            </MotionSpotlight>
          </Reveal>

          {!showOfficialContent ? (
            <Reveal staggerIndex={1}>
              <Card className="border-dashed border-primary/30 bg-surface p-7 text-center sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary">
                  <Clock className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-foreground">
                  {data.pendingNotice.title}
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {data.pendingNotice.description}
                </p>
                <div className="mt-6 flex justify-center">
                  <ButtonLink href="/profil" variant="secondary">
                    ← Kembali ke Ringkasan Profil
                  </ButtonLink>
                </div>
              </Card>
            </Reveal>
          ) : (
            <>
              {hasOfficialVision && (
                <Reveal staggerIndex={1}>
                  <InteractiveGlow>
                    <Card
                      interactive
                      className="bg-gradient-to-br from-surface via-surface to-accent/45 p-6 sm:p-8"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                          <Compass className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <Badge variant="mint">Visi Sekolah</Badge>
                          <h2 className="mt-1 text-2xl font-bold text-foreground">
                            Arah Cita-Cita Pendidikan
                          </h2>
                        </div>
                      </div>

                      <blockquote className="mt-5 rounded-2xl border border-primary/20 bg-surface p-6 font-heading text-lg leading-relaxed font-bold text-foreground sm:text-xl">
                        &ldquo;{data.vision}&rdquo;
                      </blockquote>
                    </Card>
                  </InteractiveGlow>
                </Reveal>
              )}

              {hasOfficialMissions && (
                <section aria-labelledby="mission-heading" className="space-y-4">
                  <Reveal>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-5 w-5 text-primary"
                        aria-hidden="true"
                      />
                      <h2
                        id="mission-heading"
                        className="text-2xl font-bold text-foreground"
                      >
                        Misi Sekolah
                      </h2>
                    </div>
                  </Reveal>

                  <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {data.missions.map((point, index) => (
                      <li key={point} className="h-full">
                        <Reveal staggerIndex={index % 4} className="h-full">
                          <InteractiveGlow className="h-full">
                            <Card
                              interactive
                              className="flex h-full items-start gap-4 p-5 sm:p-6"
                            >
                              <span className="font-heading text-3xl leading-none font-extrabold text-primary/25 select-none">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <p className="text-sm leading-relaxed font-medium text-foreground sm:text-base">
                                {point}
                              </p>
                            </Card>
                          </InteractiveGlow>
                        </Reveal>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {hasOfficialObjectives && (
                <section aria-labelledby="objectives-heading" className="space-y-4">
                  <Reveal>
                    <div className="flex items-center gap-2.5">
                      <Target className="h-5 w-5 text-primary" aria-hidden="true" />
                      <h2
                        id="objectives-heading"
                        className="text-2xl font-bold text-foreground"
                      >
                        Tujuan Sekolah
                      </h2>
                    </div>
                  </Reveal>

                  <Card className="p-6 sm:p-8">
                    <ul className="space-y-3">
                      {data.objectives.map((objective) => (
                        <li
                          key={objective}
                          className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </section>
              )}

              <div>
                <ButtonLink href="/profil" variant="secondary">
                  ← Kembali ke Ringkasan Profil
                </ButtonLink>
              </div>
            </>
          )}
        </div>
      </Container>
    </div>
  );
}
