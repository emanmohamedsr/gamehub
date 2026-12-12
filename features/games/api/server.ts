import { rawgFetch } from "@/lib/rawg";
import type { FetchResponse, TGame, TGameGenre, TMovie, TShortScreenshot } from "@/types";

export const getGameDetails = (slug: string) =>
  rawgFetch<TGame>(`/games/${slug}`);

export const getGameScreenshots = (slug: string) =>
  rawgFetch<FetchResponse<TShortScreenshot>>(`/games/${slug}/screenshots`);

export const getGameMovies = (slug: string) =>
  rawgFetch<FetchResponse<TMovie>>(`/games/${slug}/movies`);

export const getGenres = () => 
  rawgFetch<FetchResponse<TGameGenre>>("/genres");