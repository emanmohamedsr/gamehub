import { Skeleton } from "@/components/ui/skeleton";

const GameSuggestionSkeleton = () => {
  return (
    <div className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-3">
      {/* Image Skeleton */}
      <Skeleton className="h-24 w-32 shrink-0 rounded-lg bg-white/10" />

      {/* Information Skeleton */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div className="space-y-3">
          <Skeleton className="h-4 w-3/4 bg-white/10" />
          <Skeleton className="h-3 w-1/2 bg-white/10" />
        </div>

        <div className="flex items-center gap-3">
          <Skeleton className="h-3 w-12 bg-white/10" />
          <Skeleton className="h-3 w-20 bg-white/10" />
        </div>
      </div>
    </div>
  );
};

export default GameSuggestionSkeleton;
