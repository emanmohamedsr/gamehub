import { cn } from "cn";
import GameCardSkeleton from "./GameCardSkeleton"

interface GamesSkeletonProps {
    skeletonCount?: number;
    className?: string;
}

const GamesSkeleton = ({ skeletonCount = 8, className }: GamesSkeletonProps) => {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", className)}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
            <GameCardSkeleton key={index} />
        ))}
    </div>
  )
}

export default GamesSkeleton