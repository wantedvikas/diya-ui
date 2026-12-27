import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"

export default function Demo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Display</Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-4">
        <p className="font-semibold">Brightness</p>
        <Slider defaultValue={[70]} aria-label="Brightness" />
        <p className="text-muted-foreground">Applies to this screen only.</p>
      </PopoverContent>
    </Popover>
  )
}
