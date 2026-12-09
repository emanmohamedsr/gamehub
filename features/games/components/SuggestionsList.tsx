"use client";

import { memo } from "react";
import { SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

import { GameSuggestionCard, GameSuggestionSkeleton } from "../components";
import useGameSuggestions from "../hooks/use-game-suggestions";

type Props = {
  query: string;
  onSelect: () => void;
};

const SuggestionsList = ({ query, onSelect }: Props) => {
  const { data, isPending, isError, isPlaceholderData } =
    useGameSuggestions(query);

  const games = data?.results ?? [];

  const view = isError
    ? "error"
    : isPending
      ? "loading"
      : games.length === 0
        ? "empty"
        : "results";

  return (
    <>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Suggestions</span>
        {view === "results" && (
          <span className="text-xs">{games.length} games</span>
        )}
      </div>

      <div className="min-h-64 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        {view === "loading" &&
          Array.from({ length: 4 }).map((_, i) => (
            <GameSuggestionSkeleton key={i} />
          ))}

        {view === "error" && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <SearchX className="h-9 w-9 text-red-400" />
            <h3 className="text-sm font-semibold">Something went wrong</h3>
            <p className="text-xs">Couldn&apos;t load games. Please try again.</p>
          </div>
        )}

        {view === "empty" && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <SearchX className="h-9 w-9" />
            <h3 className="text-sm font-semibold">No games found</h3>
            <p className="text-xs">Try another game title.</p>
          </div>
        )}

        {view === "results" && (
          <div
            className={cn(
              "space-y-3 transition-opacity",
              isPlaceholderData && "opacity-60"
            )}
          >
            {games.map((game) => (
              <div key={game.id} onClick={onSelect}>
                <GameSuggestionCard game={game} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default memo(SuggestionsList);