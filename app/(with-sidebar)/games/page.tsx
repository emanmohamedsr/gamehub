import { SearchDialog, SortSelect, Games, GamesBreadcrumb } from '@/features/games/components'
import { PlatformsDropdownList } from '@/features/platforms/components'

const GamesPage = () => {
  return (
    <div>
      <div className="flex items-center justify-between container mx-auto px-4">
        <GamesBreadcrumb  />
        <SearchDialog />
      </div>
      <div className='flex items-center justify-center space-x-4 container mx-auto px-4 py-4'>
        <SortSelect />
        <PlatformsDropdownList />
      </div>
      <section className="container mx-auto px-4 py-8">
        <Games />
      </section>
    </div>
  )
}

export default GamesPage