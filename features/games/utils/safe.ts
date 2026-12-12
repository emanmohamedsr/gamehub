import { TGame } from "@/types";

export const isSafe = (game: Pick<TGame, "metacritic" | "esrb_rating">) =>
  game.metacritic != null && game.esrb_rating?.slug !== "adults-only";