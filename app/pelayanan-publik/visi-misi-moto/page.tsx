import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Compass, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/motion/reveal";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { getServiceCulture } from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Visi, Misi, Moto & Budaya PALAPI | SD Negeri 2 Palapi",
  description:
    "Visi pelayanan, enam misi, moto Melayani dengan Hati Mengabdi dengan Integritas, dan enam nilai budaya kerja PALAPI SD Negeri 2 Palapi.",
};

export default function VisiMisiMotoPage() {
  const culture = getServiceCulture();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Visi, Misi, Moto & Budaya PALAPI" },
        ]}
        badgeLabel={`Dokumen ${culture.id}`}
        title="Visi, Misi, Moto & Budaya Pelayanan PALAPI"
        description="Landasan nilai dan perilaku petugas dalam menyelenggarakan pelayanan publik yang ramah, transparan, dan berintegritas."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner />

          {/* Visi & Moto */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-3 py-1 text-xs font-bold text-[color:var(--primary)]">
                <Compass className="h-3.5 w-3.5" />
                Visi Pelayanan
              </div>
              <p className="mt-4 font-heading text-xl font-bold leading-relaxed text-[color:var(--foreground)]">
                {culture.vision}
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#6F1423] to-[#8B1A2B] p-6 text-white shadow-md sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#FBF0C9]">
                <Sparkles className="h-3.5 w-3.5" />
                Moto Pelayanan
              </div>
              <p className="mt-4 font-heading text-2xl font-extrabold leading-snug">
                “{culture.motto}”
              </p>
              <p className="mt-2 text-sm text-white/85">
                Menjadi pedoman sikap bagi seluruh pendidik, tenaga
                kependidikan, dan petugas layanan SD Negeri 2 Palapi.
              </p>
            </div>
          </div>

          {/* 6 Misi */}
          <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Enam Misi Pelayanan Publik
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {culture.missions.map((mission) => (
                <li
                  key={mission.id}
                  className="flex items-start gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--primary)]" />
                  <div className="text-sm leading-relaxed text-[color:var(--foreground)]">
                    <span className="mr-1.5 font-bold text-[color:var(--primary)]">
                      {mission.id}.
                    </span>
                    {mission.text}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 6 Nilai Budaya PALAPI */}
          <section className="space-y-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)] sm:text-2xl">
                Budaya Pelayanan PALAPI
              </h2>
              <p className="text-sm text-[color:var(--muted-foreground)]">
                Enam nilai utama yang diterapkan di seluruh standar layanan
                SP-01 hingga SP-18.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {culture.palapiValues.map((val, idx) => (
                <Reveal key={val.id} staggerIndex={idx}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--primary)] font-heading text-lg font-extrabold text-white">
                          {val.letter}
                        </span>
                        <h3 className="font-heading text-lg font-bold text-[color:var(--foreground)]">
                          {val.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[color:var(--foreground)]/90">
                        {val.description}
                      </p>
                    </div>
                    <p className="mt-4 rounded-xl bg-[color:var(--surface-muted)] p-3 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                      <strong className="text-[color:var(--foreground)]">
                        Praktik Operasional:
                      </strong>{" "}
                      {val.operationalControl}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <div>
            <Link
              href="/pelayanan-publik"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Pusat Pelayanan Publik
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
