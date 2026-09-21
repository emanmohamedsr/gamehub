import { Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ModeToggle } from "@/components/shared"
import {SearchDialog} from "@/features/search/components"

const NavBar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* تقليل الـ padding الجانبي على الموبايل لتوفير مساحة */}
      <div className="container mx-auto flex h-14 sm:h-16 max-w-screen-2xl items-center justify-between px-3 sm:px-4 md:px-8">
        
        {/* Left Section: Logo & Search */}
        <div className="flex flex-1 items-center gap-2 sm:gap-6 md:gap-10">
          <Link href="/" className="group flex flex-shrink-0 items-center gap-2 sm:gap-3 transition-transform hover:scale-[1.02]">
            {/* تصغير حجم اللوجو قليلاً على الموبايل */}
            <div className="relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center overflow-hidden rounded-full drop-shadow-[0_0_10px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <Image 
                src="/logo.webp" 
                alt="Logo" 
                width={40} 
                height={40} 
                className="object-cover transition-transform duration-500 group-hover:rotate-12"
              />
            </div>
            {/* إخفاء النص في الشاشات الأصغر من md لتجنب الزحام */}
            <span className="hidden bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-lg sm:text-xl font-black tracking-tight text-transparent md:inline-block">
              GAME HUB
            </span>
          </Link>
          
          <div className="hidden flex-1 max-w-md md:block">
            <SearchDialog />
          </div>
        </div>

        {/* Right Section: Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="block md:hidden">
             <SearchDialog />
          </div>

          <ModeToggle />
          
          <div className="hidden h-6 w-px bg-border/50 sm:block" />
          
          {/* تصغير حجم الأزرار قليلاً على الموبايل لمنع تكسر التصميم */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button className="hidden h-8 sm:h-9 items-center justify-center rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground sm:inline-flex">
              Log in
            </button>
            <button className="inline-flex h-8 sm:h-9 items-center justify-center rounded-md bg-primary px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              Sign up
            </button>
          </div>
        </div>
        
      </div>
    </header>
  )
}

export default NavBar