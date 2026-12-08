import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchGames } from "../api/client";

const useGames = () => {
    return useInfiniteQuery({
    queryKey: ['games'],
    queryFn: ({ pageParam }) => fetchGames(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => lastPage.next? allPages.length + 1 : undefined,
  })
}

export default useGames;