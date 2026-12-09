"use client"
import { SORT_OPTIONS } from "../constants/sort-options"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useQueryFilters } from "../hooks/use-query-filters";

const SortSelect = () => {
  const { filters, setFilter } = useQueryFilters();
  const isActive = filters.ordering;
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="lg" className={`h-12 ${isActive ? "bg-gradient-to-r from-brand-mid to-brand-dark dark:to-brand-light bg-clip-text font-black text-transparent text-lg sm:text-xl tracking-tight hidden md:inline-block tracking-tight hidden md:inline-block border-l-4 border-brand-mid shadow-[0_0_15px_rgba(219,39,119,0.15)]" : "text-mauve-900 dark:text-mauve-100 hover:bg-white/10 hover:shadow-md"} px-6 text-base`}>
            Sort ▼
          </Button>
        }
      />
      <DropdownMenuContent className="w-72 max-h-96 overflow-y-auto">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-base">Sorting Options</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            className="py-3 text-base"
            checked={!filters.ordering}
            onCheckedChange={() =>
              setFilter("ordering", null)
            }
          >
            Default
          </DropdownMenuCheckboxItem>
          {SORT_OPTIONS.map((option)=> (
            <DropdownMenuCheckboxItem
            className="py-3 text-base"
            key={option.value}
            checked={filters.ordering === option.value}
            onCheckedChange={() => setFilter("ordering", option.value)}
          >
            {option.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default SortSelect