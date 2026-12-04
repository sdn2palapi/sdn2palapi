import { Compass, Home } from "lucide-react";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";

export default function NotFoundPage() {
  return (
    <Container className="py-16 sm:py-24">
      <Card className="mx-auto max-w-xl p-8 text-center sm:p-10">
        <Badge variant="neutral">Status 404</Badge>
        <h1 className="mt-4 text-2xl font-extrabold text-foreground sm:text-3xl">
          Halaman Tidak Ditemukan atau Sedang Disiapkan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Tautan yang Anda tuju tidak tersedia atau termasuk halaman yang
          dijadwalkan pada Milestone M3 (Frontend Pages). Silakan kembali ke
          Beranda atau buka contoh Detail Artikel prototipe M2.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </ButtonLink>
          <ButtonLink
            href="/post/2272529838626729369/panduan-ptm-terbatas-di-tabalong"
            variant="secondary"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Contoh Detail Artikel</span>
          </ButtonLink>
        </div>
      </Card>
    </Container>
  );
}
