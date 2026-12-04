import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import { getActiveNavigation } from "@/data/navigation.ts";
import { SCHOOL_PROFILE } from "@/data/school.ts";
import { queryAllPostsForSitemap } from "@/lib/blogger/queries.ts";

export const metadata: Metadata = {
  title: "Peta Situs",
  description: `Daftar lengkap halaman publik dan informasi pada portal ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/sitemap" },
};

export default async function HumanSitemapPage() {
  const navItems = getActiveNavigation();
  const posts = await queryAllPostsForSitemap();

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Peta Situs" },
        ]}
        badgeLabel="Indeks Navigasi"
        title="Peta Situs"
        description={`Daftar terstruktur seluruh halaman aktif pada portal ${SCHOOL_PROFILE.name} untuk memudahkan penelusuran pengunjung.`}
      />

      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {navItems.map((section) => (
            <Card key={section.href} className="p-6">
              <h2 className="text-lg font-bold text-primary">
                <Link href={section.href} className="hover:underline">
                  {section.label}
                </Link>
              </h2>

              {section.children && section.children.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-foreground">
                  {section.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="hover:text-primary hover:underline"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-muted-foreground">
                  Halaman utama {section.label.toLowerCase()}
                </p>
              )}
            </Card>
          ))}

          <Card className="p-6">
            <h2 className="text-lg font-bold text-primary">
              Halaman Pendukung
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              <li>
                <Link
                  href="/cari"
                  className="hover:text-primary hover:underline"
                >
                  Pencarian Informasi
                </Link>
              </li>
              <li>
                <Link
                  href="/kebijakan-privasi"
                  className="hover:text-primary hover:underline"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap.xml"
                  className="hover:text-primary hover:underline"
                >
                  XML Sitemap (Mesin Pencari)
                </Link>
              </li>
            </ul>
          </Card>
        </div>

        {posts.length > 0 && (
          <Card className="mt-10 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-foreground">
              Indeks Artikel &amp; Publikasi
            </h2>
            <ul className="mt-4 divide-y divide-border">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/post/${post.id}/${post.slug}`}
                    className="text-sm font-semibold text-foreground hover:text-primary hover:underline"
                  >
                    {post.title}
                  </Link>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatDateWita(post.publishedAt)}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Container>
    </div>
  );
}
