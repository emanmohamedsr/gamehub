"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ExpandableTextProps {
  text?: string;
}

const ExpandableText = ({ text }: ExpandableTextProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!text) return null;

  return (
    <div className="mb-8">
      <p 
        className={`text-muted-foreground leading-relaxed mb-3 ${
          isExpanded ? "" : "line-clamp-4"
        }`}
      >
        {text}
      </p>
      
      <Button 
        size="lg" 
        className="h-14 rounded-xl bg-gradient-to-r from-brand-start to-brand-mid px-8 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-brand-mid hover:to-brand-end hover:shadow-[0_0_20px_rgba(219,39,119,0.4)]"
        onClick={() => setIsExpanded(!isExpanded)}
        >
            {isExpanded ? "See Less" : "See More"}
      </Button>
    </div>
  );
};

export default ExpandableText;