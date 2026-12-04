import { ChevronRight, Flame } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container.tsx";
import { queryPublicPosts } from "@/lib/blogger/queries.ts";

/**
 * Hot News berjalan: otomatis menampilkan publikasi terbaru dari semua label
 * Blogger (urut terbaru). Berita masuk dari kanan dengan efek blur-fade, lalu
 * meluncur masuk ke bawah tombol "Hot News" di kiri. Jeda saat hover/fokus;
 * statis bila pengguna memilih reduced motion.
 */
export async function HotNewsTicker() {
  const res = await queryPublicPosts({ pageSize: 10 });
  const posts = res.status === "ok" ? res.page.items.slice(0, 10) : [];
  if (posts.length === 0) return null;

  const renderItems = (hidden: boolean) =>
    posts.map((post) => (
      <li key={`${hidden ? "dup" : "main"}-${post.id}`} className="shrink-0">
        <Link
          href={`/post/${post.id}/${post.slug}`}
          tabIndex={hidden ? -1 : undefined}
          className="group/item inline-flex items-center gap-2.5 rounded-full px-1 text-sm text-on-deep transition-colors hover:text-on-deep-accent"
        >
          <ChevronRight
            className="h-3.5 w-3.5 shrink-0 text-on-deep-accent/80 transition-transform duration-200 group-hover/item:translate-x-0.5"
            aria-hidden="true"
          />
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-on-deep-accent">
            {post.primaryCategory.label}
          </span>
          <span className="font-medium">{post.title}</span>
        </Link>
      </li>
    ));

  return (
    <section
      aria-label="Hot news terbaru"
      className="relative border-b border-white/10 bg-gradient-to-r from-deep via-panel-via to-deep"
    >
      <Container className="relative flex items-center py-2.5">
        {/* Tombol Hot News: berita meluncur masuk ke bawahnya */}
        <div className="relative z-20 inline-flex shrink-0 items-center gap-2 rounded-full bg-on-deep-accent py-1.5 pr-5 pl-3.5 text-xs font-extrabold tracking-wider text-deep uppercase shadow-[6px_0_18px_rgba(0,0,0,0.35)]">
          <span className="relative flex h-5 w-5 items-center justify-center">
            <span
              aria-hidden="true"
              className="ticker-pulse absolute inset-0 rounded-full bg-deep/25"
            />
            <Flame className="relative h-4 w-4" aria-hidden="true" />
          </span>
          Hot News
        </div>

        {/* Jendela berita: menyusup ke bawah tombol, memudar & blur di sisi kanan */}
        <div className="ticker-viewport relative z-10 -ml-8 min-w-0 flex-1 overflow-hidden pl-10">
          <div className="ticker-track flex w-max items-center gap-12">
            <ul className="flex items-center gap-12">{renderItems(false)}</ul>
            <ul aria-hidden="true" className="flex items-center gap-12">
              {renderItems(true)}
            </ul>
          </div>

          {/* Lapisan blur bertingkat: berita blur dulu sebelum jernih (kanan) dan blur lagi sebelum masuk ke tombol (kiri) */}
          {(["right", "left"] as const).map((side) =>
            [
              { w: "11rem", b: "1.5px" },
              { w: "7rem", b: "3.5px" },
              { w: "4rem", b: "7px" },
            ].map((layer) => (
              <div
                key={`${side}-${layer.w}`}
                aria-hidden="true"
                data-side={side}
                style={
                  { "--w": layer.w, "--b": layer.b } as React.CSSProperties
                }
                className="ticker-blur-layer"
              />
            )),
          )}
        </div>
      </Container>
    </section>
  );
}
