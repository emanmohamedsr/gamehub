import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const SpinnerIconButton = () => {
  return (
    <Button
      variant="ghost"
      size="icon"
    >
      <Spinner />
    </Button>
  )
}

export default SpinnerIconButton