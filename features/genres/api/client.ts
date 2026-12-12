import type { TGameGenre, FetchResponse } from "@/types";

export async function fetchGenres(): Promise<FetchResponse<TGameGenre>> {
  const res = await fetch(`/api/genres`);
  if (!res.ok) throw new Error("Failed to fetch genres");
  return res.json();
}