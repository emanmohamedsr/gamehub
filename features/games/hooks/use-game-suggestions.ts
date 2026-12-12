import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchGameSuggestions } from "../api/client";

const useGameSuggestions = (query: string) =>
  useQuery({
    queryKey: ["game-suggestions", query],
    queryFn: ({ signal }) => fetchGameSuggestions(query, signal),
    enabled: query.length >= 2,
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });

export default useGameSuggestions;