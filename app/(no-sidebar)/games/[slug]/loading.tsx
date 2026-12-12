import { Skeleton } from "@/components/ui/skeleton"

export default function GameDetailsLoading() {
  return (
    <main className="container mx-auto px-4 py-6">
      <Skeleton className="mb-8 h-6 w-20" />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* النص */}
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <Skeleton className="h-12 w-32 rounded-lg" />
          <Skeleton className="h-4 w-56" />
        </div>

        <div className="space-y-6">
          <Skeleton className="aspect-video w-full rounded-2xl" />
          <div className="grid grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-video w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}