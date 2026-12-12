import { ArrowUpRightIcon, Gamepad } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import Link from "next/link"

export default function EmptySection() {
  return (
   <Empty className="flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center gap-6 mx-auto p-8 text-center md:min-h-[70vh] md:p-12">
        <EmptyHeader className="gap-4">
            <EmptyMedia variant="icon" className="size-20 md:size-24 [&_svg]:size-10 md:[&_svg]:size-12">
            <Gamepad className="size-12 md:size-14" />
            </EmptyMedia>
            <EmptyTitle className="text-2xl md:text-4xl">No Games Found</EmptyTitle>
            <EmptyDescription className="text-base md:text-lg">
            Sorry! We couldn’t find any Games that match your criteria. Please try again with different filters or search terms.
            </EmptyDescription>
        </EmptyHeader>
        <Button
            variant="link"
            className="bg-gradient-to-r from-brand-mid to-brand-dark dark:to-brand-light bg-clip-text font-black text-transparent text-lg sm:text-xl tracking-tight hidden md:inline-block underline"
            size="lg"
            nativeButton={false}
            render={<Link href="/games">All Games <ArrowUpRightIcon /></Link>}
        />
    </Empty>
  )
}
