import {
  BadgeCheck,
  ExternalLink,
  GraduationCap,
  Hash,
  MapPin,
  School,
  UserRound,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import {
  SCHOOL_LEADERSHIP_STATS,
  SCHOOL_PROFILE,
  VERIFIED_SCHOOL_FACTS,
} from "@/data/school.ts";

type IconType = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

// Urutan mengikuti VERIFIED_SCHOOL_FACTS: Status & Jenjang, NPSN, Alamat, Akreditasi
const FACT_ICONS: IconType[] = [School, Hash, MapPin, BadgeCheck];

const CELL_LABEL =
  "flex items-center gap-2 text-[11px] font-bold tracking-wider text-muted-foreground uppercase";

/**
 * Data Dasar Sekolah (minimalis & elegan): dua panel tipis dengan sel berpembatas garis,
 * tanpa ruang kosong berlebih. Panel 1 = identitas, Panel 2 = pimpinan & rekapitulasi.
 */
export function SchoolDataShowcase() {
  const { principal, students, teachers, staff } = SCHOOL_LEADERSHIP_STATS;
  const malePercent = Math.round((students.male / students.total) * 100);
  const femalePercent = 100 - malePercent;
  const formatter = new Intl.NumberFormat("id-ID");

  return (
    <div className="space-y-4">
      {/* Panel 1: Identitas */}
      <Reveal>
        <InteractiveGlow>
          <dl className="grid grid-cols-1 divide-y divide-border rounded-[20px] border border-border bg-surface shadow-[var(--shadow-soft)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x [&>div]:px-5 [&>div]:py-4 sm:[&>div]:odd:border-r sm:[&>div]:border-border lg:[&>div]:border-r-0 sm:[&>div:nth-child(n+3)]:border-t lg:[&>div:nth-child(n+3)]:border-t-0">
            {VERIFIED_SCHOOL_FACTS.map((fact, idx) => {
              const Icon = FACT_ICONS[idx] ?? Hash;
              return (
                <div
                  key={fact.label}
                  className="group transition-colors duration-200 hover:bg-accent/35"
                >
                  <dt className={CELL_LABEL}>
                    <Icon
                      className="h-3.5 w-3.5 text-primary transition-transform duration-300 group-hover:scale-125"
                      aria-hidden="true"
                    />
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-heading text-xl leading-tight font-extrabold tracking-tight text-primary">
                    {fact.value}
                  </dd>
                  <dd className="mt-0.5 text-xs leading-snug text-muted-foreground">
                    {fact.note}
                  </dd>
                  {fact.label === "Akreditasi" && (
                    <dd className="mt-1.5">
                      <a
                        href={SCHOOL_PROFILE.accreditationCertificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                      >
                        <span>Lihat SK Akreditasi</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </InteractiveGlow>
      </Reveal>

      {/* Panel 2: Pimpinan & Rekapitulasi */}
      <Reveal staggerIndex={1}>
        <InteractiveGlow>
          <div className="grid grid-cols-1 divide-y divide-border rounded-[20px] border border-border bg-surface shadow-[var(--shadow-soft)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Kepala Sekolah */}
            <div className="group relative px-5 py-4 transition-colors duration-200 hover:bg-accent/35 lg:col-span-4">
              <span
                aria-hidden="true"
                className="absolute inset-y-4 left-0 w-0.5 rounded-full bg-gradient-to-b from-primary to-decorative-gold"
              />
              <p className={CELL_LABEL}>
                <UserRound
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                {principal.position}
              </p>
              <p className="mt-1.5 font-heading text-lg leading-snug font-extrabold text-foreground">
                {principal.name}
              </p>
            </div>

            {/* Peserta Didik */}
            <div className="group px-5 py-4 transition-colors duration-200 hover:bg-accent/35 lg:col-span-4">
              <p className={CELL_LABEL}>
                <GraduationCap
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                Peserta Didik
              </p>
              <p className="mt-1.5 font-heading text-xl leading-tight font-extrabold text-primary">
                {formatter.format(students.total)}{" "}
                <span className="text-sm font-bold text-foreground">Siswa</span>
              </p>
              <div
                role="img"
                aria-label={`Laki-laki ${students.male} siswa, perempuan ${students.female} siswa`}
                className="mt-2.5 flex h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
              >
                <span
                  style={{ width: `${malePercent}%` }}
                  className="h-full bg-primary"
                />
                <span
                  style={{ width: `${femalePercent}%` }}
                  className="h-full bg-decorative-gold"
                />
              </div>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Laki-laki: {students.male}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-decorative-gold" />
                  Perempuan: {students.female}
                </span>
              </p>
            </div>

            {/* Guru & Tendik */}
            <div className="grid grid-cols-2 divide-x divide-border lg:col-span-4">
              {[
                { label: "Pendidik (Guru)", value: teachers, unit: "Guru", Icon: Users },
                { label: "Tenaga Kependidikan", value: staff, unit: "Tendik", Icon: School },
              ].map(({ label, value, unit, Icon }) => (
                <div
                  key={label}
                  className="group px-5 py-4 transition-colors duration-200 hover:bg-accent/35"
                >
                  <p className={CELL_LABEL}>
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="leading-tight">{label}</span>
                  </p>
                  <p className="mt-1.5 font-heading text-xl leading-tight font-extrabold text-primary">
                    {value}{" "}
                    <span className="text-sm font-bold text-foreground">
                      {unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </InteractiveGlow>
      </Reveal>
    </div>
  );
}
