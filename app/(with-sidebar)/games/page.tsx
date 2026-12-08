import Games from '@/features/games/components/Games'
import GamesBreadcrumb from '@/features/games/components/GamesBreadcrumb'
import { PlatformsDropdownList } from '@/features/platforms/components'

const GamesPage = () => {
  return (
    <div>
      <div className="flex items-center justify-between container mx-auto px-4 py-8">
        <GamesBreadcrumb  />
        <PlatformsDropdownList />
      </div>
      <section className="container mx-auto px-4 py-8">
        <Games />
      </section>
    </div>
  )
}

export default GamesPage