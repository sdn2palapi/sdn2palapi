import Link from "next/link";
import { CATEGORY_DEFINITIONS } from "@/data/labels.ts";
import type { CategorySlug } from "@/types/portal.ts";

interface CategoryPillsProps {
  activeSlug: CategorySlug | "informasi";
}

const DISPLAY_CATEGORIES: Array<{
  slug: CategorySlug | "informasi";
  label: string;
  href: string;
}> = [
  { slug: "informasi", label: "Semua Informasi", href: "/informasi" },
  {
    slug: "pengumuman",
    label: CATEGORY_DEFINITIONS.pengumuman.label,
    href: CATEGORY_DEFINITIONS.pengumuman.href,
  },
  {
    slug: "berita",
    label: CATEGORY_DEFINITIONS.berita.label,
    href: CATEGORY_DEFINITIONS.berita.href,
  },
  {
    slug: "artikel",
    label: CATEGORY_DEFINITIONS.artikel.label,
    href: CATEGORY_DEFINITIONS.artikel.href,
  },
  {
    slug: "agenda",
    label: CATEGORY_DEFINITIONS.agenda.label,
    href: CATEGORY_DEFINITIONS.agenda.href,
  },
  {
    slug: "prestasi",
    label: CATEGORY_DEFINITIONS.prestasi.label,
    href: CATEGORY_DEFINITIONS.prestasi.href,
  },
];

export function CategoryPills({ activeSlug }: CategoryPillsProps) {
  return (
    <nav aria-label="Filter kategori informasi" className="mb-8">
      <ul className="flex flex-wrap items-center gap-2">
        {DISPLAY_CATEGORIES.map((cat) => {
          const isActive = cat.slug === activeSlug;
          return (
            <li key={cat.slug}>
              <Link
                href={cat.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border bg-surface text-foreground hover:border-primary/40 hover:bg-surface-muted"
                }`}
              >
                {cat.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
