import { useQuery } from "@tanstack/react-query"
import { fetchGenres } from "../api/client"
import GENRES from "@/data/genres"

const useGenres = () => {
    return useQuery({
        queryKey: ['genres'],
        queryFn: ()=> fetchGenres(),
        staleTime: 1000 * 60 * 60 * 24,
        placeholderData: GENRES
    })
}

export default useGenres