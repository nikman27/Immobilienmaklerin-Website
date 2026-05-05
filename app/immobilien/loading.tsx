import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <header className="border-b border-border bg-muted/30 pt-28 pb-14 md:pt-36 md:pb-20">
        <Container>
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-6 h-12 w-full max-w-xl" />
          <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
        </Container>
      </header>
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-border bg-card p-3">
              <Skeleton className="aspect-[16/10] w-full rounded-lg" />
              <Skeleton className="mt-4 h-4 w-1/3" />
              <Skeleton className="mt-2 h-6 w-3/4" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="mt-4 h-10 w-full" />
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
