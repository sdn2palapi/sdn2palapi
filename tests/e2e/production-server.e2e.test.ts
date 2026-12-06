import assert from "node:assert/strict";
import { type ChildProcess, spawn } from "node:child_process";
import path from "node:path";
import { after, before, describe, it } from "node:test";

const PORT = 3210;
const BASE_URL = `http://127.0.0.1:${PORT}`;
let serverProc: ChildProcess | null = null;

async function waitForServerReady(timeoutMs = 25000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/robots.txt`, {
        signal: AbortSignal.timeout(2000),
      });
      if (res.status === 200) return;
    } catch {
      // Tunggu server naik
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Next.js production server did not become ready on ${BASE_URL}`);
}

function countOccurrences(haystack: string, regex: RegExp): number {
  return Array.from(haystack.matchAll(regex)).length;
}

describe("Production Server End-to-End QA Suite (M7)", () => {
  before(async () => {
    const nextBin = path.resolve(
      process.cwd(),
      "node_modules",
      "next",
      "dist",
      "bin",
      "next",
    );

    serverProc = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
      cwd: process.cwd(),
      env: {
        ...process.env,
        NODE_ENV: "production",
      },
      stdio: "ignore",
    });

    await waitForServerReady();
  });

  after(() => {
    if (serverProc && !serverProc.killed) {
      serverProc.kill("SIGTERM");
    }
  });

  it("merender seluruh 21 halaman publik, sitemap.xml, dan robots.txt dengan HTTP 200, lang=id, skip-link, dan tepat satu <h1>", async () => {
    const htmlRoutes = [
      "/",
      "/profil",
      "/profil/sejarah",
      "/profil/sambutan",
      "/profil/visi-misi",
      "/profil/guru",
      "/profil/struktur-organisasi",
      "/profil/sarana-prasarana",
      "/informasi",
      "/berita",
      "/artikel",
      "/pengumuman",
      "/agenda",
      "/prestasi",
      "/galeri",
      "/galeri/foto",
      "/galeri/video",
      "/layanan",
      "/kontak",
      "/cari",
      "/kebijakan-privasi",
      "/sitemap",
      "/pelayanan-publik",
      "/pelayanan-publik/maklumat-pelayanan",
      "/pelayanan-publik/visi-misi-moto",
      "/pelayanan-publik/standar-pelayanan",
      "/pelayanan-publik/standar-pelayanan/sp-01",
      "/pelayanan-publik/standar-pelayanan/sp-02",
      "/pelayanan-publik/standar-pelayanan/sp-10",
      "/pelayanan-publik/standar-pelayanan/sp-12",
      "/pelayanan-publik/standar-pelayanan/sp-18",
      "/pelayanan-publik/alur-pelayanan",
      "/pelayanan-publik/jam-pelayanan",
      "/pelayanan-publik/hak-kewajiban",
      "/pelayanan-publik/bantuan-akses",
      "/pelayanan-publik/pengaduan",
      "/pelayanan-publik/pengaduan/panduan",
      "/pelayanan-publik/survei-kepuasan",
      "/pelayanan-publik/indeks-kepuasan",
      "/pelayanan-publik/unduhan",
    ];

    for (const route of htmlRoutes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected 200 on ${route}, got ${res.status}`);
      const html = await res.text();

      assert.equal(html.includes('lang="id"'), true, `Missing lang="id" on ${route}`);
      assert.equal(
        html.includes('href="#konten-utama"'),
        true,
        `Missing skip-link on ${route}`,
      );
      assert.equal(
        html.includes('id="konten-utama"'),
        true,
        `Missing main landmark id on ${route}`,
      );

      const h1Count = countOccurrences(html, /<h1[\s>]/gi);
      assert.equal(h1Count, 1, `Expected exactly 1 <h1> on ${route}, got ${h1Count}`);

      // Pastikan setiap elemen <img memiliki atribut alt
      for (const imgMatch of html.matchAll(/<img\b[^>]*>/gi)) {
        assert.equal(
          /\balt=/.test(imgMatch[0]),
          true,
          `Image missing alt attribute on ${route}: ${imgMatch[0]}`,
        );
      }
    }

    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    const sitemapXml = await sitemapRes.text();
    assert.equal(sitemapXml.includes("<urlset"), true);
    assert.equal(sitemapXml.includes("/cari"), false);

    const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const robotsTxt = await robotsRes.text();
    assert.equal(robotsTxt.includes("Disallow: /cari"), true);
  });

  it("menyajikan detail artikel live Blogger di /[slug], JSON-LD Article/Breadcrumb, canonical, dan tidak membocorkan API key", async () => {
    const apiKey = process.env.BLOGGER_API_KEY?.trim() ?? "";
    const detailPath = "/panduan-ptm-terbatas-di-tabalong";
    const res = await fetch(`${BASE_URL}${detailPath}`);
    assert.equal(res.status, 200);
    const html = await res.text();

    assert.equal(html.includes("Panduan PTM Terbatas"), true);
    assert.equal(html.includes('application/ld+json'), true);
    assert.equal(html.includes(detailPath), true);

    if (apiKey.length > 0) {
      assert.equal(
        html.includes(apiKey),
        false,
        "CRITICAL: API key must never appear in HTML/RSC payload!",
      );
    }

    // URL lama /post/[id]/[slug] harus redirect permanen 308 ke canonical /[slug]
    const oldPostRes = await fetch(
      `${BASE_URL}/post/2272529838626729369/slug-lama-berbeda`,
      { redirect: "manual" },
    );
    assert.equal(
      oldPostRes.status === 308 || oldPostRes.status === 301,
      true,
    );
    assert.equal(oldPostRes.headers.get("location"), detailPath);
  });

  it("mengalihkan URL Blogger lama (/YYYY/MM/*.html, /p/*.html, /search/label/*) secara permanen dalam 1 langkah tanpa loop", async () => {
    const legacyCases: Array<[string, string]> = [
      [
        "/2026/09/panduan-ptm-terbatas-di-tabalong.html",
        "/panduan-ptm-terbatas-di-tabalong",
      ],
      ["/p/kontak.html", "/kontak"],
      ["/p/about.html", "/profil"],
      ["/search/label/Informasi", "/berita"],
      ["/search/label/Parenting", "/artikel"],
    ];

    for (const [oldUrl, expectedTarget] of legacyCases) {
      const res = await fetch(`${BASE_URL}${oldUrl}`, { redirect: "manual" });
      assert.equal(
        res.status === 308 || res.status === 301,
        true,
        `Expected permanent redirect for ${oldUrl}, got ${res.status}`,
      );
      assert.equal(res.headers.get("location"), expectedTarget);
    }
  });

  it("menerapkan security headers produksi (CSP tanpa unsafe-eval, nosniff, DENY, Referrer-Policy, HSTS) serta noindex pada /cari", async () => {
    const homeRes = await fetch(`${BASE_URL}/`);
    const csp = homeRes.headers.get("content-security-policy") ?? "";

    assert.equal(csp.includes("default-src 'self'"), true);
    assert.equal(csp.includes("frame-ancestors 'none'"), true);
    assert.equal(csp.includes("object-src 'none'"), true);
    assert.equal(csp.includes("connect-src 'self'"), true);
    assert.equal(
      csp.includes("unsafe-eval"),
      false,
      "Production CSP must not contain unsafe-eval",
    );

    assert.equal(homeRes.headers.get("x-content-type-options"), "nosniff");
    assert.equal(homeRes.headers.get("x-frame-options"), "DENY");
    assert.equal(
      homeRes.headers.get("referrer-policy"),
      "strict-origin-when-cross-origin",
    );
    assert.equal(
      homeRes.headers.get("strict-transport-security"),
      "max-age=31536000",
    );
    assert.equal(homeRes.headers.get("x-powered-by"), null);

    const searchRes = await fetch(`${BASE_URL}/cari?q=Tabalong`);
    assert.equal(searchRes.status, 200);
    const searchHtml = await searchRes.text();
    assert.equal(/noindex/i.test(searchHtml), true);

    const notFoundRes = await fetch(
      `${BASE_URL}/post/8888888888888888888/tidak-ditemukan`,
    );
    assert.equal(notFoundRes.status, 404);

    const notFoundSlugRes = await fetch(
      `${BASE_URL}/artikel-tidak-pernah-ada-xyz999`,
    );
    assert.equal(notFoundSlugRes.status, 404);
  });

  it("merender komponen peningkatan UI/UX beranda (Floating Nav, Hero Search, Editorial Grid, Trending 01-06) serta pencarian berbasis label", async () => {
    const homeRes = await fetch(`${BASE_URL}/`);
    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();

    // 1. Scroll-Triggered Floating Sidebar Navigation
    assert.equal(
      homeHtml.includes('aria-label="Navigasi cepat bagian beranda"'),
      true,
    );
    assert.equal(homeHtml.includes('id="hero-section"'), true);

    // 2. Integrated Hero Search & Header Responsive Search Pop-up Trigger (Ctrl+K)
    assert.equal(homeHtml.includes('id="hero-integrated-search"'), true);
    assert.equal(
      homeHtml.includes('aria-label="Cari informasi sekolah (Ctrl+K)"'),
      true,
    );
    assert.equal(homeHtml.includes('aria-haspopup="dialog"'), true);

    // 3. Editorial News Grid
    assert.equal(homeHtml.includes("Sorotan Utama"), true);
    assert.equal(homeHtml.includes('id="seksi-sorotan"'), true);

    // 4. Numbered Trending Articles (01–06)
    assert.equal(homeHtml.includes("Bacaan Terpopuler Warga Sekolah"), true);
    assert.equal(homeHtml.includes(">01<"), true);
    assert.equal(homeHtml.includes(">06<"), true);

    // 7. Tema, Hot News, footer (medsos/pengunjung/kredit), tombol ke atas
    assert.equal(homeHtml.includes("Hot News"), true);
    assert.equal(homeHtml.includes("Mode gelap") || homeHtml.includes("mode gelap"), true);
    assert.equal(homeHtml.includes("data-theme"), true);
    assert.equal(homeHtml.includes("Jumlah Pengunjung"), true);
    assert.equal(homeHtml.includes("Mas Alfy"), true);
    assert.equal(
      homeHtml.includes("Berakar pada Nilai, Melangkah Menuju Masa Depan."),
      true,
    );
    assert.equal(
      homeHtml.includes("Rooted in Values. Ready for the Future."),
      true,
    );
    assert.equal(homeHtml.includes("Baca Sambutan Selengkapnya"), true);
    const sambutanHtml = await (
      await fetch(`${BASE_URL}/profil/sambutan`)
    ).text();
    assert.equal(sambutanHtml.includes("warahmatullahi wabarakatuh"), true);
    assert.equal(sambutanHtml.includes("[Nama Kepala Sekolah"), false);

    // 9. Layanan Digital (BATAMU, PID, SIBUJUR) & Sarana Prasarana & Struktur Organisasi
    const layananHtml = await (await fetch(`${BASE_URL}/layanan`)).text();
    assert.equal(layananHtml.includes("BATAMU"), true);
    assert.equal(layananHtml.includes("PID"), true);
    assert.equal(layananHtml.includes("SIBUJUR"), true);
    assert.equal(layananHtml.includes("https://batamu.sdn2palapi.sch.id/"), true);

    const orgHtml = await (
      await fetch(`${BASE_URL}/profil/struktur-organisasi`)
    ).text();
    assert.equal(orgHtml.includes("Hidayah Emilda"), true);
    assert.equal(orgHtml.includes("Bendahara BOSP"), true);
    assert.equal(orgHtml.includes("Hairul Amin"), true);
    assert.equal(orgHtml.includes("Bendahara BOSDA"), true);
    assert.equal(orgHtml.includes("Eddy Irawan"), true);
    assert.equal(orgHtml.includes("Alfian Noor Arnaim"), true);
    assert.equal(orgHtml.includes("Siti Norhalimah"), true);
    assert.equal(orgHtml.includes("Nor Azizah"), true);
    assert.equal(orgHtml.includes("Basiah"), true);

    const kontakHtml = await (await fetch(`${BASE_URL}/kontak`)).text();
    assert.equal(kontakHtml.includes("maps.google.com/maps"), true);

    const sarprasHtml = await (
      await fetch(`${BASE_URL}/profil/sarana-prasarana`)
    ).text();
    assert.equal(sarprasHtml.includes("Ruang Belajar, Ruang Bertumbuh"), true);
    assert.equal(sarprasHtml.includes("Tersedia"), true);

    const sejarahHtml = await (await fetch(`${BASE_URL}/profil/sejarah`)).text();
    assert.equal(
      sejarahHtml.includes("Tujuh Pemimpin, Satu Semangat Pengabdian."),
      true,
    );
    const idxFatur = sejarahHtml.indexOf("Bapak Fatur Rahman Sateri, S.Pd.");
    const idxRakhmadi = sejarahHtml.indexOf("Bapak H. Rakhmadi, S.Pd.");
    const idxEmilda = sejarahHtml.lastIndexOf("Hidayah Emilda, S.Pd.SD, MA.");
    assert.ok(idxFatur > 0 && idxRakhmadi > idxFatur && idxEmilda > idxRakhmadi);
    assert.equal(sejarahHtml.includes("Enam Pemimpin"), false);
    assert.equal(homeHtml.includes("MfyTech"), true);
    assert.equal(homeHtml.includes('aria-label="Kembali ke atas halaman"'), true);

    // 8. Label pada artikel aktif sebagai tautan kategori
    assert.equal(homeHtml.includes("Lihat semua publikasi berlabel"), true);

    const visitorsRes = await fetch(`${BASE_URL}/api/visitors`);
    assert.equal(visitorsRes.status, 200);
    const visitorsJson = (await visitorsRes.json()) as { status: string };
    assert.equal(["ok", "unavailable"].includes(visitorsJson.status), true);

    const crossOriginPost = await fetch(`${BASE_URL}/api/visitors`, {
      method: "POST",
      headers: { Origin: "https://evil.example" },
    });
    assert.equal(crossOriginPost.status, 403);

    const crossOriginView = await fetch(`${BASE_URL}/api/views`, {
      method: "POST",
      headers: { Origin: "https://evil.example", "Content-Type": "application/json" },
      body: JSON.stringify({ postId: "2272529838626729369" }),
    });
    assert.equal(crossOriginView.status, 403);

    // Form pencarian memakai GET native (berfungsi tanpa JavaScript)
    const cariHtml = await (await fetch(`${BASE_URL}/cari?q=Tabalong`)).text();
    assert.equal(cariHtml.includes('action="/cari"'), true);
    assert.equal(cariHtml.includes('method="get"'), true);

    // 5. Pencarian berdasarkan label Blogger pada halaman /cari
    const labelSearchRes = await fetch(`${BASE_URL}/cari?q=Parenting`);
    assert.equal(labelSearchRes.status, 200);
    const labelSearchHtml = await labelSearchRes.text();
    assert.equal(labelSearchHtml.includes("Menampilkan"), true);

    // 6. Empty state saat tidak ada hasil di /cari
    const emptySearchRes = await fetch(
      `${BASE_URL}/cari?q=kata_kunci_tidak_ditemukan_xyz987`,
    );
    assert.equal(emptySearchRes.status, 200);
    const emptySearchHtml = await emptySearchRes.text();
    assert.equal(
      emptySearchHtml.includes("Tidak ada hasil untuk kata kunci tersebut"),
      true,
    );
  });
});
