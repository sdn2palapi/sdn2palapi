import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button.tsx";

interface PaginationControlsProps {
  basePath: string;
  currentCursor?: string;
  nextPageToken?: string;
}

/**
 * Navigasi halaman berbasis opaque token Blogger API (tanpa mengasumsikan jumlah halaman total).
 */
export function PaginationControls({
  basePath,
  currentCursor,
  nextPageToken,
}: PaginationControlsProps) {
  if (!currentCursor && !nextPageToken) {
    return null;
  }

  return (
    <nav
      aria-label="Navigasi halaman daftar artikel"
      className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
    >
      <div>
        {currentCursor ? (
          <ButtonLink href={basePath} variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Halaman Awal</span>
          </ButtonLink>
        ) : (
          <span className="text-xs text-muted-foreground">
            Menampilkan daftar terbaru
          </span>
        )}
      </div>

      <div>
        {nextPageToken && (
          <ButtonLink
            href={`${basePath}?cursor=${encodeURIComponent(nextPageToken)}`}
            variant="primary"
          >
            <span>Artikel Berikutnya</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        )}
      </div>
    </nav>
  );
}
