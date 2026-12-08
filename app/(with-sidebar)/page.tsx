import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-brand-dark/90">
      
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-5 select-none">
        <h1 className="text-[20vw] font-black uppercase leading-none tracking-tighter text-white">
          Game Hub
        </h1>
      </div>

      <Image
          src="/assets/hero-character.png"
          width={200}
          height={300}
          alt="Game Hub Hero Character"
          className="hidden lg:block absolute left-0 bottom-0 lg:w-[400px] 2xl:w-[500px] object-contain drop-shadow-[0_0_30px_rgba(193,39,119,0.5)] animate-fade-in-left"
          style={{ zIndex: 0, animationDelay: '500ms' }}
        />

      <div className="lg:ml-auto lg:mr-40 flex flex-col items-start justify-center animate-fade-in-right">
        <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-black/40 p-8 shadow-2xl backdrop-blur-xl md:p-12">
          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
            The ultimate platform for a <span className="text-brand-mid">live</span> and <span className="text-brand-start">active gaming</span> experience.
          </h2>
          <div className="mt-6 border-l-2 border-brand-mid pl-4">
            <p className="text-sm leading-relaxed text-gray-300 md:text-base">
              Discover new titles, track your progress, and join a community of passionate gamers. Find your next favorite adventure right here.
            </p>
          </div>
          <div className="mt-10 flex justify-end">
            <Link href="/games" passHref>
              <Button size="lg" className="h-14 rounded-xl bg-gradient-to-r from-brand-start to-brand-mid px-8 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-brand-mid hover:to-brand-end hover:shadow-[0_0_20px_rgba(219,39,119,0.4)]">
                Explore more games
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}