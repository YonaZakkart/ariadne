import { Skeleton } from "@/frontend/components/ui/skeleton";

export function LoadingSkeleton({ label }: { label: string }) {
  return (
    <>
      {/* biome-ignore lint/a11y/useSemanticElements: the live status must wrap block skeletons. */}
      <div role="status" aria-label={label} className="flex flex-col gap-3">
        <Skeleton className="h-5 w-2/5" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-11 w-1/3" />
      </div>
    </>
  );
}
