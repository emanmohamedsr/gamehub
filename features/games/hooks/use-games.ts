import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchGames } from "../api/client";
import { Filters } from "./use-query-filters";

interface UseGamesFilters {
  filters: Filters
}

const useGames = ({ filters = {} }: UseGamesFilters) => {
    return useInfiniteQuery({
    queryKey: ['games', filters],
    queryFn: ({ pageParam }) => fetchGames({ page: pageParam, filters }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => lastPage.next? allPages.length + 1 : undefined,
  })
}

export default useGames;