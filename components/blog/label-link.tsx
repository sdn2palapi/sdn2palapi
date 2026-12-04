import Link from "next/link";
import { Badge, type BadgeVariant } from "@/components/ui/badge.tsx";

interface LabelLinkProps {
  href: string;
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

/**
 * Label/kategori artikel yang aktif sebagai tautan ke halaman kategori atau
 * pencarian label. `relative z-10` agar tetap dapat diklik di atas overlay kartu.
 */
export function LabelLink({
  href,
  label,
  variant = "emerald",
  className = "",
}: LabelLinkProps) {
  return (
    <Link
      href={href}
      aria-label={`Lihat semua publikasi berlabel ${label}`}
      className={`pointer-events-auto relative z-10 inline-flex rounded-full transition-opacity hover:opacity-85 ${className}`.trim()}
    >
      <Badge variant={variant}>{label}</Badge>
    </Link>
  );
}
