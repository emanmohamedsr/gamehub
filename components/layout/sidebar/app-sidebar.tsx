"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useQueryFilters } from "@/features/games/hooks/use-query-filters";
import useGenres from "@/features/genres/hooks";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function AppSidebar() {
  const { filters, setFilter } = useQueryFilters();
  const { data } = useGenres();
  
  return (
    <Sidebar  className="mt-16 bg-black" collapsible="offcanvas">
      <SidebarHeader className="p-4 flex flex-row items-center justify-start gap-2">
        <Image
          src="/logo.webp"
          alt="Logo"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <span className="hidden bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-lg sm:text-xl font-black tracking-tight text-transparent md:inline-block">
          Genres
        </span>
      </SidebarHeader>
      
      <SidebarContent className="px-3 pb-10">
        <SidebarGroup className="flex flex-col gap-1.5">
          <button
                onClick={() => setFilter("genres", null)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl px-3 py-2 text-left transition-all duration-300",
                  !filters.genres 
                    ? "bg-brand-mid/20 text-brand-mid border-l-4 border-brand-mid font-semibold shadow-[0_0_15px_rgba(219,39,119,0.15)]" 
                    : "text-mauve-900 dark:text-mauve-100 hover:bg-white/10 hover:shadow-md"
                )}
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                  <Image 
                    src={"/assets/all-genres.webp"} 
                    alt={"All Genres"} 
                    fill 
                    sizes="40px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                
                <span className="text-sm md:text-base">All Genres</span>
              </button>
        </SidebarGroup>
        <SidebarGroup className="flex flex-col gap-1.5">
          {data?.results.map((genre) => {
            const isSelected = filters.genres === genre.slug;

            return (
              <button
                key={genre.id}
                onClick={() => setFilter("genres", genre.slug)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl px-3 py-2 text-left transition-all duration-300",   
                  isSelected 
                    ? "bg-brand-mid/20 text-brand-mid border-l-4 border-brand-mid font-semibold shadow-[0_0_15px_rgba(219,39,119,0.15)]" 
                    : "text-mauve-900 dark:text-mauve-100 hover:bg-white/10 hover:shadow-md"
                )}
              >
                <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image 
                    src={genre.image_background|| "/assets/no-image-placeholder.webp"} 
                    alt={genre.name} 
                    fill
                    sizes="40px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                
                <span className="text-sm md:text-base">{genre.name}</span>
              </button>
            );
          })}
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter />
    </Sidebar>
  );
}