import { SortSelect, Games, GamesBreadcrumb } from '@/features/games/components'
import { PlatformsDropdownList } from '@/features/platforms/components'

const GamesPage = () => {
  return (
    <div>
      <div className="flex items-center justify-between container mx-auto px-4 py-8">
        <GamesBreadcrumb  />
        <div className='space-x-4'>
          <SortSelect />
          <PlatformsDropdownList />
        </div>
      </div>
      <section className="container mx-auto px-4 py-8">
        <Games />
      </section>
    </div>
  )
}

export default GamesPage