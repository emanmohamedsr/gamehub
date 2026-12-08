import type { TGame, FetchResponse } from "@/types";

export async function fetchGames(page: number, genres?: string): Promise<FetchResponse<TGame>> {
  const res = await fetch(`/api/games?page=${page}${genres ? `&genres=${genres}` : ""}`);
  if (!res.ok) throw new Error("Failed to fetch games");
  return res.json();
}