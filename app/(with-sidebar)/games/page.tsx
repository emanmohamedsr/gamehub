import Games from '@/features/games/components/Games'
import GamesBreadcrumb from '@/features/games/components/GamesBreadcrumb'
import React from 'react'

const GamesPage = () => {
  return (
    <div>
      <GamesBreadcrumb  />
      <section className="container mx-auto px-4 py-8">
        <Games />
      </section>
    </div>
  )
}

export default GamesPage