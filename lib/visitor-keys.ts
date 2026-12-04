export interface VisitorKeys {
  day: string;
  month: string;
  year: string;
  total: string;
  dayStamp: string;
}

export interface VisitorCounts {
  today: number;
  month: number;
  year: number;
  total: number;
}

/**
 * Menyusun kunci penghitung pengunjung berdasarkan tanggal WITA (Asia/Makassar),
 * sehingga "Hari Ini/Bulan Ini/Tahun Ini" mengikuti zona waktu sekolah.
 */
export function buildVisitorKeys(now: Date = new Date()): VisitorKeys {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const year = get("year");
  const month = get("month");
  const day = get("day");

  return {
    day: `visitors:day:${year}-${month}-${day}`,
    month: `visitors:month:${year}-${month}`,
    year: `visitors:year:${year}`,
    total: "visitors:total",
    dayStamp: `${year}-${month}-${day}`,
  };
}

export function isLikelyBot(userAgent: string | null): boolean {
  if (!userAgent) return true;
  return /bot|crawl|spider|slurp|headless|preview|lighthouse|curl|wget/i.test(
    userAgent,
  );
}
