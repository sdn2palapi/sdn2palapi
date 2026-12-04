"use client";

import { Container } from "@/components/ui/container.tsx";
import { ErrorState } from "@/components/ui/feedback-state.tsx";

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-xl">
        <ErrorState
          title="Halaman belum dapat ditampilkan saat ini."
          description="Terjadi kendala tak terduga saat memuat halaman. Silakan coba muat ulang halaman ini."
          onRetry={reset}
        />
      </div>
    </Container>
  );
}
