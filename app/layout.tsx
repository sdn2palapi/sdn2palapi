import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top.tsx";
import { Footer } from "@/components/layout/footer.tsx";
import { Header } from "@/components/layout/header.tsx";
import { THEME_INIT_SCRIPT } from "@/components/layout/theme-toggle.tsx";
import { ContentProtection } from "@/components/security/ContentProtection.tsx";
import { HotNewsTicker } from "@/components/sections/hot-news-ticker.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";
import { parsePublicEnv } from "@/lib/env.ts";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const publicEnv = parsePublicEnv();
const isPreviewEnv = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: {
    default: `${SCHOOL_PROFILE.name} — Portal Informasi Resmi`,
    template: `%s | ${SCHOOL_PROFILE.name}`,
  },
  description: `Portal informasi resmi ${SCHOOL_PROFILE.name}, ${SCHOOL_PROFILE.district}, ${SCHOOL_PROFILE.regency}, ${SCHOOL_PROFILE.province}.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SCHOOL_PROFILE.name,
    title: `${SCHOOL_PROFILE.name} — Portal Informasi Resmi`,
    description: `Informasi pengumuman, berita kegiatan, profil sekolah, dan layanan pendidikan ${SCHOOL_PROFILE.name}.`,
    url: publicEnv.NEXT_PUBLIC_SITE_URL,
    images: [
      {
        url: "/logos/logo-sdn2palapi.png",
        width: 512,
        height: 512,
        alt: `Logo ${SCHOOL_PROFILE.name}`,
      },
    ],
  },
  robots: isPreviewEnv
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const env = parsePublicEnv();

  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ContentProtection enabled={env.NEXT_PUBLIC_CONTENT_PROTECTION} />
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <HotNewsTicker />
        <main id="konten-utama" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
