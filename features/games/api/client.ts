import type { TGame, FetchResponse } from "@/types";
import { Filters } from "../hooks/use-query-filters";

interface FetchGamesParams {
  page: number;
  filters: Filters
}

export async function fetchGames({ page, filters = {} }: FetchGamesParams): Promise<FetchResponse<TGame>> {
  const params = new URLSearchParams({page: page.toString()});
  Object.entries(filters).forEach(([Key, value])=> {
    if(value) params.set(Key, value)
  })
  const res = await fetch(`/api/games?${params}`);
  if (!res.ok) throw new Error("Failed to fetch games");
  return res.json();
}
