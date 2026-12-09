"use client"

import { Fragment } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { GameCard, GamesSkeleton } from ".";
import useGames from "../hooks/use-games";
import { useQueryFilters } from "../hooks/use-query-filters";
import { EmptySection } from "./ui";

const Games = () => {
    const filters = useQueryFilters()
    const { data, isLoading, fetchNextPage, hasNextPage } = useGames(filters);


    if (isLoading) {
        return (
            <GamesSkeleton />
        )
    }

    const ALL_GAMES_LOADED =  data?.pages.reduce((acc, page)=> acc + page.results.length, 0) || 0


    if (ALL_GAMES_LOADED === 0 && !hasNextPage) {
        return <EmptySection />
    }
    
    return (
        <InfiniteScroll
            dataLength={ALL_GAMES_LOADED}
            next={fetchNextPage}
            hasMore={hasNextPage}
            loader={<GamesSkeleton skeletonCount={4} />}
            endMessage={<p className="py-8 text-center text-sm text-muted-foreground">
                You&apos;ve reached the end.
            </p>
            } 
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