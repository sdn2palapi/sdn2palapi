"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";

interface CopyLinkButtonProps {
  canonicalPath: string;
}

export function CopyLinkButton({ canonicalPath }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      const origin =
        typeof window !== "undefined"
          ? window.location.origin
          : "https://www.sdn2palapi.sch.id";
      await navigator.clipboard.writeText(`${origin}${canonicalPath}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="inline-flex items-center gap-2">
      <Button variant="secondary" onClick={handleCopy}>
        {copied ? (
          <Check className="h-4 w-4 text-success-text" aria-hidden="true" />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{copied ? "Tautan Tersalin" : "Salin Tautan"}</span>
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Tautan artikel berhasil disalin." : ""}
      </span>
    </div>
  );
}
