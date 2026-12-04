"use client";

import { ArrowRight, Search, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { SearchModal } from "@/components/layout/search-modal.tsx";
import type { HeroSearchItem } from "@/lib/landing-helpers.ts";

export type { HeroSearchItem };

interface HeroSearchProps {
  items: HeroSearchItem[];
  popularLabels?: string[];
}

/**
 * Hero Search: bilah pencarian besar yang membuka pop-up pencarian terpadu
 * (SearchModal) — sama dengan tombol Cari di Header — sehingga tidak ada kotak
 * saran yang menimpa/tertutup oleh section lain di bawah Hero.
 */
export function HeroSearch({
  items,
  popularLabels = ["Pengumuman", "Informasi", "Artikel", "Agenda", "Prestasi"],
}: HeroSearchProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [seedQuery, setSeedQuery] = useState("");
  const [openCount, setOpenCount] = useState(0);

  function openWith(query: string) {
    setSeedQuery(query);
    setOpenCount((n) => n + 1);
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 10);
  }

  return (
    <div className="mt-7 max-w-2xl">
      <div
        role="search"
        aria-label="Pencarian cepat artikel dan pengumuman sekolah"
        className="flex items-center gap-2 rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow-soft)] transition-all duration-200 focus-within:border-primary hover:border-primary/40 hover:shadow-[var(--shadow-hover)]"
      >
        <button
          ref={triggerRef}
          id="hero-integrated-search"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => openWith("")}
          className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-xl px-3 text-left text-sm text-muted-foreground sm:text-base"
        >
          <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate">
            Cari pengumuman, berita kegiatan, topik, atau label...
          </span>
        </button>
        <button
          type="button"
          onClick={() => openWith("")}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-all duration-200 hover:bg-primary-hover active:scale-[0.98]"
        >
          <span>Cari</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
        <span className="inline-flex items-center gap-1 font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Topik populer:
        </span>
        {popularLabels.slice(0, 4).map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => openWith(label)}
            className="rounded-full border border-border bg-surface/85 px-2.5 py-1 font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary"
          >
            {label}
          </button>
        ))}
      </div>

      <SearchModal
        key={openCount}
        isOpen={isOpen}
        onClose={close}
        items={items}
        popularLabels={popularLabels}
        initialQuery={seedQuery}
      />
    </div>
  );
}
