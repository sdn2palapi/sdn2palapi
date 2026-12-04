import { Search, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button.tsx";
import { MAX_SEARCH_QUERY_LENGTH } from "@/data/mock-posts.ts";

interface SearchFormProps {
  initialQuery?: string;
}

/**
 * Form pencarian berbasis GET native (`/cari?q=...`): tetap berfungsi tanpa JavaScript,
 * dapat dibagikan sebagai tautan, dan selalu sinkron dengan kata kunci pada URL.
 */
export function SearchForm({ initialQuery = "" }: SearchFormProps) {
  return (
    <form
      role="search"
      action="/cari"
      method="get"
      aria-label="Pencarian konten sekolah"
      className="rounded-[20px] border border-border bg-surface p-4 shadow-[var(--shadow-soft)] sm:p-5"
    >
      <label
        htmlFor="portal-search-input"
        className="block text-sm font-semibold text-foreground"
      >
        Kata Kunci Pencarian
      </label>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <div className="group/field relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary"
            aria-hidden="true"
          />
          <input
            id="portal-search-input"
            name="q"
            type="search"
            defaultValue={initialQuery}
            maxLength={MAX_SEARCH_QUERY_LENGTH}
            autoComplete="off"
            placeholder="Contoh: pengumuman, upacara, parenting, guru..."
            className="input-bare min-h-11 w-full rounded-xl border border-border bg-background pr-10 pl-10 text-sm text-foreground transition-shadow placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
          {initialQuery.length > 0 && (
            <Link
              href="/cari"
              aria-label="Hapus kata kunci pencarian"
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <Button type="submit" variant="primary" className="sm:w-auto">
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Cari Informasi</span>
        </Button>
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        Maksimal {MAX_SEARCH_QUERY_LENGTH} karakter. Pencarian menelusuri judul,
        ringkasan, dan label konten publik sekolah.
      </p>
    </form>
  );
}
