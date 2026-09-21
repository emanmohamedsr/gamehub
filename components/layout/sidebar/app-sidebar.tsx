import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import genres from "@/data/genres"

const GENRES = genres.results;

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader >
        <h2 className="text-lg font-semibold">My App</h2>
      </SidebarHeader>
      <SidebarContent>
        {GENRES.map((genre,index) => <div key={index}>{genre.name}</div>)}
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}