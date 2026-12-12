import {
  GamesBreadcrumb,
  GamesSkeleton,
  DropdownMenuSkeleton,
  SpinnerIconButton,
} from "@/features/games/components"

export default function GamesLoading() {
  return (
    <main>
      <section className="container mx-auto flex items-center justify-between px-4">
        <GamesBreadcrumb />
        <SpinnerIconButton />
      </section>

      <section className="container mx-auto flex items-center justify-center space-x-4 px-4 py-4">
        <DropdownMenuSkeleton />
        <DropdownMenuSkeleton />
      </section>

      <section className="container mx-auto px-4 py-8">
        <GamesSkeleton />
      </section>
    </main>
  )
}