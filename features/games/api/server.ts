import { rawgFetch, RawgError } from "@/lib/rawg";
import type { FetchResponse, TGame, TGameGenre, TMovie, TShortScreenshot } from "@/types";
import { isSafe } from "../utils/safe";
import { notFound } from "next/navigation";

export async function getGameDetails(slug: string) {
  let game: TGame;
  try {
    game = await rawgFetch<TGame>(`/games/${slug}`);
  } catch (e) {
    if (e instanceof RawgError && e.status === 404) notFound();
    throw e;
  }
  if (!isSafe(game)) notFound();
  return game;
}

export const getGameScreenshots = (slug: string) =>
  rawgFetch<FetchResponse<TShortScreenshot>>(`/games/${slug}/screenshots`);

export const getGameMovies = (slug: string) =>
  rawgFetch<FetchResponse<TMovie>>(`/games/${slug}/movies`);

export const getGenres = () => 
  rawgFetch<FetchResponse<TGameGenre>>("/genres");