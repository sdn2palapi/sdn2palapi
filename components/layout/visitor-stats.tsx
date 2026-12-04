"use client";

import { BarChart3 } from "lucide-react";
import { useEffect, useState } from "react";

interface Counts {
  today: number;
  month: number;
  year: number;
  total: number;
}

const VISIT_STORAGE_KEY = "sdn2palapi-visit-day";

function todayStampWita(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const formatter = new Intl.NumberFormat("id-ID");

/**
 * Statistik pengunjung di footer. Kunjungan dicatat maksimal 1x per hari per browser
 * (disimpan di localStorage) untuk mengurangi hitungan ganda saat berpindah halaman.
 */
export function VisitorStats() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const stamp = todayStampWita();
    let alreadyCounted = false;
    try {
      alreadyCounted = localStorage.getItem(VISIT_STORAGE_KEY) === stamp;
    } catch {
      alreadyCounted = false;
    }

    fetch("/api/visitors", {
      method: alreadyCounted ? "GET" : "POST",
      cache: "no-store",
    })
      .then((res) => res.json())
      .then((data: { status: string; counts?: Counts }) => {
        if (cancelled) return;
        if (data.status === "ok" && data.counts) {
          setCounts(data.counts);
          if (!alreadyCounted) {
            try {
              localStorage.setItem(VISIT_STORAGE_KEY, stamp);
            } catch {
              // abaikan bila penyimpanan dinonaktifkan
            }
          }
        } else {
          setUnavailable(true);
        }
      })
      .catch(() => {
        if (!cancelled) setUnavailable(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const items: Array<{ label: string; value: number | undefined }> = [
    { label: "Hari Ini", value: counts?.today },
    { label: "Bulan Ini", value: counts?.month },
    { label: "Tahun Ini", value: counts?.year },
    { label: "Total", value: counts?.total },
  ];

  return (
    <section aria-label="Statistik pengunjung">
      <h2 className="flex items-center gap-2 font-heading text-sm font-bold tracking-wider text-on-deep-accent uppercase">
        <BarChart3 className="h-4 w-4" aria-hidden="true" />
        Jumlah Pengunjung
      </h2>
      <dl className="mt-4 grid grid-cols-2 gap-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-colors duration-200 hover:border-on-deep-accent/50 hover:bg-white/10"
          >
            <dt className="text-[11px] font-medium text-on-deep-muted">
              {item.label}
            </dt>
            <dd className="mt-0.5 font-heading text-lg font-extrabold text-on-deep">
              {item.value === undefined ? "—" : formatter.format(item.value)}
            </dd>
          </div>
        ))}
      </dl>
      {unavailable && (
        <p className="mt-2 text-[11px] text-on-deep-muted">
          Penghitung pengunjung belum aktif di lingkungan ini.
        </p>
      )}
    </section>
  );
}
