import { Container } from "@/components/ui/container.tsx";
import { ArticleCardSkeleton, Skeleton } from "@/components/ui/skeleton.tsx";

export default function CariLoading() {
  return (
    <Container className="py-10 sm:py-14">
      <div role="status" aria-label="Memuat hasil pencarian...">
        <Skeleton className="mx-auto h-36 max-w-3xl rounded-[20px]" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <ArticleCardSkeleton />
          <ArticleCardSkeleton />
          <ArticleCardSkeleton />
        </div>
        <span className="sr-only">Sedang memuat hasil pencarian...</span>
      </div>
    </Container>
  );
}
