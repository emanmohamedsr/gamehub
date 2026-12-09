"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const BackButton = () => {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      onClick={() => router.back()}
      className="
    text-xl
    group px-3 py-4 ml-4 mt-4
    font-medium
    text-muted-foreground
    hover:text-foreground
    hover:bg-accent
    rounded-lg
    transition-all duration-200
    focus-visible:ring-2 focus-visible:ring-ring
  "
    >
      <span className="transition-transform duration-200 group-hover:-translate-x-1">
        ←
      </span>
      Back
    </Button>
  );
};

export default BackButton;
