"use client"

import { Fragment } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import useGames from "../hooks/use-games";
import { GameCard,GamesSkeleton } from ".";
import { useSearchParams } from "next/navigation";
import { useQueryFilters } from "../hooks/use-query-filters";

const Games = () => {
    const filters = useQueryFilters()
    const { data, isLoading, fetchNextPage, hasNextPage } = useGames(filters);


    if (isLoading) {
        return (
            <GamesSkeleton />
        )
    }

    const ALL_GAMES_LOADED =  data?.pages.reduce((acc, page)=> acc + page.results.length, 0) || 0
    
    return (
        <InfiniteScroll
            dataLength={ALL_GAMES_LOADED}
            next={fetchNextPage}
            hasMore={hasNextPage}
            loader={<GamesSkeleton skeletonCount={4} />}
            endMessage={<p style={{ textAlign: 'center' }}>All items loaded.</p>}
            >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    
                {data?.pages.map((page, index) => (
                    <Fragment key={index}>
                        {page.results.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </Fragment>
                ))}
            </div>
        </InfiniteScroll>
    )
}

export default Games;