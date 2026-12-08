import { SideBar } from "@/components/layout"
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface"
import { ReactNode } from "react"

export const metadata: Metadata = {
    title: "Games",
    description: "Games page",
    keywords: ["games", "play", "fun"]
}

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <SideBar>
        <div className="flex-1 w-screen min-h-full md:w-[calc(100vw-271px)] overflow-y-auto bg-black/5 dark:bg-white/5 p-3">
            {children}
        </div>
    </SideBar>
  )
}

export default layout