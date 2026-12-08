"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const BackButton = () => {
  const router = useRouter();

  return (
    <Button 
      variant="ghost" 
      onClick={() => router.back()} 
      className="text-muted-foreground hover:text-white transition-colors px-0"
    >
      &larr; Back
    </Button>
  );
};

export default BackButton;