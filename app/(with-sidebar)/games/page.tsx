import { SearchDialog, SortSelect, Games, GamesBreadcrumb, GamesSkeleton, DropdownMenuSkeleton, SpinnerIconButton } from '@/features/games/components'
import { PlatformsDropdownList } from '@/features/platforms/components'

import type { Metadata } from "next";
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: "Browse Games",
  description: "Browse the best games and filter by genre, platform or rating.",
  alternates: {
    canonical: "/games",
  },
};

const GamesPage = () => {
  return (
    <main>
      <section className="flex items-center justify-between container mx-auto px-4">
        <GamesBreadcrumb  />
        <Suspense fallback={<SpinnerIconButton />}>
          <SearchDialog />
        </Suspense>
      </section>
      <section className='flex items-center justify-center space-x-4 container mx-auto px-4 py-4'>
        <Suspense fallback={<DropdownMenuSkeleton />}>
          <SortSelect />
        </Suspense>
        <Suspense fallback={<DropdownMenuSkeleton />}>
          <PlatformsDropdownList />
        </Suspense>
      </section>
      <section className="container mx-auto px-4 py-8">
        <Suspense fallback={<GamesSkeleton />}>
          <Games />
        </Suspense>
      </section>
    </main>
  )
}

export default GamesPage