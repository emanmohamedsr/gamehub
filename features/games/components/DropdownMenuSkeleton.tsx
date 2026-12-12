import { Skeleton } from "@/components/ui/skeleton";

export default function DropdownMenuSkeleton() {
  return (
    <div className="w-56 rounded-md border bg-popover p-2 shadow-md space-y-2">
      <div className="flex items-center gap-2 px-2 py-1.5">
        <Skeleton className="h-8 w-8 rounded-full" />
        <div className="flex-1 space-y-1.5">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-2.5 w-32" />
        </div>
      </div>

      <div className="h-px bg-border" />

      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-2 rounded-sm px-2 py-2"
        >
          <Skeleton className="h-4 w-4 rounded-sm" />
          <Skeleton
            className={`h-3 ${i === 0 ? "w-28" : i === 1 ? "w-20" : i === 2 ? "w-24" : "w-16"}`}
          />
        </div>
      ))}

      <div className="h-px bg-border" />

      <div className="flex items-center gap-2 px-2 py-2">
        <Skeleton className="h-4 w-4 rounded-sm" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}