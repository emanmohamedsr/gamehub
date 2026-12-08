import { cn } from "@/lib/utils";
import { Star, StarHalf } from "lucide-react";

interface RatingStarsProps {
    rating: number;
    ratingTop?: number;
    className?: string;
}

const RatingStars = ({ rating, ratingTop = 5, className }: RatingStarsProps) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {Array.from({ length: ratingTop }).map((_, index) => {
        
        if (index < fullStars) {
          return (
            <Star 
              key={index} 
              size={16} 
              className="fill-brand-mid stroke-brand-mid text-brand-mid" 
            />
          );
        }
        
        if (hasHalfStar && index === fullStars) {
          return (
            <div key={index} className="relative flex items-center justify-center">
              <Star size={16} className="fill-transparent stroke-brand-mid/40" />
              <StarHalf 
                size={16} 
                className="absolute inset-0 fill-brand-mid/70 stroke-brand-mid/70 text-brand-mid/70" 
              />
            </div>
          );
        }
        
        return (
          <Star 
            key={index} 
            size={16} 
            className="fill-transparent stroke-brand-mid/40" 
          />
        );
      })}
    </div>
  );
};

export default RatingStars;