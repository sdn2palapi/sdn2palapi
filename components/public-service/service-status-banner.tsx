import { FileClock, ShieldCheck } from "lucide-react";
import { PUBLIC_SERVICE_PORTAL_META } from "@/lib/public-service/config";

interface ServiceStatusBannerProps {
  approved?: boolean;
  title?: string;
  description?: string;
  decreeNumber?: string | null;
  effectiveAt?: string | null;
}

export function ServiceStatusBanner({
  approved = false,
  title,
  description,
  decreeNumber,
  effectiveAt,
}: ServiceStatusBannerProps) {
  if (approved && decreeNumber && effectiveAt) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-300/60 bg-emerald-50/90 p-5 text-emerald-950 shadow-sm dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-100"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
          <div className="space-y-1 text-sm">
            <p className="font-semibold">
              {title ?? "Dokumen Resmi Telah Ditetapkan"}
            </p>
            <p className="opacity-90">
              Nomor SK: {decreeNumber} — Berlaku sejak {effectiveAt}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="note"
      className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--accent)]/60 p-5 text-[color:var(--foreground)] shadow-sm dark:bg-[color:var(--surface-muted)]"
    >
      <div className="flex items-start gap-3">
        <FileClock className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--primary)]" />
        <div className="space-y-1 text-sm leading-relaxed">
          <p className="font-semibold text-[color:var(--primary)]">
            {title ?? PUBLIC_SERVICE_PORTAL_META.draftNoticeTitle}
          </p>
          <p className="text-[color:var(--foreground)]/90">
            {description ?? PUBLIC_SERVICE_PORTAL_META.draftNoticeDescription}
          </p>
        </div>
      </div>
    </div>
  );
}
