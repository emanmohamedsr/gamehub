import {
    Dialog,
    DialogContent,
    DialogTrigger
} from "../../../components/ui/dialog"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput
} from "../../../components/ui/input-group"
import { Search, SearchIcon } from "lucide-react"
import { Button } from "../../../components/ui/button"

const SearchDialog = () => {
  return (
    <Dialog >
        <DialogTrigger render={<Button variant="ghost" size={"icon-2xl"} className={"border-none bg-white/60 hover:bg-black/6 dark:bg-white/6 dark:hover:bg-white/10"}><Search className="w-5 h-5" /></Button>} />

        <DialogContent className={"top-1/6 px-5 py-10 flex gap-4 items-center justify-between bg-brand-light dark:bg-black/50"} >

                <InputGroup className="h-10">
                    <InputGroupInput placeholder="Search..." />
                    <InputGroupAddon>
                        <SearchIcon />
                    </InputGroupAddon>
                </InputGroup>

                <Button size="sm" className="h-10 rounded-lg bg-linear-to-r from-brand-start to-brand-mid rext-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-brand-mid hover:to-brand-end hover:shadow-[0_0_20px_rgba(219,39,119,0.4)]">
                    Search
                </Button>
        </DialogContent>
    </Dialog>
  )
}

export default SearchDialog
