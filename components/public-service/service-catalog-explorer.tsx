"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import type { ProjectedPublicService } from "@/lib/public-service/catalog";
import type { ServiceCategory } from "@/types/public-service";

interface ServiceCatalogExplorerProps {
  services: ProjectedPublicService[];
  categories: ServiceCategory[];
}

export function ServiceCatalogExplorer({
  services,
  categories,
}: ServiceCatalogExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const filtered = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchCat =
        selectedCategory === "Semua" || service.category === selectedCategory;
      if (!matchCat) return false;
      if (!cleanQuery) return true;
      const haystack = [
        service.id,
        service.name,
        service.category,
        service.summary,
        service.product,
        ...service.requirements,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(cleanQuery);
    });
  }, [services, query, selectedCategory]);

  const hasFilter = query.trim().length > 0 || selectedCategory !== "Semua";

  function handleReset() {
    setQuery("");
    setSelectedCategory("Semua");
  }

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <label htmlFor="service-catalog-search" className="sr-only">
              Cari layanan publik berdasarkan nama, kode SP, atau produk
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--muted-foreground)]"
            />
            <input
              id="service-catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari layanan (mis. SP-02, surat aktif, mutasi, legalisasi)..."
              className="w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] py-2.5 pl-10 pr-4 text-sm text-[color:var(--foreground)] placeholder:text-[color:var(--muted-foreground)] focus:border-[color:var(--primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--primary)]/20"
            />
          </div>
          {hasFilter ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-2.5 text-sm font-medium text-[color:var(--foreground)] transition-colors hover:bg-[color:var(--accent)]"
            >
              <RotateCcw className="h-4 w-4" />
              Atur Ulang
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter kategori standar pelayanan"
          className="mt-4 flex flex-wrap gap-2"
        >
          {["Semua", ...categories].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[color:var(--primary)] text-white"
                    : "border border-[color:var(--border)] bg-[color:var(--background)] text-[color:var(--foreground)] hover:bg-[color:var(--accent)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mt-3 text-xs font-medium text-[color:var(--muted-foreground)]"
        >
          Menampilkan {filtered.length} dari {services.length} layanan standar
          pelayanan publik.
        </p>
      </div>

      {/* Results or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] p-8 text-center">
          <p className="font-heading text-lg font-bold text-[color:var(--foreground)]">
            Layanan yang dicari belum ditemukan
          </p>
          <p className="mt-1.5 text-sm text-[color:var(--muted-foreground)]">
            Coba kata kunci lain atau kembalikan ke seluruh kategori untuk
            melihat katalog SP-01 hingga SP-18.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
          >
            <RotateCcw className="h-4 w-4" />
            Tampilkan Semua Layanan
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--primary)]/50 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md bg-[color:var(--primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                    {service.id}
                  </span>
                  <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-[11px] font-semibold text-[color:var(--primary)]">
                    {service.isOfficiallyApproved ? "Ditetapkan" : "Draf"}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[color:var(--foreground)] group-hover:text-[color:var(--primary)]">
                  {service.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-[color:var(--muted-foreground)]">
                  {service.category}
                </p>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[color:var(--foreground)]/85">
                  {service.summary}
                </p>

                <dl className="mt-4 space-y-1.5 border-t border-[color:var(--border)] pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[color:var(--muted-foreground)]">
                      Produk:
                    </dt>
                    <dd className="text-right font-medium text-[color:var(--foreground)]">
                      {service.product}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[color:var(--muted-foreground)]">
                      Biaya:
                    </dt>
                    <dd className="text-right font-medium text-[color:var(--foreground)]">
                      {service.feeDisplay}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[color:var(--border)] pt-3">
                <Link
                  href={`/pelayanan-publik/standar-pelayanan/${service.id.toLowerCase()}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                >
                  Lihat Detail Standar
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
