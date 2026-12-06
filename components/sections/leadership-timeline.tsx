import { Award, Calendar, FileText, Landmark, UserRound } from "lucide-react";
import Image from "next/image";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Card } from "@/components/ui/card.tsx";

export interface LeadershipRecord {
  sequence: number;
  name: string;
  position: string;
  period: string | null;
  status: string;
  isCurrent: boolean;
  photoUrl: string | null;
  appointmentAuthority: string | null;
  appointmentDecree: string | null;
  appointmentDate: string | null;
}

export interface LeadershipHistoryData {
  eyebrow: string;
  headline: string;
  narrative: string;
  leaders: LeadershipRecord[];
}

/**
 * LeadershipTimeline: menampilkan riwayat kronologis kepala sekolah
 * dengan jumlah total pemimpin diturunkan otomatis dari `data.leaders.length`.
 */
export function LeadershipTimeline({
  data,
}: {
  data: LeadershipHistoryData;
}) {
  const totalLeaders = data.leaders.length;
  const sortedLeaders = [...data.leaders].sort(
    (a, b) => a.sequence - b.sequence,
  );

  return (
    <section aria-labelledby="leadership-heading" className="space-y-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-primary uppercase">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{data.eyebrow}</span>
            </div>
            <h2
              id="leadership-heading"
              className="mt-2 font-heading text-2xl leading-tight font-extrabold text-foreground sm:text-3xl"
            >
              {data.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {data.narrative}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-primary/25 bg-accent/60 px-5 py-3 text-center">
            <p className="font-heading text-3xl leading-none font-extrabold text-primary">
              {String(totalLeaders).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[11px] font-bold tracking-wider text-foreground uppercase">
              Kepala Sekolah
            </p>
          </div>
        </div>
      </Reveal>

      <ol className="relative space-y-5 border-l-2 border-primary/25 pl-5 sm:pl-7">
        {sortedLeaders.map((leader, idx) => {
          const seqLabel = String(leader.sequence).padStart(2, "0");

          if (leader.isCurrent) {
            return (
              <li key={leader.sequence} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[29px] flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-primary text-[10px] font-extrabold text-primary-foreground shadow-sm sm:-left-[39px]"
                >
                  {leader.sequence}
                </span>

                <Reveal staggerIndex={idx % 4}>
                  <MotionSpotlight className="rounded-[24px]">
                    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-panel-from via-panel-via to-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-8">
                      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                        <div className="relative h-28 w-22 shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-white/10">
                          {leader.photoUrl ? (
                            <Image
                              src={leader.photoUrl}
                              alt={`Potret resmi ${leader.name}, ${leader.position}`}
                              fill
                              sizes="96px"
                              className="object-cover object-top"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <UserRound
                                className="h-9 w-9 text-on-deep-accent"
                                aria-hidden="true"
                              />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex rounded-full bg-on-deep-accent px-3 py-1 text-xs font-extrabold text-deep">
                              #{seqLabel} • {leader.status}
                            </span>
                            {leader.period && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-on-deep">
                                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                                {leader.period}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 font-heading text-xl font-extrabold text-white sm:text-2xl">
                            {leader.name}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-on-deep-accent">
                            {leader.position}
                          </p>

                          {(leader.appointmentAuthority ||
                            leader.appointmentDecree) && (
                            <dl className="mt-4 grid grid-cols-1 gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-3.5 text-xs sm:grid-cols-2">
                              {leader.appointmentAuthority && (
                                <div className="flex items-start gap-2">
                                  <Landmark
                                    className="mt-0.5 h-4 w-4 shrink-0 text-on-deep-accent"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <dt className="text-[11px] text-on-deep-muted">
                                      Pejabat Penetap
                                    </dt>
                                    <dd className="font-semibold text-white">
                                      {leader.appointmentAuthority}
                                    </dd>
                                  </div>
                                </div>
                              )}
                              {leader.appointmentDecree && (
                                <div className="flex items-start gap-2">
                                  <FileText
                                    className="mt-0.5 h-4 w-4 shrink-0 text-on-deep-accent"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <dt className="text-[11px] text-on-deep-muted">
                                      SK Pengangkatan ({leader.appointmentDate})
                                    </dt>
                                    <dd className="font-semibold text-white">
                                      {leader.appointmentDecree}
                                    </dd>
                                  </div>
                                </div>
                              )}
                            </dl>
                          )}
                        </div>
                      </div>
                    </div>
                  </MotionSpotlight>
                </Reveal>
              </li>
            );
          }

          return (
            <li key={leader.sequence} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[27px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface bg-accent text-[10px] font-extrabold text-primary sm:-left-[37px]"
              >
                {leader.sequence}
              </span>

              <Reveal staggerIndex={idx % 4}>
                <InteractiveGlow>
                  <Card interactive className="p-5 sm:p-6">
                    <div className="flex items-center gap-4">
                      {/* Siluet profil netral bila foto asli belum tersedia */}
                      <div className="relative flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-muted text-primary/70">
                        {leader.photoUrl ? (
                          <Image
                            src={leader.photoUrl}
                            alt={`Potret ${leader.name}`}
                            fill
                            sizes="56px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <UserRound className="h-6 w-6" aria-hidden="true" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="mint">#{seqLabel}</Badge>
                          <span className="text-xs font-medium text-muted-foreground">
                            {leader.status}
                          </span>
                          {leader.period && (
                            <span className="text-xs font-semibold text-primary">
                              • {leader.period}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 font-heading text-lg font-extrabold text-foreground">
                          {leader.name}
                        </h3>
                        <p className="text-xs font-medium text-muted-foreground">
                          {leader.position}
                        </p>
                      </div>
                    </div>
                  </Card>
                </InteractiveGlow>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
