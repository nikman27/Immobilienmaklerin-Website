import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20">
      <Skeleton className="h-3 w-32" />
      <Skeleton className="h-12 w-full max-w-md" />
      <Skeleton className="h-3 w-72" />
    </Container>
  );
}
