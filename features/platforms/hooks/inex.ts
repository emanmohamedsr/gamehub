import { useQuery } from "@tanstack/react-query"
import { fetchPlatforms } from "../api/client"
import platforms from "@/data/platforms"

const usePlatforms = () => {
    return useQuery({
        queryKey: ['platforms'],
        queryFn: ()=> fetchPlatforms(),
        placeholderData: platforms,
        staleTime: 1000 * 60 * 60 * 24,
    })
}

export default usePlatforms