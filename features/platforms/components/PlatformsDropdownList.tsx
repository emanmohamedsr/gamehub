"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { useQueryFilters } from "@/features/games/hooks/use-query-filters"
import usePlatforms from "../hooks/inex"

const PlatformsDropdownList = () => {
  const {data: platforms} = usePlatforms()
  const { filters, setFilter } = useQueryFilters();

  const isActive = filters.parent_platforms;
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="lg" className={`h-12 ${isActive ? "bg-gradient-to-r from-brand-mid to-brand-dark dark:to-brand-light bg-clip-text font-black text-transparent text-lg sm:text-xl tracking-tight hidden md:inline-block tracking-tight hidden md:inline-block border-l-4 border-brand-mid shadow-[0_0_15px_rgba(219,39,119,0.15)]" : "text-mauve-900 dark:text-mauve-100 hover:bg-white/10 hover:shadow-md"} px-6 text-base`}>
            Platforms ▼
          </Button>
        }
      />
      <DropdownMenuContent className="w-72 max-h-96 overflow-y-auto">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-base">Platforms filter</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            className="py-3 text-base"
            checked={!filters.parent_platforms}
            onCheckedChange={() =>
              setFilter("parent_platforms", null)
            }
          >
            All Platforms
          </DropdownMenuCheckboxItem>
          {platforms?.results.map((platform)=> (
            <DropdownMenuCheckboxItem
            className="py-3 text-base"
            key={platform.id}
            checked={filters.parent_platforms === platform.id.toString()}
            onCheckedChange={() => setFilter("parent_platforms", platform.id.toString())}
          >
            {platform.name}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default PlatformsDropdownList