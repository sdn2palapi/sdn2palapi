import { AlertTriangle } from "lucide-react";

interface SafetyNoticeProps {
  title?: string;
  message: string;
}

export function SafetyNotice({
  title = "Prioritas Keselamatan & Kondisi Darurat (P0)",
  message,
}: SafetyNoticeProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-300 bg-red-50 p-5 text-red-950 shadow-sm dark:border-red-800/80 dark:bg-red-950/50 dark:text-red-100"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700 dark:text-red-300" />
        <div className="space-y-1 text-sm leading-relaxed">
          <p className="font-semibold">{title}</p>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}
