import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookUser,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Laptop,
  Mail,
  Megaphone,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ComponentType } from "react";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { ParallaxDecor } from "@/components/motion/parallax-decor.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { TiltCardDecor } from "@/components/motion/tilt-card-decor.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import digitalServicesData from "@/data/digital-services.json" with { type: "json" };
import { SCHOOL_PROFILE } from "@/data/school.ts";

interface ServiceRecord {
  id: string;
  code: string;
  title: string;
  category: string;
  icon: string;
  logoUrl?: string;
  href: string;
  external: boolean;
  availability: string;
  operationalStatus: string;
  description: string;
}

interface DigitalServicesSchema {
  hero: {
    badge: string;
    title: string;
    tagline: string;
    motto: string;
    paragraphs: string[];
  };
  schoolServices: ServiceRecord[];
  partnerServices: ServiceRecord[];
}

const data = digitalServicesData as DigitalServicesSchema;

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

const SERVICE_ICON_MAP: Record<string, IconComponent> = {
  "book-user": BookUser,
  sparkles: Sparkles,
  "file-check": FileCheck2,
  megaphone: Megaphone,
  laptop: Laptop,
  "book-open": BookOpen,
  mail: Mail,
};

export const metadata: Metadata = {
  title: "Layanan Digital",
  description: `Ekosistem layanan digital ${SCHOOL_PROFILE.name}: BATAMU, Portal Inspirasi Digital (PID), SIBUJUR, dan portal pendidikan resmi.`,
  alternates: { canonical: "/layanan" },
};

function ServiceCard({
  service,
  index,
  featured = false,
}: {
  service: ServiceRecord;
  index: number;
  featured?: boolean;
}) {
  const Icon = SERVICE_ICON_MAP[service.icon] ?? Laptop;

  return (
    <Reveal staggerIndex={index % 4} className="h-full">
      <TiltCardDecor>
        <InteractiveGlow className="h-full">
          <Card
            interactive
            className={`group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7 ${
              featured
                ? "border-primary/25 bg-gradient-to-br from-surface via-surface to-accent/35"
                : ""
            }`}
          >
            {/* Garis aksen atas yang memanjang halus saat hover */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-30 bg-gradient-to-r from-primary via-decorative-gold to-primary transition-transform duration-500 ease-[var(--ease-out-smooth)] group-hover:scale-x-100 motion-reduce:transition-none"
            />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  {service.logoUrl ? (
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-1.5 shadow-xs transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none">
                      <Image
                        src={service.logoUrl}
                        alt={`Logo ${service.code} — ${service.title}`}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xs transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                  )}
                  <span className="font-heading text-xs font-extrabold tracking-wider text-primary uppercase">
                    {service.code}
                  </span>
                </div>
                <Badge variant="mint">{service.category}</Badge>
              </div>

              <h3 className="mt-5 font-heading text-xl font-extrabold text-foreground transition-colors duration-200 group-hover:text-primary">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              {/* Ketersediaan & Status Operasional Terverifikasi dipisahkan secara eksplisit */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted px-2.5 py-1 font-semibold text-foreground">
                  {service.availability}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-accent px-2.5 py-1 font-semibold text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {service.operationalStatus}
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-border/75 pt-4">
              <ButtonLink
                href={service.href}
                variant={featured ? "primary" : "secondary"}
                external={service.external}
                className="group/btn"
              >
                <span>
                  {service.external ? `Buka ${service.code}` : "Akses Layanan"}
                </span>
                {service.external ? (
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </ButtonLink>
            </div>
          </Card>
        </InteractiveGlow>
      </TiltCardDecor>
    </Reveal>
  );
}

export default function LayananDigitalPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan Digital" },
        ]}
        badgeLabel={data.hero.badge}
        title="Layanan Digital Sekolah"
        description={`${data.hero.title} — ${data.hero.tagline}`}
      />

      <Container className="py-10 sm:py-14">
        <div className="space-y-12">
          {/* Editorial Hero Card 12-Kolom dengan Ekosistem Aplikasi Interaktif di Sisi Kanan */}
          <MotionSpotlight className="rounded-[28px]">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-panel-from via-panel-via to-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-9 lg:p-11">
              <ParallaxDecor
                factor={-0.7}
                className="pointer-events-none absolute -top-20 -right-16 h-64 w-64"
              >
                <div
                  aria-hidden="true"
                  className="h-full w-full rounded-full bg-on-deep-accent/20 blur-3xl"
                />
              </ParallaxDecor>
              <ParallaxDecor
                factor={0.5}
                className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56"
              >
                <div
                  aria-hidden="true"
                  className="h-full w-full rounded-full bg-white/10 blur-3xl"
                />
              </ParallaxDecor>

              <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Kolom Kiri: Narasi Transformasi Digital */}
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-on-deep-accent uppercase">
                    <Laptop className="h-4 w-4" aria-hidden="true" />
                    <span>{SCHOOL_PROFILE.name}</span>
                  </div>
                  <h2 className="mt-3 font-heading text-2xl leading-snug font-extrabold text-white sm:text-3xl lg:text-[2rem]">
                    {data.hero.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-on-deep-accent italic">
                    {data.hero.tagline}
                  </p>
                  <div className="mt-5 space-y-3 text-sm leading-relaxed text-on-deep sm:text-base">
                    {data.hero.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-on-deep-accent px-4 py-1.5 text-xs font-extrabold tracking-wide text-deep shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-deep" />
                    {data.hero.motto}
                  </p>
                </div>

                {/* Kolom Kanan: Pintasan Visual Aplikasi Sekolah (Mengisi Penuh Ruang Kanan) */}
                <div className="lg:col-span-5">
                  <ParallaxDecor factor={0.85}>
                    <div className="rounded-3xl border border-white/15 bg-white/8 p-4 backdrop-blur-md sm:p-5">
                      <div className="mb-3.5 flex items-center justify-between text-xs">
                        <span className="font-heading font-bold tracking-wider text-on-deep-accent uppercase">
                          Ekosistem Terhubung
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-on-deep-accent opacity-75 motion-reduce:hidden" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-on-deep-accent" />
                          </span>
                          3 Layanan Aktif
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {data.schoolServices.map((srv) => (
                          <a
                            key={srv.id}
                            href={srv.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/item flex items-center justify-between gap-3.5 rounded-2xl border border-white/12 bg-white/10 p-3.5 transition-all duration-300 ease-[var(--ease-out-smooth)] hover:-translate-y-0.5 hover:border-on-deep-accent/60 hover:bg-white/18 hover:shadow-lg motion-reduce:transition-none"
                          >
                            <div className="flex min-w-0 items-center gap-3.5">
                              {srv.logoUrl && (
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs transition-transform duration-300 group-hover/item:-rotate-3 group-hover/item:scale-105 motion-reduce:transition-none">
                                  <Image
                                    src={srv.logoUrl}
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="h-full w-full object-contain"
                                  />
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className="font-heading text-sm font-extrabold text-white">
                                  {srv.code}
                                </p>
                                <p className="truncate text-xs text-on-deep-muted">
                                  {srv.title}
                                </p>
                              </div>
                            </div>

                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/12 text-on-deep-accent transition-all duration-200 group-hover/item:bg-on-deep-accent group-hover/item:text-deep">
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </ParallaxDecor>
                </div>
              </div>
            </div>
          </MotionSpotlight>

          {/* Layanan Digital Internal Sekolah: BATAMU, PID, SIBUJUR */}
          <section
            aria-labelledby="school-services-heading"
            className="space-y-5"
          >
            <Reveal>
              <div>
                <Badge variant="gold">Aplikasi Resmi Sekolah</Badge>
                <h2
                  id="school-services-heading"
                  className="mt-2.5 text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Portal Layanan Digital {SCHOOL_PROFILE.name}
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.schoolServices.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={idx}
                  featured
                />
              ))}
            </div>
          </section>

          {/* Portal Nasional & Kanal Layanan Sekolah */}
          <section
            aria-labelledby="partner-services-heading"
            className="space-y-5"
          >
            <Reveal>
              <div>
                <Badge variant="mint">Akses Pendidikan &amp; Informasi</Badge>
                <h2
                  id="partner-services-heading"
                  className="mt-2.5 text-2xl font-bold text-foreground"
                >
                  Portal Pendukung &amp; Sumber Belajar Resmi
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {data.partnerServices.map((service, idx) => (
                <ServiceCard key={service.id} service={service} index={idx} />
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
