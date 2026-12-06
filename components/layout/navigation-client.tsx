"use client";

import {
  ChevronDown,
  ExternalLink,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SchoolLogo } from "@/components/ui/school-logo.tsx";
import type { HeroSearchItem } from "@/lib/landing-helpers.ts";
import type { NavItem } from "@/types/portal.ts";
import { SearchModal } from "./search-modal.tsx";
import { ThemeToggle } from "./theme-toggle.tsx";

interface NavigationClientProps {
  items: NavItem[];
  searchItems?: HeroSearchItem[];
  popularLabels?: string[];
}

function isRouteActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
    return true;
  }
  return (
    item.children?.some(
      (child) =>
        pathname === child.href || pathname.startsWith(`${child.href}/`),
    ) ?? false
  );
}

export function NavigationClient({
  items,
  searchItems = [],
  popularLabels,
}: NavigationClientProps) {
  const pathname = usePathname() || "/";
  const [openDesktopIndex, setOpenDesktopIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [openMobileAccordions, setOpenMobileAccordions] = useState<
    Record<string, boolean>
  >({});

  const navContainerRef = useRef<HTMLDivElement>(null);
  const desktopTriggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const openSearchModal = useCallback(() => {
    setOpenDesktopIndex(null);
    setMobileOpen(false);
    setSearchModalOpen(true);
  }, []);

  const closeSearchModal = useCallback(() => {
    setSearchModalOpen(false);
    window.setTimeout(() => {
      searchTriggerRef.current?.focus();
    }, 10);
  }, []);

  // Pintasan global Ctrl+K / Cmd+K untuk membuka Pop-up Pencarian Responsif
  useEffect(() => {
    function handleShortcutKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpenDesktopIndex(null);
        setMobileOpen(false);
        setSearchModalOpen((prev) => !prev);
      }
    }

    document.addEventListener("keydown", handleShortcutKeyDown);
    return () => document.removeEventListener("keydown", handleShortcutKeyDown);
  }, []);

  // Klik di luar menutup dropdown desktop
  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        openDesktopIndex !== null &&
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDesktopIndex(null);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [openDesktopIndex]);

  // Escape & Focus Trap untuk mobile drawer dan desktop dropdown
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (mobileOpen) {
          event.preventDefault();
          setMobileOpen(false);
          mobileMenuButtonRef.current?.focus();
          return;
        }
        if (openDesktopIndex !== null) {
          event.preventDefault();
          const idx = openDesktopIndex;
          setOpenDesktopIndex(null);
          desktopTriggerRefs.current[idx]?.focus();
        }
      }

      if (event.key === "Tab" && mobileOpen && mobileDrawerRef.current) {
        const focusables = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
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

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, openDesktopIndex]);

  // Kunci scroll body & kelola fokus awal saat laci mobile/tablet dibuka
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  function openMobileDrawer() {
    // Otomatis buka akordeon menu yang sedang aktif agar pengguna langsung melihat posisinya
    const initialAccordions: Record<string, boolean> = {};
    for (const item of items) {
      if (item.children?.length && isRouteActive(pathname, item)) {
        initialAccordions[item.href] = true;
      }
    }
    setOpenMobileAccordions((prev) => ({ ...prev, ...initialAccordions }));
    setMobileOpen(true);
  }

  function closeMobileDrawer(restoreFocus = false) {
    setMobileOpen(false);
    if (restoreFocus) {
      mobileMenuButtonRef.current?.focus();
    }
  }

  function toggleMobileAccordion(href: string) {
    setOpenMobileAccordions((prev) => ({
      ...prev,
      [href]: !prev[href],
    }));
  }

  const drawerPortal =
    mobileOpen && typeof document !== "undefined"
      ? createPortal(
          <div className="fixed inset-0 z-[100] lg:hidden">
            {/* Backdrop penuh layar */}
            <div
              aria-hidden="true"
              onClick={() => closeMobileDrawer(false)}
              className="fixed inset-0 bg-deep/55 backdrop-blur-xs"
            />

            {/* Panel Laci Navigasi Seluler & Tablet */}
            <div
              ref={mobileDrawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi utama"
              className="fixed inset-y-0 right-0 z-[101] flex h-dvh w-full max-w-[min(22rem,calc(100vw-1rem))] flex-col border-l border-border bg-surface shadow-2xl sm:max-w-sm md:max-w-md"
            >
              {/* Header Laci */}
              <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center"
                  >
                    <SchoolLogo className="h-full w-full" />
                  </div>
                  <div className="min-w-0">
                    <span className="block truncate font-heading text-sm font-bold text-foreground sm:text-base">
                      SD Negeri 2 Palapi
                    </span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      Menu Navigasi Portal
                    </span>
                  </div>
                </div>

                <button
                  ref={mobileCloseButtonRef}
                  type="button"
                  aria-label="Tutup menu navigasi"
                  onClick={() => closeMobileDrawer(true)}
                  className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-surface-muted"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Tombol Pembuka Pop-up Pencarian Cepat di Dalam Laci */}
              <div className="shrink-0 border-b border-border/80 bg-surface-muted/45 px-4 py-3 sm:px-5">
                <button
                  type="button"
                  onClick={openSearchModal}
                  className="flex min-h-11 w-full items-center justify-between gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Search
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      Cari berita, pengumuman, atau topik...
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary">
                    Pop-up
                  </span>
                </button>
              </div>

              {/* Daftar Menu Akordeon */}
              <nav
                aria-label="Navigasi seluler dan tablet"
                className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5"
              >
                <ul className="space-y-2">
                  {items.map((item) => {
                    const hasChildren = Boolean(
                      item.children && item.children.length > 0,
                    );
                    const active = isRouteActive(pathname, item);
                    const expanded = Boolean(openMobileAccordions[item.href]);
                    const panelId = `mobile-submenu-${item.label.toLowerCase().replace(/\s+/g, "-")}`;

                    return (
                      <li
                        key={item.href}
                        className={`overflow-hidden rounded-2xl border transition-colors ${
                          active
                            ? "border-primary/35 bg-accent/35"
                            : "border-border/80 bg-background/60"
                        }`}
                      >
                        <div className="flex items-stretch justify-between">
                          <Link
                            href={item.href}
                            aria-current={
                              pathname === item.href ? "page" : undefined
                            }
                            onClick={() => closeMobileDrawer(false)}
                            className={`flex min-h-12 flex-1 items-center px-4 py-3 text-[15px] font-semibold transition-colors ${
                              active
                                ? "text-primary"
                                : "text-foreground hover:text-primary"
                            }`}
                          >
                            {item.label}
                          </Link>

                          {hasChildren && (
                            <button
                              type="button"
                              aria-label={`${
                                expanded ? "Tutup" : "Buka"
                              } submenu ${item.label}`}
                              aria-expanded={expanded}
                              aria-controls={panelId}
                              onClick={() => toggleMobileAccordion(item.href)}
                              className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center border-l border-border/70 text-muted-foreground transition-colors hover:bg-surface-muted hover:text-primary"
                            >
                              <ChevronDown
                                className={`h-4 w-4 transition-transform duration-200 ${
                                  expanded ? "rotate-180 text-primary" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>

                        {hasChildren && expanded && (
                          <div
                            id={panelId}
                            className="border-t border-border/70 bg-surface px-3 py-2.5"
                          >
                            <ul className="ml-2 space-y-1 border-l-2 border-primary/25 pl-3">
                              {item.children?.map((child) => {
                                const childActive =
                                  !child.external && pathname === child.href;
                                const itemClass = `block rounded-xl px-3 py-2.5 transition-colors ${
                                  childActive
                                    ? "bg-accent/70 font-semibold text-primary"
                                    : "text-foreground hover:bg-surface-muted"
                                }`;
                                return (
                                  <li key={child.href}>
                                    {child.external ? (
                                      <a
                                        href={child.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => closeMobileDrawer(false)}
                                        className={itemClass}
                                      >
                                        <span className="flex items-center justify-between gap-2 text-sm font-medium">
                                          <span>{child.label}</span>
                                          <ExternalLink
                                            className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                                            aria-hidden="true"
                                          />
                                        </span>
                                        {child.description && (
                                          <span className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                                            {child.description}
                                          </span>
                                        )}
                                      </a>
                                    ) : (
                                      <Link
                                        href={child.href}
                                        aria-current={
                                          childActive ? "page" : undefined
                                        }
                                        onClick={() => closeMobileDrawer(false)}
                                        className={itemClass}
                                      >
                                        <span className="block text-sm font-medium">
                                          {child.label}
                                        </span>
                                        {child.description && (
                                          <span className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                                            {child.description}
                                          </span>
                                        )}
                                      </Link>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Footer Tindakan Cepat Laci */}
              <div className="shrink-0 border-t border-border bg-surface p-4 sm:px-5">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/informasi"
                    onClick={() => closeMobileDrawer(false)}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-surface-muted px-3 py-2.5 text-center text-xs font-semibold text-foreground transition-colors hover:border-primary/40 sm:text-sm"
                  >
                    Pusat Informasi
                  </Link>
                  <Link
                    href="/kontak"
                    onClick={() => closeMobileDrawer(false)}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-center text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Kontak</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={navContainerRef} className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {/* Navigasi Desktop (>= 1024px) */}
      <nav aria-label="Navigasi utama" className="hidden lg:block">
        <ul className="flex items-center gap-0.5 xl:gap-1">
          {items.map((item, idx) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const active = isRouteActive(pathname, item);
            const isOpen = openDesktopIndex === idx;
            const dropdownId = `desktop-submenu-${idx}`;
            const alignRight = idx >= 3;

            return (
              <li
                key={item.href}
                className="relative flex items-center"
                onMouseEnter={() => {
                  if (hasChildren) setOpenDesktopIndex(idx);
                }}
                onMouseLeave={() => {
                  if (hasChildren) setOpenDesktopIndex(null);
                }}
              >
                <div
                  className={`flex items-center rounded-lg whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? "bg-accent/70 text-primary"
                      : "text-foreground hover:bg-surface-muted hover:text-primary"
                  }`}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpenDesktopIndex(null)}
                    className={`py-2 text-sm font-medium whitespace-nowrap ${
                      hasChildren
                        ? "pl-2.5 pr-1 xl:pl-3.5 xl:pr-1.5"
                        : "px-2.5 xl:px-3.5"
                    }`}
                  >
                    {item.label}
                  </Link>

                  {hasChildren && (
                    <button
                      ref={(el) => {
                        desktopTriggerRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-label={`Tampilkan submenu ${item.label}`}
                      aria-expanded={isOpen}
                      aria-controls={dropdownId}
                      onClick={() =>
                        setOpenDesktopIndex((prev) => (prev === idx ? null : idx))
                      }
                      className="flex h-9 w-6 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-primary xl:w-7"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                {hasChildren && isOpen && (
                  <div
                    id={dropdownId}
                    className={`absolute top-full z-50 w-72 pt-2 ${
                      alignRight ? "right-0" : "left-0"
                    }`}
                  >
                    <div className="rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow-hover)]">
                      <ul className="space-y-1">
                        {item.children?.map((child) => {
                          const childActive =
                            !child.external && pathname === child.href;
                          const itemClass = `block rounded-xl px-3.5 py-2.5 whitespace-normal transition-colors ${
                            childActive
                              ? "bg-accent/70 text-primary"
                              : "hover:bg-surface-muted"
                          }`;
                          return (
                            <li key={child.href}>
                              {child.external ? (
                                <a
                                  href={child.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setOpenDesktopIndex(null)}
                                  className={itemClass}
                                >
                                  <span className="flex items-center justify-between gap-2 text-sm font-semibold text-foreground">
                                    <span>{child.label}</span>
                                    <ExternalLink
                                      className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                                      aria-hidden="true"
                                    />
                                  </span>
                                  {child.description && (
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                      {child.description}
                                    </span>
                                  )}
                                </a>
                              ) : (
                                <Link
                                  href={child.href}
                                  aria-current={childActive ? "page" : undefined}
                                  onClick={() => setOpenDesktopIndex(null)}
                                  className={itemClass}
                                >
                                  <span className="block text-sm font-semibold text-foreground">
                                    {child.label}
                                  </span>
                                  {child.description && (
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Tombol Pembuka Pop-up Pencarian Responsif (Semua Halaman + Ctrl+K) */}
      <button
        ref={searchTriggerRef}
        type="button"
        aria-label="Cari informasi sekolah (Ctrl+K)"
        aria-haspopup="dialog"
        aria-expanded={searchModalOpen}
        onClick={openSearchModal}
        className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-2.5 text-foreground transition-colors hover:border-primary/40 hover:bg-surface-muted hover:text-primary sm:min-h-11 sm:min-w-11 sm:px-3"
      >
        <Search className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span className="hidden text-sm font-medium md:inline lg:hidden xl:inline">
          Cari
        </span>
        <kbd className="hidden rounded border border-border bg-surface-muted/80 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted-foreground xl:inline-block">
          Ctrl K
        </kbd>
      </button>

      <ThemeToggle />

      {/* Tombol Pembuka Menu Seluler & Tablet (< 1024px) */}
      <button
        ref={mobileMenuButtonRef}
        type="button"
        aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-drawer"
        onClick={() => {
          if (mobileOpen) {
            closeMobileDrawer(false);
          } else {
            openMobileDrawer();
          }
        }}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover sm:min-h-11 sm:px-3.5 lg:hidden"
      >
        <Menu className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span className="hidden text-xs font-semibold min-[360px]:inline sm:text-sm">
          Menu
        </span>
      </button>

      {drawerPortal}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={closeSearchModal}
        items={searchItems}
        popularLabels={popularLabels}
      />
    </div>
  );
}
