import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-9">
      <Spinner className="size-8" />
      <Spinner variant="dots" className="size-9" />
      <Spinner variant="bars" className="size-8" />
      <Button disabled>
        <Spinner className="size-4" /> Saving
      </Button>
    </div>
  )
}
