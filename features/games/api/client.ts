import type { TGame, FetchResponse, Filters } from "@/types";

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



export async function fetchGameSuggestions(search: string, signal?: AbortSignal): Promise<FetchResponse<TGame>> {
  const parmas = new URLSearchParams({search, page_size: "5"});
  const res = await fetch(`/api/games?${parmas}`, { signal });
  if (!res.ok) throw new Error("Failed to fetch game suggestions");
  return res.json();
}