import { ArrowDown, ArrowRight } from "lucide-react";
import type { ServiceProcedureStep } from "@/types/public-service";

interface ServiceFlowDiagramProps {
  title: string;
  steps: ServiceProcedureStep[];
  exceptionNote?: string;
}

export function ServiceFlowDiagram({
  title,
  steps,
  exceptionNote,
}: ServiceFlowDiagramProps) {
  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
      <h3 className="font-heading text-base font-bold text-[color:var(--foreground)]">
        {title}
      </h3>
      <ol
        aria-label={title}
        className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {steps.map((item, idx) => (
          <li
            key={item.step}
            className="relative flex flex-col justify-between rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[color:var(--primary)] px-2 text-xs font-bold text-white">
                  {item.step}
                </span>
                <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-[11px] font-semibold text-[color:var(--primary)]">
                  {item.actor}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--foreground)]">
                {item.action}
              </p>
            </div>
            {idx < steps.length - 1 ? (
              <div
                aria-hidden="true"
                className="mt-2 flex justify-end text-[color:var(--primary)]/70"
              >
                <ArrowRight className="hidden h-4 w-4 sm:block" />
                <ArrowDown className="h-4 w-4 sm:hidden" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      {exceptionNote ? (
        <p className="mt-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-2.5 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
          <strong className="text-[color:var(--foreground)]">
            Penanganan Pengecualian:
          </strong>{" "}
          {exceptionNote}
        </p>
      ) : null}
    </div>
  );
}
