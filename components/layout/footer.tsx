import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal.tsx";
import { Container } from "@/components/ui/container.tsx";
import { SchoolLogo } from "@/components/ui/school-logo.tsx";
import { SCHOOL_IDENTITY_PREVIEW } from "@/data/mock-prototype.ts";
import { getActiveSocialLinks } from "@/data/social.ts";
import { SocialIcons } from "./social-icons.tsx";
import { VisitorStats } from "./visitor-stats.tsx";

const FOOTER_LINK_CLASS =
  "relative inline-block w-fit transition-all duration-200 ease-[var(--ease-out-smooth)] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-on-deep-accent after:transition-transform after:duration-300 hover:translate-x-1 hover:text-on-deep hover:after:scale-x-100 motion-reduce:transition-none motion-reduce:hover:translate-x-0";

const PROFILE_LINKS = [
  { href: "/profil", label: "Ringkasan Profil" },
  { href: "/profil/sejarah", label: "Sejarah Sekolah" },
  { href: "/profil/visi-misi", label: "Visi dan Misi" },
  { href: "/profil/guru", label: "Guru dan Tenaga Kependidikan" },
  { href: "/kontak", label: "Kontak & Lokasi" },
] as const;

const INFO_LINKS = [
  { href: "/pengumuman", label: "Pengumuman Sekolah" },
  { href: "/berita", label: "Berita Kegiatan" },
  { href: "/artikel", label: "Artikel Pendidikan" },
  { href: "/layanan", label: "Layanan Digital" },
  { href: "/kebijakan-privasi", label: "Kebijakan Privasi" },
  { href: "/sitemap", label: "Peta Situs" },
] as const;

export function Footer() {
  const currentYear = 2026;
  const socialLinks = getActiveSocialLinks();

  return (
    <footer className="mt-16 border-t border-border bg-deep text-on-deep">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-12 xl:gap-x-12">
          {/* Kolom Identitas Sekolah */}
          <Reveal staggerIndex={0} className="md:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/95 p-1 shadow-sm ring-1 ring-white/20"
              >
                <SchoolLogo className="h-full w-full" />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white">
                  {SCHOOL_IDENTITY_PREVIEW.name}
                </p>
                <p className="text-xs text-on-deep-muted">
                  NPSN {SCHOOL_IDENTITY_PREVIEW.npsn} •{" "}
                  {SCHOOL_IDENTITY_PREVIEW.province}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-on-deep-muted">
              Portal informasi resmi sekolah untuk memudahkan orang tua,
              peserta didik, pendidik, dan masyarakat mengakses pengumuman,
              profil, serta dokumentasi kegiatan pendidikan.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-on-deep-muted">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-on-deep-accent"
                  aria-hidden="true"
                />
                <span>{SCHOOL_IDENTITY_PREVIEW.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-on-deep-accent"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SCHOOL_IDENTITY_PREVIEW.email}`}
                  className={FOOTER_LINK_CLASS}
                >
                  {SCHOOL_IDENTITY_PREVIEW.email}
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Kolom Profil Sekolah */}
          <Reveal staggerIndex={1} className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold tracking-wider text-on-deep-accent uppercase">
              Profil Sekolah
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-on-deep-muted">
              {PROFILE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={FOOTER_LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Kolom Informasi & Akses */}
          <Reveal staggerIndex={2} className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold tracking-wider text-on-deep-accent uppercase">
              Informasi &amp; Akses
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-on-deep-muted">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={FOOTER_LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Kolom Medsos & Jumlah Pengunjung (di sebelah Informasi & Akses) */}
          <Reveal staggerIndex={3} className="md:col-span-2 lg:col-span-3">
            {socialLinks.length > 0 && (
              <div className="mb-8">
                <h2 className="font-heading text-sm font-bold tracking-wider text-on-deep-accent uppercase">
                  Ikuti Kami
                </h2>
                <SocialIcons
                  links={socialLinks}
                  schoolName={SCHOOL_IDENTITY_PREVIEW.name}
                />
              </div>
            )}
            <VisitorStats />
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-on-deep-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SCHOOL_IDENTITY_PREVIEW.name}. Hak cipta
            dilindungi.
          </p>
          <p>
            Desain &amp; pengembangan website oleh{" "}
            <strong className="font-semibold text-on-deep">
              Mas Alfy — MfyTech
            </strong>
          </p>
        </div>
      </Container>
    </footer>
  );
}
