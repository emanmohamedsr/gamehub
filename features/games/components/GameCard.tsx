import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RatingStars } from "@/features/games/components/ui";
import { PlatformIconList } from "@/features/games/components";
import { TGame } from "@/types";
import Image from "next/image";
import { getMetacriticColor } from "../utils";
import Link from "next/link";

interface GameCardProps {
  game: TGame;
}

const GameCard = ({ game }: GameCardProps) => {
  return (
    <Link href={`/games/${game.slug}`}>
      <Card className="overflow-hidden flex flex-col h-full bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-border/50">
          
          <Image
            src={game.background_image}
            alt={game.name}
            className="rounded-t-md object-cover w-full h-52 transition-transform duration-300 hover:scale-105"
            width={200}
            height={200}
          />

        <CardHeader className="p-4 pb-2 flex-grow">
          
          <div className="flex justify-between items-start gap-3">
            <CardTitle className="text-lg font-bold leading-tight line-clamp-1">
              {game.name}
            </CardTitle>

          </div>
        </CardHeader>

        <CardContent className="p-4 pt-0 flex flex-col gap-3">
          {/* parent platforms */}
          <div className="flex items-center gap-2 justify-between">
              <PlatformIconList platforms={game.parent_platforms} />
              {/* metacritic */}
              {game.metacritic && (
                  <Badge
                  variant="outline"
                  className={`font-bold px-2 py-1 rounded-md min-w-[32px] justify-center ${getMetacriticColor(
                      game.metacritic
                  )}`}
                  >
                  {game.metacritic}
                  </Badge>
            )}
          </div>

          {/* rating */}
          {game.rating && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Rating:</span>
              <RatingStars rating={game.rating} ratingTop={5} />
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};

export default GameCard;