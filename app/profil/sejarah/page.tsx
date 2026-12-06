import { History } from "lucide-react";
import type { Metadata } from "next";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import {
  type LeadershipHistoryData,
  LeadershipTimeline,
} from "@/components/sections/leadership-timeline.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import leadershipHistoryJson from "@/data/leadership-history.json" with { type: "json" };
import { SCHOOL_PROFILE } from "@/data/school.ts";
import schoolHistoryJson from "@/data/school-history.json" with { type: "json" };

interface HistoryChapter {
  period: string;
  title: string;
  paragraphs: string[];
}

interface SchoolHistorySchema {
  hero: {
    eyebrow: string;
    badge: string;
    title: string;
    headline: string;
    taglineEn: string;
    taglineId: string;
    summary: string;
  };
  chapters: HistoryChapter[];
}

const historyData = schoolHistoryJson as SchoolHistorySchema;
const leadershipData = leadershipHistoryJson as LeadershipHistoryData;

export const metadata: Metadata = {
  title: "Sejarah & Riwayat Kepemimpinan",
  description: `Sejarah perjalanan sejak 1984 dan riwayat ${leadershipData.leaders.length} kepala sekolah ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/sejarah" },
};

export default function SejarahPage() {
  const totalLeaders = leadershipData.leaders.length;

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Sejarah Sekolah" },
        ]}
        badgeLabel={historyData.hero.badge}
        title={historyData.hero.title}
        description={historyData.hero.summary}
      />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl space-y-12">
          <EditorialBanner
            eyebrow={historyData.hero.eyebrow}
            title={historyData.hero.headline}
            tagline={`${historyData.hero.taglineEn} — ${historyData.hero.taglineId}`}
            description="Menelusuri jejak pengabdian pendidikan dasar SD Negeri 2 Palapi sejak 1984 hingga langkah transformasi digital masa kini."
            icon={<History className="h-4 w-4" aria-hidden="true" />}
            highlights={[
              { label: "Tahun Pendirian", value: "1984" },
              { label: "Kepala Sekolah", value: `${totalLeaders} Pemimpin` },
              { label: "Akreditasi", value: "Peringkat B" },
            ]}
          />

          {/* Kronologi Sejarah Sekolah */}
          <section aria-labelledby="history-chapters-heading" className="space-y-5">
            <h2 id="history-chapters-heading" className="sr-only">
              Kronologi Perjalanan Sekolah
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {historyData.chapters.map((chapter, idx) => (
                <Reveal
                  key={chapter.period}
                  staggerIndex={idx % 2}
                  className="h-full"
                >
                  <InteractiveGlow className="h-full">
                    <Card interactive className="flex h-full flex-col p-6 sm:p-7">
                      <div>
                        <Badge variant="mint">{chapter.period}</Badge>
                        <h3 className="mt-3 font-heading text-xl font-extrabold text-foreground">
                          {chapter.title}
                        </h3>
                      </div>
                      <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                        {chapter.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </Card>
                  </InteractiveGlow>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Riwayat 7 Kepala Sekolah */}
          <LeadershipTimeline data={leadershipData} />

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
