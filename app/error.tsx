"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen md:h-[calc(100vh-76px)] items-center justify-center bg-gradient-to-br from-brand-start via-brand-mid to-brand-end px-6 text-center text-white selection:bg-white/20 selection:text-white">
      <div className="max-w-xl flex flex-col items-center gap-8 rounded-3xl bg-white/10 p-10 shadow-2xl backdrop-blur-md border border-white/20">
        
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20 shadow-inner">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2} 
            stroke="currentColor" 
            className="h-12 w-12 text-white"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Oops! Something went wrong.
          </h2>
          
          <p className="max-w-md mx-auto text-lg text-brand-light">
            We apologize for the inconvenience. An unexpected error has occurred in the application.
          </p>
        </div>

       <Button
        onClick={() => reset()}
        size="lg"
        className="group h-14 rounded-full bg-white px-10 text-lg font-semibold text-brand-dark shadow-xl shadow-brand-dark/20 transition-all duration-300 hover:bg-white/90 hover:scale-105 active:scale-95"
        >
            Try Again
            <RefreshCcw className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:-rotate-180" />
        </Button>
      </div>
    </div>
  );
}