import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface GameCardSkeletonProps {
  className?: string;
}

const GameCardSkeleton = ({ className }: GameCardSkeletonProps) => {
  return (
    <Card className={cn("overflow-hidden flex flex-col h-full bg-card border-border/50", className)}>
      
      <Skeleton className="h-52 w-full rounded-t-md rounded-b-none" />

      <CardHeader className="p-4 pb-2 flex-grow">
        <div className="flex justify-between items-start gap-3">
          <Skeleton className="h-6 w-3/4 rounded-md" />
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-0 flex flex-col gap-3">
        
        <div className="flex items-center gap-2 justify-between">
          <div className="flex items-center gap-1.5">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-4 rounded-full" />
          </div>
          
          <Skeleton className="h-6 w-9 rounded-md" />
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-12" />
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-4 rounded-full" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default GameCardSkeleton;