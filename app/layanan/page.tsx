import { ArrowRight, ExternalLink, Laptop } from "lucide-react";
import type { Metadata } from "next";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { TiltCardDecor } from "@/components/motion/tilt-card-decor.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";
import { getActiveDigitalServices } from "@/data/services.ts";

export const metadata: Metadata = {
  title: "Layanan Digital",
  description: `Akses layanan informasi, sumber belajar, dan administrasi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/layanan" },
};

export default function LayananDigitalPage() {
  const services = getActiveDigitalServices();

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan Digital" },
        ]}
        badgeLabel="Ekosistem Pendidikan"
        title="Layanan Digital Sekolah"
        description="Pintasan menuju layanan informasi sekolah serta platform pembelajaran resmi yang aktif dan terverifikasi. Portal ini tidak memungut data login pribadi peserta didik."
      />

      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, idx) => (
            <Reveal key={service.id} staggerIndex={idx} className="h-full">
              <TiltCardDecor>
                <InteractiveGlow className="h-full">
                  <Card
                    interactive
                    className="flex h-full flex-col justify-between p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                          <Laptop className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="mint">{service.categoryLabel}</Badge>
                          {service.external && (
                            <Badge variant="neutral">Eksternal Resmi</Badge>
                          )}
                        </div>
                      </div>

                      <h2 className="mt-4 text-xl font-bold text-foreground">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-border/70 pt-4">
                      <ButtonLink
                        href={service.href}
                        variant={service.external ? "secondary" : "primary"}
                        external={service.external}
                      >
                        <span>
                          {service.external
                            ? "Buka Portal Resmi"
                            : "Akses Layanan"}
                        </span>
                        {service.external ? (
                          <ExternalLink
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </ButtonLink>
                    </div>
                  </Card>
                </InteractiveGlow>
              </TiltCardDecor>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
