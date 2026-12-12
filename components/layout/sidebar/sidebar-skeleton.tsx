import { Skeleton } from "@/components/ui/skeleton"

export function SidebarSkeleton() {
  return (
    <aside className="w-64 shrink-0 border-r p-3">
      <div className="flex items-center gap-3 px-1 py-2">
        <Skeleton className="size-10 rounded-xl" />
        <Skeleton className="h-5 w-20" />
      </div>

      <Skeleton className="mt-4 h-14 w-full rounded-lg" />

      <div className="mt-4 space-y-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 px-2">
            <Skeleton className="size-10 rounded-lg" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </aside>
  )
}