import { TGameParentPlatform } from "@/types";
import { cn } from "cn";
import { platformIcons } from "../utils";

interface PlatformIconListProps {
    platforms: TGameParentPlatform[];
    className?: string;
}



const PlatformIconList = ({ platforms, className }: PlatformIconListProps) => {
  return (
    <div className={cn("flex items-center gap-1.5 text-muted-foreground", className)}>
      {platforms?.map(({ platform }) => {
        const IconComponent = platformIcons[platform.slug] || platformIcons.unknown;

        return (
          <div title={platform.name} key={platform.id}>
                <IconComponent
                size={16}
                aria-label={platform.name}
                className="transition-colors hover:text-foreground"
                />
          </div>
        );
      })}
    </div>
    );
}

export default PlatformIconList