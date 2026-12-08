import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchGames } from "../api/client";

const useGames = (options?: { genres?: string }) => {
    return useInfiniteQuery({
    queryKey: ['games', options?.genres],
    queryFn: ({ pageParam }) => fetchGames(pageParam, options?.genres),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => lastPage.next? allPages.length + 1 : undefined,
  })
}

export default useGames;