import { SideBar } from "@/components/layout"
import { SidebarSkeleton } from "@/components/layout/sidebar/sidebar-skeleton"
import { ReactNode, Suspense } from "react"

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <Suspense fallback={<SidebarSkeleton />}>
      <SideBar>
          <div className="flex-1 w-screen min-h-full md:w-[calc(100vw-271px)] overflow-y-auto bg-black/5 dark:bg-white/5 p-3">
              {children}
          </div>
      </SideBar>
    </Suspense>
  )
}

export default layout