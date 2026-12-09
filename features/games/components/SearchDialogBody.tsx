"use client";

import { Gamepad2, SearchIcon } from "lucide-react";
import { useState } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useDebounce } from "@/hooks/use-debounce";

import { Button } from "@/components/ui/button";
import { useQueryFilters } from "../hooks/use-query-filters";
import SuggestionsList from "./SuggestionsList";

const SearchDialogBody = ({ onSelect }: { onSelect: () => void }) => {
  const [text, setText] = useState("");

  const trimmed = text.trim();
  const debounced = useDebounce(trimmed, 350);

  const activeQuery = trimmed.length < 2 ? "" : debounced;

  const { setFilters } = useQueryFilters();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (trimmed.length < 2) return;
    onSelect();
    setFilters(
      { search: trimmed, genres: null, parent_platforms: null },
      { path: "/games" },
    );
  };
  return (
    <>
      <div className="space-y-1">
        <h2 className="text-xl font-bold tracking-tight">Search Games</h2>
        <p className="text-xs">Discover your next favorite game.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <InputGroup className="h-12 shrink-0 rounded-xl border-white/10 focus-within:border-brand-mid/60">
          <InputGroupInput
            placeholder="Search games, genres..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon className="h-4 w-4" />
          </InputGroupAddon>
        </InputGroup>

        <Button
          type="submit"
          disabled={trimmed.length < 2}
          size="lg"
          className="h-11 w-full gap-2 rounded-xl border-0 bg-linear-to-r from-brand-start to-brand-mid text-sm font-semibold text-white shadow-lg shadow-brand-mid/20 transition-all duration-300 hover:from-brand-mid hover:to-brand-end hover:shadow-[0_0_20px_rgba(219,39,119,0.4)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          <SearchIcon className="h-4 w-4" />
          Search
        </Button>
      </form>

      {trimmed.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <div className="rounded-2xl bg-brand-mid/10 p-4">
            <Gamepad2 className="h-9 w-9 text-brand-mid" />
          </div>
          <h3 className="text-sm font-semibold">Ready to explore?</h3>
          <p className="max-w-xs text-xs leading-relaxed">
            Search for your favorite games and discover new adventures.
          </p>
        </div>
      )}

      {trimmed.length === 1 && (
        <p className="py-10 text-center text-xs">
          Type at least 2 characters to search.
        </p>
      )}

      {trimmed.length >= 2 && (
        <SuggestionsList query={activeQuery} onSelect={onSelect} />
      )}
    </>
  );
};

export default SearchDialogBody;
