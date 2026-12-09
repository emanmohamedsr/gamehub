"use client";

import { useCallback, useState } from "react";
import { Search } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import SearchDialogBody from "./SearchDialogBody";

const SearchDialog = () => {
  const [open, setOpen] = useState(false);
  const handleSelect = useCallback(() => setOpen(false), []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon-2xl"
            className="border-none bg-white/60 hover:bg-black/6 dark:bg-white/6 dark:hover:bg-white/10"
          >
            <Search className="h-5 w-5" />
          </Button>
        }
      />
      <DialogContent className="top-[50%] flex max-h-[75vh] flex-col gap-5 overflow-hidden border px-5 py-6 sm:max-w-xl">
        <SearchDialogBody onSelect={handleSelect} />
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;