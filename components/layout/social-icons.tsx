import { MessageCircle, Music2 } from "lucide-react";
import type { ReactNode } from "react";
import type { SocialLink } from "@/data/social.ts";

interface SocialIconsProps {
  links: ReadonlyArray<SocialLink & { url: string }>;
  schoolName: string;
}

const BRAND_BACKGROUND: Record<SocialLink["id"], string> = {
  facebook: "#1877F2",
  instagram:
    "linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)",
  youtube: "#FF0000",
  tiktok: "#FE2C55",
  whatsapp: "#25D366",
};

const ICONS: Record<SocialLink["id"], ReactNode> = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="h-5 w-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path
        fillRule="evenodd"
        d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.4-4.8ZM10 15V9l5.2 3L10 15Z"
      />
    </svg>
  ),
  tiktok: <Music2 className="h-5 w-5" strokeWidth={2.4} />,
  whatsapp: <MessageCircle className="h-5 w-5" strokeWidth={2.2} />,
};

/**
 * Ikon media sosial (tanpa teks) dengan animasi: lingkaran warna merek meluas dari
 * tengah, ikon berputar & membesar, tombol terangkat, serta cincin pulsa saat hover.
 */
export function SocialIcons({ links, schoolName }: SocialIconsProps) {
  return (
    <ul className="mt-2.5 flex flex-wrap gap-3">
      {links.map((social) => (
        <li key={social.id}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} resmi ${schoolName} (membuka tab baru)`}
            title={social.label}
            className="group/social relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-on-deep transition-all duration-300 ease-[var(--ease-out-smooth)] hover:-translate-y-1 hover:border-transparent hover:text-white hover:shadow-[0_10px_22px_rgba(0,0,0,0.4)] active:scale-95 motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              style={{ background: BRAND_BACKGROUND[social.id] }}
              className="absolute inset-0 scale-0 rounded-full opacity-0 transition-all duration-300 ease-[var(--ease-out-smooth)] group-hover/social:scale-100 group-hover/social:opacity-100 motion-reduce:transition-none"
            />
            <span
              aria-hidden="true"
              style={{ borderColor: "currentColor" }}
              className="absolute inset-0 scale-100 rounded-full border-2 opacity-0 group-hover/social:animate-ping motion-reduce:hidden"
            />
            <span className="relative transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover/social:-rotate-12 group-hover/social:scale-110 motion-reduce:transition-none">
              {ICONS[social.id]}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
