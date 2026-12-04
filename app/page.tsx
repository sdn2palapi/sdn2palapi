import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  Compass,
  FileText,
  Images,
  MapPin,
  Sparkles,
} from "lucide-react";
import { unstable_cache } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  type FloatingNavSection,
  FloatingSectionNav,
} from "@/components/layout/floating-section-nav.tsx";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { MagneticIcon } from "@/components/motion/magnetic-icon.tsx";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { ParallaxDecor } from "@/components/motion/parallax-decor.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { TiltCardDecor } from "@/components/motion/tilt-card-decor.tsx";
import {
  EditorialNewsGrid,
  EditorialNewsGridSkeleton,
} from "@/components/sections/editorial-news-grid.tsx";
import { HeroSearch } from "@/components/sections/hero-search.tsx";
import { SchoolDataShowcase } from "@/components/sections/school-data-showcase.tsx";
import { TrendingArticles } from "@/components/sections/trending-articles.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState, ErrorState } from "@/components/ui/feedback-state.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import {
  PRINCIPAL_WELCOME,
  SCHOOL_LEADERSHIP_STATS,
  SCHOOL_PROFILE,
} from "@/data/school.ts";
import { selectTrendingPosts } from "@/data/trending.ts";
import {
  queryPostsByCategory,
  queryPublicPosts,
} from "@/lib/blogger/queries.ts";
import { parsePublicEnv } from "@/lib/env.ts";
import type { HeroSearchItem } from "@/lib/landing-helpers.ts";
import { getTopViewedPosts } from "@/lib/post-views.ts";
import { buildSchoolJsonLd, serializeSafeJsonLd } from "@/lib/seo.ts";

const getCachedTopViews = unstable_cache(
  () => getTopViewedPosts(12),
  ["top-post-views"],
  { revalidate: 300 },
);

export default async function HomePage() {
  const { NEXT_PUBLIC_SITE_URL } = parsePublicEnv();
  const schoolJsonLd = buildSchoolJsonLd(NEXT_PUBLIC_SITE_URL);
  const [announcementRes, latestRes, prestasiRes, agendaRes, topViews] =
    await Promise.all([
      queryPostsByCategory("pengumuman", { pageSize: 1 }),
      queryPublicPosts({ pageSize: 12 }),
      queryPostsByCategory("prestasi", { pageSize: 2 }),
      queryPostsByCategory("agenda", { pageSize: 2 }),
      getCachedTopViews(),
    ]);

  const viewCounts = new Map(topViews.map((entry) => [entry.id, entry.views]));

  const priorityAnnouncement =
    announcementRes.status === "ok"
      ? announcementRes.page.items[0]
      : undefined;
  const isFixtureMode =
    latestRes.status === "ok" &&
    latestRes.dataSource === "development-fixture";

  const latestPosts = latestRes.status === "ok" ? latestRes.page.items : [];
  const trendingPosts = selectTrendingPosts(latestPosts, 6, viewCounts);

  const heroSearchItems: HeroSearchItem[] = latestPosts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    labels: post.labels,
    categoryLabel: post.primaryCategory.label,
    publishedDateLabel: formatDateWita(post.publishedAt),
  }));

  const popularLabels = Array.from(
    new Set([
      "Pengumuman",
      "Informasi",
      "Artikel",
      "Agenda",
      "Prestasi",
      ...latestPosts.flatMap((p) => p.labels),
    ]),
  ).slice(0, 6);

  // Daftar seksi dinamis untuk Scroll-Triggered Floating Sidebar Navigation (01, 02, dst.)
  const floatingSections: FloatingNavSection[] = [
    ...(priorityAnnouncement
      ? [{ id: "seksi-pengumuman", label: "Pengumuman Penting" }]
      : []),
    { id: "seksi-sorotan", label: "Sorotan & Berita" },
    ...(trendingPosts.length > 0
      ? [{ id: "seksi-terpopuler", label: "Bacaan Terpopuler" }]
      : []),
    { id: "seksi-akses-cepat", label: "Akses Cepat" },
    {
      id: "seksi-sambutan",
      label: "Sambutan Sekolah",
    },
    { id: "seksi-identitas", label: "Data Dasar Sekolah" },
    { id: "seksi-agenda-prestasi", label: "Prestasi & Agenda" },
    { id: "seksi-galeri", label: "Galeri Kegiatan" },
  ];

  return (
    <div className="pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSafeJsonLd(schoolJsonLd) }}
      />

      {/* Scroll-Triggered Floating Sidebar Navigation (01, 02, 03...) */}
      <FloatingSectionNav
        heroSectionId="hero-section"
        sections={floatingSections}
      />

      {/* Tampil hanya saat BLOGGER_API_KEY belum diisi di .env.local */}
      {isFixtureMode && (
        <div className="border-b border-decorative-gold/40 bg-gold-surface">
          <Container className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs text-warning-text">
            <p className="font-medium">
              <strong>Mode Fixture Pengembangan Lokal (M5):</strong> Data layer
              server Blogger API v3 telah siap. Isi{" "}
              <code>BLOGGER_API_KEY</code> pada <code>.env.local</code> untuk
              beralih otomatis ke konten live Blogger.
            </p>
            <Link
              href="/sitemap"
              className="font-semibold underline underline-offset-4 hover:opacity-80"
            >
              Peta Situs →
            </Link>
          </Container>
        </div>
      )}

      {/* HERO SECTION + INTEGRATED HERO SEARCH */}
      <section
        id="hero-section"
        aria-labelledby="hero-heading"
        className="pt-6 sm:pt-10 lg:pt-12"
      >
        <Container>
          <MotionSpotlight className="rounded-[28px] border border-border bg-gradient-to-br from-surface via-background to-accent/70 p-6 shadow-[var(--shadow-soft)] sm:p-10 lg:p-14">
            <ParallaxDecor
              factor={-0.65}
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80"
            >
              <div
                aria-hidden="true"
                className="h-full w-full rounded-full bg-decorative-mint/15 blur-3xl"
              />
            </ParallaxDecor>
            <ParallaxDecor
              factor={0.5}
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64"
            >
              <div
                aria-hidden="true"
                className="h-full w-full rounded-full bg-decorative-gold/15 blur-3xl"
              />
            </ParallaxDecor>

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="relative z-20 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="mint">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {SCHOOL_PROFILE.shortLocation}
                  </Badge>
                  <Badge variant="neutral">NPSN {SCHOOL_PROFILE.npsn}</Badge>
                </div>

                <h1
                  id="hero-heading"
                  className="mt-5 text-[clamp(2.15rem,4.6vw,3.85rem)] leading-[1.08] font-extrabold tracking-tight text-foreground"
                >
                  Portal Informasi Resmi{" "}
                  <span className="text-primary">{SCHOOL_PROFILE.name}</span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Ruang informasi terpadu bagi orang tua, peserta didik,
                  pendidik, dan masyarakat untuk mengikuti pengumuman resmi,
                  kegiatan belajar, artikel pendidikan, serta layanan sekolah
                  secara cepat dan nyaman.
                </p>

                {/* Integrated Hero Search dengan Real-Time Suggestions & Autocomplete */}
                <HeroSearch
                  items={heroSearchItems}
                  popularLabels={popularLabels}
                />

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <ButtonLink href="/profil" variant="primary" size="lg">
                    <span>Jelajahi Sekolah</span>
                    <MagneticIcon>
                      <ArrowRight className="h-4 w-4" />
                    </MagneticIcon>
                  </ButtonLink>
                  <ButtonLink href="/informasi" variant="secondary" size="lg">
                    <span>Pusat Informasi</span>
                  </ButtonLink>
                </div>
              </div>

              <div className="relative z-10 lg:col-span-5">
                <ParallaxDecor factor={1}>
                  <TiltCardDecor>
                    <div className="overflow-hidden rounded-[22px] border border-primary/15 bg-surface p-3 shadow-[var(--shadow-soft)]">
                      <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-panel-from via-panel-via to-deep p-6 text-white">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-xs">
                            <Sparkles
                              className="h-3.5 w-3.5 text-on-deep-accent"
                              aria-hidden="true"
                            />
                            Identitas Visual Sekolah
                          </span>
                        </div>

                        <div className="my-auto py-4">
                          <Building2
                            className="h-11 w-11 text-on-deep-accent"
                            aria-hidden="true"
                          />
                          <p className="mt-3 font-heading text-xl leading-snug font-bold">
                            Lingkungan Belajar Aktif, Ramah, &amp; Berkarakter
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-on-deep/90">
                            Melayani pendidikan dasar di Desa Palapi, Kecamatan
                            Muara Uya, Kabupaten Tabalong.
                          </p>
                        </div>

                        <div className="rounded-xl bg-white/10 px-3.5 py-2.5 text-xs text-on-deep backdrop-blur-xs">
                          {SCHOOL_PROFILE.village}, {SCHOOL_PROFILE.district},{" "}
                          {SCHOOL_PROFILE.regency}
                        </div>
                      </div>
                    </div>
                  </TiltCardDecor>
                </ParallaxDecor>
              </div>
            </div>
          </MotionSpotlight>
        </Container>
      </section>

      {/* 01. PENGUMUMAN PRIORITAS */}
      {priorityAnnouncement && (
        <section
          id="seksi-pengumuman"
          aria-label="Pengumuman penting"
          className="mt-6 scroll-mt-24 sm:mt-8"
        >
          <Container>
            <Reveal>
              <InteractiveGlow>
                <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-primary/25 bg-surface px-5 py-4 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:px-6">
                  <div className="flex items-start gap-3.5 sm:items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <Bell className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="gold">Pengumuman Terbaru</Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatDateWita(priorityAnnouncement.publishedAt)}
                        </span>
                      </div>
                      <Link
                        href={`/post/${priorityAnnouncement.id}/${priorityAnnouncement.slug}`}
                        className="mt-1 block font-heading text-sm font-bold text-foreground transition-colors hover:text-primary sm:text-base"
                      >
                        {priorityAnnouncement.title}
                      </Link>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <ButtonLink
                      href={`/post/${priorityAnnouncement.id}/${priorityAnnouncement.slug}`}
                      variant="secondary"
                    >
                      <span>Baca Pengumuman</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </InteractiveGlow>
            </Reveal>
          </Container>
        </section>
      )}

      {/* 02. EDITORIAL NEWS GRID (1 Featured Besar + Asymmetric Supporting Stack) */}
      <section
        id="seksi-sorotan"
        aria-labelledby="news-heading"
        className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
      >
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Badge variant="mint">Sorotan Editorial</Badge>
                <h2
                  id="news-heading"
                  className="mt-2.5 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-bold text-foreground"
                >
                  Informasi &amp; Berita Terbaru
                </h2>
              </div>
              <ButtonLink href="/informasi" variant="secondary">
                <span>Lihat Semua Informasi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-7">
            {latestRes.status === "error" ? (
              <ErrorState
                title="Berita belum dapat dimuat. Coba lagi."
                description={latestRes.message}
              />
            ) : latestPosts.length === 0 ? (
              <EmptyState
                title="Belum ada publikasi yang diterbitkan."
                description="Artikel terbaru dari Blogger akan tampil secara otomatis di bagian ini."
              />
            ) : (
              <Suspense fallback={<EditorialNewsGridSkeleton />}>
                <EditorialNewsGrid posts={latestPosts} />
              </Suspense>
            )}
          </div>
        </Container>
      </section>

      {/* 03. NUMBERED TRENDING ARTICLES (01–06) */}
      {trendingPosts.length > 0 && (
        <section
          id="seksi-terpopuler"
          aria-labelledby="trending-heading"
          className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
        >
          <Container>
            <TrendingArticles posts={trendingPosts} viewCounts={viewCounts} />
          </Container>
        </section>
      )}

      {/* 04. AKSES CEPAT WARGA SEKOLAH (Bento Grid + Spotlight) */}
      <section
        id="seksi-akses-cepat"
        aria-labelledby="bento-heading"
        className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
      >
        <Container>
          <Reveal>
            <Badge variant="mint">Navigasi Cepat</Badge>
            <h2
              id="bento-heading"
              className="mt-2.5 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-bold text-foreground"
            >
              Kebutuhan Utama Warga Sekolah
            </h2>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <Reveal staggerIndex={0} className="lg:col-span-7">
              <TiltCardDecor>
                <InteractiveGlow className="h-full">
                  <Card
                    interactive
                    className="flex h-full flex-col justify-between bg-gradient-to-br from-surface via-surface to-surface-muted p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                        <Compass className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-xl font-bold text-foreground">
                        Profil, Visi-Misi, &amp; Lingkungan Sekolah
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        Pelajari sejarah perjalanan SD Negeri 2 Palapi, visi dan
                        misi pendidikan, tata kelola organisasi, serta sarana
                        pendukung pembelajaran murid.
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <ButtonLink href="/profil/visi-misi" variant="primary">
                        Visi dan Misi
                      </ButtonLink>
                      <ButtonLink href="/profil/guru" variant="secondary">
                        Guru dan Tendik
                      </ButtonLink>
                    </div>
                  </Card>
                </InteractiveGlow>
              </TiltCardDecor>
            </Reveal>

            <Reveal staggerIndex={1} className="lg:col-span-5">
              <InteractiveGlow className="h-full">
                <Card
                  interactive
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-foreground">
                      Pengumuman &amp; Informasi Orang Tua
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Akses pemberitahuan resmi sekolah, jadwal kegiatan, serta
                      panduan pelaksanaan pembelajaran terbaru.
                    </p>
                  </div>
                  <div className="mt-6">
                    <ButtonLink href="/pengumuman" variant="secondary">
                      <span>Buka Pengumuman</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>

            <Reveal staggerIndex={2} className="lg:col-span-5">
              <InteractiveGlow className="h-full">
                <Card
                  interactive
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-foreground">
                      Artikel Pendidikan &amp; Pengasuhan
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Bacaan bermanfaat seputar pendampingan belajar anak,
                      karakter, dan wawasan pendidikan dasar.
                    </p>
                  </div>
                  <div className="mt-6">
                    <ButtonLink href="/artikel" variant="secondary">
                      <span>Baca Artikel</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>

            <Reveal staggerIndex={3} className="lg:col-span-7">
              <TiltCardDecor>
                <MotionSpotlight className="h-full rounded-[20px]">
                  <Card
                    interactive
                    className="flex h-full flex-col justify-between bg-gradient-to-br from-panel-from to-deep p-6 text-white sm:p-7"
                  >
                    <div>
                      <Badge variant="gold">Layanan Terintegrasi</Badge>
                      <h3 className="mt-4 text-xl font-bold text-white">
                        Layanan Digital &amp; Kontak Resmi Sekolah
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-on-deep-muted">
                        Temukan tautan layanan pendidikan yang aktif dan
                        terverifikasi serta kanal komunikasi resmi SD Negeri 2
                        Palapi.
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href="/layanan"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-deep transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span>Layanan Digital</span>
                        <MagneticIcon>
                          <ArrowRight className="h-4 w-4" />
                        </MagneticIcon>
                      </Link>
                      <Link
                        href="/kontak"
                        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                      >
                        Kontak Sekolah
                      </Link>
                    </div>
                  </Card>
                </MotionSpotlight>
              </TiltCardDecor>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 05. SAMBUTAN KEPALA SEKOLAH */}
      <section
        id="seksi-sambutan"
        aria-labelledby="welcome-heading"
        className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
      >
          <Container>
            <Reveal>
              <Card className="p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <figure className="relative mx-auto max-w-xs overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-accent to-surface shadow-[var(--shadow-soft)]">
                      <div className="relative aspect-[3/4] w-full">
                        <Image
                          src="/images/kepala-sekolah.png"
                          alt={`Potret resmi ${SCHOOL_LEADERSHIP_STATS.principal.name}, ${SCHOOL_LEADERSHIP_STATS.principal.position} ${SCHOOL_PROFILE.name}`}
                          fill
                          sizes="(max-width: 1024px) 320px, 340px"
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="border-t border-border bg-surface px-4 py-3 text-center">
                        <p className="font-heading text-sm leading-snug font-extrabold text-foreground">
                          {SCHOOL_LEADERSHIP_STATS.principal.name}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-primary">
                          {SCHOOL_LEADERSHIP_STATS.principal.position}
                        </p>
                      </figcaption>
                    </figure>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="mint">Sambutan Kepala Sekolah</Badge>
                    </div>
                    <h2
                      id="welcome-heading"
                      className="mt-3 text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-foreground"
                    >
                      {PRINCIPAL_WELCOME.headline}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-primary italic">
                      {PRINCIPAL_WELCOME.taglineEn}
                    </p>
                    <div className="mt-5 space-y-3.5 text-base leading-relaxed text-muted-foreground">
                      {PRINCIPAL_WELCOME.summaryParagraphs.map((paragraph, idx) => (
                        <p
                          key={paragraph}
                          className={idx === 0 ? "font-semibold text-foreground" : ""}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <ButtonLink href="/profil/sambutan" variant="primary">
                        <span>Baca Sambutan Selengkapnya</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                      <p className="text-sm text-muted-foreground">
                        <strong className="font-semibold text-foreground">
                          {SCHOOL_LEADERSHIP_STATS.principal.name}
                        </strong>
                        <br />
                        Kepala {SCHOOL_PROFILE.name}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          </Container>
        </section>

      {/* 06. IDENTITAS & DATA TERVERIFIKASI */}
      <section
        id="seksi-identitas"
        aria-labelledby="facts-heading"
        className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
      >
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <Badge variant="mint">Identitas Institusi</Badge>
                <h2
                  id="facts-heading"
                  className="mt-2.5 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-bold text-foreground"
                >
                  Data Dasar Sekolah
                </h2>
              </div>
              <p className="max-w-sm text-xs text-muted-foreground sm:text-right sm:text-sm">
                Informasi resmi satuan pendidikan berdasarkan data pokok
                pendidikan.
              </p>
            </div>
          </Reveal>

          <div className="mt-7">
            <SchoolDataShowcase />
          </div>
        </Container>
      </section>

      {/* 07. PRESTASI & AGENDA SEKOLAH */}
      <section
        id="seksi-agenda-prestasi"
        aria-labelledby="agenda-prestasi-heading"
        className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
      >
        <Container>
          <h2 id="agenda-prestasi-heading" className="sr-only">
            Prestasi dan Agenda Sekolah
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Blok Prestasi */}
            <Reveal staggerIndex={0}>
              <InteractiveGlow className="h-full">
                <Card className="h-full p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-surface text-warning-text">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          Prestasi &amp; Kiprah Sekolah
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Berdasarkan label Prestasi pada Blogger
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/prestasi"
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      Semua →
                    </Link>
                  </div>

                  <div className="mt-5 space-y-3">
                    {prestasiRes.status === "ok" &&
                    prestasiRes.page.items.length > 0 ? (
                      prestasiRes.page.items.map((post) => (
                        <div
                          key={post.id}
                          className="rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/30"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="gold">
                              {post.achievementLevel ?? "Prestasi"}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {formatDateWita(post.publishedAt)}
                            </span>
                            {post.isPrototypeMock && (
                              <Badge variant="prototype">Fixture</Badge>
                            )}
                          </div>
                          <Link
                            href={`/post/${post.id}/${post.slug}`}
                            className="mt-2 block font-heading text-base font-bold text-foreground transition-colors hover:text-primary"
                          >
                            {post.title}
                          </Link>
                        </div>
                      ))
                    ) : (
                      <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                        {prestasiRes.status === "error"
                          ? prestasiRes.message
                          : "Belum ada publikasi berlabel Prestasi."}
                      </p>
                    )}
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>

            {/* Blok Agenda */}
            <Reveal staggerIndex={1}>
              <InteractiveGlow className="h-full">
                <Card className="h-full p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                        <CalendarDays className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          Agenda Kegiatan
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Tanggal kegiatan dipisahkan dari tanggal publikasi
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/agenda"
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      Semua →
                    </Link>
                  </div>

                  <div className="mt-5 space-y-3">
                    {agendaRes.status === "ok" &&
                    agendaRes.page.items.length > 0 ? (
                      agendaRes.page.items.map((post) => (
                        <div
                          key={post.id}
                          className="rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/30"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                            <span className="font-semibold text-primary">
                              {post.eventDateLabel ?? "Lihat jadwal pada artikel"}
                            </span>
                            <span>
                              Dipublikasikan: {formatDateWita(post.publishedAt)}
                            </span>
                          </div>
                          <Link
                            href={`/post/${post.id}/${post.slug}`}
                            className="mt-1.5 block font-heading text-base font-bold text-foreground transition-colors hover:text-primary"
                          >
                            {post.title}
                          </Link>
                        </div>
                      ))
                    ) : (
                      <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                        {agendaRes.status === "error"
                          ? agendaRes.message
                          : "Belum ada agenda kegiatan yang tercatat."}
                      </p>
                    )}
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 08. GALERI KEGIATAN PREVIEW */}
      <section
        id="seksi-galeri"
        aria-labelledby="gallery-heading"
        className="mt-14 scroll-mt-24 sm:mt-20 lg:mt-24"
      >
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Badge variant="mint">Dokumentasi Sekolah</Badge>
                <h2
                  id="gallery-heading"
                  className="mt-2.5 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-bold text-foreground"
                >
                  Galeri Kegiatan
                </h2>
              </div>
              <ButtonLink href="/galeri" variant="secondary">
                <span>Buka Galeri</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Upacara & Pembiasaan Pagi",
              "Kegiatan Belajar di Kelas",
              "Peringatan Hari Besar & Karakter",
            ].map((caption, idx) => (
              <Reveal key={caption} staggerIndex={idx}>
                <Link
                  href="/galeri/foto"
                  className="group flex aspect-[4/3] flex-col items-center justify-center rounded-[20px] border border-dashed border-border bg-surface p-6 text-center shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-hover)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-muted text-primary transition-transform duration-300 group-hover:scale-[1.035]">
                    <Images className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-heading text-base font-bold text-foreground group-hover:text-primary">
                    {caption}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Lihat dokumentasi di Galeri Foto →
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
