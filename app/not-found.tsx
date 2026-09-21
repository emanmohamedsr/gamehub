import Link from "next/link";
import { Button } from "@/components/ui/button";

const PageNotFound = () => {
  return (
    <div className="flex h-screen md:h-[calc(100vh-76px)] items-center justify-center bg-gradient-to-br from-brand-start via-brand-mid to-brand-end px-6 text-center text-white selection:bg-white/20 selection:text-white">
      <div className="max-w-xl flex flex-col items-center gap-10">
        
        <h1 className="relative font-extrabold tracking-tighter drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] motion-safe:animate-pulse">
          <span className="text-[10rem] leading-none md:text-[14rem]">
            404
          </span>
          <span className="absolute inset-0 text-[10rem] leading-none md:text-[14rem] [-webkit-text-stroke:2px_rgba(255,255,255,0.1)] text-transparent" aria-hidden="true">
            404
          </span>
        </h1>

        <div className="flex flex-col gap-4">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            You&apos;ve discovered a lost glaxy.
          </h2>
          
          <p className="max-w-md mx-auto text-lg text-brand-light md:text-xl">
            Oops! The page you’re looking for doesn’t exist or has been moved to another coordinate.
          </p>
        </div>

        <Link href="/" passHref>
          <Button
            size="lg"
            className="group h-14 rounded-full bg-white px-10 text-lg font-semibold text-brand-dark shadow-2xl shadow-brand-dark/30 transition-all duration-300 hover:bg-white/90 hover:scale-105 active:scale-95"
          >
            Take Me Home
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 ml-2" aria-hidden="true">→</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;