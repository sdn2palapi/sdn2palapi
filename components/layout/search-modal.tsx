"use client";

import {
  ArrowRight,
  Clock,
  Compass,
  CornerDownLeft,
  FileSearch,
  Search,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  filterHeroSearchSuggestions,
  HERO_SEARCH_MAX_QUERY_LEN,
  type HeroSearchItem,
} from "@/lib/landing-helpers.ts";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: HeroSearchItem[];
  popularLabels?: string[];
  initialQuery?: string;
}

const MODAL_MAX_RESULTS = 8;

const QUICK_PAGES = [
  { label: "Profil Sekolah", href: "/profil" },
  { label: "Pusat Informasi", href: "/informasi" },
  { label: "Pengumuman Resmi", href: "/pengumuman" },
  { label: "Galeri Kegiatan", href: "/galeri" },
  { label: "Layanan Digital", href: "/layanan" },
  { label: "Kontak Sekolah", href: "/kontak" },
] as const;

export function SearchModal({
  isOpen,
  onClose,
  items,
  popularLabels = [
    "Pengumuman",
    "Informasi",
    "Artikel",
    "Parenting",
    "Agenda",
    "Prestasi",
  ],
  initialQuery = "",
}: SearchModalProps) {
  const router = useRouter();
  const dialogTitleId = useId();
  const listboxId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState(initialQuery);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const trimmedQuery = query.trim().slice(0, HERO_SEARCH_MAX_QUERY_LEN);

  const matchingPosts = useMemo(
    () => filterHeroSearchSuggestions(items, trimmedQuery, MODAL_MAX_RESULTS),
    [items, trimmedQuery],
  );

  const recentPreviewPosts = useMemo(() => items.slice(0, 4), [items]);

  const matchingLabels = useMemo(() => {
    const allLabels = new Set<string>(popularLabels);
    for (const item of items) {
      for (const lbl of item.labels) {
        allLabels.add(lbl);
      }
    }
    if (!trimmedQuery) {
      return Array.from(allLabels).slice(0, 6);
    }
    const needle = trimmedQuery.toLowerCase();
    return Array.from(allLabels)
      .filter(
        (lbl) =>
          lbl.toLowerCase().includes(needle) &&
          lbl.toLowerCase() !== needle,
      )
      .slice(0, 5);
  }, [items, popularLabels, trimmedQuery]);

  // Kunci scroll body, fokus otomatis ke input, serta tangani Escape & Focus Trap
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 15);

    function handleGlobalKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const activePool =
    trimmedQuery.length > 0 ? matchingPosts : recentPreviewPosts;
  // Tambahan 1 opsi navigasi untuk tombol halaman penuh ketika ada kata kunci
  const totalNavigable =
    trimmedQuery.length > 0 ? matchingPosts.length + 1 : activePool.length;

  function openPost(post: HeroSearchItem) {
    onClose();
    router.push(`/post/${post.id}/${post.slug}`);
  }

  function openFullSearchPage(targetQuery: string) {
    const cleaned = targetQuery.trim().slice(0, HERO_SEARCH_MAX_QUERY_LEN);
    onClose();
    if (!cleaned) {
      router.push("/cari");
      return;
    }
    router.push(`/cari?q=${encodeURIComponent(cleaned)}`);
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeIndex >= 0 && activeIndex < activePool.length) {
      const chosen = activePool[activeIndex];
      if (chosen) {
        openPost(chosen);
        return;
      }
    }
    if (trimmedQuery.length > 0 && matchingPosts.length === 1 && matchingPosts[0]) {
      openPost(matchingPosts[0]);
      return;
    }
    openFullSearchPage(query);
  }

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (totalNavigable > 0) {
        setActiveIndex((prev) => (prev + 1) % totalNavigable);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (totalNavigable > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + totalNavigable) % totalNavigable,
        );
      }
      return;
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      if (activeIndex < activePool.length && activePool[activeIndex]) {
        event.preventDefault();
        openPost(activePool[activeIndex]);
      } else if (
        trimmedQuery.length > 0 &&
        activeIndex === matchingPosts.length
      ) {
        event.preventDefault();
        openFullSearchPage(trimmedQuery);
      }
    }
  }

  const activeOptionId =
    activeIndex >= 0 ? `${listboxId}-item-${activeIndex}` : undefined;

  return createPortal(
    <div className="fixed inset-0 z-[110]">
      {/* Backdrop gelap lembut dengan blur */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-deep/55 backdrop-blur-xs transition-opacity"
      />

      {/* Dialog Pencarian Responsif (Sheet penuh di HP, Modal terpusat di Tablet/Desktop) */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={dialogTitleId}
        className="fixed inset-x-3 top-3 z-[111] flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl sm:inset-x-auto sm:top-[9vh] sm:left-1/2 sm:max-h-[80vh] sm:w-[calc(100vw-3rem)] sm:max-w-2xl sm:-translate-x-1/2 sm:rounded-[24px]"
      >
        <h2 id={dialogTitleId} className="sr-only">
          Pencarian Cepat Informasi Sekolah
        </h2>

        {/* Header Kolom Input Pencarian */}
        <form
          role="search"
          aria-label="Pop-up pencarian cepat sekolah"
          onSubmit={handleFormSubmit}
          className="flex shrink-0 items-center gap-2.5 border-b border-border bg-gradient-to-b from-accent/55 to-surface px-3.5 pt-3.5 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5"
        >
          <div className="group/field flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl bg-surface px-3.5 shadow-[var(--shadow-soft)] ring-1 ring-border transition-all duration-200 focus-within:shadow-[var(--shadow-hover)] focus-within:ring-2 focus-within:ring-primary/70">
            <Search
              className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-focus-within/field:scale-110"
              aria-hidden="true"
            />

            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls={listboxId}
              aria-activedescendant={activeOptionId}
              aria-label="Ketik judul, topik, atau label artikel"
              autoComplete="off"
              maxLength={HERO_SEARCH_MAX_QUERY_LEN}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(-1);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Cari pengumuman, berita, topik, atau label..."
              className="input-bare min-h-12 min-w-0 flex-1 appearance-none border-0 bg-transparent px-0 text-sm font-medium text-foreground shadow-none placeholder:font-normal placeholder:text-muted-foreground sm:min-h-[52px] sm:text-base"
            />

            {query.length > 0 && (
              <button
                type="button"
                aria-label="Hapus kata kunci"
                onClick={() => {
                  setQuery("");
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            aria-label="Tutup jendela pencarian"
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-2xl bg-surface-muted px-3 text-xs font-bold text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
          >
            <X className="h-4 w-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">Esc</span>
          </button>
        </form>

        {/* Area Konten Hasil & Filter (Scrollable) */}
        <div
          id={listboxId}
          role="listbox"
          aria-label="Daftar hasil dan saran pencarian"
          className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-5"
        >
          {/* Chip Filter Label (Tampil saat kosong maupun saat ada label yang cocok) */}
          {matchingLabels.length > 0 && (
            <div className="mb-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                <Sparkles
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                {trimmedQuery
                  ? "Autocomplete Label Blogger"
                  : "Filter Cepat Berdasarkan Label"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {matchingLabels.map((lbl) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => {
                      setQuery(lbl);
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                    className="inline-flex min-h-8 items-center gap-1 rounded-full border border-primary/20 bg-accent/55 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:border-primary/45 hover:bg-accent"
                  >
                    <Tag className="h-3 w-3" aria-hidden="true" />
                    <span>{lbl}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* KONDISI 1: Input masih kosong -> tampilkan Publikasi Terbaru + Pintasan Halaman */}
          {trimmedQuery.length === 0 ? (
            <div className="space-y-5">
              {recentPreviewPosts.length > 0 && (
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                    <Clock
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    Publikasi Terbaru
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {recentPreviewPosts.map((post, idx) => {
                      const selected = activeIndex === idx;
                      return (
                        <li key={post.id}>
                          <button
                            id={`${listboxId}-item-${idx}`}
                            role="option"
                            aria-selected={selected}
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => openPost(post)}
                            className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                              selected
                                ? "border-primary/35 bg-accent/65"
                                : "border-transparent bg-surface-muted/45 hover:border-border hover:bg-surface-muted"
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                <span className="font-semibold text-primary">
                                  {post.categoryLabel}
                                </span>
                                <span className="text-muted-foreground">
                                  • {post.publishedDateLabel}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-1 font-heading text-sm font-bold text-foreground">
                                {post.title}
                              </p>
                            </div>
                            <CornerDownLeft
                              className={`mt-1 h-4 w-4 shrink-0 ${
                                selected
                                  ? "text-primary opacity-100"
                                  : "text-muted-foreground opacity-35"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                  <Compass
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  Pintasan Halaman Utama
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {QUICK_PAGES.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={onClose}
                      className="flex min-h-10 items-center justify-between rounded-xl border border-border/80 bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/35 hover:bg-accent/45 hover:text-primary"
                    >
                      <span className="truncate">{page.label}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : matchingPosts.length === 0 ? (
            /* KONDISI 2: Tidak ditemukan hasil instan -> Empty State di dalam Pop-up */
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-surface-muted/35 px-4 py-8 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-primary">
                <FileSearch className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-heading text-sm font-bold text-foreground sm:text-base">
                Tidak ada hasil instan untuk &ldquo;{trimmedQuery}&rdquo;
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                Coba kata kunci yang lebih umum, pilih salah satu label topik di
                atas, atau telusuri seluruh arsip Blogger sekolah.
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(-1);
                    inputRef.current?.focus();
                  }}
                  className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-surface-muted"
                >
                  Reset Kata Kunci
                </button>
                <button
                  id={`${listboxId}-item-0`}
                  role="option"
                  aria-selected={activeIndex === 0}
                  type="button"
                  onClick={() => openFullSearchPage(trimmedQuery)}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <span>Cari di Arsip Penuh</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* KONDISI 3: Menampilkan Hasil Pencarian Real-Time di Dalam Pop-up */
            <div>
              <p className="mb-2 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                Hasil yang Cocok ({matchingPosts.length})
              </p>
              <ul className="space-y-1.5">
                {matchingPosts.map((post, idx) => {
                  const selected = activeIndex === idx;
                  return (
                    <li key={post.id}>
                      <button
                        id={`${listboxId}-item-${idx}`}
                        role="option"
                        aria-selected={selected}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => openPost(post)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                          selected
                            ? "border-primary/40 bg-accent/70 shadow-2xs"
                            : "border-border/70 bg-background/70 hover:border-primary/30 hover:bg-surface-muted/75"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="rounded-full bg-accent px-2 py-0.5 font-semibold text-primary">
                              {post.categoryLabel}
                            </span>
                            <span className="text-muted-foreground">
                              {post.publishedDateLabel}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 font-heading text-sm font-bold text-foreground sm:text-base">
                            {post.title}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {post.excerpt}
                          </p>
                        </div>

                        <CornerDownLeft
                          className={`mt-1.5 h-4 w-4 shrink-0 transition-opacity ${
                            selected
                              ? "text-primary opacity-100"
                              : "text-muted-foreground opacity-40"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Modal: Petunjuk Keyboard (Desktop) + Tautan Halaman Hasil Penuh */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-muted/55 px-4 py-2.5 text-xs sm:px-5">
          <div className="hidden items-center gap-3 text-[11px] text-muted-foreground sm:flex">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-sans font-semibold text-foreground">
                ↑↓
              </kbd>
              Navigasi
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-sans font-semibold text-foreground">
                ↵
              </kbd>
              Buka
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-sans font-semibold text-foreground">
                Esc
              </kbd>
              Tutup
            </span>
          </div>

          <button
            id={
              trimmedQuery.length > 0
                ? `${listboxId}-item-${matchingPosts.length}`
                : undefined
            }
            type="button"
            onClick={() => openFullSearchPage(trimmedQuery)}
            className={`ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              trimmedQuery.length > 0 && activeIndex === matchingPosts.length
                ? "bg-primary text-primary-foreground"
                : "text-primary hover:bg-accent/70"
            }`}
          >
            <span>
              {trimmedQuery
                ? `Lihat halaman hasil penuh untuk "${trimmedQuery}"`
                : "Buka Halaman Pencarian Penuh"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
