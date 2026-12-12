
import type { TGame } from "@/types";
import { ExternalLink, Star } from "lucide-react";
import Link from "next/link";

type GameSuggestionCardProps = {
  game: TGame;
};

const GameSuggestionCard = ({ game }: GameSuggestionCardProps) => {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group flex gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-3 transition-all duration-300 hover:border-brand-mid/40 hover:bg-white/[0.06]"
    >
      {/* Thumbnail */}
      <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-white/5">
        <img
        src={game.background_image || "/assets/no-image-placeholder.webp"}
        alt={game.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
       

        {game.metacritic > 0 && (
        <span className="absolute bottom-1.5 left-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-bold text-green-400 backdrop-blur-sm">
            {game.metacritic}
        </span>
        )}
      </div>

      {/* Game Information */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-sm font-bold transition-colors group-hover:text-brand-mid">
              {game.name}
            </h3>

            <ExternalLink className="h-4 w-4 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
          </div>

          <p className="line-clamp-1 text-xs">
            {game.genres?.map((genre) => genre.name).join(" · ") ||
              "Unknown Genre"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs font-semibold text-yellow-400">
            <Star className="h-3.5 w-3.5 fill-yellow-400" />
            {game.rating?.toFixed(1) ?? "N/A"}
          </span>

          <span className="text-[11px]">
            {game.ratings_count?.toLocaleString() ?? 0} ratings
          </span>
        </div>
      </div>
    </Link>
  );
};

export default GameSuggestionCard;
