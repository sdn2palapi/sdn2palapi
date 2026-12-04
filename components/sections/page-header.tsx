import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge.tsx";
import { Breadcrumb } from "@/components/ui/breadcrumb.tsx";
import { Container } from "@/components/ui/container.tsx";
import { parsePublicEnv } from "@/lib/env.ts";
import { buildBreadcrumbJsonLd, serializeSafeJsonLd } from "@/lib/seo.ts";
import type { BreadcrumbItem } from "@/types/portal.ts";

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  badgeLabel?: string;
  title: string;
  description: string;
  isMockFixture?: boolean;
  actions?: ReactNode;
}

export function PageHeader({
  breadcrumbs,
  badgeLabel,
  title,
  description,
  isMockFixture = false,
  actions,
}: PageHeaderProps) {
  const { NEXT_PUBLIC_SITE_URL } = parsePublicEnv();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    NEXT_PUBLIC_SITE_URL,
    breadcrumbs,
  );

  return (
    <section className="border-b border-border bg-gradient-to-b from-surface to-background pt-6 pb-8 sm:pt-8 sm:pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeSafeJsonLd(breadcrumbJsonLd),
        }}
      />
      <Container>
        <Breadcrumb items={breadcrumbs} />

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {badgeLabel && <Badge variant="mint">{badgeLabel}</Badge>}
              {isMockFixture && (
                <Badge variant="prototype">Fixture Contoh</Badge>
              )}
            </div>

            <h1 className="mt-3 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.15] font-extrabold tracking-tight text-foreground">
              {title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </div>

          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </Container>
    </section>
  );
}
