import { Quote } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import {
  PRINCIPAL_WELCOME,
  SCHOOL_LEADERSHIP_STATS,
  SCHOOL_PROFILE,
} from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Sambutan Kepala Sekolah",
  description: `Sambutan Kepala ${SCHOOL_PROFILE.name}: ${PRINCIPAL_WELCOME.headline}`,
  alternates: { canonical: "/profil/sambutan" },
};

export default function SambutanPage() {
  const { principal } = SCHOOL_LEADERSHIP_STATS;
  const { full } = PRINCIPAL_WELCOME;

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Sambutan Kepala Sekolah" },
        ]}
        badgeLabel="Pimpinan Sekolah"
        title="Sambutan Kepala Sekolah"
        description={`${PRINCIPAL_WELCOME.headline} — ${PRINCIPAL_WELCOME.taglineEn}`}
      />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Foto & identitas */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <figure className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-accent to-surface shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/kepala-sekolah.png"
                    alt={`Potret resmi ${principal.name}, ${principal.position} ${SCHOOL_PROFILE.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 320px, 340px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-border bg-surface px-4 py-3 text-center">
                  <p className="font-heading text-sm leading-snug font-extrabold text-foreground">
                    {principal.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-primary">
                    {principal.position}
                  </p>
                </figcaption>
              </figure>
            </div>
          </aside>

          {/* Naskah lengkap */}
          <Reveal className="lg:col-span-8">
            <Card className="p-6 sm:p-8 lg:p-10">
              <div className="flex items-start gap-3">
                <Quote
                  className="mt-1 h-7 w-7 shrink-0 text-decorative-gold"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-heading text-xl leading-snug font-extrabold text-primary sm:text-2xl">
                    {PRINCIPAL_WELCOME.headline}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-muted-foreground italic">
                    {PRINCIPAL_WELCOME.taglineEn}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-5 text-base leading-[1.85] text-foreground">
                {full.salutations.map((line) => (
                  <p key={line} className="font-semibold">
                    {line}
                  </p>
                ))}
                {full.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="font-semibold italic">{full.closing}</p>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="font-heading text-lg font-extrabold text-foreground">
                  {principal.name}
                </p>
                <p className="text-sm font-semibold text-primary">
                  Kepala {SCHOOL_PROFILE.name}
                </p>
              </div>
            </Card>

            <div className="mt-6">
              <ButtonLink href="/profil" variant="secondary">
                ← Kembali ke Ringkasan Profil
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
